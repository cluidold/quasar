// Material 3 tonal roles for the colors M3 does not define (Quasar's
// positive / info / warning), printed as CSS custom properties for
// quasarmdv3.css.
//
// M3 "tone" T is CIELAB L* (0 = black, 100 = white), i.e. a function of
// relative luminance only. A tone is found by searching the OKLCH lightness
// whose gamut-fitted color has the luminance of that L*; hue and chroma stay
// fixed (chroma shrinks only where sRGB cannot hold it). The role/tone
// assignment is M3's own (color 40/80, on-color 100/20, container 90/30,
// on-container 30/90).
//
//   node design-tokens/theming/md3/tones.mjs

import { oklchToHex, relativeLuminance } from '../lib/color.mjs'

// hue (OKLCH degrees) and chroma per custom color
export const CUSTOM = {
  positive: { h: 145, C: 0.14 },
  info: { h: 245, C: 0.13 },
  warning: { h: 75, C: 0.14 }
}

const toneToY = t => (t > 8 ? ((t + 16) / 116) ** 3 : t / 903.2963)

export function tone ({ h, C: chroma }, t) {
  if (t >= 100) return '#ffffff'
  // M3 containers (T90) read as pastel; at that lightness sRGB still holds
  // more chroma than the baseline scheme uses, so damp it
  const C = t >= 85 ? chroma * 0.6 : chroma
  if (t <= 0) return '#000000'
  const target = toneToY(t)
  let lo = 0
  let hi = 1
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2
    if (relativeLuminance(oklchToHex(mid, C, h)) < target) lo = mid
    else hi = mid
  }
  return oklchToHex((lo + hi) / 2, C, h)
}

// role → [light tone, dark tone]
const ROLES = {
  '': [ 40, 80 ],
  'on-': [ 100, 20 ],
  '-container': [ 90, 30 ],
  'on--container': [ 30, 90 ]
}

export function customRoles (mode) {
  const out = {}
  for (const [ name, spec ] of Object.entries(CUSTOM)) {
    for (const [ pattern, tones ] of Object.entries(ROLES)) {
      const role = pattern === 'on--container'
        ? `on-${ name }-container`
        : pattern === 'on-' ? `on-${ name }` : `${ name }${ pattern }`
      out[role] = tone(spec, tones[mode === 'light' ? 0 : 1])
    }
  }
  return out
}

if (import.meta.url === `file://${ process.argv[1] }`) {
  for (const mode of [ 'light', 'dark' ]) {
    console.log(`/* ${ mode } */`)
    for (const [ role, hex ] of Object.entries(customRoles(mode))) {
      console.log(`  --md-custom-color-${ role }: ${ hex };`)
    }
  }
}
