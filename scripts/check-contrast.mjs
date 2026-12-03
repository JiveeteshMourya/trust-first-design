#!/usr/bin/env node
/**
 * Checks a project's token values against the keys in assets/theme.css. No dependencies.
 *
 *   node scripts/check-contrast.mjs path/to/globals.css [more.css ...]
 *
 * 1. Are all keys filled in?
 * 2. Can each text/background pair be read (WCAG AA)?
 * 3. Heads-up if the project's palette happens to resemble the reference site.
 *
 * Reads hex, rgb(), hsl(), oklch(), var() aliases and color-mix() in srgb/oklab/oklch.
 * Pass extra files if aliases point to variables defined elsewhere.
 * Light theme only: the first definition of each variable wins.
 * Exits 1 when something is empty, unreadable or cannot be parsed.
 */
import { readFileSync } from "node:fs";

const files = process.argv.slice(2);
if (!files.length) {
  console.error("Usage: node check-contrast.mjs <globals.css> [more.css ...]");
  process.exit(2);
}

const vars = {};
for (const file of files) {
  const css = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  for (const [, name, value] of css.matchAll(/(--[\w-]+)\s*:([^;{}]*)[;}]/g)) {
    if (!(name in vars)) vars[name] = value.trim();
  }
}

/* ── Colour parsing. Colours are linear sRGB: [r, g, b] ── */
const toLinear = c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = c => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);
const clamp01 = n => Math.min(1, Math.max(0, n));
const num = (s, scale = 1) => (s.endsWith("%") ? (parseFloat(s) / 100) * scale : parseFloat(s));

function oklabToLinear([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map(clamp01);
}
function linearToOklab([r, g, b]) {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

/** Split on commas that are not inside brackets. */
function splitArgs(s) {
  const out = [""];
  let depth = 0;
  for (const ch of s) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) out.push("");
    else out[out.length - 1] += ch;
  }
  return out.map(x => x.trim());
}

function parse(value, depth = 0) {
  if (!value || depth > 12) return null;
  const v = value.trim().toLowerCase();
  if (v === "white") return [1, 1, 1];
  if (v === "black") return [0, 0, 0];

  const hex = v.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);
  if (hex) {
    const h = hex[1].length === 3 ? [...hex[1]].map(c => c + c).join("") : hex[1];
    return [0, 2, 4].map(i => toLinear(parseInt(h.slice(i, i + 2), 16) / 255));
  }

  const fn = v.match(/^([a-z-]+)\(([\s\S]*)\)$/);
  if (!fn) {
    // shadcn-style bare channels: "222 47% 11%"
    return /^[\d.]+ [\d.]+% [\d.]+%$/.test(v) ? parse(`hsl(${v})`, depth + 1) : null;
  }
  const [, name, args] = fn;

  if (name === "var") {
    const [ref, fallback] = splitArgs(args);
    const key = Object.keys(vars).find(k => k.toLowerCase() === ref);
    return parse(key ? vars[key] : fallback, depth + 1);
  }

  if (name === "color-mix") {
    const [space, first, second] = splitArgs(args);
    if (!/^in (srgb|oklab|oklch)/.test(space) || !second) return null;
    const read = s => {
      const p = s.match(/\s([\d.]+)%$/);
      return { color: parse(p ? s.slice(0, p.index) : s, depth + 1), p: p ? p[1] / 100 : null };
    };
    const a = read(first);
    const b = read(second);
    if (!a.color || !b.color) return null;
    const wa = a.p ?? (b.p === null ? 0.5 : 1 - b.p);
    const wb = b.p ?? 1 - wa;
    const mix = (x, y) => x.map((c, i) => (c * wa + y[i] * wb) / (wa + wb));
    return space.startsWith("in srgb")
      ? mix(a.color.map(toGamma), b.color.map(toGamma)).map(toLinear)
      : oklabToLinear(mix(linearToOklab(a.color), linearToOklab(b.color)));
  }

  const parts = args.replace(/,/g, " ").split("/")[0].trim().split(/\s+/);
  if (args.includes("/") || parts.length !== 3) return null; // see-through colours have no fixed contrast

  if (name === "rgb" || name === "rgba") return parts.map(p => toLinear(num(p, 255) / 255));
  if (name === "oklch") {
    const h = (parseFloat(parts[2]) * Math.PI) / 180;
    const c = num(parts[1], 0.4);
    return oklabToLinear([num(parts[0]), c * Math.cos(h), c * Math.sin(h)]);
  }
  if (name === "hsl" || name === "hsla") {
    if (parts[0].startsWith("var(")) return null;
    const h = parseFloat(parts[0]);
    const s = parseFloat(parts[1]) / 100;
    const l = parseFloat(parts[2]) / 100;
    const f = n => {
      const k = (n + h / 30) % 12;
      return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    };
    return [f(0), f(8), f(4)].map(toLinear);
  }
  return null;
}
// hsl(var(--primary)) is common in existing projects: inline the channels first.
const inline = v =>
  v?.replace(/\b(hsl|rgb|oklch)\(\s*var\((--[\w-]+)\)\s*\)/gi, (m, f, k) =>
    vars[k] ? `${f}(${vars[k]})` : m
  );

