// sound/music.js - eigene, original komponierte Hintergrundmusik (Ocarina-artig, zweistimmig)
// KEIN Nintendo-Material, sondern eine neue Melodie im Wald-Stil.
window.GAME_MUSIC = {
  bpm: 108,
  melody: [
    [587.33, 1], [659.25, 0.5], [698.46, 0.5], [880.00, 1],
    [783.99, 1], [698.46, 0.5], [659.25, 0.5], [587.33, 1],
    [523.25, 1], [587.33, 0.5], [659.25, 0.5], [698.46, 1],
    [659.25, 1.5], [587.33, 0.5], [523.25, 2],
    [587.33, 1], [659.25, 0.5], [698.46, 0.5], [880.00, 1],
    [1046.50, 1], [880.00, 0.5], [783.99, 0.5], [698.46, 1],
    [659.25, 1], [698.46, 0.5], [783.99, 0.5], [880.00, 1.5], [783.99, 0.5],
    [0, 2]
  ],
  // Bass-Begleitung (eine Oktave tiefer, dezente Grundtoene)
  bass: [
    [146.83, 2], [130.81, 2], [174.61, 2], [146.83, 2],
    [146.83, 2], [164.81, 2], [196.00, 2], [146.83, 2]
  ]
};

// Eigener, original komponierter Sieges-Fanfare (kein geschuetztes Material)
window.VICTORY_SONG = [
  [523.25, 0.4], [659.25, 0.4], [783.99, 0.4], [1046.50, 0.8],
  [880.00, 0.4], [1046.50, 1.2], [0, 0.4],
  [783.99, 0.4], [880.00, 0.4], [1046.50, 0.4], [1318.51, 1.4]
];

window.MusicPlayer = {
  ctx: null, playing: false, timer: null, idx: 0, bassIdx: 0, nextTime: 0,
  start: function () {
    if (this.playing) return;
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.ctx.resume();
    this.playing = true;
    this.idx = 0; this.bassIdx = 0;
    this.nextTime = this.ctx.currentTime + 0.1;
    this.schedule();
  },
  stop: function () {
    this.playing = false;
    if (this.timer) { clearTimeout(this.timer); this.timer = null; }
  },
  toggle: function () { this.playing ? this.stop() : this.start(); },
  playVictory: function () {
    this.stop();
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.ctx.resume();
    let t = this.ctx.currentTime + 0.05;
    const beat = 60 / 132;
    for (const n of window.VICTORY_SONG) {
      const dur = beat * n[1];
      if (n[0] > 0) this.playNote(n[0], t, dur, 0.22, "square");
      t += dur;
    }
  },
  schedule: function () {
    if (!this.playing) return;
    const m = window.GAME_MUSIC;
    const beat = 60 / m.bpm;
    // immer ein Stueck voraus planen, damit nichts stockt
    while (this.nextTime < this.ctx.currentTime + 0.3) {
      const note = m.melody[this.idx];
      const dur = beat * note[1];
      if (note[0] > 0) this.playNote(note[0], this.nextTime, dur, 0.16, "sine");
      const bnote = m.bass[this.bassIdx % m.bass.length];
      const bdur = beat * bnote[1];
      if (bnote[0] > 0) this.playNote(bnote[0], this.nextTime, bdur, 0.07, "triangle");
      this.bassIdx++;
      this.nextTime += dur;
      this.idx = (this.idx + 1) % m.melody.length;
    }
    this.timer = setTimeout(() => this.schedule(), 100);
  },
  playNote: function (freq, t, dur, vol, type) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = type; osc.frequency.value = freq;
    osc2.type = "sine"; osc2.frequency.value = freq * 1.004; // leichte Schwebung wie bei einer Ocarina
    filter.type = "lowpass"; filter.frequency.value = 2400;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + 0.04);
    gain.gain.setValueAtTime(vol, t + dur * 0.7);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(filter); osc2.connect(filter);
    filter.connect(gain); gain.connect(ctx.destination);
    osc.start(t); osc2.start(t);
    osc.stop(t + dur + 0.05); osc2.stop(t + dur + 0.05);
  }
};
