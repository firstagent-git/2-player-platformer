// sound/music.js - eigene, original komponierte Hintergrundmusik (Ocarina-artig)
// KEIN Salias Lied / kein Nintendo-Material, sondern eine neue Melodie im Wald-Stil.
// Format: [Note, Dauer in Schlaegen] - Note als Frequenzname oder Hz-Zahl
window.GAME_MUSIC = {
  bpm: 112,
  loop: true,
  // [Frequenz in Hz, Dauer in Vierteln]
  notes: [
    [587.33, 1], [659.25, 0.5], [698.46, 0.5], [880.00, 1],   // D5 E5 F5 A5
    [783.99, 1], [698.46, 0.5], [659.25, 0.5], [587.33, 1],   // G5 F5 E5 D5
    [523.25, 1], [587.33, 0.5], [659.25, 0.5], [698.46, 1],   // C5 D5 E5 F5
    [659.25, 1.5], [587.33, 0.5], [523.25, 2],                  // E5 D5 C5
    [587.33, 1], [659.25, 0.5], [698.46, 0.5], [880.00, 1],
    [1046.50, 1], [880.00, 0.5], [783.99, 0.5], [698.46, 1],
    [659.25, 1], [698.46, 0.5], [783.99, 0.5], [880.00, 1.5],
    [783.99, 0.5], [0, 2]
  ]
};

// Einfacher WebAudio-Player (kein Copyright-Material, alles synthetisch)
window.MusicPlayer = {
  ctx: null, playing: false, timer: null, idx: 0,
  start: function () {
    if (this.playing) return;
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.ctx.resume();
    this.playing = true;
    this.idx = 0;
    this.schedule();
  },
  stop: function () {
    this.playing = false;
    if (this.timer) { clearTimeout(this.timer); this.timer = null; }
  },
  toggle: function () { this.playing ? this.stop() : this.start(); },
  schedule: function () {
    if (!this.playing) return;
    const m = window.GAME_MUSIC;
    const note = m.notes[this.idx];
    const dur = (60 / m.bpm) * note[1];
    if (note[0] > 0) this.playNote(note[0], dur);
    this.idx = (this.idx + 1) % m.notes.length;
    this.timer = setTimeout(() => this.schedule(), dur * 1000);
  },
  playNote: function (freq, dur) {
    const ctx = this.ctx;
    const t = ctx.currentTime;
    // Ocarina-aehnlich: Sinus + leichte Schwebung
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = "sine"; osc.frequency.value = freq;
    osc2.type = "sine"; osc2.frequency.value = freq * 1.005;
    filter.type = "lowpass"; filter.frequency.value = 2200;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.18, t + 0.03);
    gain.gain.setValueAtTime(0.18, t + dur * 0.7);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(filter); osc2.connect(filter);
    filter.connect(gain); gain.connect(ctx.destination);
    osc.start(t); osc2.start(t);
    osc.stop(t + dur + 0.05); osc2.stop(t + dur + 0.05);
  }
};
