# 👾 Enemy Types Guide

## ✅ 5 Unique Enemy Types Added!

The game now features **5 different enemy types**, each with unique behaviors, speeds, and visual effects!

## 🎮 Enemy Types Overview

### 🐢 Type 1: Basic Slow Enemy
- **Sprite**: enemy1.png
- **Speed**: 1.0 (slow)
- **Patrol Distance**: 100 pixels
- **Behavior**: Simple back-and-forth patrol
- **Difficulty**: ⭐ Easy
- **Best For**: Beginners learning patterns
- **No special effects**

### 🦎 Type 2: Medium Speed Enemy  
- **Sprite**: enemy2.png
- **Speed**: 1.5 (medium)
- **Patrol Distance**: 150 pixels
- **Behavior**: Standard patrol with moderate speed
- **Difficulty**: ⭐⭐ Medium
- **Best For**: Adding variety to levels
- **No special effects**

### 🔥 Type 3: Fast Patrol Enemy (NEW!)
- **Sprite**: enemy11.png
- **Speed**: 2.5 (fast!)
- **Patrol Distance**: 200 pixels (long range)
- **Behavior**: Fast back-and-forth patrol
- **Difficulty**: ⭐⭐⭐ Hard
- **Visual Effect**: **Red glow** 🔴
- **Best For**: Chase sequences and dodging challenges

### ⚡ Type 4: Quick Dash Enemy (NEW!)
- **Sprite**: enemy22.png
- **Speed**: 3.0 (very fast!)
- **Patrol Distance**: 80 pixels (short but quick)
- **Behavior**: Short, rapid dashes
- **Difficulty**: ⭐⭐⭐⭐ Very Hard
- **Visual Effect**: **Purple glow** 💜
- **Best For**: Reaction time tests and tight spaces

### 🦘 Type 5: Jumping Enemy (NEW!)
- **Sprite**: enemy1.png (reused with unique behavior)
- **Speed**: 1.2 (moderate)
- **Patrol Distance**: 120 pixels
- **Behavior**: **Jumps every 1.5 seconds!**
- **Difficulty**: ⭐⭐⭐ Hard
- **Visual Effect**: **Green glow when airborne** 💚
- **Best For**: Timing challenges and unpredictable movement

## 🎨 Visual Effects

### Glow System
Each advanced enemy type has a distinctive glow:

```typescript
Type 3 (Fast): Red glow (#ff0000)
Type 4 (Dash): Purple glow (#8b00ff)
Type 5 (Jump): Green glow when jumping (#00ff00)
```

### Animation
- All enemies flip horizontally based on movement direction
- Type 5 has jump physics with gravity
- Smooth patrol animations

## 📊 Behavior Details

### Type 3: Fast Patrol
```
Speed: 2.5x faster than basic
Range: 200px patrol area
Pattern: Linear back-and-forth
Threat: High speed requires quick reactions
```

### Type 4: Quick Dash
```
Speed: 3.0x fastest enemy!
Range: 80px short bursts
Pattern: Rapid short movements
Threat: Unpredictable quick movements in tight spaces
```

### Type 5: Jumping
```
Jump Timer: Every 90 frames (~1.5 seconds)
Jump Force: -8 (same as player)
Gravity: 0.5 (realistic physics)
Pattern: Patrol + periodic jumps
Threat: Vertical movement adds complexity
```

## 🎯 Level Distribution

### Level 1 (10 enemies total)
- **Type 1**: 4 enemies (basic)
- **Type 2**: 2 enemies (medium)
- **Type 3**: 2 enemies (fast) ⚡ NEW!
- **Type 4**: 1 enemy (dash) ⚡ NEW!
- **Type 5**: 1 enemy (jump) ⚡ NEW!

### Level 2 (15 enemies total)
- **Type 1**: 2 enemies
- **Type 2**: 3 enemies
- **Type 3**: 4 enemies (fast) ⚡
- **Type 4**: 3 enemies (dash) ⚡
- **Type 5**: 3 enemies (jump) ⚡

