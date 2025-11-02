import { ENEMY_WIDTH, ENEMY_HEIGHT } from "./constants";
import enemy1Sprite from "../assets/sprites/enemy1.png";
import enemy2Sprite from "../assets/sprites/enemy2.png";
import enemy3Sprite from "../assets/sprites/enemy11.png";
import enemy4Sprite from "../assets/sprites/enemy22.png";

export class Enemy {
  public x: number;
  public y: number;
  public width: number = ENEMY_WIDTH;
  public height: number = ENEMY_HEIGHT;
  public isDead: boolean = false;
  public type: number;

  private enemyImage: HTMLImageElement;
  private speed: number;
  private direction: number = 1;
  private patrolDistance: number;
  private startX: number;
  private startY: number;
  
  // Jump behavior for type 5
  private jumpTimer: number = 0;
  private jumpInterval: number = 120; // Jump every 2 seconds (at 60fps)
  private velocityY: number = 0;
  private isJumping: boolean = false;

  constructor(x: number, y: number, type: number = 1) {
    this.x = x;
    this.y = y;
    this.startX = x;
    this.startY = y;
    this.type = type;
    
    this.enemyImage = new Image();
    
    // Enemy Type 1: Basic Slow
    if (type === 1) {
      this.enemyImage.src = enemy1Sprite;
      this.speed = 1;
      this.patrolDistance = 100;
    } 
    // Enemy Type 2: Medium Speed
    else if (type === 2) {
      this.enemyImage.src = enemy2Sprite;
      this.speed = 1.5;
      this.patrolDistance = 150;
    }
    // Enemy Type 3: Fast Patrol
    else if (type === 3) {
      this.enemyImage.src = enemy3Sprite;
      this.speed = 2.5;
      this.patrolDistance = 200;
    }
    // Enemy Type 4: Short Quick Dash
    else if (type === 4) {
      this.enemyImage.src = enemy4Sprite;
      this.speed = 3;
      this.patrolDistance = 80; // Short but fast
    }
    // Enemy Type 5: Jumping Enemy
    else {
      this.enemyImage.src = enemy1Sprite; // Reuse sprite with different behavior
      this.speed = 1.2;
      this.patrolDistance = 120;
      this.jumpInterval = 90; // Jump more frequently
    }
  }

  update() {
    if (this.isDead) return;

    // Patrol movement
    this.x += this.speed * this.direction;

    // Turn around at patrol boundaries
    if (Math.abs(this.x - this.startX) > this.patrolDistance) {
      this.direction *= -1;
    }

    // Type 5: Jumping behavior
    if (this.type === 5) {
      this.jumpTimer++;
      
      if (this.isJumping) {
        // Apply gravity
        this.velocityY += 0.5;
        this.y += this.velocityY;
        
        // Land back on ground
        if (this.y >= this.startY) {
          this.y = this.startY;
          this.velocityY = 0;
          this.isJumping = false;
        }
      } else if (this.jumpTimer >= this.jumpInterval) {
        // Start jump
        this.velocityY = -8; // Jump force
        this.isJumping = true;
        this.jumpTimer = 0;
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D, cameraX: number) {
    if (this.isDead) return;
    
    if (this.enemyImage.complete) {
      ctx.save();
      
      // Add glow effects based on enemy type
      if (this.type === 3) {
        // Fast enemy - red glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ff0000';
      } else if (this.type === 4) {
        // Quick dash enemy - purple glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#8b00ff';
      } else if (this.type === 5) {
        // Jumping enemy - green glow when in air
        if (this.isJumping) {
          ctx.shadowBlur = 15;
          ctx.shadowColor = '#00ff00';
        }
      }
      
      if (this.direction < 0) {
        // Flip horizontally if moving left
        ctx.translate((this.x - cameraX) + this.width, this.y);
        ctx.scale(-1, 1);
        ctx.drawImage(this.enemyImage, 0, 0, this.width, this.height);
      } else {
        ctx.drawImage(this.enemyImage, this.x - cameraX, this.y, this.width, this.height);
      }
      ctx.restore();
    }
  }

  checkCollision(playerX: number, playerY: number, playerWidth: number, playerHeight: number): boolean {
    return (
      playerX < this.x + this.width &&
      playerX + playerWidth > this.x &&
      playerY < this.y + this.height &&
      playerY + playerHeight > this.y
    );
  }
}
