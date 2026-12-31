"use strict";

const fs = require("node:fs");
const sr = 48000, sec = 24, N = sr * sec;
const left = new Float64Array(N), right = new Float64Array(N);
const tau = Math.PI * 2;

// Keep the percussion deterministic so the score can be regenerated.
let seed = 11551;
const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 2147483648 - 1;
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12), sin = (t) => Math.sin(tau * t);

function add(at, dur, pan, cb) {
  let base = Math.round(at * sr), n = Math.min(N - base, Math.floor(sr * dur)), l = Math.sqrt(0.5 - 0.5 * pan), r = Math.sqrt(0.5 + 0.5 * pan);
  for (let i = 0; i < n; i++) {
    let t = i / sr, v = cb(t, t / dur, i) * Math.min(1, (n - i) / 540);
    left[i + base] += v * l;
    right[i + base] += v * r;
  }
}

function tone(at, pitch, dur, vol, pan = 0, attack = 0.011, decay = 3) {
  let f = hz(pitch);
  add(at, dur, pan, (t, z) => vol * Math.min(1, t / attack) * Math.exp(-z * decay) * (sin(f * t + 0.037 * sin(f * 2 * t)) + 0.21 * sin(2.003 * f * t) + 0.06 * sin(f * 3 * t)));
}

function noise(at, dur, vol, pan = 0, low = 0.41, sweep = false) {
  let last = 0;
  add(at, dur, pan, (t, z) => {
    let q = rand();
    last += (q - last) * low;
    return vol * (sweep ? Math.sin(z * Math.PI) ** 2 : Math.exp(-z * 6)) * last;
  });
}

function bell(at, pitch, vol, pan = 0) {
  tone(at, pitch, 0.65, vol, pan, 0.005, 5);
  tone(at, pitch + 12, 0.28, vol * 0.32, pan, 0.003, 6);
  tone(at + 0.105, pitch, 0.47, vol * 0.16, -pan, 0.006, 5);
}

// Twelve two-second bars. The last bar resolves on the opening chord.
for (let i = 0; i < 12; i++) {
  let k = i * 2, j = i % 4, root = [38, 33, 35, 31][j], keys = [[54, 57, 61, 64], [52, 56, 59, 61], [54, 57, 62, 64], [50, 54, 59, 62]][j];
  if (i === 11) {
    root = 38;
    keys = [54, 57, 61, 64];
  }
  for (let o = 0; o < 4; o++) {
    tone(k + o * 0.016, keys[o], 1.7, 0.067, [-0.56, 0.32, -0.33, 0.6][o], 0.056, 4);
    if (i < 11) tone(k + 1.238 + o * 0.007, keys[o], 0.68, 0.042, [-0.33, 0.5, -0.4, 0.4][o], 0.022, 4);
  }
  tone(k + 0.058, root, 1.05, 0.11);
  if (i < 11) tone(k + 1.235, root + 12, 0.56, 0.069);
  const low = i === 7 ? 0.42 : 1;
  for (const beat of i < 11 ? [0, 0.751, 1.5] : [0]) {
    add(k + beat, 0.34, 0, (t, z) => 0.21 * low * Math.exp(-9 * z) * sin(58 * t + 1.8 * (1 - Math.exp(-45 * t))) * Math.min(1, t / 0.003));
  }
  if (i < 11) for (const beat of [0.5, 1.5]) {
    noise(k + beat, 0.13, 0.083 * low, 0.08, 0.56);
    tone(k + beat, 52, 0.091, 0.064 * low, 0.1, 0.001, 4);
  }
  if (i < 11) for (const beat of [0.25, 0.75, 1.25, 1.75, 1.875]) noise(k + beat, 0.057, 0.032 * low, beat > 0.8 ? 0.4 : -0.43, 0.93);
  if (i === 0 || i === 5 || i === 10 || i === 11) {
    for (let q = 0; q < 3; q++) tone(k + 0.27 + q * 0.244, keys[[1, 2, 3][q]] + 12, 0.58, 0.057, [0.33, -0.25, 0][q], 0.007, 5);
  }
}

// Match the wipes, clicks, alerts and retries in relay-reel.cjs.
for (const t of [3, 12, 21]) {
  noise(t - 0.25, 0.46, 0.115, -0.25, 0.18, true);
  noise(t - 0.2, 0.43, 0.09, 0.43, 0.24, true);
  add(t - 0.2, 0.43, 0.03, (t2, z) => 0.028 * sin(170 * t2 + 172 * t2 * t2) * Math.sin(z * Math.PI) ** 2);
}
for (const t of [4.5, 9.5, 12.41, 13.5, 17.75]) {
  noise(t, 0.06, 0.12, 0.17, 0.77);
  tone(t, 80, 0.11, 0.092, 0.22, 0.001, 7);
  tone(t + 0.047, 73, 0.088, 0.07, -0.2, 0.001, 6);
}
for (const t of [5.1, 14.1]) bell(t, 74, 0.101, -0.12);
for (const t of [5.7, 18.5]) {
  bell(t, 78, 0.085, 0.23);
  bell(t + 0.119, 81, 0.079, 0.35);
}
bell(10.08, 76, 0.073, 0.15);
bell(10.21, 73, 0.06, -0.21);
tone(14.92, 67, 0.29, 0.118, 0.24);
tone(15.05, 62, 0.36, 0.104, 0.21);

// Interleave the channels as signed 16-bit little-endian PCM.
const out = Buffer.alloc(4 * N);
for (let n = 0; n < N; n++) for (const [ch, c] of [[left, 0], [right, 2]]) {
  let gain = Math.min(1, (N - n) / (sr * 0.96), n / 300);
  out.writeInt16LE(Math.round(31200 * gain * Math.tanh(ch[n] * 1.7)), n * 4 + c);
}
fs.writeFileSync("relay-audio.pcm", out);
