import flagImage from "../assets/sprites/pm.png";

export class Flag {
  public x: number;
  public y: number;
  public width: number = 64;
  public height: number = 64;
  public reached: boolean = false;
  
  private flagImg: HTMLImageElement;
  private frame: number = 0;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    
    this.flagImg = new Image();
    this.flagImg.src = flagImage;
  }

  update() {
    if (this.reached) return;
    
    // Animate flag waving
    this.frame += 0.1;
    if (this.frame >= Math.PI * 2) {
      this.frame = 0;
    }
  }

  draw(ctx: CanvasRenderingContext2D, cameraX: number) {
    if (this.flagImg.complete) {
      ctx.save();
      
      // Flag waving animation
      const wave = Math.sin(this.frame) * 2;
      
      // Draw glow effect
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#ffd700';
      
      // Draw flag
      ctx.drawImage(
        this.flagImg,
        this.x - cameraX + wave,
        this.y,
        this.width,
        this.height
      );
      
      ctx.restore();
    }
  }

  checkCollision(playerX: number, playerY: number, playerWidth: number, playerHeight: number): boolean {
    if (this.reached) return false;
    
    return (
      playerX < this.x + this.width &&
      playerX + playerWidth > this.x &&
      playerY < this.y + this.height &&
      playerY + playerHeight > this.y
    );
  }
}
