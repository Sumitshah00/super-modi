# 🎵 Audio Setup Guide

## ✅ What's Been Added

1. **Fullscreen Mode** - Button in top-right corner to enter/exit fullscreen
2. **AudioManager** - Centralized audio management system
3. **Sound Integration** - All game events trigger appropriate sounds:
   - Jump sound when player jumps
   - Coin sound when collecting coins
   - Enemy kill sound when stomping enemies
   - Death sound when player dies
   - Level complete sound when finishing levels
   - Background music loops during gameplay

## 🎮 How to Add Audio Files

### Option 1: Use the Sound Generator (Quick Testing)

1. Open `public/audio/sound-generator.html` in your browser
2. Click each button to preview and download sounds
3. Save the downloaded `.wav` files to `public/audio/`
4. Rename them to `.mp3` or keep as `.wav` (both work)

Required files:
- `jump.mp3` (or `.wav`)
- `coin.mp3`
- `enemy-kill.mp3`
- `death.mp3`
- `level-complete.mp3`
- `background-music.mp3`
- `fall.mp3` ← NEW! (Looping falling sound)
- `start-aud.mp3` ← NEW! (Menu/difficulty selection music)

### Option 2: Download Professional Sounds (Recommended)

#### Free Sound Resources:
1. **[Freesound.org](https://freesound.org)** - Massive library of free sounds
   - Search for "8-bit jump", "coin collect", etc.
   
2. **[OpenGameArt.org](https://opengameart.org)** - Game-specific assets
   - Look for platformer sound packs
   
3. **[Incompetech.com](https://incompetech.com)** - Royalty-free music
   - Filter by "Video Game" genre
   
4. **[Zapsplat.com](https://zapsplat.com)** - Professional sound effects

#### Download Tips:
- Look for "retro", "8-bit", or "chiptune" styles for authentic game feel
- Keep files small (< 50KB for SFX, < 2MB for music)
- Download in MP3 format when possible

### Option 3: Create Your Own

Use these free tools:
- **[Bfxr](https://www.bfxr.net/)** - Browser-based retro sound generator
- **[ChipTone](https://sfbgames.itch.io/chiptone)** - 8-bit sound designer
- **[LMMS](https://lmms.io/)** - Free music production software
- **[Audacity](https://www.audacityteam.org/)** - Audio editing

## 🎯 Sound Specifications

| Sound | Duration | Description |
|-------|----------|-------------|
| `jump.mp3` | 100-300ms | Short upward "boing" or hop sound |
| `coin.mp3` | 200-400ms | Bright "ding" or chime |
| `enemy-kill.mp3` | 200-500ms | "Pop" or impact sound |
| `death.mp3` | 500-1000ms | Descending tone or sad jingle |
| `level-complete.mp3` | 1-3s | Victory fanfare |
| `background-music.mp3` | 30s-2min | Upbeat, looping game music |
| `fall.mp3` | 1-2s | Wind whoosh/air rush (seamless loop) ← NEW! |
| `start-aud.mp3` | 30s-2min | Menu music (loops during start/difficulty) ← NEW! |

## 🚀 Testing

1. Add at least one sound file to `public/audio/`
2. Run the development server: `npm run dev`
3. Start the game
4. The sounds should play automatically during gameplay

## 🔧 Audio Controls

The AudioManager supports:
- **Music volume control** - Adjustable background music volume
- **SFX volume control** - Adjustable sound effects volume
- **Toggle music on/off** - Mute background music
- **Toggle SFX on/off** - Mute sound effects

These controls can be added to a settings menu if needed.

## ⚠️ Important Notes

1. **Browser Autoplay Policy**: Background music may not play until user interacts with the page (clicks start button). This is a browser security feature.

2. **File Format**: MP3 is recommended for best compatibility, but WAV files also work.

3. **File Names**: Must match exactly:
   - `background-music.mp3`
   - `jump.mp3`
   - `coin.mp3`
   - `enemy-kill.mp3`
   - `death.mp3`
   - `level-complete.mp3`
   - `fall.mp3` ← NEW!
   - `start-aud.mp3` ← NEW!

4. **Missing Files**: If audio files are missing, the game will still work - it just won't play those sounds (errors are logged to console).

## 🎨 Customization

To change volume levels, edit `AudioManager.ts`:

```typescript
private musicVolume: number = 0.3; // Background music (0.0 to 1.0)
private sfxVolume: number = 0.5;   // Sound effects (0.0 to 1.0)
```

## 🐛 Troubleshooting

**Sounds not playing?**
1. Check browser console for errors
2. Verify files are in `public/audio/` folder
3. Check file names match exactly (case-sensitive)
4. Try clicking on the page before starting game
5. Check browser volume/mute settings

**Background music not looping?**
- Ensure the audio file is properly formatted
- Try a different MP3 file

**Sounds cutting off?**
- The AudioManager creates clones for simultaneous sounds
- If issues persist, the sound file may be corrupted

## 📝 Next Steps

1. Add audio files to `public/audio/`
2. Test the game
3. Adjust volumes in `AudioManager.ts` if needed
4. Optionally add UI controls for volume/mute

Enjoy your fully featured game with sound! 🎮✨
