// OKLCH ↔ sRGB, WCAG 2.x contrast ratio and APCA lightness contrast.
// No dependencies, so the scheme build stays reproducible.

const clamp01 = x => Math.min(1, Math.max(0, x))

// ------------------------------------------------------------------ OKLCH

export function oklchToLinearRgb (L, C, h) {
  const hr = (h * Math.PI) / 180
  const a = C * Math.cos(hr)
  const b = C * Math.sin(hr)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ]
}

const encode = x => (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055)
const decode = x => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)

const inGamut = rgb => rgb.every(x => x >= -1e-4 && x <= 1 + 1e-4)

// largest chroma ≤ C that fits sRGB at this L/h (hue and lightness stay put)
export function fitChroma (L, C, h) {
  if (inGamut(oklchToLinearRgb(L, C, h))) return C
  let lo = 0
  let hi = C
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2
    if (inGamut(oklchToLinearRgb(L, mid, h))) lo = mid
    else hi = mid
  }
  return lo
}

export function oklchToHex (L, C, h) {
  const rgb = oklchToLinearRgb(L, fitChroma(L, C, h), h)
  return '#' + rgb.map(x => Math.round(clamp01(encode(clamp01(x))) * 255).toString(16).padStart(2, '0')).join('')
}

export const hexToRgb = hex => {
  const n = hex.replace('#', '')
  return [ 0, 2, 4 ].map(i => parseInt(n.slice(i, i + 2), 16))
}

// ------------------------------------------------------------- WCAG 2.x

export function relativeLuminance (hex) {
  const [ r, g, b ] = hexToRgb(hex).map(v => decode(v / 255))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function wcagContrast (a, b) {
  const [ hi, lo ] = [ relativeLuminance(a), relativeLuminance(b) ].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// ------------------------------------------------- APCA (0.0.98G-4g, W3)

function apcaY (hex) {
  const [ r, g, b ] = hexToRgb(hex).map(v => (v / 255) ** 2.4)
  return 0.2126729 * r + 0.7151522 * g + 0.0721750 * b
}

// signed Lc: positive = dark text on light bg, negative = light on dark
export function apcaContrast (text, background) {
  let yt = apcaY(text)
  let yb = apcaY(background)
  const soft = y => (y > 0.022 ? y : y + (0.022 - y) ** 1.414)
  yt = soft(yt)
  yb = soft(yb)
  if (Math.abs(yb - yt) < 0.0005) return 0
  if (yb > yt) {
    const sapc = (yb ** 0.56 - yt ** 0.57) * 1.14
    return sapc < 0.1 ? 0 : (sapc - 0.027) * 100
  }
  const sapc = (yb ** 0.65 - yt ** 0.62) * 1.14
  return sapc > -0.1 ? 0 : (sapc + 0.027) * 100
}

// --------------------------------------------------------------- solving

// Binary-searches OKLCH lightness for hue/chroma so that `ok(hex)` holds,
// returning the value closest to `prefer` ('light' | 'dark') that passes.
// `ok` must be monotonic in L over [lo, hi].
export function solveLightness ({ h, C, ok, prefer, lo = 0.05, hi = 0.98 }) {
  const passAt = L => ok(oklchToHex(L, C, h))
  // passing side: light mode wants the lightest passing L (dark side passes)
  const passing = prefer === 'light' ? lo : hi
  if (!passAt(passing)) throw new Error(`no lightness satisfies the contrast targets (h ${ h }, C ${ C })`)
  let good = passing
  let bad = prefer === 'light' ? hi : lo
  for (let i = 0; i < 40; i++) {
    const mid = (good + bad) / 2
    if (passAt(mid)) good = mid
    else bad = mid
  }
  return { L: good, hex: oklchToHex(good, C, h) }
}
