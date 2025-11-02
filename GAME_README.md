# Super Modi - Browser Platformer Game

A full-featured browser-based platformer game inspired by Super Mario, built with React, TypeScript, and HTML5 Canvas.

## 🎮 Features

### Gameplay
- **Player Character**: Smooth animations for idle, running, and jumping
- **Physics**: Realistic gravity and jump mechanics
- **Enemies**: Multiple enemy types with patrol AI
- **Collectibles**: Gold coins to collect for points
- **3 Unique Levels**: Progressive difficulty with different themes
- **Score System**: Earn points by collecting coins and defeating enemies

### Technical Features
- **100% Browser-Based**: No external game engines (Phaser, Unity, etc.)
- **HTML5 Canvas Rendering**: Smooth 60 FPS gameplay
- **Modular Architecture**: Clean, maintainable ES6+ classes
- **Sprite-Based Animation**: Frame-by-frame custom sprites
- **Parallax Scrolling**: Dynamic camera following player
- **Collision Detection**: Platform and entity collision system
- **State Management**: Start, Playing, Paused, Game Over, Level Complete

## 🎨 Assets

All game assets are custom-generated and located in:
- **Sprites**: `src/assets/sprites/`
  - `player.png` - Player character sprite sheet
  - `enemy1.png` - Ground enemy sprite sheet
  - `enemy2.png` - Flying enemy sprite sheet
  - `coin.png` - Collectible coin animation
  - `platform.png` - Platform tile
- **Backgrounds**: `src/assets/backgrounds/`
  - `level1.png` - Sunny grasslands
  - `level2.png` - Sunset mountains
  - `level3.png` - Nighttime castle
- **UI**: `src/assets/`
  - `logo.png` - Game logo

## 🎯 Controls

| Key | Action |
|-----|--------|
| ← → | Move left/right |
| Space | Jump |
| Esc | Pause game |

## 🏗️ Architecture

### Core Game Classes

```
src/game/
├── Game.ts          # Main game loop and state management
├── Player.ts        # Player character logic
├── Enemy.ts         # Enemy entities
├── Coin.ts          # Collectible items
├── Level.ts         # Level data and rendering
├── Sprite.ts        # Sprite animation system
├── Input.ts         # Keyboard input handler
├── constants.ts     # Game configuration
└── levels/          # Level JSON data
    ├── level1.json
    ├── level2.json
    └── level3.json
```

### React Components

```
src/components/
├── GameCanvas.tsx           # Main game container
├── StartScreen.tsx          # Start menu
├── PauseScreen.tsx          # Pause overlay
├── GameOverScreen.tsx       # Game over screen
├── LevelCompleteScreen.tsx  # Level complete screen
└── GameUI.tsx              # In-game HUD (score, level)
```

## 🎮 Game Loop

The game runs on a `requestAnimationFrame` loop at ~60 FPS:

1. **Update Phase**
   - Process player input
   - Apply physics (gravity, velocity)
   - Update sprite animations
   - Check collisions (platforms, enemies, coins)
   - Update camera position
   - Check win/lose conditions

2. **Draw Phase**
   - Clear canvas
   - Draw parallax background
   - Draw platforms
   - Draw collectibles
   - Draw enemies
   - Draw player

## 🎨 Design System

The game uses a vibrant retro gaming color palette:

- **Primary**: Bright blue (`hsl(210 90% 50%)`)
- **Secondary**: Warm orange (`hsl(25 95% 55%)`)
- **Accent**: Golden yellow (`hsl(45 100% 55%)`)
- **Success**: Green (`hsl(140 70% 50%)`)
- **Danger**: Red (`hsl(0 85% 60%)`)

All colors are defined as HSL values in `src/index.css` for easy theming.

## 🚀 How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Open browser to `http://localhost:8080`

## 🎯 Game Mechanics

### Player
- **Movement Speed**: 4 pixels/frame
- **Jump Force**: -12 (upward velocity)
- **Gravity**: 0.6 pixels/frame²
- **Size**: 48x48 pixels

### Enemies
- **Type 1** (Ground): Patrol 100px radius, speed 1
- **Type 2** (Flying): Patrol 150px radius, speed 1.5
- Defeated by jumping on top
- Worth 100 points each

### Coins
- Worth 50 points each
- Animated rotation (8 frames)
- Level complete when all collected

### Levels
- **Level 1**: Tutorial - Easy platforming
- **Level 2**: Intermediate - More gaps and enemies
- **Level 3**: Advanced - Complex layout, many enemies

## 🛠️ Customization

### Adding New Levels

Create a new JSON file in `src/game/levels/`:

```json
{
  "width": 3200,
  "playerStart": { "x": 100, "y": 300 },
  "platforms": [
    { "x": 0, "y": 500, "width": 800, "height": 100 }
  ],
  "enemies": [
    { "x": 400, "y": 452, "type": 1 }
  ],
  "coins": [
    { "x": 200, "y": 450 }
  ]
}
```

Import and add to `levels` array in `Game.ts`.

### Adjusting Physics

Edit values in `src/game/constants.ts`:
- `GRAVITY` - Fall speed
- `JUMP_FORCE` - Jump height
- `MOVE_SPEED` - Horizontal speed
- `MAX_FALL_SPEED` - Terminal velocity

## 📝 Browser Compatibility

Tested and optimized for:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## 🎓 Learning Resources

This project demonstrates:
- Canvas 2D rendering
- Game physics implementation
- Sprite animation systems
- Collision detection algorithms
- State management patterns
- React + Canvas integration
- TypeScript in game development

## 📄 License

Custom game assets generated for this project.
Code structure and game logic original implementation.

## 🎉 Credits

Built with:
- React 18
- TypeScript
- HTML5 Canvas API
- Tailwind CSS
- shadcn/ui components

---

**Have fun playing Super Modi!** 🎮✨
