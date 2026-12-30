// Notenfrequenzen
const N = {
  C3: 131,
  D3: 147,
  E3: 165,
  F3: 175,
  G3: 196,
  A3: 220,
  B3: 247,
  C4: 262,
  D4: 294,
  E4: 330,
  F4: 349,
  G4: 392,
  A4: 440,
  B4: 494,
  C5: 523,
  D5: 587,
  E5: 659,
  F5: 698,
  G5: 784,
  A5: 880,
  B5: 988,
  C6: 1047
};
const MUSIC = {
  overworld: {
    tempo: 190,
    wave: "square",
    harm: true,
    perc: true,
    mel: [
    // A – Hauptthema, aufsteigend
    [N.G4, N.B4, N.D5, N.G5, N.E5, N.D5, N.B4, 0, N.C5, N.E5, N.G5, N.E5, N.D5, N.B4, N.G4, 0],
    // A' – Variation mit Vorhalt
    [N.G4, N.B4, N.D5, N.G5, N.F5, N.E5, N.D5, 0, N.C5, N.E5, N.A5, N.G5, N.E5, N.D5, N.C5, 0],
    // B – Gegenmelodie, ruhiger und höher
    [N.E5, 0, N.F5, N.G5, N.A5, 0, N.G5, N.F5, N.E5, 0, N.D5, N.E5, N.G5, 0, N.D5, 0],
    // C – Abschluss, führt zurück zu A
    [N.C5, N.D5, N.E5, N.G5, N.A5, N.G5, N.E5, N.D5, N.B4, N.D5, N.G5, N.D5, N.G4, 0, 0, 0]],
    bass: [[N.G3, 0, N.D3, 0, N.E3, 0, N.B3, 0, N.C3, 0, N.G3, 0, N.D3, 0, N.G3, 0], [N.G3, 0, N.D3, 0, N.B3, 0, N.G3, 0, N.C3, 0, N.A3, 0, N.D3, 0, N.G3, 0], [N.A3, 0, N.F3, 0, N.C3, 0, N.F3, 0, N.A3, 0, N.G3, 0, N.D3, 0, N.G3, 0], [N.C3, 0, N.E3, 0, N.F3, 0, N.D3, 0, N.G3, 0, N.B3, 0, N.G3, 0, 0, 0]]
  },
  city: {
    tempo: 230,
    wave: "triangle",
    mel: [N.C5, N.E5, N.G5, N.E5, N.F5, N.A5, N.F5, N.C5, N.D5, N.F5, N.A5, N.F5, N.E5, N.C5, N.G4, 0],
    bass: [N.C3, 0, N.F3, 0, N.D3, 0, N.G3, 0]
  },
  battle: {
    tempo: 150,
    wave: "square",
    mel: [N.E5, N.E5, N.D5, N.E5, N.G5, 0, N.E5, N.D5, N.C5, N.C5, N.B4, N.C5, N.E5, 0, N.C5, 0],
    bass: [N.A3, N.A3, N.F3, N.F3, N.C3, N.C3, N.G3, N.G3]
  },
  boss: {
    tempo: 135,
    wave: "sawtooth",
    mel: [N.A4, N.C5, N.E5, N.A5, N.G5, N.E5, N.C5, N.E5, N.F5, N.D5, N.B4, N.D5, N.E5, 0, N.A4, 0],
    bass: [N.A3, N.A3, N.F3, N.F3, N.D3, N.D3, N.E3, N.E3]
  },
  legend: {
    tempo: 170,
    wave: "sawtooth",
    mel: [N.D5, N.F5, N.A5, N.D5, N.C5, N.E5, N.G5, N.C5, N.B4, N.D5, N.F5, N.B4, N.A4, N.C5, N.E5, 0],
    bass: [N.D3, N.D3, N.C3, N.C3, N.B3, N.B3, N.A3, N.A3]
  },
  underwater: {
    tempo: 280,
    wave: "sine",
    harm: true,
    mel: [[N.E5, 0, N.G5, 0, N.B5, 0, N.A5, 0, N.G5, 0, N.E5, 0, N.D5, 0, N.E5, 0], [N.C5, 0, N.E5, 0, N.A5, 0, N.G5, 0, N.E5, 0, N.D5, 0, N.B4, 0, 0, 0]],
    bass: [[N.E3, 0, 0, 0, N.C3, 0, 0, 0, N.A3, 0, 0, 0, N.B3, 0, 0, 0], [N.A3, 0, 0, 0, N.F3, 0, 0, 0, N.C3, 0, 0, 0, N.E3, 0, 0, 0]]
  },
  title: {
    tempo: 260,
    wave: "triangle",
    mel: [N.C5, 0, N.E5, 0, N.G5, 0, N.E5, 0, N.A4, 0, N.C5, 0, N.E5, 0, 0, 0],
    bass: [N.C3, 0, N.A3, 0, N.F3, 0, N.G3, 0]
  },
  // WINTERKLÄNGE (v28): eigene Wintermelodien für Oberwelt und Städte (1.12.–6.1.)
  winter: {
    tempo: 210,
    wave: "triangle",
    harm: true,
    bells: true,
    mel: [[N.E5, 0, N.G5, N.E5, N.D5, N.C5, N.D5, 0, N.E5, N.G5, N.A5, N.G5, N.E5, 0, N.D5, 0], [N.C5, 0, N.E5, N.G5, N.A5, 0, N.G5, N.E5, N.F5, N.E5, N.D5, N.C5, N.D5, 0, 0, 0], [N.A4, N.C5, N.E5, N.A5, N.G5, N.E5, N.D5, N.C5, N.D5, N.E5, N.G5, N.E5, N.C5, 0, 0, 0]],
    bass: [[N.C3, 0, N.G3, 0, N.A3, 0, N.E3, 0, N.F3, 0, N.C3, 0, N.G3, 0, N.G3, 0], [N.A3, 0, N.E3, 0, N.F3, 0, N.C3, 0, N.D3, 0, N.A3, 0, N.G3, 0, N.G3, 0], [N.A3, 0, N.E3, 0, N.C3, 0, N.G3, 0, N.F3, 0, N.G3, 0, N.C3, 0, 0, 0]]
  },
  wintercity: {
    tempo: 240,
    wave: "triangle",
    bells: true,
    mel: [N.G5, N.E5, N.C5, N.E5, N.G5, 0, N.A5, N.G5, N.F5, N.D5, N.B4, N.D5, N.C5, 0, 0, 0],
    bass: [N.C3, 0, N.A3, 0, N.F3, 0, N.G3, 0]
  },
  victory: {
    tempo: 180,
    wave: "square",
    mel: [N.C5, N.E5, N.G5, N.C6, N.G5, N.C6, 0, 0],
    bass: [N.C3, N.E3, N.G3, N.C4]
  }
};

const isWinterMusic = d => { d = d || new Date(); return d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6); };
