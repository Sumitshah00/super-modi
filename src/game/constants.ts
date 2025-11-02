export const GAME_WIDTH = 1300;
export const GAME_HEIGHT = 600;
export const GRAVITY = 0.6;
export const JUMP_FORCE = -12;
export const MOVE_SPEED = 4;
export const MAX_FALL_SPEED = 10;

export const PLAYER_WIDTH = 48;
export const PLAYER_HEIGHT = 48;
export const ENEMY_WIDTH = 48;
export const ENEMY_HEIGHT = 48;
export const COIN_WIDTH = 32;
export const COIN_HEIGHT = 32;
export const TILE_SIZE = 64;

export enum GameState {
  START = "START",
  DIFFICULTY_SELECT = "DIFFICULTY_SELECT",
  PLAYING = "PLAYING",
  PAUSED = "PAUSED",
  GAME_OVER = "GAME_OVER",
  LEVEL_COMPLETE = "LEVEL_COMPLETE",
}

export const ANIMATION_SPEED = 8; // Frames per animation cycle
