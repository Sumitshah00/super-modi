export class AudioManager {
  private static instance: AudioManager;
  private backgroundMusic: HTMLAudioElement | null = null;
  private sounds: Map<string, HTMLAudioElement> = new Map();
  private musicVolume: number = 0.3;
  private sfxVolume: number = 0.5;
  private musicEnabled: boolean = true;
  private sfxEnabled: boolean = true;
  private fallingSoundInstance: HTMLAudioElement | null = null;
  private startAudioInstance: HTMLAudioElement | null = null;

  private constructor() {
    this.initializeSounds();
  }

  static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  private initializeSounds() {
    // Try to load background music (try mp3 first, fallback to wav)
    this.backgroundMusic = this.loadAudio('background-music');
    if (this.backgroundMusic) {
      this.backgroundMusic.loop = true;
      this.backgroundMusic.volume = this.musicVolume;
    }

    // Initialize sound effects
    const soundEffects = [
      'jump',
      'coin',
      'enemy-kill',
      'death',
      'level-complete',
      'fall',
      'start-aud'
    ];

    soundEffects.forEach(name => {
      const audio = this.loadAudio(name);
      if (audio) {
        audio.volume = this.sfxVolume;
        this.sounds.set(name, audio);
      }
    });
  }

  private loadAudio(name: string): HTMLAudioElement | null {
    // Try MP3 first, then WAV
    const extensions = ['mp3', 'wav'];
    
    for (const ext of extensions) {
      try {
        const audio = new Audio(`/audio/${name}.${ext}`);
        // Add error handler to prevent console spam
        audio.addEventListener('error', () => {
          console.warn(`Could not load audio: ${name}.${ext}`);
        });
        return audio;
      } catch (error) {
        continue;
      }
    }
    
    console.warn(`Audio file not found: ${name} (tried .mp3 and .wav)`);
    return null;
  }

  playBackgroundMusic() {
    if (this.backgroundMusic && this.musicEnabled) {
      // Reset to beginning and play
      this.backgroundMusic.currentTime = 0;
      this.backgroundMusic.play().catch(err => {
        console.log('Background music autoplay prevented:', err);
      });
    }
  }

  stopBackgroundMusic() {
    if (this.backgroundMusic) {
      this.backgroundMusic.pause();
      this.backgroundMusic.currentTime = 0;
    }
  }

  pauseBackgroundMusic() {
    if (this.backgroundMusic) {
      this.backgroundMusic.pause();
    }
  }

  resumeBackgroundMusic() {
    if (this.backgroundMusic && this.musicEnabled) {
      this.backgroundMusic.play().catch(err => {
        console.log('Background music resume prevented:', err);
      });
    }
  }

  playSound(soundName: string) {
    if (!this.sfxEnabled) return;

    const sound = this.sounds.get(soundName);
    if (sound) {
      // Clone the audio to allow multiple simultaneous plays
      const soundClone = sound.cloneNode() as HTMLAudioElement;
      soundClone.volume = this.sfxVolume;
      soundClone.play().catch(err => {
        console.log(`Sound ${soundName} play prevented:`, err);
      });
    }
  }

  playFallingSound() {
    if (!this.sfxEnabled) return;
    
    // Don't start if already playing
    if (this.fallingSoundInstance && !this.fallingSoundInstance.paused) {
      return;
    }

    const sound = this.sounds.get('fall');
    if (sound) {
      this.fallingSoundInstance = sound.cloneNode() as HTMLAudioElement;
      this.fallingSoundInstance.volume = this.sfxVolume * 0.6; // Slightly quieter
      this.fallingSoundInstance.loop = true;
      this.fallingSoundInstance.play().catch(err => {
        console.log('Fall sound play prevented:', err);
      });
    }
  }

  stopFallingSound() {
    if (this.fallingSoundInstance) {
      this.fallingSoundInstance.pause();
      this.fallingSoundInstance.currentTime = 0;
      this.fallingSoundInstance = null;
    }
  }

  playStartAudio() {
    if (!this.musicEnabled) return;
    
    // Don't start if already playing
    if (this.startAudioInstance && !this.startAudioInstance.paused) {
      return;
    }

    const sound = this.sounds.get('start-aud');
    if (sound) {
      this.startAudioInstance = sound.cloneNode() as HTMLAudioElement;
      this.startAudioInstance.volume = this.musicVolume; // Use music volume like background music
      this.startAudioInstance.loop = true;
      this.startAudioInstance.play().catch(err => {
        console.log('Start audio play prevented:', err);
      });
    }
  }

  stopStartAudio() {
    if (this.startAudioInstance) {
      this.startAudioInstance.pause();
      this.startAudioInstance.currentTime = 0;
      this.startAudioInstance = null;
    }
  }

  setMusicVolume(volume: number) {
    this.musicVolume = Math.max(0, Math.min(1, volume));
    if (this.backgroundMusic) {
      this.backgroundMusic.volume = this.musicVolume;
    }
  }

  setSFXVolume(volume: number) {
    this.sfxVolume = Math.max(0, Math.min(1, volume));
    this.sounds.forEach(sound => {
      sound.volume = this.sfxVolume;
    });
  }

  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    if (!this.musicEnabled) {
      this.stopBackgroundMusic();
    } else {
      this.playBackgroundMusic();
    }
    return this.musicEnabled;
  }

  toggleSFX() {
    this.sfxEnabled = !this.sfxEnabled;
    return this.sfxEnabled;
  }

  isMusicEnabled(): boolean {
    return this.musicEnabled;
  }

  isSFXEnabled(): boolean {
    return this.sfxEnabled;
  }
}
