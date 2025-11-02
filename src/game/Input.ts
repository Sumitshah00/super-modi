export class Input {
  private keys: { [key: string]: boolean } = {};
  
  constructor() {
    this.init();
  }

  private init() {
    window.addEventListener("keydown", (e) => {
      this.keys[e.code] = true;
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
        e.preventDefault();
      }
    });

    window.addEventListener("keyup", (e) => {
      this.keys[e.code] = false;
    });
  }

  isPressed(code: string): boolean {
    return this.keys[code] || false;
  }

  get left(): boolean {
    return this.isPressed("ArrowLeft");
  }

  get right(): boolean {
    return this.isPressed("ArrowRight");
  }

  get jump(): boolean {
    return this.isPressed("Space");
  }

  get pause(): boolean {
    return this.isPressed("Escape");
  }

  // Methods for mobile controls
  setLeft(pressed: boolean) {
    this.keys["ArrowLeft"] = pressed;
  }

  setRight(pressed: boolean) {
    this.keys["ArrowRight"] = pressed;
  }

  setJump(pressed: boolean) {
    this.keys["Space"] = pressed;
  }
}
