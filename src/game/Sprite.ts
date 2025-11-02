export class Sprite {
  private image: HTMLImageElement;
  private frameCount: number;
  private frameWidth: number;
  private frameHeight: number;
  private currentFrame: number = 0;
  private frameTimer: number = 0;
  private animationSpeed: number;
  public loaded: boolean = false;

  constructor(
    imageSrc: string,
    frameCount: number,
    animationSpeed: number = 8
  ) {
    this.image = new Image();
    this.image.src = imageSrc;
    this.image.onload = () => {
      this.loaded = true;
      this.frameWidth = this.image.width / frameCount;
      this.frameHeight = this.image.height;
    };
    this.frameCount = frameCount;
    this.animationSpeed = animationSpeed;
    this.frameWidth = 0;
    this.frameHeight = 0;
  }

  update() {
    this.frameTimer++;
    if (this.frameTimer >= this.animationSpeed) {
      this.frameTimer = 0;
      this.currentFrame = (this.currentFrame + 1) % this.frameCount;
    }
  }

  draw(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, flipX: boolean = false) {
    if (!this.loaded) return;

    ctx.save();
    if (flipX) {
      ctx.scale(-1, 1);
      ctx.drawImage(
        this.image,
        this.currentFrame * this.frameWidth,
        0,
        this.frameWidth,
        this.frameHeight,
        -x - width,
        y,
        width,
        height
      );
    } else {
      ctx.drawImage(
        this.image,
        this.currentFrame * this.frameWidth,
        0,
        this.frameWidth,
        this.frameHeight,
        x,
        y,
        width,
        height
      );
    }
    ctx.restore();
  }

  reset() {
    this.currentFrame = 0;
    this.frameTimer = 0;
  }
}
