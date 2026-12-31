"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { once } = require("node:events");
const { createCanvas, GlobalFonts, Path2D } = require("@napi-rs/canvas");

// Optional local fonts preserve the original type metrics. Each face can fall
// back independently to a family installed on the machine doing the render.
const fontDir = process.env.RELAY_FONT_DIR || path.join(__dirname, "fonts");
const faces = {
  B: ["DMSans_700Bold.ttf", "DM Sans", "bold "],
  R: ["DMSans_400Regular.ttf", "DM Sans", ""],
  D: ["SpaceGrotesk_700Bold.ttf", "Space Grotesk", "bold "],
};
const families = new Set(GlobalFonts.families.map(({ family }) => family));
const font = {};
for (const [id, [file, family, weight]] of Object.entries(faces)) {
  const local = path.join(fontDir, file);
  const alias = "Relay" + id;
  const installed = [family, "Arial", "Liberation Sans", "DejaVu Sans"].find(f => families.has(f));
  if (fs.existsSync(local) && GlobalFonts.registerFromPath(local, alias)) {
    font[id] = size => size + "px " + alias;
  } else {
    font[id] = size => weight + size + "px " + (installed ? '"' + installed + '"' : "sans-serif");
  }
}

const W = 1280, H = 720, fps = 24, cv = createCanvas(W, H), x = cv.getContext("2d");
const ink = "#201c37", sub = "#625c74", vio = "#683ade", mint = "#0c7358", orange = "#af4025";
const clamp = (t) => Math.max(0, Math.min(1, t)), ease = (t) => 1 - (1 - clamp(t)) ** 3, smooth = (t) => clamp(t) ** 2 * (3 - 2 * clamp(t)), tau = 2 * Math.PI;

function fx(a, fn) {
  x.save();
  x.globalAlpha *= clamp(a);
  fn();
  x.restore();
}

function box(X, Y, w, h, r, borderless, border, lw = 1) {
  x.beginPath();
  x.roundRect(X, Y, w, h, r);
  if (borderless) {
    x.fillStyle = borderless;
    x.fill();
  }
  if (border) {
    x.strokeStyle = border;
    x.lineWidth = lw;
    x.stroke();
  }
}

function paper(X, Y, w, h, r, b = "#fff", s = "#ded8ed", lw = 1, drop = 1) {
  x.save();
  x.shadowColor = "rgba(35,21,80," + 0.105 * drop + ")";
  x.shadowBlur = 22;
  x.shadowOffsetY = 10;
  box(X, Y, w, h, r, b, s, lw);
  x.restore();
}

function text(str, X, Y, sz, c = ink, f = "B", align = "left", max = Infinity, ls = 0) {
  x.save();
  x.fillStyle = c;
  x.textAlign = align;
  x.textBaseline = "alphabetic";
  x.font = font[f](sz);
  x.letterSpacing = ls + "px";
  const m = x.measureText(str).width;
  if (m > max + 1) {
    const corrected = sz * max / m;
    if (corrected < sz * 0.89) warnings.add(str + " " + Math.round(corrected));
    x.font = font[f](corrected - 0.5);
  }
  x.fillText(str, X, Y);
  x.restore();
}

function circ(X, Y, r, c) {
  x.fillStyle = c;
  x.beginPath();
  x.arc(X, Y, r, 0, tau);
  x.fill();
}