const luminance = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/* ── Checks ── */
// [text, background, minimum ratio, where it is used]
const PAIRS = [
  ["ink", "ground", 7, "headings on the page"],
  ["ink", "surface", 7, "headings on cards"],
  ["ink", "tint", 7, "headings on quiet fills"],
  ["ink-soft", "ground", 4.5, "body on the page"],
  ["ink-soft", "surface", 4.5, "body on cards"],
  ["ink-soft", "tint", 4.5, "body on quiet fills"],
  ["ink-faint", "ground", 4.5, "captions on the page"],
  ["ink-faint", "surface", 4.5, "captions on cards"],
  ["line-strong", "surface", 3, "input borders"],
  ["brand", "ground", 4.5, "links and outline buttons"],
  ["brand", "surface", 4.5, "links on cards"],
  ["brand", "tint", 4.5, "icons and tags on quiet fills"],
  ["on-brand", "brand", 4.5, "button text, headings on dark bands"],
  ["on-brand", "brand-hover", 4.5, "button text while hovering"],
  ["on-brand-soft", "brand", 4.5, "body on dark bands"],
  ["accent", "brand", 3, "accent marks on dark bands"],
  ["on-accent", "accent", 4.5, "text on accent fills"],
  ["danger", "danger-tint", 4.5, "error messages"],
  ["danger", "surface", 4.5, "field errors"],
  ["success", "surface", 4.5, "confirmation text"],
];

let failures = 0;
let warnings = 0;
const report = (ok, text) => {
  if (!ok) failures++;
  console.log(`${ok ? "  ok  " : " FAIL "} ${text}`);
};

const labels = Object.keys(vars)
  .filter(k => k.startsWith("--color-label-"))
  .map(k => k.slice(8));
const needed = [...new Set([...PAIRS.flatMap(p => p.slice(0, 2)), "line", ...labels])];
const colors = {};
const empty = [];
const unreadable = [];
for (const key of needed) {
  const raw = vars[`--color-${key}`];
  if (!raw) empty.push(`--color-${key}`);
  else if (!(colors[key] = parse(inline(raw)))) unreadable.push(`--color-${key}: ${raw}`);
}
for (const key of [
  "--font-display",
  "--font-text",
  "--radius-control",
  "--radius-card",
  "--radius-media",
]) {
  if (!vars[key]) empty.push(key);
}

console.log("\nKeys");
if (empty.length)
  report(
    false,
    `${empty.length} still empty. Fill them from the project:\n         ${empty.join("\n         ")}`
  );
for (const u of unreadable) report(false, `cannot read ${u}`);
if (!empty.length && !unreadable.length) console.log("  ok   all keys are filled in");

console.log("\nReadability");
for (const [fg, bg, min, use] of PAIRS) {
  if (!colors[fg] || !colors[bg]) continue;
  const r = ratio(colors[fg], colors[bg]);
  report(r >= min, `${r.toFixed(2).padStart(5)} (min ${min})  ${fg} on ${bg}: ${use}`);
}

const shownLabels = labels.filter(l => colors[l]);
if (shownLabels.length && colors.ink) {
  console.log("\nEnergy classes: which text colour to put on each fill");
  for (const name of shownLabels) {
    const onWhite = ratio([1, 1, 1], colors[name]);
    const onInk = ratio(colors.ink, colors[name]);
    const r = Math.max(onWhite, onInk);
    // Class letters are set large and bold, so the large-text minimum applies.
    report(
      r >= 3,
      `${r.toFixed(2).padStart(5)} (min 3)  ${name}: use ${onWhite >= onInk ? "white" : "ink"}`
    );
  }
}

if (colors.brand && colors.accent) {
  const lch = c => {
    const [L, a, b] = linearToOklab(c);
    return { L, C: Math.hypot(a, b), h: ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360 };
  };
  const gap = (x, y) => Math.min(Math.abs(x - y), 360 - Math.abs(x - y));
  const b = lch(colors.brand);
  const a = lch(colors.accent);
  const brandClose = b.C > 0.03 && b.L < 0.5 && gap(b.h, 167) < 22;
  const accentClose = a.C > 0.1 && a.L > 0.65 && gap(a.h, 131) < 18;
  if (brandClose || accentClose) {
    warnings++;
    const what =
      brandClose && accentClose ? "brand and accent are" : brandClose ? "brand is" : "accent is";
    console.log(
      `\nHeads-up\n warn  The project's ${what} close to the reference site's. Keep the project's palette,\n       tell the user, and see "When the palette resembles the reference" in identity.md.`
    );
  }
}

console.log(
  `\n${failures ? `${failures} failed` : "All required checks passed"}${warnings ? `, ${warnings} heads-up` : ""}\n`
);
process.exit(failures ? 1 : 0);
