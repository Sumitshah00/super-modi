import { Enemy } from "./Enemy";
import { Coin } from "./Coin";
import { PowerUp, PowerUpType } from "./PowerUp";
import { Flag } from "./Flag";
import { TILE_SIZE, GAME_WIDTH } from "./constants";

export interface LevelData {
  platforms: { x: number; y: number; width: number; height: number }[];
  enemies: { x: number; y: number; type: number }[];
  coins: { x: number; y: number }[];
  powerUps?: { x: number; y: number; type: string }[];
  flag: { x: number; y: number };
  playerStart: { x: number; y: number };
  background: string;
  width: number;
}

export class Level {
  public platforms: { x: number; y: number; width: number; height: number }[];
  public enemies: Enemy[];
  public coins: Coin[];
  public powerUps: PowerUp[];
  public flag: Flag;
  public playerStart: { x: number; y: number };
  public background: HTMLImageElement;
  public width: number;
  public cameraX: number = 0;

  constructor(data: LevelData, enemyMultiplier: number = 1.0) {
    this.platforms = data.platforms;
    
    // Filter enemies based on difficulty (enemyMultiplier)
    const enemiesToSpawn = Math.ceil(data.enemies.length * enemyMultiplier);
    this.enemies = data.enemies
      .slice(0, enemiesToSpawn)
      .map((e) => new Enemy(e.x, e.y, e.type));
    
    this.coins = data.coins.map((c) => new Coin(c.x, c.y));
    this.powerUps = (data.powerUps || []).map((p) => new PowerUp(p.x, p.y, p.type as PowerUpType));
    this.flag = new Flag(data.flag.x, data.flag.y);
    this.playerStart = data.playerStart;
    this.width = data.width;
    
    this.background = new Image();
    this.background.src = data.background;
  }

  update(playerX: number) {
    this.enemies.forEach((enemy) => enemy.update());
    this.coins.forEach((coin) => coin.update());
    this.powerUps.forEach((powerUp) => powerUp.update());
    this.flag.update();

    // Camera follows player
    this.cameraX = Math.max(0, Math.min(playerX - GAME_WIDTH / 2, this.width - GAME_WIDTH));
  }

  draw(ctx: CanvasRenderingContext2D) {
    // Draw looping background with parallax
    if (this.background.complete) {
      const parallaxX = this.cameraX * 0.5;
      const bgWidth = GAME_WIDTH * 1.5;
      
      // Calculate how many times we need to repeat the background
      const repeatCount = Math.ceil(bgWidth / this.background.width) + 1;
      
      // Draw the background multiple times to create a seamless loop
      for (let i = 0; i < repeatCount; i++) {
        const xPos = -parallaxX % bgWidth + (i * this.background.width);
        ctx.drawImage(this.background, xPos, 0, this.background.width, ctx.canvas.height);
      }
    }

    // Draw platforms
    ctx.fillStyle = "#8B4513";
    this.platforms.forEach((platform) => {
      ctx.fillRect(
        platform.x - this.cameraX,
        platform.y,
        platform.width,
        platform.height
      );
      
      // Draw grass on top
      ctx.fillStyle = "#228B22";
      ctx.fillRect(
        platform.x - this.cameraX,
        platform.y,
        platform.width,
        8
      );
      ctx.fillStyle = "#8B4513";
    });

    // Draw coins
    this.coins.forEach((coin) => coin.draw(ctx, this.cameraX));
    
    // Draw power-ups
    this.powerUps.forEach((powerUp) => powerUp.draw(ctx, this.cameraX));
    
    // Draw flag
    this.flag.draw(ctx, this.cameraX);

    // Draw enemies
    this.enemies.forEach((enemy) => enemy.draw(ctx, this.cameraX));
  }

  checkPlatformCollision(
    x: number,
    y: number,
    width: number,
    height: number,
    velocityY: number
  ): boolean {
    for (const platform of this.platforms) {
      if (
        x < platform.x + platform.width &&
        x + width > platform.x &&
        y + height > platform.y &&
        y + height <= platform.y + Math.abs(velocityY) + 5 &&
        velocityY >= 0
      ) {
        return true;
      }
    }
    return false;
  }

  getPlatformY(x: number, y: number, width: number, height: number): number | null {
    for (const platform of this.platforms) {
      if (
        x < platform.x + platform.width &&
        x + width > platform.x &&
        y + height > platform.y &&
        y < platform.y
      ) {
        return platform.y - height;
      }
    }
    return null;
  }

  checkEnemyCollision(playerX: number, playerY: number, playerWidth: number, playerHeight: number): Enemy | null {
    for (const enemy of this.enemies) {
      if (!enemy.isDead && enemy.checkCollision(playerX, playerY, playerWidth, playerHeight)) {
        return enemy;
      }
    }
    return null;
  }

  checkCoinCollision(playerX: number, playerY: number, playerWidth: number, playerHeight: number): Coin | null {
    for (const coin of this.coins) {
      if (coin.checkCollision(playerX, playerY, playerWidth, playerHeight)) {
        coin.collected = true;
        return coin;
      }
    }
    return null;
  }

  isLevelComplete(): boolean {
    // Level is complete when player reaches the flag
    return this.flag.reached;
  }

  checkPowerUpCollision(playerX: number, playerY: number, playerWidth: number, playerHeight: number): PowerUp | null {
    for (const powerUp of this.powerUps) {
      if (powerUp.checkCollision(playerX, playerY, playerWidth, playerHeight)) {
        powerUp.collected = true;
        return powerUp;
      }
    }
    return null;
  }
  
  checkFlagCollision(playerX: number, playerY: number, playerWidth: number, playerHeight: number): boolean {
    if (this.flag.checkCollision(playerX, playerY, playerWidth, playerHeight)) {
      this.flag.reached = true;
      return true;
    }
    return false;
  }

  reset() {
    this.enemies.forEach((enemy) => (enemy.isDead = false));
    this.coins.forEach((coin) => (coin.collected = false));
    this.powerUps.forEach((powerUp) => (powerUp.collected = false));
    this.flag.reached = false;
    this.cameraX = 0;
  }
}
