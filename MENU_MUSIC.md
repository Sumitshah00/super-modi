# 🎵 Menu Music System

## ✅ Menu Music Implemented!

A looping music track plays during the Start screen and Difficulty selection screen!

## 🎮 How It Works

### Music Flow
```
Start Screen
  ↓ (Click "Start Game")
  ↓ START-AUD.MP3 BEGINS LOOPING 🎵
  ↓
Difficulty Selection Screen
  ↓ (Music continues looping)
  ↓ (Select difficulty)
  ↓ STOP START-AUD.MP3
  ↓ START BACKGROUND-MUSIC.MP3
  ↓
Playing Game
```

### Automatic Playback
- **Starts when**: User clicks "Start Game" button
- **Loops continuously**: Through difficulty selection
- **Stops when**: User selects a difficulty
- **Replaced by**: Background music during gameplay
- **Volume**: Same as background music (30%)

## 🔊 Audio File Requirements

### File Details
- **Location**: `/public/audio/start-aud.mp3`
- **Format**: MP3 or WAV
- **Fallback**: System tries MP3 first, then WAV
- **Type**: Looping menu music

### Recommended Audio Specs
- **Duration**: 30 seconds to 2 minutes
- **Volume**: Medium (will match background music volume)
- **Style**: Upbeat menu theme, lighter than gameplay music
- **Quality**: 128kbps or higher
- **Loop**: Should loop seamlessly

## 🎯 Trigger Points

### When Music Starts
```typescript
User clicks "Start Game"
  ↓
GameState changes to DIFFICULTY_SELECT
  ↓
playStartAudio() called
  ↓
start-aud.mp3 begins looping
```

### When Music Stops
```typescript
User selects difficulty (Easy/Medium/Hard)
  ↓
start() method called
  ↓
stopStartAudio() called
  ↓
start-aud.mp3 stops
  ↓
background-music.mp3 starts
```

### Additional Stop Conditions
- Return to main menu (any screen)
- Game.stop() called
- Window closed

## 🎨 Implementation Details

### AudioManager Methods
```typescript
// New property
private startAudioInstance: HTMLAudioElement | null = null;

// Play menu music
playStartAudio() {
  // Plays looping start-aud.mp3
  startAudioInstance.loop = true;
  startAudioInstance.volume = musicVolume; // Same as bg music
}

// Stop menu music
stopStartAudio() {
  // Stops and cleans up
  startAudioInstance.pause();
  startAudioInstance.currentTime = 0;
}
```

### Game Class Integration
```typescript
playStartAudio() {
  audioManager.playStartAudio();
}

stopStartAudio() {
  audioManager.stopStartAudio();
}

start() {
  // When gameplay starts
  audioManager.stopStartAudio(); // Stop menu music
  audioManager.playBackgroundMusic(); // Start game music
}
```

### GameCanvas Component
```typescript
handleStart = () => {
  setGameState(DIFFICULTY_SELECT);
  gameRef.current?.playStartAudio(); // Start menu music
};

handleDifficultySelect = (difficulty) => {
  gameRef.current?.setDifficulty(difficulty);
  gameRef.current?.start(); // Stops menu music, starts game
};

handleMainMenu = () => {
  gameRef.current?.stopStartAudio(); // Cleanup
  setGameState(START);
};
```

## 🎵 Music Transition Example

### Complete Flow
```
1. User on Start Screen (no music)
2. Click "Start Game" → start-aud.mp3 plays
3. Difficulty screen appears → music continues
4. User reads options → music loops
5. Click "Easy" → start-aud.mp3 stops
6. Game starts → background-music.mp3 starts
7. Seamless transition!
```

## 📊 Volume Levels

```
Menu Music (start-aud.mp3): 30% (0.3)
  ↓ Matches background music volume
  
Background Music: 30% (0.3)
  ↓ Same volume for consistency
  
SFX: 50% (0.5)
  ↓ Slightly louder for clarity
```

## 🎯 User Experience

### Audio Atmosphere
- **Welcoming**: Menu music sets the tone
- **Consistent**: Same volume as game music
- **Non-intrusive**: Loops smoothly without jarring
- **Thematic**: Prepares player for gameplay

### Smooth Transitions
- No audio gap between screens
- Clean stop when difficulty selected
- Immediate switch to gameplay music
- No overlapping tracks

## 🔧 Technical Specs

### Performance
- **Memory**: ~1-2MB for menu music file
- **CPU Impact**: Minimal (single audio instance)
- **Cloning**: Fresh instance on each play
- **Cleanup**: Automatic stop and reset

### Browser Compatibility
- Works in all modern browsers
- Requires user interaction (click to start)
- Autoplay policy compliant
- Graceful fallback if file missing

## 📁 File Setup

### Step 1: Create/Download Audio File
1. Find or create menu music
2. Make it 30s-2min long
3. Ensure seamless loop
4. Export as MP3

### Step 2: Add to Project
```bash
# Place file here:
/public/audio/start-aud.mp3

# Or use WAV:
/public/audio/start-aud.wav
```

### Step 3: Test
1. Start game
2. Click "Start Game" button
3. Hear menu music playing!
4. Select difficulty
5. Music switches to gameplay track

## 🎨 Music Style Suggestions

### Good Menu Music
- **Light and upbeat** - Welcomes players
- **Shorter loops** - 30-60 seconds ideal
- **Less intense** - Calmer than gameplay music
- **Thematic** - Matches game aesthetic

### Examples
- Chiptune menu themes
- Soft orchestral pieces
- Ambient electronic music
- Retro arcade lobby music

## 🚀 Audio Flow Summary

```
State: START
  └─ No music

User clicks "Start Game"
  ↓
State: DIFFICULTY_SELECT
  └─ start-aud.mp3 LOOPS 🎵

User selects difficulty
  ↓
State: PLAYING
  └─ background-music.mp3 LOOPS 🎵

Player pauses/resumes
  └─ background-music.mp3 pauses/resumes

Player returns to menu
  ↓
State: START
  └─ All music stopped
```

## ⚠️ Important Notes

### File Missing
If `start-aud.mp3` is not found:
- Console warning displayed
- Game continues normally
- No menu music (silent)
- No errors thrown
- Difficulty selection still works

### Music Toggle
- Menu music respects music on/off setting
- If music disabled, menu music won't play
- Volume control affects menu music
- SFX settings don't affect menu music

### Cleanup
- Automatically stopped on difficulty selection
- Cleaned up when returning to main menu
- No memory leaks
- Proper instance management

## 📊 Expected Usage

```
Typical player journey:
- Hears menu music: 10-30 seconds
- Reads difficulty options
- Selects difficulty
- Music transitions to gameplay

Total menu music exposure: 10-60 seconds per session
```

## 💡 Design Benefits

1. **Professional feel** - Games with menu music feel polished
2. **Mood setting** - Prepares player mentally
3. **Smooth experience** - No awkward silence
4. **Thematic consistency** - Audio throughout entire game
5. **Player engagement** - Audio keeps attention

---

**The game now has a complete audio experience from start to finish! 🎵✨**

**Remember to add `/public/audio/start-aud.mp3` for the full menu music experience!**
