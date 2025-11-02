import { COIN_WIDTH, COIN_HEIGHT } from "./constants";
import coinSprite from "../assets/sprites/coin.png";

export class Coin {
  public x: number;
  public y: number;
  public width: number = COIN_WIDTH;
  public height: number = COIN_HEIGHT;
  public collected: boolean = false;

  private coinImage: HTMLImageElement;
  private floatOffset: number = 0;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.coinImage = new Image();
    this.coinImage.src = coinSprite;
  }

  update() {
    if (this.collected) return;
    // Gentle floating animation
    this.floatOffset += 0.05;
    if (this.floatOffset >= Math.PI * 2) {
      this.floatOffset = 0;
    }
  }

  draw(ctx: CanvasRenderingContext2D, cameraX: number) {
    if (this.collected || !this.coinImage.complete) return;
    
    // Add floating animation
    const float = Math.sin(this.floatOffset) * 3;
    
    ctx.save();
    // Add glow effect
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#ffd700';
    
    ctx.drawImage(
      this.coinImage,
      this.x - cameraX,
      this.y + float,
      this.width,
      this.height
    );
    ctx.restore();
  }

  checkCollision(playerX: number, playerY: number, playerWidth: number, playerHeight: number): boolean {
    if (this.collected) return false;
    return (
      playerX < this.x + this.width &&
      playerX + playerWidth > this.x &&
      playerY < this.y + this.height &&
      playerY + playerHeight > this.y
    );
  }
}