function line(x1, y1, x2, y2, l, c) {
  x.beginPath();
  x.moveTo(x1, y1);
  x.lineTo(x2, y2);
  x.strokeStyle = c;
  x.lineWidth = l;
  x.stroke();
}
const paths = {
  logo: "M8.2 17.7 16 9.9a5.6 5.6 0 0 1 7.9 7.9l-2.8 2.8M25.8 16.3 18 24.1a5.6 5.6 0 0 1-7.9-7.9l2.8-2.8M13.6 20.4l6.8-6.8",
  page: "M6 3H18Q21 3 21 6V18Q21 21 18 21H6 Q3 21 3 18V6Q3 3 6 3ZM3 8h18M7 5.3h.1M10 5.3h.1M7 12.5h10M7 16.5h6",
  person: "M6 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0M2.5 21v-1.6c0-3.1 2.4-5.3 5.6-5.3h3.8c1.3 0 2.4.3 3.2.9M18.5 9.5v6M15.5 12.5h6",
  chat: "M7.5 18.5 3 22V6.5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4Z M7.5 8.5h9M7.5 12.5h5.5",
  check: "M2.5 12a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0-19 0M7.5 12l3 3 6-6",
  fail: "M2.5 12a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0-19 0M12 6.5v7m0 3.5v.1",
  wait: "M2.5 12a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0-19 0M12 6v6l3.5 2",
  replay: "M3 11a9 9 0 1 1 3 8M3 4v7h7",
  play: "M6 4 19 12 6 20Z",
  caret: "m6 9 6 6 6-6",
  bolt: "M14 2 4 14h7l-1 8 10-12h-7Z"
};
const warnings = new Set();
const icon = (key, X, Y, size, c) => {
  x.save();
  x.translate(X, Y);
  x.scale(size / (key === "logo" ? 34 : 24), size / (key === "logo" ? 34 : 24));
  x.strokeStyle = x.fillStyle = c;
  x.lineWidth = key === "logo" ? 3 : 2;
  x.lineJoin = x.lineCap = "round";
  const p = new Path2D(paths[key]);
  if (key === "play") x.fill(p);
  else x.stroke(p);
  x.restore();
};

function bg(dark) {
  const b = createCanvas(W, H), bctx = b.getContext("2d");
  const g = bctx.createRadialGradient(dark ? 1040 : 700, dark ? 250 : 300, 0, 690, 360, 900);
  g.addColorStop(0, dark ? "#4d2cac" : "#fcfbff");
  g.addColorStop(1, dark ? "#16122e" : "#f0eef9");
  bctx.fillStyle = g;
  bctx.fillRect(0, 0, W, H);
  for (let y = 10; y < H; y += 22) for (let k = 10; k < W; k += 22) {
    bctx.beginPath();
    bctx.arc(k, y, 1.22, 0, tau);
    bctx.fillStyle = dark ? "#cfbeff25" : "#846fbc28";
    bctx.fill();
  }
  return b;
}
const coverBg = bg(true), lightBg = bg(false);

function brand(dark = false) {
  box(66, 47, 50, 50, 14, dark ? "#8757ff" : vio);
  icon("logo", 66, 47, 50, "white");
  text("Relay", 129, 84, 38, dark ? "white" : ink, "B", "left", 150, -1.7);
  line(247, 52, 247, 92, 1.5, dark ? "#9b90c783" : "#cec6df");
  text("Workflow demo", 270, 81, 27, dark ? "#e4dcff" : sub, "R");
}

function notification(x1, y1, ang, leo, done, opacity) {
  fx(opacity, () => {
    x.translate(x1, y1);
    x.rotate(ang);
    paper(-216, -100, 432, 200, 26, "#fff", "#e8e3f6", 1, 2);
    box(-187, -69, 50, 50, 15, done ? "#d9f9e9" : "#efe9ff");
    icon(done ? "check" : "chat", -178, -60, 32, done ? mint : vio);
    text("#sales", -122, -33, 31, ink, "B", "left", 163, -0.9);
    text(leo ? "EV-105" : "EV-104", 182, -35, 24, sub, "R", "right");
    text(leo ? "Leo Santos" : "Maya Okafor", -185, 28, 37, ink, "B", "left", 370, -1.4);
    text(leo ? "Prepare a quote" : "Book a demo", -185, 68, 28, sub, "R");
  });
}

