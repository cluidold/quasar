// Writes quasarmdv3-schemes.css: the theming schemes (../schemes.config.mjs)
// as Material 3 color schemes, so they combine with quasarmdv3.css.
//
// Each scheme's hues become M3 tonal palettes (primary, secondary,
// tertiary = accent, error = negative, neutral, neutral-variant, plus the
// custom positive / info / warning) and every color role takes the tone M3's
// dynamic color assigns it (e.g. primary 40 / 80, surface 98 / 6,
// surface-container-highest 90 / 22). The baseline in quasarmdv3.css stays the
// default; a scheme is picked with <html data-scheme="ocean">.
//
// Also writes quasarmdv3-schemes.json (baseline + schemes, every role in
// light and dark) for scheme pickers and color documentation.
//
// Fails when a role pair misses the WCAG 2.2 targets (text 4.5:1,
// outline / primary on surfaces 3:1).
//
//   node design-tokens/theming/md3/schemes.mjs

import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { SCHEMES } from '../schemes.config.mjs'
import { wcagContrast } from '../lib/color.mjs'
import { BASELINE } from './build.mjs'
import { customRoles, tone } from './tones.mjs'

const here = dirname(fileURLToPath(import.meta.url))

// role → [palette, light tone, dark tone]
const ROLE_TONES = {
  'primary': [ 'primary', 40, 80 ],
  'on-primary': [ 'primary', 100, 20 ],
  'primary-container': [ 'primary', 90, 30 ],
  'on-primary-container': [ 'primary', 30, 90 ],
  'secondary': [ 'secondary', 40, 80 ],
  'on-secondary': [ 'secondary', 100, 20 ],
  'secondary-container': [ 'secondary', 90, 30 ],
  'on-secondary-container': [ 'secondary', 30, 90 ],
  'tertiary': [ 'tertiary', 40, 80 ],
  'on-tertiary': [ 'tertiary', 100, 20 ],
  'tertiary-container': [ 'tertiary', 90, 30 ],
  'on-tertiary-container': [ 'tertiary', 30, 90 ],
  'error': [ 'error', 40, 80 ],
  'on-error': [ 'error', 100, 20 ],
  'error-container': [ 'error', 90, 30 ],
  'on-error-container': [ 'error', 30, 90 ],
  'background': [ 'neutral', 98, 6 ],
  'on-background': [ 'neutral', 10, 90 ],
  'surface': [ 'neutral', 98, 6 ],
  'on-surface': [ 'neutral', 10, 90 ],
  'surface-variant': [ 'neutralVariant', 90, 30 ],
  'on-surface-variant': [ 'neutralVariant', 30, 80 ],
  'surface-container-lowest': [ 'neutral', 100, 4 ],
  'surface-container-low': [ 'neutral', 96, 10 ],
  'surface-container': [ 'neutral', 94, 12 ],
  'surface-container-high': [ 'neutral', 92, 17 ],
  'surface-container-highest': [ 'neutral', 90, 22 ],
  'surface-dim': [ 'neutral', 87, 6 ],
  'surface-bright': [ 'neutral', 98, 24 ],
  'surface-tint': [ 'primary', 40, 80 ],
  'outline': [ 'neutralVariant', 50, 60 ],
  'outline-variant': [ 'neutralVariant', 80, 30 ],
  'inverse-surface': [ 'neutral', 20, 90 ],
  'inverse-on-surface': [ 'neutral', 95, 20 ],
  'inverse-primary': [ 'primary', 80, 40 ]
}
const CUSTOM_TONES = {
  '': [ 40, 80 ],
  'on-': [ 100, 20 ],
  '-container': [ 90, 30 ],
  'on--container': [ 30, 90 ]
}

const palettes = scheme => ({
  primary: scheme.roles.primary,
  secondary: scheme.roles.secondary,
  tertiary: scheme.roles.accent,
  error: scheme.roles.negative,
  neutral: scheme.neutral,
  neutralVariant: { h: scheme.neutral.h, C: scheme.neutral.C * 2 }
})

export function m3Scheme (scheme, mode) {
  const i = mode === 'light' ? 1 : 2
  const p = palettes(scheme)
  const sys = {}
  for (const [ role, def ] of Object.entries(ROLE_TONES)) sys[role] = tone(p[def[0]], def[i])
  // an exact brand color replaces the tone it sits closest to: dark primary
  // (tone 80 → ~70) and light primary-container (tone 90 → ~70, with a
  // tone-10 label instead of 30)
  const exact = scheme.roles.primary.exact
  if (exact !== void 0) {
    if (mode === 'dark') {
      sys.primary = sys['surface-tint'] = exact
    }
    else {
      sys['primary-container'] = sys['inverse-primary'] = exact
      sys['on-primary-container'] = tone(p.primary, 10)
    }
  }
  const custom = {}
  for (const name of [ 'positive', 'info', 'warning' ]) {
    for (const [ pattern, tones ] of Object.entries(CUSTOM_TONES)) {
      const role = pattern === 'on--container'
        ? `on-${ name }-container`
        : pattern === 'on-' ? `on-${ name }` : `${ name }${ pattern }`
      custom[role] = tone(scheme.roles[name], tones[i - 1])
    }
  }
  return { sys, custom }
}

