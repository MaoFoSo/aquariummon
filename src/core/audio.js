/* ═══════════════════════════════════════════════════ AUDIO (Chiptune) ═══
   Alles wird per Web Audio erzeugt – keine externen Dateien.
   Browser erlauben Ton erst nach einer Nutzergeste → AUDIO.unlock().        */
const AUDIO = {
  ctx: null,
  master: null,
  musicGain: null,
  sfxGain: null,
  lastError: null,
  musicOn: true,
  sfxOn: true,
  volume: 1, // v22: Gesamtlautstärke (0.25 … 1), 1 = bisheriger Pegel
  _timer: null,
  _track: null,
  _step: 0,
  _unlocked: false,
  unlock() {
    if (this._unlocked) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5 * this.volume;
      this.master.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicOn ? 0.22 : 0;
      this.musicGain.connect(this.master);
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxOn ? 0.5 : 0;
      this.sfxGain.connect(this.master);
      // iOS/Safari: Kontext wird erst durch eine abgespielte Pufferquelle
      // innerhalb der Nutzergeste wirklich freigegeben.
      try {
        const b = this.ctx.createBuffer(1, 1, 22050);
        const src = this.ctx.createBufferSource();
        src.buffer = b;
        src.connect(this.ctx.destination);
        src.start ? src.start(0) : src.noteOn && src.noteOn(0);
      } catch (e) {}
      if (this.ctx.state === "suspended") {
        const p = this.ctx.resume();
        if (p && p.catch) p.catch(() => {});
      }
      this._unlocked = true;
      this.lastError = null;
      if (this._track) this.playMusic(this._track, true);
    } catch (e) {
      this.lastError = e && e.message || String(e);
      this._unlocked = true;
    }
  },
  resume() {
    if (!this.ctx) return;
    if (this.ctx.state === "suspended") {
      const p = this.ctx.resume();
      if (p && p.catch) p.catch(e => {
        this.lastError = "resume: " + (e && e.message || e);
      });
    }
  },
  setMusic(on) {
    this.musicOn = on;
    if (this.musicGain) this.musicGain.gain.value = on ? 0.22 : 0;
    if (!on) {
      this.stopMusic();
    } // Stück merken, nur Wiedergabe stoppen
    else {
      if (!this.ctx) this.unlock();
      this.resume();
      if (this._track) this.playMusic(this._track, true);
    }
  },
  setSfx(on) {
    this.sfxOn = on;
    if (this.sfxGain) this.sfxGain.gain.value = on ? 0.5 : 0;
  },
  setVolume(v) {
    v = Number(v);
    if (!(v > 0)) v = 1;
    this.volume = Math.min(1, Math.max(0.25, v));
    if (this.master) this.master.gain.value = 0.5 * this.volume;
  },
  // Einzelner Ton
  tone(freq, dur, type = "square", when = 0, vol = 1, dest = null) {
    if (!this.ctx) return;
    const t0 = this.ctx.currentTime + when + 0.02; // kleiner Vorlauf
    const o = this.ctx.createOscillator(),
      g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.015);
    g.gain.linearRampToValueAtTime(0, t0 + dur);
    o.connect(g);
    g.connect(dest || this.sfxGain || this.ctx.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  },
  // Gleitender Ton (für Sprünge/Fanfaren)
  slide(f1, f2, dur, type = "square", when = 0, vol = 0.8) {
    if (!this.ctx) return;
    const t0 = this.ctx.currentTime + when + 0.02;
    const o = this.ctx.createOscillator(),
      g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f1, t0);
    o.frequency.linearRampToValueAtTime(Math.max(1, f2), t0 + dur);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.015);
    g.gain.linearRampToValueAtTime(0, t0 + dur);
    o.connect(g);
    g.connect(this.sfxGain || this.ctx.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  },
  // Rauschen (Treffer, Wasser, Schritte)
  noise(dur, when = 0, vol = 0.4, filterHz = 1200) {
    if (!this.ctx) return;
    const t0 = this.ctx.currentTime + when + 0.02;
    const n = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, n, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const f = this.ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = filterHz;
    const g = this.ctx.createGain();
    g.gain.value = vol;
    src.connect(f);
    f.connect(g);
    g.connect(this.sfxGain || this.ctx.destination);
    src.start(t0);
  },
  sfx(name) {
    if (!this.sfxOn) return;
    if (!this.ctx) this.unlock();
    if (!this.ctx) return;
    this.resume();
    const S = {
      click: () => this.tone(880, 0.05, "square", 0, 0.5),
      back: () => this.tone(440, 0.07, "square", 0, 0.45),
      step: () => this.noise(0.05, 0, 0.12, 600),
      encounter: () => {
        [0, .09, .18].forEach((d, i) => this.tone([523, 659, 880][i], 0.1, "square", d, 0.6));
        this.noise(0.3, 0.26, 0.25, 2200);
      },
      hit: () => {
        this.noise(0.14, 0, 0.42, 1600);
        this.tone(180, 0.1, "sawtooth", 0, 0.4);
      },
      crit: () => {
        this.noise(0.2, 0, 0.5, 2600);
        this.slide(420, 120, 0.22, "sawtooth", 0, 0.5);
      },
      hurt: () => {
        this.slide(300, 90, 0.2, "square", 0, 0.4);
      },
      faint: () => {
        this.slide(500, 60, 0.5, "triangle", 0, 0.5);
      },
      buff: () => {
        [523, 659, 784].forEach((f, i) => this.tone(f, 0.1, "triangle", i * 0.06, 0.4));
      },
      cast: () => {
        this.slide(200, 700, 0.22, "sine", 0, 0.35);
        this.noise(0.12, 0.18, 0.18, 900);
      },
      reel: () => {
        this.tone(660, 0.05, "square", 0, 0.4);
        this.tone(880, 0.05, "square", 0.06, 0.4);
      },
      catch: () => {
        [659, 784, 988, 1319].forEach((f, i) => this.tone(f, 0.13, "square", i * 0.09, 0.5));
      },
      levelup: () => {
        [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.14, "triangle", i * 0.08, 0.5));
      },
      evolve: () => {
        [392, 494, 587, 784, 988].forEach((f, i) => this.tone(f, 0.18, "triangle", i * 0.11, 0.45));
      },
      win: () => {
        [523, 523, 523, 659, 784].forEach((f, i) => this.tone(f, i === 4 ? 0.4 : 0.12, "square", i * 0.11, 0.5));
      },
      lose: () => {
        [392, 349, 294, 220].forEach((f, i) => this.tone(f, 0.24, "triangle", i * 0.16, 0.45));
      },
      door: () => {
        this.slide(160, 420, 0.16, "square", 0, 0.4);
      },
      heal: () => {
        [659, 784, 1047].forEach((f, i) => this.tone(f, 0.16, "sine", i * 0.1, 0.42));
      },
      deny: () => {
        this.tone(200, 0.14, "square", 0, 0.4);
        this.tone(150, 0.16, "square", 0.13, 0.4);
      },
      bell: () => {
        [1568, 2093, 2637, 2093].forEach((f, i) => this.tone(f, 0.18, "sine", i * 0.07, 0.35));
        this.noise(0.08, 0, 0.08, 7000);
      },
      legend: () => {
        [131, 165, 196, 262].forEach((f, i) => this.tone(f, 0.5, "sawtooth", i * 0.16, 0.4));
        this.noise(0.8, 0.3, 0.3, 500);
      }
    };
    (S[name] || S.click)();
  },
  /* ── Musik: kurze Schleifen aus Bass + Melodie ── */
  playMusic(track, force) {
    this._track = track;
    if (!this.ctx || !this.musicOn) return;
    if (this._timer && !force) return;
    this.resume();
    this.stopMusic();
    const T = MUSIC[track];
    if (!T) return;
    // Mehrteilige Stücke: mel kann ein Array von Abschnitten sein (A/B/C ...)
    const parts = Array.isArray(T.mel[0]) ? T.mel : [T.mel];
    const bass = Array.isArray(T.bass[0]) ? T.bass : [T.bass];
    this._step = 0;
    const stepMs = T.tempo;
    this._timer = setInterval(() => {
      if (!this.ctx || !this.musicOn) return;
      const partLen = parts[0].length;
      const partIdx = Math.floor(this._step / partLen) % parts.length;
      const mel = parts[partIdx],
        bs = bass[partIdx % bass.length];
      const i = this._step % partLen;
      const mn = mel[i],
        bn = bs[i % bs.length];
      if (mn) this.tone(mn, stepMs / 1000 * 0.9, T.wave || "square", 0, 0.5, this.musicGain);
      if (bn) this.tone(bn, stepMs / 1000 * 1.5, "triangle", 0, 0.42, this.musicGain);
      // Begleitstimme: leise Terz auf jedem zweiten Schritt
      if (T.harm && mn && i % 2 === 0) this.tone(mn * 1.26, stepMs / 1000 * 0.5, "triangle", 0.02, 0.16, this.musicGain);
      // Sanftes Schlagwerk
      if (T.perc && i % 4 === 0) this.noise(0.05, 0, 0.05, 400);
      // Glöckchen (v28, Winterklänge)
      if (T.bells && i % 2 === 1) this.noise(0.03, 0, 0.035, 7000);
      if (T.bells && i % 8 === 2) this.tone(2093, 0.12, "sine", 0, 0.12, this.musicGain);
      this._step++;
    }, stepMs);
  },
  stopMusic(hard) {
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = null;
    }
    if (hard) this._track = null;
  }
};