function chapter(t, end = false, cover = false) {
  x.drawImage(coverBg, 0, 0);
  brand(true);
  text("Illustrated walkthrough", 1211, 81, 24, "#d7caff", "R", "right");
  const u = end ? t - 21 : t;
  for (let j = 0; j < 3; j++) {
    x.beginPath();
    x.arc(950, 382, 242 + 65 * j + 6 * Math.sin(u + j), 0, tau);
    x.strokeStyle = ["#a181ff50", "#b197ff3d", "#ab8bff21"][j];
    x.lineWidth = 2;
    x.stroke();
  }
  for (let j = 0; j < 2; j++) {
    const v = u * 0.51 + j * 3 + 0.4;
    circ(950 + (242 + 65 * j) * Math.cos(v), 382 + (242 + 65 * j) * Math.sin(v), 7, "#c7acff");
  }
  const hero1 = end ? "Two leads." : "One enquiry.", hero2 = end ? "Two alerts." : "Two alerts?";
  const drift = 16 * (1 - ease(u / 0.62));
  text(hero1, 64, 314 + drift, 106, "#fff", "B", "left", 601, -5);
  text(hero2, 64, 432 + drift, 106, "#cdbaff", "B", "left", 601, -5);
  text(end ? "No duplicate messages." : "Catch repeat submissions.", 69, 525 + drift, 38, "#f1ecff", "R", "left", 623, -0.7);
  notification(926, 258 + Math.sin(u * 2) * 4, -0.085, false, end, 1);
  notification(978 + 42 * (1 - ease((u - 0.04) / 0.5)), 502 + 5 * Math.sin(u * 2 + 2), 0.067, end, end, 0.83 + 0.17 * ease(u / 0.4));
}

function counter(count, name, x1, y1, flash) {
  const word = count === 1 ? name : name + "s";
  const pop = 1 + 0.12 * Math.sin(Math.PI * clamp(flash / 0.47));
  fx(1, () => {
    x.translate(x1, y1);
    x.scale(pop, pop);
    text(String(count), 0, 0, 39, vio, "D", "center");
  });
  text(word, x1 + 24, y1 - 2, 25, ink, "B");
}

function header(t) {
  brand();
  const c = t >= 14.1 ? 2 : t >= 5.1 ? 1 : 0, s = t >= 18.5 ? 2 : t >= 5.7 ? 1 : 0;
  counter(c, "contact", 874, 85, c === 2 ? t - 14.1 : c === 1 ? t - 5.1 : 9);
  line(1030, 53, 1030, 91, 1.5, "#c5bdd7");
  counter(s, "alert", 1077, 85, s === 2 ? t - 18.5 : s === 1 ? t - 5.7 : 9);
  const lines = [
    [3, "Send a website enquiry."],
    [6, "One contact. One sales alert."],
    [8, "What if the form fires twice?"],
    [10.1, "The duplicate is skipped."],
    [12, "Now try a second enquiry."],
    [14.9, "The alert failed. The contact is safe."],
    [17, "Retry just the sales alert."],
    [18.75, "Both leads reached sales."]
  ];
  const item = lines.filter((q) => q[0] <= t).at(-1);
  const dt = t - item[0];
  fx(0.35 + 0.65 * ease(dt / 0.33), () => text(item[1], 640, 207 + 17 * (1 - ease(dt / 0.37)), 62, ink, "B", "center", 1175, -2.5));
}

