import {
  PLAYER_WIDTH,
  PLAYER_HEIGHT,
  GRAVITY,
  JUMP_FORCE,
  MOVE_SPEED,
  MAX_FALL_SPEED,
  GAME_HEIGHT,
} from "./constants";
import { AudioManager } from "./AudioManager";
import { PowerUpType } from "./PowerUp";
import playerSprite from "../assets/sprites/player.png";

export class Player {
  public x: number;
  public y: number;
  public width: number = PLAYER_WIDTH;
  public height: number = PLAYER_HEIGHT;
  public velocityX: number = 0;
  public velocityY: number = 0;
  public isOnGround: boolean = false;
  public facingRight: boolean = true;
  public isDead: boolean = false;

  private playerImage: HTMLImageElement;
  private jumpPressed: boolean = false;
  private audioManager: AudioManager;
  private startX: number;
  private startY: number;
  
  // Power-up properties
  public hasDoubleJump: boolean = false;
  public hasInvincibility: boolean = false;
  private doubleJumpUsed: boolean = false;
  private speedMultiplier: number = 1;
  private jumpMultiplier: number = 1;
  private sizeMultiplier: number = 1;
  private targetSizeMultiplier: number = 1;
  private powerUpTimers: Map<PowerUpType, number> = new Map();
  private preventFallDeath: boolean = false;
  private fallRespawnCallback?: () => void;
  private isFalling: boolean = false;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.startX = x;
    this.startY = y;
    this.playerImage = new Image();
    this.playerImage.src = playerSprite;
    this.audioManager = AudioManager.getInstance();
  }

  setFallProtection(enabled: boolean, respawnCallback?: () => void) {
    this.preventFallDeath = enabled;
    this.fallRespawnCallback = respawnCallback;
  }

  update(input: { left: boolean; right: boolean; jump: boolean }) {
    if (this.isDead) return;

    // Update power-up timers
    this.updatePowerUpTimers();
    
    // Smooth size animation (faster growth)
    if (this.sizeMultiplier !== this.targetSizeMultiplier) {
      const sizeChangeSpeed = 0.2; // Faster animation
      const diff = this.targetSizeMultiplier - this.sizeMultiplier;
      if (Math.abs(diff) < 0.05) {
        this.sizeMultiplier = this.targetSizeMultiplier;
      } else {
        this.sizeMultiplier += diff * sizeChangeSpeed;
      }
    }

    // Horizontal movement with speed multiplier
    this.velocityX = 0;
    if (input.left) {
      this.velocityX = -MOVE_SPEED * this.speedMultiplier;
      this.facingRight = false;
    }
    if (input.right) {
      this.velocityX = MOVE_SPEED * this.speedMultiplier;
      this.facingRight = true;
    }

    // Jump (regular and double jump)
    if (input.jump && !this.jumpPressed) {
      if (this.isOnGround) {
        this.velocityY = JUMP_FORCE * this.jumpMultiplier;
        this.isOnGround = false;
        this.doubleJumpUsed = false;
        this.audioManager.playSound('jump');
      } else if (this.hasDoubleJump && !this.doubleJumpUsed) {
        this.velocityY = JUMP_FORCE * this.jumpMultiplier;
        this.doubleJumpUsed = true;
        this.audioManager.playSound('jump');
      }
    }
    this.jumpPressed = input.jump;
    
    // Reset double jump when landing
    if (this.isOnGround) {
      this.doubleJumpUsed = false;
    }

    // Apply gravity
    this.velocityY += GRAVITY;
    if (this.velocityY > MAX_FALL_SPEED) {
      this.velocityY = MAX_FALL_SPEED;
    }

    // Update position
    this.x += this.velocityX;
    this.y += this.velocityY;

    // Falling sound detection
    const FALL_THRESHOLD = 3; // Start playing sound when falling faster than this
    const isCurrentlyFalling = !this.isOnGround && this.velocityY > FALL_THRESHOLD;
    
    if (isCurrentlyFalling && !this.isFalling) {
      // Started falling
      this.isFalling = true;
      this.audioManager.playFallingSound();
    } else if (!isCurrentlyFalling && this.isFalling) {
      // Stopped falling (landed or going up)
      this.isFalling = false;
      this.audioManager.stopFallingSound();
    }

    // Death check (fell off screen)
    if (this.y > GAME_HEIGHT && !this.isDead) {
      // Stop falling sound
      this.audioManager.stopFallingSound();
      this.isFalling = false;
      
      if (this.preventFallDeath) {
        // Easy mode: Respawn instead of dying
        if (this.fallRespawnCallback) {
          this.fallRespawnCallback();
        }
      } else {
        // Normal mode: Die from falling
        this.isDead = true;
        this.audioManager.playSound('death');
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D, cameraX: number) {
    if (this.playerImage.complete) {
      ctx.save();
      
      // Calculate scaled dimensions
      const scaledWidth = this.width * this.sizeMultiplier;
      const scaledHeight = this.height * this.sizeMultiplier;
      
      // Adjust position to keep player centered when scaling
      const offsetX = (scaledWidth - this.width) / 2;
      const offsetY = (scaledHeight - this.height);
      
      // Draw invincibility glow effect
      if (this.hasInvincibility) {
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#fbbf24';
      }
      
      // Draw giant glow effect
      if (this.sizeMultiplier > 1.1) {
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#ef4444';
      }
      
      if (!this.facingRight) {
        // Flip horizontally if facing left
        ctx.translate((this.x - cameraX - offsetX) + scaledWidth, this.y - offsetY);
        ctx.scale(-1, 1);
        ctx.drawImage(this.playerImage, 0, 0, scaledWidth, scaledHeight);
      } else {
        ctx.drawImage(this.playerImage, this.x - cameraX - offsetX, this.y - offsetY, scaledWidth, scaledHeight);
      }
      
      // Draw power-up indicators
      this.drawPowerUpIndicators(ctx, cameraX);
      
      ctx.restore();
    }
  }
  
  private drawPowerUpIndicators(ctx: CanvasRenderingContext2D, cameraX: number) {
    const indicatorY = this.y - 15 - (this.sizeMultiplier > 1 ? (this.sizeMultiplier - 1) * 20 : 0);
    let indicatorX = this.x - cameraX;
    
    ctx.font = '16px Arial';
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    
    if (this.hasDoubleJump) {
      ctx.strokeText('↑↑', indicatorX, indicatorY);
      ctx.fillText('↑↑', indicatorX, indicatorY);
      indicatorX += 20;
    }
    
    if (this.speedMultiplier > 1) {
      ctx.strokeText('⚡', indicatorX, indicatorY);
      ctx.fillText('⚡', indicatorX, indicatorY);
      indicatorX += 20;
    }
    
    if (this.jumpMultiplier > 1) {
      ctx.strokeText('↑', indicatorX, indicatorY);
      ctx.fillText('↑', indicatorX, indicatorY);
      indicatorX += 20;
    }
    
    if (this.sizeMultiplier > 1.1) {
      ctx.strokeText('●', indicatorX, indicatorY);
      ctx.fillText('●', indicatorX, indicatorY);
    }
  }

  activatePowerUp(type: PowerUpType) {
    const duration = 10000; // 10 seconds
    
    switch (type) {
      case PowerUpType.SPEED_BOOST:
        this.speedMultiplier = 1.5;
        this.powerUpTimers.set(type, Date.now() + duration);
        break;
      case PowerUpType.DOUBLE_JUMP:
        this.hasDoubleJump = true;
        this.powerUpTimers.set(type, Date.now() + duration);
        break;
      case PowerUpType.INVINCIBILITY:
        this.hasInvincibility = true;
        this.powerUpTimers.set(type, Date.now() + duration);
        break;
      case PowerUpType.SUPER_JUMP:
        this.jumpMultiplier = 1.5;
        this.powerUpTimers.set(type, Date.now() + duration);
        break;
      case PowerUpType.GIANT:
      case 'giant': // Also handle string directly
        this.targetSizeMultiplier = 2; // 2x size (animation will handle the growth)
        this.powerUpTimers.set(PowerUpType.GIANT, Date.now() + duration);
        break;
    }
  }
  
  isGiant(): boolean {
    return this.sizeMultiplier > 1.5;
  }
  
  shrinkToNormal() {
    // Remove giant power-up
    this.powerUpTimers.delete(PowerUpType.GIANT);
    this.targetSizeMultiplier = 1;
  }
  
  private updatePowerUpTimers() {
    const now = Date.now();
    
    this.powerUpTimers.forEach((expiry, type) => {
      if (now >= expiry) {
        this.deactivatePowerUp(type);
        this.powerUpTimers.delete(type);
      }
    });
  }
  
  private deactivatePowerUp(type: PowerUpType) {
    switch (type) {
      case PowerUpType.SPEED_BOOST:
        this.speedMultiplier = 1;
        break;
      case PowerUpType.DOUBLE_JUMP:
        this.hasDoubleJump = false;
        break;
      case PowerUpType.INVINCIBILITY:
        this.hasInvincibility = false;
        break;
      case PowerUpType.SUPER_JUMP:
        this.jumpMultiplier = 1;
        break;
      case PowerUpType.GIANT:
        this.targetSizeMultiplier = 1; // Return to normal size
        break;
    }
  }

  reset(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.velocityX = 0;
    this.velocityY = 0;
    this.isDead = false;
    this.isOnGround = false;
    
    // Stop falling sound
    this.audioManager.stopFallingSound();
    this.isFalling = false;
    
    // Reset power-ups
    this.hasDoubleJump = false;
    this.hasInvincibility = false;
    this.speedMultiplier = 1;
    this.jumpMultiplier = 1;
    this.sizeMultiplier = 1;
    this.targetSizeMultiplier = 1;
    this.doubleJumpUsed = false;
    this.powerUpTimers.clear();
  }
  
  getSizeMultiplier(): number {
    return this.sizeMultiplier;
  }
}

