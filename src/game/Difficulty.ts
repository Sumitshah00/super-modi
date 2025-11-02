export enum Difficulty {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard'
}

export interface DifficultySettings {
  maxLives: number;
  respawnAtDeathLocation: boolean;
  restartFromLevel1OnDeath: boolean;
  enemyMultiplier: number; // 0.5 = half enemies, 1 = normal, 1.5 = more enemies
}

export const DIFFICULTY_CONFIG: Record<Difficulty, DifficultySettings> = {
  [Difficulty.EASY]: {
    maxLives: 5,
    respawnAtDeathLocation: true,
    restartFromLevel1OnDeath: false,
    enemyMultiplier: 0.5 // 50% of enemies
  },
  [Difficulty.MEDIUM]: {
    maxLives: 3,
    respawnAtDeathLocation: false,
    restartFromLevel1OnDeath: false,
    enemyMultiplier: 1.0 // 100% of enemies (normal)
  },
  [Difficulty.HARD]: {
    maxLives: 1,
    respawnAtDeathLocation: false,
    restartFromLevel1OnDeath: true,
    enemyMultiplier: 1.0 // 100% of enemies
  }
};
