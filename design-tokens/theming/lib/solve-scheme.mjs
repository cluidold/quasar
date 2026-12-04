// Turns a scheme definition (hues/chromas) into concrete light and dark
// palettes and checks every pairing against TARGETS.

import { apcaContrast, oklchToHex, solveLightness, wcagContrast } from './color.mjs'
import { ROLES, TARGETS } from '../schemes.config.mjs'

const passes = (target, text, bg) =>
  wcagContrast(text, bg) >= target.wcag && Math.abs(apcaContrast(text, bg)) >= target.apca

// Every check that ends up in the contrast report
function pairs (p, mode) {
  const list = [
    [ 'Text / Seite', 'text', p.text, p.bg ],
    [ 'Text / Fläche', 'text', p.text, p.surface ],
    [ 'Sekundärtext / Seite', 'ui', p.textMuted, p.bg ],
    [ 'Sekundärtext / Fläche', 'ui', p.textMuted, p.surface ],
    [ 'Rahmen (Inputs) / Seite', 'nonText', p.border, p.bg ],
    [ 'Rahmen (Inputs) / Fläche', 'nonText', p.border, p.surface ]
  ]
  for (const r of ROLES) {
    list.push([ `${ r } als Text / Seite`, 'ui', p[ r ], p.bg ])
    list.push([ `${ r } als Text / Fläche`, 'ui', p[ r ], p.surface ])
    list.push([ `on-${ r } / ${ r }`, 'ui', p[ `on-${ r }` ], p[ r ] ])
  }
  return list.map(([ label, level, text, bg ]) => {
    const wcag = wcagContrast(text, bg)
    const apca = apcaContrast(text, bg)
    const target = TARGETS[ level ]
    return { mode, label, level, text, bg, wcag, apca, pass: wcag >= target.wcag && Math.abs(apca) >= target.apca }
  })
}

export function solveScheme (scheme) {
  const n = scheme.neutral

  // dark mode surfaces first: light mode reuses them for bg-dark / q-dark
  const dark = {
    bg: oklchToHex(0.17, n.C * 1.5, n.h), // --q-dark-page
    surface: oklch(0.215, n.C * 1.5, n.h), // --q-dark (cards, menus, dialogs)
    text: oklch(0.96, n.C, n.h),
    separator: oklch(0.32, n.C * 1.5, n.h)
  }
  const light = {
    bg: oklch(0.985, n.C * 0.6, n.h),
    surface: '#ffffff',
    text: oklch(0.22, n.C * 2, n.h),
    separator: oklch(0.9, n.C * 1.5, n.h)
  }

  const both = (target, p) => hex => passes(target, hex, p.bg) && passes(target, hex, p.surface)

  light.textMuted = solveLightness({ h: n.h, C: n.C * 2.5, ok: both(TARGETS.ui, light), prefer: 'light' }).hex
  light.border = solveLightness({ h: n.h, C: n.C * 2, ok: both(TARGETS.nonText, light), prefer: 'light' }).hex
  dark.textMuted = solveLightness({ h: n.h, C: n.C * 2, ok: both(TARGETS.ui, dark), prefer: 'dark' }).hex
  dark.border = solveLightness({ h: n.h, C: n.C * 2, ok: both(TARGETS.nonText, dark), prefer: 'dark' }).hex

  for (const r of ROLES) {
    const { h, C } = scheme.roles[ r ]
    // light: lightest tone that works as text on page/surface and under white labels
    light[ r ] = solveLightness({
      h, C, prefer: 'light',
      ok: hex => both(TARGETS.ui, light)(hex) && passes(TARGETS.ui, '#ffffff', hex)
    }).hex
    light[ `on-${ r }` ] = '#ffffff'
    // dark: darkest (most saturated) tone readable on dark surfaces and under dark labels
    const darkOk = hex => both(TARGETS.ui, dark)(hex) && passes(TARGETS.ui, dark.bg, hex)
    // an exact brand color is used as is where it passes; otherwise (and in
    // light mode, which needs a darker tone for white labels and text on
    // white) the nearest passing tone of its hue
    const { exact } = scheme.roles[ r ]
    if (exact !== void 0 && darkOk(exact)) dark[ r ] = exact
    else {
      dark[ r ] = solveLightness({ h, C, prefer: 'dark', ok: darkOk }).hex
      if (exact !== void 0) {
        console.warn(`note: ${ scheme.id } ${ r } ${ exact } misses the dark-mode targets (WCAG ${ TARGETS.ui.wcag } + APCA ${ TARGETS.ui.apca }); using ${ dark[ r ] }`)
      }
    }
    dark[ `on-${ r }` ] = dark.bg
  }

  const checks = [ ...pairs(light, 'light'), ...pairs(dark, 'dark') ]
  return { light, dark, checks }
}

function oklch (L, C, h) {
  return oklchToHex(L, C, h)
}
