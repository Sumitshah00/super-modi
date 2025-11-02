import { Player } from "./Player";
import { Level, LevelData } from "./Level";
import { Input } from "./Input";
import { GameState, GAME_WIDTH, GAME_HEIGHT } from "./constants";
import { AudioManager } from "./AudioManager";
import { Difficulty, DIFFICULTY_CONFIG, DifficultySettings } from "./Difficulty";
import level1Data from "./levels/level1.json";
import level2Data from "./levels/level2.json";
import level3Data from "./levels/level3.json";
import level1Bg from "../assets/backgrounds/level1.png";
import level2Bg from "../assets/backgrounds/level2.png";
import level3Bg from "../assets/backgrounds/level3.png";

export class Game {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private player: Player;
  private currentLevel: Level | null = null;
  private input: Input;
  private animationFrameId: number | null = null;
  private gameState: GameState = GameState.START;
  private currentLevelIndex: number = 0;
  private score: number = 0;
  private pausePressed: boolean = false;
  private audioManager: AudioManager;
  
  // Difficulty and lives system
  private difficulty: Difficulty = Difficulty.MEDIUM;
  private difficultySettings: DifficultySettings = DIFFICULTY_CONFIG[Difficulty.MEDIUM];
  private lives: number = 3;
  private maxLives: number = 3;
  private lastDeathPosition: { x: number; y: number } | null = null;

  private levels: LevelData[] = [
    { ...level1Data, background: level1Bg },
    { ...level2Data, background: level2Bg },
    { ...level3Data, background: level3Bg },
  ];

  public onStateChange?: (state: GameState) => void;
  public onScoreChange?: (score: number) => void;
  public onLivesChange?: (lives: number, maxLives: number) => void;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.canvas.width = GAME_WIDTH;
    this.canvas.height = GAME_HEIGHT;
    const context = this.canvas.getContext("2d");
    if (!context) throw new Error("Could not get canvas context");
    this.ctx = context;
    
