// Premium Web Audio API synthesizer for the Heritage Platform Audio Manager.
// Generates authentic, real-time procedural soundscapes for every museum chapter.
// Eliminates the need to download large media files, ensuring 60 FPS performance.

class AudioManager {
  constructor() {
    this.ctx = null;
    this.droneNodes = [];
    this.activeRoute = "home";
    this.masterGain = null;
    this.isPlayingDrone = false;
    this.isMuted = true;
  }

  init() {
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioContextClass();
    
    // Master Gain node
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0;
    this.masterGain.connect(this.ctx.destination);
  }

  setMute(isMuted) {
    this.isMuted = isMuted;
    if (!this.ctx) this.init();
    
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    if (isMuted) {
      if (this.masterGain) {
        this.masterGain.gain.linearRampToValueAtTime(0.0, this.ctx.currentTime + 0.5);
      }
    } else {
      if (!this.isPlayingDrone) {
        this.startDrone();
      } else {
        // Update drone frequencies for the active route
        this.setRouteAmbiance(this.activeRoute);
      }
      if (this.masterGain) {
        this.masterGain.gain.linearRampToValueAtTime(0.1, this.ctx.currentTime + 0.8);
      }
    }
  }

  startDrone() {
    if (!this.ctx) return;
    this.isPlayingDrone = true;
    this.setRouteAmbiance(this.activeRoute);
  }

  // Crossfade between route ambiance profiles dynamically
  setRouteAmbiance(route) {
    this.activeRoute = route;
    if (!this.ctx || !this.isPlayingDrone) return;

    const now = this.ctx.currentTime;
    
    // Smoothly fade out previous nodes
    this.droneNodes.forEach((node) => {
      node.gainNode.gain.setValueAtTime(node.gainNode.gain.value, now);
      node.gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
      setTimeout(() => {
        try { node.osc.stop(); } catch(e) {}
      }, 1500);
    });
    this.droneNodes = [];

    // Define pitches & oscillator types based on target route
    let pitches = [];
    let oscType = "triangle";
    let filterFreq = 400;

    switch (route) {
      case "home":
        // Sunrise river drone: warm tambura-like C2 (65.4Hz) and G2 (98Hz)
        pitches = [65.41, 98.0, 130.81, 196.0];
        oscType = "sawtooth";
        filterFreq = 180;
        break;
      case "history":
        // Deep museum: low frequency sub-drones C1 (32.7Hz) & C2 (65.4Hz)
        pitches = [32.7, 49.0, 65.41, 98.0];
        oscType = "triangle";
        filterFreq = 120;
        break;
      case "mythology":
        // Celestial space pad: higher triangle tones C4 (261Hz) and G4 (392Hz)
        pitches = [261.63, 392.0, 523.25, 783.99];
        oscType = "sine";
        filterFreq = 800;
        break;
      case "spirituality":
        // Deep meditative drone: C3 (130.81Hz), E3 (164.81Hz), G3 (196.00Hz)
        pitches = [130.81, 164.81, 196.00];
        oscType = "sine";
        filterFreq = 200;
        break;
      case "aarti":
        // Evening Ganga Aarti: heavy copper drone, bells, conch
        pitches = [110.0, 164.81, 220.0];
        oscType = "sawtooth";
        filterFreq = 220;
        break;
      case "culture":
        // Rhythmic sitar plucks background drone
        pitches = [146.83, 220.0, 293.66];
        oscType = "triangle";
        filterFreq = 300;
        break;
      default:
        // Faint background hum
        pitches = [110.0];
        oscType = "sine";
        filterFreq = 150;
    }

    // Initialize new nodes and fade them in
    pitches.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = oscType;
      osc.frequency.setValueAtTime(freq, now);

      // Phase modulation/vibrato
      const mod = this.ctx.createOscillator();
      const modGain = this.ctx.createGain();
      mod.frequency.setValueAtTime(0.1 + idx * 0.05, now);
      modGain.gain.setValueAtTime(0.8, now);
      mod.connect(modGain);
      modGain.connect(osc.frequency);

      // Filter settings
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(filterFreq, now);
      filter.Q.setValueAtTime(1.5, now);

      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(this.masterGain);

      // Initial gain set to 0 and ramped up
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(idx === 0 ? 0.05 : 0.03, now + 1.2);

      osc.start(now);
      mod.start(now);

      this.droneNodes.push({ osc, mod, gainNode });
    });
  }

  // Play a synthesized temple bell chime (deactivated click feedback)
  playBell() {
    return;
  }

  // Play a synthesized conch shell horn blast
  playConch() {
    if (!this.ctx) this.init();
    if (this.ctx.state === "suspended") this.ctx.resume();

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(125, now);
    osc.frequency.exponentialRampToValueAtTime(145, now + 0.5);
    osc.frequency.linearRampToValueAtTime(110, now + 2.5);
    
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(300, now);
    filter.frequency.exponentialRampToValueAtTime(500, now + 0.5);
    filter.frequency.exponentialRampToValueAtTime(200, now + 2.5);
    filter.Q.setValueAtTime(3.0, now);

    const vib = this.ctx.createOscillator();
    const vibGain = this.ctx.createGain();
    vib.frequency.setValueAtTime(6.0, now);
    vibGain.gain.setValueAtTime(4.0, now);
    vib.connect(vibGain);
    vibGain.connect(osc.frequency);

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.05, now + 0.4);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.isMuted ? this.ctx.destination : this.masterGain);
    
    if (this.isMuted) {
      gain.gain.setValueAtTime(0, now);
    }

    osc.start(now);
    vib.start(now);
    osc.stop(now + 3.0);
    vib.stop(now + 3.0);
  }
}

export const activeAudioEngine = new AudioManager();
export default activeAudioEngine;