### Level 3 (24 enemies total) - HARD!
- **Type 1**: 2 enemies
- **Type 2**: 3 enemies
- **Type 3**: 7 enemies (fast) ⚡
- **Type 4**: 6 enemies (dash) ⚡
- **Type 5**: 6 enemies (jump) ⚡

## 💡 Strategy Tips

### Against Type 3 (Fast Patrol)
- **Watch the red glow** - It's coming fast!
- **Time your jumps** - Don't rush
- **Use platforms** - Jump over them
- **Power-ups help**: Speed boost to outrun, Giant to tank

### Against Type 4 (Quick Dash)
- **Purple glow warning** - Get ready!
- **Short range** - They turn around quickly
- **Wait for turn** - Catch them when changing direction
- **Invincibility** is your friend

### Against Type 5 (Jumping)
- **Green glow = airborne** - They're jumping!
- **Timing is key** - Jump when they land
- **Double jump** helps dodge their aerial attacks
- **Predictable pattern** - Learn the timing

## 🎮 Gameplay Impact

### Easy Difficulty
- 50% fewer enemies = Less of types 3, 4, 5
- Easier to learn patterns
- More forgiving

### Medium Difficulty
- Full enemy count
- All types present
- Balanced challenge

### Hard Difficulty
- Full enemy count
- Level 3 is brutal with advanced enemies!
- Master all enemy patterns to survive

## 🔧 Technical Implementation

### Enemy Class Structure
```typescript
class Enemy {
  type: number (1-5)
  speed: number (1.0 - 3.0)
  patrolDistance: number (80-200px)
  
  // Type 5 specific
  jumpTimer: number
  velocityY: number
  isJumping: boolean
}
```

### Jump Physics (Type 5)
```typescript
// Jump initialization
velocityY = -8 (jump force)
isJumping = true

// Update loop
velocityY += 0.5 (gravity)
y += velocityY

// Landing
if (y >= startY) {
  y = startY
  velocityY = 0
  isJumping = false
}
```

## 📈 Difficulty Progression

```
Level 1: Introduction to all types
        Basic enemies with 1-2 of each new type
        
Level 2: Mixed challenge
        More advanced enemies
        Requires mastery of all patterns
        
Level 3: Expert gauntlet
        Mostly fast/dash/jump enemies
        True test of skill!
```

## 🎯 Enemy Comparison Table

| Type | Speed | Range | Special | Difficulty | Glow |
|------|-------|-------|---------|------------|------|
| 1 | 1.0 | 100px | None | ⭐ | None |
| 2 | 1.5 | 150px | None | ⭐⭐ | None |
| 3 | 2.5 | 200px | Fast | ⭐⭐⭐ | 🔴 Red |
| 4 | 3.0 | 80px | Quick | ⭐⭐⭐⭐ | 💜 Purple |
| 5 | 1.2 | 120px | Jumps | ⭐⭐⭐ | 💚 Green |

## 🚀 Power-Up Synergies

### Best Power-Ups vs Each Type

**vs Type 3 (Fast):**
- Giant - Tank the hit
- Invincibility - Ignore them
- Speed Boost - Match their speed

**vs Type 4 (Dash):**
- Invincibility - Walk through
- Double Jump - Jump over
- Giant - Absorb hit

**vs Type 5 (Jumping):**
- Super Jump - Jump higher
- Speed Boost - Outrun
- Invincibility - Ignore jumps

## 🎉 Benefits

1. **Variety** - 5 unique enemy patterns
2. **Visual Feedback** - Glows identify threats
3. **Scaling Difficulty** - Each level gets harder
4. **Replayability** - Different strategies needed
5. **Mastery Curve** - Learn each enemy type

---

**The game now features 5 distinct enemy types for maximum variety and challenge! 👾✨**