// The first lead is replayed. The second needs an alert retry only.
function card(index, t) {
  const isForm = index === 0, isCRM = index === 1, leo = t >= 12, saved = leo ? t >= 14.1 : t >= 5.1, sent = leo ? t >= 18.5 : t >= 5.7, failed = leo && t >= 14.9 && !sent;
  const done = isForm ? leo ? t >= 13.5 : t >= 4.5 : isCRM ? saved : sent;
  const issue = failed && index === 2;
  const title = ["Website form", "CRM contact", "Sales alert"][index], glyph = ["page", "person", "chat"][index], fg = [vio, "#2662be", "#ae521d"][index], bgc = ["#f0e9ff", "#eaf3ff", "#fff0df"][index];
  const X = 64 + 405 * index, Y = 267;
  const event = leo ? "EV-105" : "EV-104", customer = leo ? "Leo Santos" : "Maya Okafor", firm = leo ? "Field Works" : "Leaf Studio";
  const pulseAt = [[4.5, 9.5, 13.5], [5.1, 10.06, 14.1], [5.7, 14.9, 18.5]][index].filter((value) => value <= t).at(-1) || -1;
  const pulse = Math.sin(Math.PI * clamp((t - pulseAt) / 0.49));
  const entry = 1 - ease((t - (leo ? 12 : 3) - index * 0.057) / 0.36);
  fx(1 - entry * 0.63, () => {
    x.translate(X + 171, Y + 120 + entry * 22);
    x.scale(1 + pulse * 0.024, 1 + pulse * 0.024);
    x.translate(-171, -120);
    if (pulse > 0) fx(pulse * 0.15, () => box(-10, -10, 362, 260, 32, issue ? orange : vio));
    paper(0, 0, 342, 240, 23, "#fff", issue ? "#de8061" : isForm ? "#b190ff" : done ? "#a1cfbf" : "#dfdaee", 2);
    box(24, 22, 47, 47, 14, bgc);
    icon(glyph, 33, 31, 29, fg);
    text(title, 84, 56, 29, ink, "B", "left", 240, -0.9);
    if (isForm) {
      box(24, 85, 294, 47, 9, "#faf9fe", "#d7d0e7", 1.5);
      text(customer, 38, 116, 24, ink);
      icon("caret", 278, 95, 25, sub);
      text(leo ? "Can I get a team quote?" : "I’d like a product demo.", 25, 164, 23, sub, "R", "left", 295, -0.3);
    }
    if (isCRM) {
      text(saved ? customer : "Find or create contact", 25, 115, 26, ink, "B", "left", 290, -0.65);
      text(saved ? firm + "  ·  CRM-" + (leo ? "602" : "601") : "Check the event ID first.", 25, 156, 23, sub, "R", "left", 295, -0.3);
    }
    if (index === 2) {
      text(sent ? "#sales · " + firm : failed ? "Channel unavailable" : "Notify #sales", 25, 115, 26, ink, "B", "left", 290, -0.65);
      text(sent ? leo ? "Prepare a quote for Leo." : "Book a demo for Maya." : failed ? "The alert timed out." : "Send a follow-up task.", 25, 156, 23, sub, "R", "left", 295, -0.3);
    }
    line(0, 181, 342, 181, 1.6, "#efecf5");
    const status2 = isForm ? event : done ? isCRM ? "Saved" : "Delivered" : issue ? "Failed" : "Waiting", c = isForm ? vio : done ? mint : issue ? orange : sub;
    icon(done ? "check" : isForm ? "bolt" : issue ? "fail" : "wait", 24, 198, 25, c);
    text(status2, 61, 219, 23, c);
  });
}

function wire(index, t) {
  const X = 406 + 405 * index, Y = 387, leo = t >= 12;
  const events = index === 0 ? [[4.5, 5.1], [9.5, 10.05], [13.5, 14.1]] : [[5.1, 5.7], [14.1, 14.9], [17.75, 18.5]];
  const ev = events.find((e) => e[0] <= t && t <= e[1]);
  const done = leo ? t >= (index ? 18.5 : 14.1) : t >= (index ? 5.7 : 5.1);
  if (!done) x.setLineDash([6, 5]);
  line(X, Y, X + 63, Y, 3, done ? vio : "#b9adcf");
  x.setLineDash([]);
  for (const k of [X, X + 63]) {
    circ(k, Y, 7, done ? vio : "#a99dc1");
    circ(k, Y, 4, "white");
  }
  if (ev) {
    const u = clamp((t - ev[0]) / (ev[1] - ev[0])), pt = X + 63 * u;
    line(X, Y, pt, Y, 4, vio);
    circ(pt, Y, 14, "#7130e026");
    circ(pt, Y, 8, vio);
  }
}

function clickBtn(label, iconName, X, Y, width, t, at) {
  const press = Math.sin(Math.PI * clamp((t - at + 0.07) / 0.23));
  fx(1, () => {
    x.translate(X, Y);
    x.scale(1 - 0.055 * press, 1 - 0.055 * press);
    paper(-width / 2, -34, width, 68, 17, vio, "#5931c2", 1.2);
    icon(iconName, -width / 2 + 24, -14, 28, "white");
    text(label, 18, 10, 26, "white", "B", "center", width - 84, -0.35);
  });
  if (t < at - 1 || t > at + 0.51) return;
  const q = 1 - smooth((t - at + 0.97) / 0.82), a = 1 - clamp((t - at - 0.17) / 0.32);
  fx(a, () => {
    x.translate(X + width * 0.32 + 123 * q, Y + 15 + 76 * q);
    const u = clamp((t - at) / 0.42);
    if (u > 0 && u < 1) fx(1 - u, () => {
      x.beginPath();
      x.arc(0, 0, 12 + u * 42, 0, tau);
      x.strokeStyle = "#9e77ff";
      x.lineWidth = 5;
      x.stroke();
    });
    x.scale(1 - 0.13 * press, 1 - 0.13 * press);
    x.lineJoin = "round";
    const p = new Path2D("M0 0L6 41 16 31 25 48 34 43 23 26 38 25Z");
    x.fillStyle = ink;
    x.strokeStyle = "#fff";
    x.lineWidth = 3.5;
    x.fill(p);
    x.stroke(p);
  });
}

