// Verifies the theming layer in a real browser (Playwright + Chromium):
//
//  1. transparency – Quasar compiled with dist/quasar.variables.scss
//     renders exactly like stock Quasar (every computed style of every
//     element in demo/markup.html is compared);
//  2. control – setting bridged custom properties changes the rendering;
//  3. schemes – each scheme/mode applies its colors, and the rendered
//     text/background pairs meet the contrast targets.
//
// It also writes demo/dist/ (compiled CSS + demo page) and the screenshots
// in img/ used by README.md.
//
//   node design-tokens/theming/verify.mjs [--screenshots]

import { createRequire } from 'node:module'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { wcagContrast } from './lib/color.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '../..')
const req = createRequire(join(root, 'ui/package.json'))
const load = name => {
  for (const r of [ req, createRequire(import.meta.url) ]) {
    try { return r(name) }
    catch {}
  }
  throw new Error(`${ name } not found (pnpm install, or NODE_PATH)`)
}
const sass = load('sass-embedded')
const { chromium } = load('playwright')

const options = {
  syntax: 'indented',
  loadPaths: [ join(root, 'ui/src/css'), join(here, 'dist') ],
  silenceDeprecations: [ 'import', 'global-builtin', 'color-functions', 'slash-div', 'mixed-decls' ],
  logger: sass.Logger.silent
}
// the same order the Quasar vite plugin injects: app variables, then Quasar's
const stockCss = sass.compileString("@import 'index'\n", options).css
const bridgedCss = sass.compileString("@import 'quasar.variables.scss'\n@import 'index'\n", options).css

const out = join(here, 'demo/dist')
mkdirSync(out, { recursive: true })
writeFileSync(join(out, 'quasar.stock.css'), stockCss)
writeFileSync(join(out, 'quasar.bridged.css'), bridgedCss)

const rawMarkup = readFileSync(join(here, 'demo/markup.html'), 'utf8')
const withDark = (html, dark) => html.replaceAll(/%DARK:([^%]*)%/g, (_, cls) => (dark ? cls : ''))
const markup = withDark(rawMarkup, false)
const read = f => readFileSync(join(here, f), 'utf8')
const page = (css, { scheme = '', dark = false, extra = '' } = {}) => `<!doctype html>
<html${ scheme ? ` data-scheme="${ scheme }"` : '' }><head><meta charset="utf-8">
<style>${ css }</style>${ extra }</head>
<body class="desktop no-touch body--${ dark ? 'dark' : 'light' }">${ withDark(rawMarkup, dark) }</body></html>`

const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1100, height: 900 } })
const tab = await ctx.newPage()

async function snapshot (html) {
  await tab.setContent(html)
  return tab.evaluate(() => {
    const props = [ ...getComputedStyle(document.body) ].filter(p => !p.startsWith('--'))
    return [ ...document.querySelectorAll('body *') ].map((el, i) => {
      const cs = getComputedStyle(el)
      const sel = `${ i }:${ el.tagName.toLowerCase() }.${ [ ...el.classList ].join('.') }`
      return [ sel, Object.fromEntries(props.map(p => [ p, cs.getPropertyValue(p) ])) ]
    })
  })
}

let failures = 0
const check = (ok, msg) => {
  console.log(`${ ok ? 'PASS' : 'FAIL' } ${ msg }`)
  if (!ok) failures++
}

// 1. transparency
const a = await snapshot(page(stockCss))
const b = await snapshot(page(bridgedCss))
const diffs = []
a.forEach(([ sel, styles ], i) => {
  for (const [ p, v ] of Object.entries(styles)) {
    if (b[ i ][ 1 ][ p ] !== v) diffs.push(`${ sel } ${ p }: ${ v } → ${ b[ i ][ 1 ][ p ] }`)
  }
})
check(diffs.length === 0, `bridge is transparent: ${ a.length } elements × ${ Object.keys(a[ 0 ][ 1 ]).length } properties identical${ diffs.length ? `\n  ${ diffs.slice(0, 15).join('\n  ') }` : '' }`)