// the pairs quasarmdv3.css combines (same set as md3/verify.mjs)
export function contrastFailures ({ sys, custom }) {
  const c = { ...sys, ...custom }
  const pairs = []
  for (const role of [ 'primary', 'secondary', 'tertiary', 'error', 'positive', 'info', 'warning' ]) {
    pairs.push([ `on-${ role }`, role, 4.5 ], [ `on-${ role }-container`, `${ role }-container`, 4.5 ])
  }
  for (const s of Object.keys(sys).filter(k => /^surface($|-container|-dim|-bright)/.test(k))) {
    pairs.push([ 'on-surface', s, 4.5 ], [ 'on-surface-variant', s, 4.5 ], [ 'primary', s, 3 ], [ 'outline', s, 3 ])
  }
  pairs.push([ 'inverse-on-surface', 'inverse-surface', 4.5 ], [ 'inverse-primary', 'inverse-surface', 3 ])
  return {
    count: pairs.length,
    failures: pairs
      .map(([ fg, bg, min ]) => ({ fg, bg, min, ratio: wcagContrast(c[fg], c[bg]) }))
      .filter(x => x.ratio < x.min)
  }
}

if (import.meta.url === `file://${ process.argv[1] }`) {
  const decls = ({ sys, custom }) => [
    ...Object.entries(sys).map(([ k, v ]) => `  --md-sys-color-${ k }: ${ v };`),
    ...Object.entries(custom).map(([ k, v ]) => `  --md-custom-color-${ k }: ${ v };`)
  ]
  const out = [
    `/* GENERATED by design-tokens/theming/md3/schemes.mjs – do not edit by hand.
 *
 * The theming schemes as Material 3 color schemes, for quasarmdv3.css.
 * Load after quasarmdv3.css; pick one with <html data-scheme="…">
 * (${ SCHEMES.map(s => s.id).join(', ') }). Without the attribute the M3
 * baseline from quasarmdv3.css applies.
 *
 * html[data-scheme] body beats quasarmdv3.css's "body" and
 * "body.body--dark" blocks, so light and dark both switch. */
`
  ]
  let failed = 0
  for (const scheme of SCHEMES) {
    for (const mode of [ 'light', 'dark' ]) {
      const m3 = m3Scheme(scheme, mode)
      const { count, failures } = contrastFailures(m3)
      failed += failures.length
      console.log(`${ failures.length ? 'FAIL' : 'PASS' }  ${ scheme.id } ${ mode }: ${ count - failures.length }/${ count } pairs`
        + failures.map(f => `\n      ${ f.fg } on ${ f.bg } ${ f.ratio.toFixed(2) } < ${ f.min }`).join(''))
      const selector = `html[data-scheme="${ scheme.id }"] body${ mode === 'dark' ? '.body--dark' : '' }`
      const extra = mode === 'light'
        // components with the `dark` prop paint on --q-dark in any mode
        ? [ `  --q-dark: ${ m3Scheme(scheme, 'dark').sys['surface-container'] };`, `  --q-dark-page: ${ m3Scheme(scheme, 'dark').sys.surface };` ]
        : []
      out.push(`/* ${ scheme.name } – ${ mode } */\n${ selector } {\n${ [ ...decls(m3), ...extra ].join('\n') }\n}\n`)
    }
  }
  if (failed) {
    console.error(`\n${ failed } contrast failure(s) – nothing written`)
    process.exit(1)
  }
  writeFileSync(join(here, 'quasarmdv3-schemes.css'), out.join('\n'))

  const json = [
    {
      id: 'baseline',
      name: 'Material Baseline',
      description: 'The Material 3 baseline scheme (seed #6750A4) from quasarmdv3.css.',
      light: { sys: BASELINE.light, custom: customRoles('light') },
      dark: { sys: BASELINE.dark, custom: customRoles('dark') }
    },
    ...SCHEMES.map(s => ({
      id: s.id,
      name: s.name,
      description: s.description,
      light: m3Scheme(s, 'light'),
      dark: m3Scheme(s, 'dark')
    }))
  ]
  writeFileSync(join(here, 'quasarmdv3-schemes.json'), JSON.stringify(json, null, 2) + '\n')
  console.log('md3/quasarmdv3-schemes.css + .json written')
}