function status(s, t0, t, color = mint, type = "check", bg2 = "#e2f6ef") {
  const width = 690;
  fx(0.65 + 0.35 * ease((t - t0) / 0.2), () => {
    x.translate(0, (1 - ease((t - t0) / 0.3)) * 15);
    box(640 - width / 2, 562, width, 68, 19, bg2);
    icon(type, 640 - width / 2 + 28, 580, 31, color);
    text(s, 662, 606, 27, color, "B", "center", width - 98, -0.4);
  });
}

// All scene changes and musical cues use seconds from the first frame.
function action(t) {
  if (t < 5.7) clickBtn("Send enquiry", "play", 640, 596, 258, t, 4.5);
  else if (t < 8) status("Maya’s enquiry is ready for follow-up.", 5.7, t);
  else if (t < 10.1) clickBtn("Replay event", "replay", 640, 596, 260, t, 9.5);
  else if (t < 12) status("Same event ID. The totals stay at one.", 10.1, t, vio, "replay", "#e9dfff");
  else if (t < 14.9) {
    const u = ease((t - 12.4) / 0.3);
    box(301, 578, 65, 37, 22, u > 0.5 ? vio : "#a49eb6");
    circ(320 + 27 * u, 596.5, 14, "white");
    text("Simulate alert failure", 382, 606, 25, ink, "B", "left", 278, -0.4);
    clickBtn("Send enquiry", "play", 841, 596, 258, t, 13.5);
  } else if (t < 18.5) clickBtn("Retry alert", "bolt", 640, 596, 230, t, 17.75);
  else status("Alert delivered. No duplicate contact.", 18.5, t);
}

function draw(t, cover = false) {
  x.save();
  if (t < 3 || t >= 21) chapter(t, t >= 21, cover);
  else {
    x.drawImage(lightBg, 0, 0);
    header(t);
    for (let i = 0; i < 3; i++) card(i, t);
    wire(0, t);
    wire(1, t);
    action(t);
  }
  if (!cover) for (const cut of [3, 12, 21]) {
    if (t > cut - 0.23 && t < cut + 0.28) {
      let u = smooth((t - cut + 0.23) / 0.51);
      x.save();
      x.translate(-1800 + u * 3260, 0);
      x.transform(1, 0, -0.17, 1, 0, 0);
      x.fillStyle = "#b8a5ff";
      x.fillRect(0, 0, 1790, H);
      x.fillStyle = vio;
      x.fillRect(90, 0, 1520, H);
      x.restore();
    }
  }
  x.restore();
}
// Keep stdout binary only. FFmpeg reads 576 RGBA frames from the pipe.
async function render() {
  if (process.argv[2] === "render") {
    for (let f = 0; f < 24 * fps; f++) {
      draw(f / fps);
      if (!process.stdout.write(Buffer.from(cv.data()))) await once(process.stdout, "drain");
    }
  } else {
    const shot = createCanvas(1280, 769), sx = shot.getContext("2d");
    draw(1.33, true);
    sx.drawImage(coverBg, 0, 0, 1280, 769);
    sx.drawImage(cv, 0, 24);
    fs.writeFileSync("relay-cover.png", shot.toBuffer("image/png"));
    const sheet = createCanvas(1280, 1440), g = sheet.getContext("2d");
    [1, 4.3, 6.55, 9.4, 11.3, 13.42, 16, 17.69, 19.5, 22.2].forEach((t, i) => {
      draw(t);
      g.drawImage(cv, i % 2 * 640 + 64, Math.floor(i / 2) * 288, 512, 288);
    });
    fs.writeFileSync("relay-frames.png", sheet.toBuffer("image/png"));
  }
  if (warnings.size) console.error("Text resized to fit", [...warnings]);
}
render().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