// 2. control: a handful of bridged variables really drive the rendering
await tab.setContent(page(bridgedCss, {
  extra: `<style>:root {
    --q-button-border-radius: 0px; --q-button-font-weight: 700; --q-space-md: 20px;
    --q-h4-font-size: 40px; --q-generic-border-radius: 12px; --q-separator-color: rgb(255, 0, 0);
    --q-typography-font-family: monospace; --q-shadow-2: none; --q-tooltip-background: rgb(1, 2, 3);
  }</style>`
}))
const probes = await tab.evaluate(() => {
  const cs = s => getComputedStyle(document.querySelector(s))
  return {
    btnRadius: cs('#btn-standard').borderTopLeftRadius,
    btnWeight: cs('#btn-standard').fontWeight,
    btnShadow: getComputedStyle(document.querySelector('#btn-standard'), '::before').boxShadow,
    padding: cs('#pad-md').paddingTop,
    h4: cs('#h4').fontSize,
    cardRadius: cs('#card').borderTopLeftRadius,
    separator: cs('#separator').backgroundColor,
    font: cs('body').fontFamily
  }
})
check(probes.btnRadius === '0px', `--q-button-border-radius → QBtn border-radius (${ probes.btnRadius })`)
check(probes.btnWeight === '700', `--q-button-font-weight → QBtn font-weight (${ probes.btnWeight })`)
check(probes.btnShadow === 'none', `--q-shadow-2 → QBtn shadow follows $button-shadow alias (${ probes.btnShadow })`)
check(probes.padding === '20px', `--q-space-md → .q-pa-md (${ probes.padding })`)
check(probes.h4 === '40px', `--q-h4-font-size → .text-h4 (${ probes.h4 })`)
check(probes.cardRadius === '12px', `--q-generic-border-radius → QCard (${ probes.cardRadius })`)
check(probes.separator === 'rgb(255, 0, 0)', `--q-separator-color → QSeparator (${ probes.separator })`)
check(probes.font === 'monospace', `--q-typography-font-family → body (${ probes.font })`)

// 3. schemes
const schemes = JSON.parse(read('dist/schemes.json'))
const schemeCss = read('dist/schemes.css') + read('dist/theme-base.css')
const toHex = rgb => '#' + rgb.match(/\d+/g).slice(0, 3).map(n => Number(n).toString(16).padStart(2, '0')).join('')
const shots = process.argv.includes('--screenshots')
if (shots) mkdirSync(join(here, 'img'), { recursive: true })

for (const s of schemes) {
  for (const dark of [ false, true ]) {
    const mode = dark ? 'dark' : 'light'
    const p = s[ mode ]
    await tab.setContent(page(bridgedCss + schemeCss, { scheme: s.id, dark }))
    const r = await tab.evaluate(() => {
      const cs = s => getComputedStyle(document.querySelector(s))
      return {
        body: [ cs('body').color, cs('body').backgroundColor ],
        btn: [ cs('#btn-standard').color, cs('#btn-standard').backgroundColor ],
        flat: cs('#btn-flat').color,
        warning: [ cs('#badge-warning').color, cs('#badge-warning').backgroundColor ],
        field: getComputedStyle(document.querySelector('.q-field--outlined .q-field__control'), '::before').borderTopColor
      }
    })
    const [ bodyFg, bodyBg ] = r.body.map(toHex)
    const [ btnFg, btnBg ] = r.btn.map(toHex)
    const [ warnFg, warnBg ] = r.warning.map(toHex)
    const ok = bodyBg === p.bg && bodyFg === p.text && btnBg === p.primary && btnFg === p[ 'on-primary' ] && toHex(r.flat) === p.primary && warnBg === p.warning && toHex(r.field) === p.border
    check(ok, `${ s.id }/${ mode }: colors applied (body ${ bodyFg } on ${ bodyBg }, QBtn ${ btnFg } on ${ btnBg }, field border ${ toHex(r.field) })`)
    const contrasts = [ wcagContrast(bodyFg, bodyBg), wcagContrast(btnFg, btnBg), wcagContrast(toHex(r.flat), bodyBg), wcagContrast(warnFg, warnBg) ]
    check(contrasts.every((c, i) => c >= (i === 0 ? 7 : 4.5)), `${ s.id }/${ mode }: rendered contrast text ${ contrasts[ 0 ].toFixed(1) }, QBtn ${ contrasts[ 1 ].toFixed(1) }, flat ${ contrasts[ 2 ].toFixed(1) }, badge ${ contrasts[ 3 ].toFixed(1) }`)
    if (shots) await tab.screenshot({ path: join(here, `img/${ s.id }-${ mode }.png`), fullPage: true })
  }
}

