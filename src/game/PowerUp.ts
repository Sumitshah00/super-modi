import giantImage from "../assets/sprites/big1.png";

export enum PowerUpType {
  SPEED_BOOST = 'speed',
  DOUBLE_JUMP = 'double_jump',
  INVINCIBILITY = 'invincibility',
  SUPER_JUMP = 'super_jump',
  GIANT = 'giant'
}

export class PowerUp {
  public x: number;
  public y: number;
  public width: number = 50;
  public height: number = 50;
  public collected: boolean = false;
  public type: PowerUpType;
  
  private frame: number = 0;
  private animationSpeed: number = 0.15;
  private giantImg: HTMLImageElement;

  constructor(x: number, y: number, type: PowerUpType) {
    this.x = x;
    this.y = y;
    this.type = type;
    
    // Load giant image
    this.giantImg = new Image();
    this.giantImg.src = giantImage;
  }

  update() {
    if (this.collected) return;
    
    // Animate
    this.frame += this.animationSpeed;
    if (this.frame >= 8) {
      this.frame = 0;
    }
  }

  draw(ctx: CanvasRenderingContext2D, cameraX: number) {
    if (this.collected) return;

    ctx.save();
    
    // Floating animation
    const float = Math.sin(Date.now() / 300) * 5;
    const drawY = this.y + float;
    const drawX = this.x - cameraX;
    
    // Check if this is a giant power-up and image is loaded
    if (this.type === PowerUpType.GIANT && this.giantImg.complete) {
      // Draw the big1.png image for giant power-up
      ctx.shadowBlur = 15;
      ctx.shadowColor = this.getColor();
      
      ctx.drawImage(this.giantImg, drawX, drawY, this.width, this.height);
    } else {
      // Draw power-up with color based on type (for other power-ups)
      
      // Draw glow effect
      ctx.shadowBlur = 15;
      ctx.shadowColor = this.getColor();
      
      // Draw power-up box
      ctx.fillStyle = this.getColor();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      
      ctx.fillRect(drawX, drawY, this.width, this.height);
      ctx.strokeRect(drawX, drawY, this.width, this.height);
      
      // Draw icon/symbol
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 20px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(this.getSymbol(), drawX + this.width / 2, drawY + this.height / 2);
    }
    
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

  private getColor(): string {
    switch (this.type) {
      case PowerUpType.SPEED_BOOST:
        return '#00d4ff'; // Cyan
      case PowerUpType.DOUBLE_JUMP:
        return '#a855f7'; // Purple
      case PowerUpType.INVINCIBILITY:
        return '#fbbf24'; // Gold
      case PowerUpType.SUPER_JUMP:
        return '#10b981'; // Green
      case PowerUpType.GIANT:
        return '#ef4444'; // Red
      default:
        return '#3b82f6'; // Blue
    }
  }

  private getSymbol(): string {
    switch (this.type) {
      case PowerUpType.SPEED_BOOST:
        return '⚡';
      case PowerUpType.DOUBLE_JUMP:
        return '↑↑';
      case PowerUpType.INVINCIBILITY:
        return '★';
      case PowerUpType.SUPER_JUMP:
        return '↑';
      case PowerUpType.GIANT:
        return '●';
      default:
        return '?';
    }
  }
}
