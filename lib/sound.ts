/**
 * XP-flavoured system sounds, synthesised with Web Audio (the original WAVs
 * are Microsoft's, so nothing is copied). Lazily creates the AudioContext on
 * first use; browsers only allow that after a user gesture, so every call
 * fails silently before one.
 */
export type SoundName = "startup" | "logoff" | "shutdown" | "ding" | "notify" | "click" | "minimize" | "restore";

const VOL_KEY = "pronoxp:volume";
const MUTE_KEY = "pronoxp:muted";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let verb: ConvolverNode | null = null;
const listeners = new Set<() => void>();

function read<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : (JSON.parse(v) as T);
  } catch {
    return fallback;
  }
}

let volume = typeof window === "undefined" ? 0.6 : read(VOL_KEY, 0.6);
let muted = typeof window === "undefined" ? false : read(MUTE_KEY, false);

export function getVolume() {
  return { volume, muted };
}
export function setVolume(v: number) {
  volume = Math.min(1, Math.max(0, v));
  try { localStorage.setItem(VOL_KEY, JSON.stringify(volume)); } catch {}
  if (master) master.gain.value = muted ? 0 : volume;
  listeners.forEach((l) => l());
}
export function setMuted(m: boolean) {
  muted = m;
  try { localStorage.setItem(MUTE_KEY, JSON.stringify(muted)); } catch {}
  if (master) master.gain.value = muted ? 0 : volume;
  listeners.forEach((l) => l());
}
export function subscribeVolume(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function ensure(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : volume;
    master.connect(ctx.destination);
    // Small synthetic room reverb.
    verb = ctx.createConvolver();
    const len = ctx.sampleRate * 1.8;
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
    verb.buffer = buf;
    const wet = ctx.createGain();
    wet.gain.value = 0.28;
    verb.connect(wet).connect(master);
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

function tone(
  c: AudioContext,
  freq: number,
  start: number,
  dur: number,
  { type = "sine", gain = 0.2, attack = 0.01, release = dur, detune = 0, wet = true }: Partial<{ type: OscillatorType; gain: number; attack: number; release: number; detune: number; wet: boolean }> = {},
) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  o.detune.value = detune;
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(gain, start + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, start + attack + release);
  o.connect(g);
  g.connect(master!);
  if (wet && verb) g.connect(verb);
  o.start(start);
  o.stop(start + attack + release + 0.05);
}

const recipes: Record<SoundName, (c: AudioContext, t: number) => void> = {
  // Warm swelling chord + bright arpeggio on top (Eb major, a nod to the era).
  startup: (c, t) => {
    [51, 58, 63, 67].forEach((n, i) => {
      tone(c, hz(n), t + i * 0.06, 3.2, { type: "triangle", gain: 0.07, attack: 0.9, release: 2.6 });
      tone(c, hz(n), t + i * 0.06, 3.2, { type: "sine", gain: 0.06, attack: 0.9, release: 2.6, detune: 7 });
    });
    [75, 79, 82, 87].forEach((n, i) => tone(c, hz(n), t + 0.55 + i * 0.16, 1.6, { gain: 0.07, attack: 0.02, release: 1.6 }));
    tone(c, hz(39), t, 3, { type: "sine", gain: 0.09, attack: 0.6, release: 2.6, wet: false });
  },
  logoff: (c, t) => {
    [82, 79, 75, 70].forEach((n, i) => tone(c, hz(n), t + i * 0.14, 1.1, { gain: 0.08, attack: 0.02, release: 1.1 }));
    [58, 63].forEach((n) => tone(c, hz(n), t, 1.8, { type: "triangle", gain: 0.06, attack: 0.3, release: 1.5 }));
  },
  shutdown: (c, t) => {
    [87, 82, 79, 75, 70].forEach((n, i) => tone(c, hz(n), t + i * 0.22, 1.6, { gain: 0.07, attack: 0.03, release: 1.6 }));
    [51, 58, 63].forEach((n) => tone(c, hz(n), t + 0.2, 2.6, { type: "triangle", gain: 0.06, attack: 0.5, release: 2.2 }));
  },
  // Info / error dialog "ding".
  ding: (c, t) => {
    tone(c, 1318.5, t, 0.9, { gain: 0.14, attack: 0.004, release: 0.9 });
    tone(c, 2637, t, 0.5, { gain: 0.04, attack: 0.004, release: 0.5 });
    tone(c, 987.8, t + 0.005, 0.8, { gain: 0.08, attack: 0.004, release: 0.8 });
  },
  // Tray balloon.
  notify: (c, t) => {
    tone(c, hz(84), t, 0.35, { gain: 0.1, attack: 0.005, release: 0.35 });
    tone(c, hz(91), t + 0.09, 0.5, { gain: 0.1, attack: 0.005, release: 0.5 });
  },
  // Explorer "start navigation" click: short filtered noise tick.
  click: (c, t) => {
    const len = Math.floor(c.sampleRate * 0.03);
    const b = c.createBuffer(1, len, c.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 6);
    const s = c.createBufferSource();
    s.buffer = b;
    const f = c.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = 2600;
    f.Q.value = 1.4;
    const g = c.createGain();
    g.gain.value = 0.5;
    s.connect(f).connect(g).connect(master!);
    s.start(t);
  },
  minimize: (c, t) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.frequency.setValueAtTime(900, t);
    o.frequency.exponentialRampToValueAtTime(260, t + 0.16);
    g.gain.setValueAtTime(0.06, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    o.connect(g).connect(master!);
    o.start(t);
    o.stop(t + 0.2);
  },
  restore: (c, t) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.frequency.setValueAtTime(260, t);
    o.frequency.exponentialRampToValueAtTime(900, t + 0.16);
    g.gain.setValueAtTime(0.06, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    o.connect(g).connect(master!);
    o.start(t);
    o.stop(t + 0.2);
  },
};

/*
 * Optional recorded sounds: drop a file at public/sounds/<name>.mp3 (or .wav),
 * e.g. public/sounds/startup.mp3, and it is played instead of the synthesised
 * version. Missing files fall back silently to the synth.
 */
const samples = new Map<SoundName, Promise<AudioBuffer | null>>();

function loadSample(c: AudioContext, name: SoundName): Promise<AudioBuffer | null> {
  let p = samples.get(name);
  if (!p) {
    p = (async () => {
      for (const ext of ["mp3", "wav"]) {
        try {
          const res = await fetch(`/sounds/${name}.${ext}`);
          if (!res.ok || !(res.headers.get("content-type") ?? "").startsWith("audio")) continue;
          return await c.decodeAudioData(await res.arrayBuffer());
        } catch {}
      }
      return null;
    })();
    samples.set(name, p);
  }
  return p;
}

function playBuffer(c: AudioContext, buf: AudioBuffer) {
  const src = c.createBufferSource();
  src.buffer = buf;
  src.connect(master!);
  src.start();
}

export function play(name: SoundName) {
  if (muted || volume === 0) return;
  try {
    const c = ensure();
    if (!c) return;
    const run = () =>
      loadSample(c, name).then((buf) => {
        if (buf) playBuffer(c, buf);
        else recipes[name](c, c.currentTime + 0.02);
      });
    if (c.state !== "running") c.resume().then(run).catch(() => {});
    else run();
  } catch {}
}

/** Fetch recorded sounds ahead of time (call from a user gesture). */
export function preloadSounds() {
  const c = ensure();
  if (!c) return;
  (["startup", "logoff", "shutdown", "ding", "notify"] as SoundName[]).forEach((n) => loadSample(c, n));
}