// 4. Figma pipeline: Tokens Studio export → tokens-to-css → mapping.
//    The export holds Quasar's own defaults, so the result must look like
//    stock Quasar – in light and in dark mode.
const figmaCss = read('dist/figma/design-tokens.css') + read('dist/figma/quasar-mapping.css') + read('dist/theme-base.css')
for (const dark of [ false, true ]) {
  const probe = async css => {
    await tab.setContent(page(css, { dark }))
    return tab.evaluate(() => {
      const cs = (s, pseudo) => getComputedStyle(document.querySelector(s), pseudo)
      return {
        btnBg: cs('#btn-standard').backgroundColor,
        btnRadius: cs('#btn-standard').borderTopLeftRadius,
        btnPadding: cs('#btn-standard').padding,
        btnShadow: cs('#btn-standard', '::before').boxShadow,
        cardShadow: cs('#card').boxShadow,
        h4: [ cs('#h4').fontSize, cs('#h4').fontWeight, cs('#h4').lineHeight ],
        pad: cs('#pad-md').paddingTop,
        separator: cs('#separator').backgroundColor,
        bodyBg: cs('body').backgroundColor
      }
    })
  }
  // same color, other notation: color(srgb 0 0 0 / 0.2) vs rgba(0, 0, 0, 0.2);
  // an unpainted body (transparent) shows the white canvas
  const norm = v => JSON.stringify(v)
    .replaceAll(/color\(srgb ([\d.]+) ([\d.]+) ([\d.]+) \/ ([\d.]+)\)/g, (_, r, g, b, a) => `rgba(${ [ r, g, b ].map(x => Math.round(x * 255)).join(', ') }, ${ a })`)
    .replace('"rgba(0, 0, 0, 0)"', '"rgb(255, 255, 255)"')
    // tokens carry 4 decimals (2.5rem / 2.125rem = 1.1765 → 40.001px)
    .replaceAll(/(\d+\.\d+)px/g, (_, n) => `${ Math.round(n * 10) / 10 }px`)
  const stock = await probe(stockCss)
  const viaFigma = await probe(bridgedCss + figmaCss)
  if (dark) {
    // by design the exported elevation follows the theme's shadow color
    // (white in dark mode, like Quasar's $dark-shadow-*); stock Quasar keeps
    // black shadows on components without the dark prop
    const darkShadow = /rgba\(255, 255, 255, 0\.2\) 0px 1px 5px 0px/
    check(darkShadow.test(viaFigma.btnShadow), `Figma pipeline (dark): elevation uses the dark theme shadow color (${ viaFigma.btnShadow.slice(0, 40) }…)`)
    for (const k of [ 'btnShadow', 'cardShadow' ]) delete stock[ k ], delete viaFigma[ k ]
  }
  const diff = Object.keys(stock).filter(k => norm(stock[ k ]) !== norm(viaFigma[ k ]))
  check(diff.length === 0, `Figma pipeline (${ dark ? 'dark' : 'light' }): tokens → CSS → mapping renders like stock Quasar${ diff.length ? `\n  ${ diff.map(k => `${ k }: ${ JSON.stringify(stock[ k ]) } → ${ JSON.stringify(viaFigma[ k ]) }`).join('\n  ') }` : '' }`)
}

// demo pages (light + dark) with a scheme switcher, for manual review:
// open demo/dist/index.html in a browser
for (const dark of [ false, true ]) {
  const other = dark ? 'index.html' : 'dark.html'
  const btn = (label, onclick) => `<button class="q-btn q-btn-item non-selectable no-outline q-btn--flat q-btn--rectangle text-primary q-btn--actionable q-focusable q-hoverable" onclick="${ onclick }"><span class="q-focus-helper"></span><span class="q-btn__content text-center col items-center q-anchor--skip justify-center row"><span class="block">${ label }</span></span></button>`
  const switcher = `<div class="row items-center q-gutter-sm q-pa-sm" style="background:var(--app-surface)">
  <b class="q-ml-md">Schema:</b>${ schemes.map(s => btn(s.name, `location.hash='${ s.id }'`)).join('') }
  ${ btn(dark ? 'Light' : 'Dark', `location.href='${ other }'+location.hash`) }
</div>`
  writeFileSync(join(out, dark ? 'dark.html' : 'index.html'), `<!doctype html>
<html data-scheme="classic"><head><meta charset="utf-8"><title>Quasar Theming Demo</title>
<link rel="stylesheet" href="quasar.bridged.css">
<link rel="stylesheet" href="../../dist/schemes.css">
<link rel="stylesheet" href="../../dist/theme-base.css">
<script>const apply = () => { document.documentElement.dataset.scheme = location.hash.slice(1) || 'classic' }; apply(); addEventListener('hashchange', apply)</script>
</head><body class="desktop no-touch body--${ dark ? 'dark' : 'light' }">${ switcher }${ withDark(rawMarkup, dark) }</body></html>
`)
}

await browser.close()
console.log(failures === 0 ? '\nall checks passed' : `\n${ failures } check(s) failed`)
process.exit(failures === 0 ? 0 : 1)