    this.input = new Input();
    this.player = new Player(100, 300);
    this.audioManager = AudioManager.getInstance();
  }

  setDifficulty(difficulty: Difficulty) {
    this.difficulty = difficulty;
    this.difficultySettings = DIFFICULTY_CONFIG[difficulty];
    this.maxLives = this.difficultySettings.maxLives;
    this.lives = this.maxLives;
    this.onLivesChange?.(this.lives, this.maxLives);
    
    // Set fall protection for Easy mode
    if (difficulty === Difficulty.EASY) {
      this.player.setFallProtection(true, () => this.handleFallRespawn());
    } else {
      this.player.setFallProtection(false);
    }
  }

  start() {
    this.gameState = GameState.PLAYING;
    this.currentLevelIndex = 0;
    this.score = 0;
    this.lives = this.maxLives;
    this.lastDeathPosition = null;
    this.loadLevel(0);
    this.loop();
    this.audioManager.stopStartAudio(); // Stop menu music
    this.audioManager.playBackgroundMusic();
    this.onStateChange?.(this.gameState);
    this.onScoreChange?.(this.score);
    this.onLivesChange?.(this.lives, this.maxLives);
  }

  playStartAudio() {
    this.audioManager.playStartAudio();
  }

  stopStartAudio() {
    this.audioManager.stopStartAudio();
  }

  pause() {
    if (this.gameState === GameState.PLAYING) {
      this.gameState = GameState.PAUSED;
      this.audioManager.pauseBackgroundMusic();
      this.onStateChange?.(this.gameState);
    }
  }

  resume() {
    if (this.gameState === GameState.PAUSED) {
      this.gameState = GameState.PLAYING;
      this.audioManager.resumeBackgroundMusic();
      this.onStateChange?.(this.gameState);
    }
  }

  restart() {
    this.score = 0;
    this.currentLevelIndex = 0;
    this.lives = this.maxLives;
    this.lastDeathPosition = null;
    this.loadLevel(0);
    this.gameState = GameState.PLAYING;
    this.audioManager.playBackgroundMusic();
    this.onStateChange?.(this.gameState);
    this.onScoreChange?.(this.score);
    this.onLivesChange?.(this.lives, this.maxLives);
  }

  nextLevel() {
    this.currentLevelIndex++;
    if (this.currentLevelIndex >= this.levels.length) {
      // Game complete!
      this.gameState = GameState.LEVEL_COMPLETE;
      this.onStateChange?.(this.gameState);
      return;
    }
    this.loadLevel(this.currentLevelIndex);
    this.gameState = GameState.PLAYING;
    this.onStateChange?.(this.gameState);
  }

  private loadLevel(index: number) {
    const levelData = this.levels[index];
    this.currentLevel = new Level(levelData, this.difficultySettings.enemyMultiplier);
    this.player.reset(levelData.playerStart.x, levelData.playerStart.y);
  }

  private loop = () => {
    this.update();
    this.draw();
    this.animationFrameId = requestAnimationFrame(this.loop);
  };

  private update() {
    if (this.gameState !== GameState.PLAYING || !this.currentLevel) return;

    // Check pause
    if (this.input.pause && !this.pausePressed) {
      this.pause();
    }
    this.pausePressed = this.input.pause;

    // Update player
    this.player.update({
      left: this.input.left,
      right: this.input.right,
      jump: this.input.jump
    });

    // Track last safe position when player is on ground (for Easy mode fall protection)
    if (this.player.isOnGround) {
      this.lastDeathPosition = {
        x: this.player.x,
        y: this.player.y
      };
    }

    // Get player's current size for collision detection
    const sizeMultiplier = this.player.getSizeMultiplier();
    const playerWidth = this.player.width * sizeMultiplier;
    const playerHeight = this.player.height * sizeMultiplier;
    const offsetX = (playerWidth - this.player.width) / 2;
    const offsetY = (playerHeight - this.player.height);

    // Platform collision
    if (
      this.currentLevel.checkPlatformCollision(
        this.player.x - offsetX,
        this.player.y - offsetY,
        playerWidth,
        playerHeight,
        this.player.velocityY
      )
    ) {
      const platformY = this.currentLevel.getPlatformY(
        this.player.x - offsetX,
        this.player.y - offsetY,
        playerWidth,
        playerHeight
      );
      if (platformY !== null) {
        this.player.y = platformY + offsetY;
        this.player.velocityY = 0;
        this.player.isOnGround = true;
      }
    } else {
      this.player.isOnGround = false;
    }

    // Enemy collision
    const enemy = this.currentLevel.checkEnemyCollision(
      this.player.x - offsetX,
      this.player.y - offsetY,
      playerWidth,
      playerHeight
    );
    if (enemy) {
      // Check if player jumped on enemy
      if (this.player.velocityY > 0 && this.player.y + playerHeight - offsetY - 10 < enemy.y + enemy.height / 2) {
        enemy.isDead = true;
        this.player.velocityY = -8; // Bounce
        this.score += 100;
        this.audioManager.playSound('enemy-kill');
        this.onScoreChange?.(this.score);
      } else if (this.player.isGiant()) {
        // Player is giant - shrink back to normal and kill enemy
        enemy.isDead = true;
        this.player.shrinkToNormal();
        this.score += 50; // Bonus points for using giant ability
        this.audioManager.playSound('enemy-kill');
        this.onScoreChange?.(this.score);
      } else if (!this.player.hasInvincibility) {
        // Player hit enemy (only if not invincible or giant)
        this.player.isDead = true;
        this.audioManager.playSound('death');
      }
    }

    // Coin collision
    const coin = this.currentLevel.checkCoinCollision(
      this.player.x - offsetX,
      this.player.y - offsetY,
      playerWidth,
      playerHeight
    );
    if (coin) {
      this.score += 50;
      this.audioManager.playSound('coin');
      this.onScoreChange?.(this.score);
    }

    // Power-up collision
    const powerUp = this.currentLevel.checkPowerUpCollision(
      this.player.x - offsetX,
      this.player.y - offsetY,
      playerWidth,
      playerHeight
    );
    if (powerUp) {
      this.player.activatePowerUp(powerUp.type);
      this.score += 100;
      this.audioManager.playSound('coin'); // Use coin sound for power-ups
      this.onScoreChange?.(this.score);
    }

    // Flag collision - level complete!
    const reachedFlag = this.currentLevel.checkFlagCollision(
      this.player.x - offsetX,
      this.player.y - offsetY,
      playerWidth,
      playerHeight
    );
    if (reachedFlag) {
      this.gameState = GameState.LEVEL_COMPLETE;
      this.audioManager.playSound('level-complete');
      this.onStateChange?.(this.gameState);
      return; // Exit immediately - level complete takes priority!
    }

    // Check if player died (only after confirming level is NOT complete)
    if (this.player.isDead) {
      this.handlePlayerDeath();
    }

    // Update level
    this.currentLevel.update(this.player.x);
  }

  private handleFallRespawn() {
    // Easy mode: Respawn from falling (no life lost, just respawn at safe location)
    if (this.lastDeathPosition) {
      // Respawn at last known good position
      this.player.reset(this.lastDeathPosition.x, this.lastDeathPosition.y - 50);
    } else if (this.currentLevel) {
      // No safe position recorded, respawn at level start
      this.player.reset(this.currentLevel.playerStart.x, this.currentLevel.playerStart.y);
    }
  }

  private handlePlayerDeath() {
    // Save death position before losing a life
    this.lastDeathPosition = {
      x: this.player.x,
      y: this.player.y
    };

    // Lose a life
    this.lives--;
    this.onLivesChange?.(this.lives, this.maxLives);

    // Check if player has lives left
    if (this.lives > 0) {
      // Respawn based on difficulty
      if (this.difficultySettings.respawnAtDeathLocation && this.lastDeathPosition) {
        // Easy mode: respawn at death location
        this.player.reset(this.lastDeathPosition.x, this.lastDeathPosition.y - 100);
      } else {
        // Medium/Hard: respawn at level start
        if (this.currentLevel) {
          this.player.reset(this.currentLevel.playerStart.x, this.currentLevel.playerStart.y);
        }
      }
      // Reset level enemies and coins
      this.currentLevel?.reset();
    } else {
      // No lives left
      if (this.difficultySettings.restartFromLevel1OnDeath) {
        // Hard mode: restart from level 1
        this.currentLevelIndex = 0;
        this.lives = this.maxLives;
        this.score = 0;
        this.loadLevel(0);
        this.onLivesChange?.(this.lives, this.maxLives);
        this.onScoreChange?.(this.score);
      } else {
        // Game over
        this.gameState = GameState.GAME_OVER;
        this.audioManager.stopBackgroundMusic();
        this.onStateChange?.(this.gameState);
      }
    }
  }

  private draw() {
    if (!this.currentLevel) return;

    // Clear canvas
    this.ctx.fillStyle = "#87CEEB";
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Draw level
    this.currentLevel.draw(this.ctx);

    // Draw player
    this.player.draw(this.ctx, this.currentLevel.cameraX);
  }

  stop() {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    this.audioManager.stopBackgroundMusic();
    this.audioManager.stopStartAudio();
  }

  getState(): GameState {
    return this.gameState;
  }

  getScore(): number {
    return this.score;
  }

  getCurrentLevel(): number {
    return this.currentLevelIndex + 1;
  }

  getTotalLevels(): number {
    return this.levels.length;
  }

  getInput(): Input {
    return this.input;
  }
}
