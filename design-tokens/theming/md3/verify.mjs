// Checks quasarmdv3.css with the real Quasar components (UMD build) in
// Chromium:
//
//  1. contrast – every M3 color pair in quasarmdv3.css (role / on-role,
//     text on each surface, outline on surfaces), light and dark;
//  2. geometry & color – rendered sizes, corners, colors and typography of
//     the gallery (md3/demo/gallery.html) against the M3 spec values;
//  3. screenshots (--screenshots) – stock Quasar vs. M3, light and dark,
//     into md3/img/.
//
// Needs: sass-embedded, playwright, vue, quasar (UMD) and @quasar/extras
// (fonts) – from the workspace or NODE_PATH.
//
//   node design-tokens/theming/md3/verify.mjs [--screenshots]

import { createRequire } from 'node:module'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { apcaContrast, wcagContrast } from '../lib/color.mjs'
import { BASELINE, SHAPE, TYPESCALE } from './build.mjs'
import { customRoles } from './tones.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const theming = join(here, '..')
const root = join(theming, '../..')
const req = createRequire(join(root, 'ui/package.json'))
const requires = [
  req,
  createRequire(import.meta.url),
  ...(process.env.NODE_PATH || '').split(':').filter(Boolean).map(p => createRequire(join(p, 'x.js')))
]
// `file`: a file inside the package that must exist (the workspace's own
// `quasar` is ui/, whose dist/ only exists after a build)
const resolve = (name, file) => {
  for (const r of requires) {
    try {
      const found = r.resolve(name)
      if (!file || existsSync(join(dirname(found), file))) return found
    }
    catch {}
  }
  throw new Error(`${ name }${ file ? ` (${ file })` : '' } not found (pnpm install, or NODE_PATH)`)
}
const load = name => createRequire(import.meta.url)(resolve(name))

const shots = process.argv.includes('--screenshots')
let failed = 0
const check = (ok, label, detail = '') => {
  if (!ok) failed++
  console.log(`${ ok ? 'PASS' : 'FAIL' }  ${ label }${ detail ? ` – ${ detail }` : '' }`)
}

// ------------------------------------------------------------ 1. contrast

const palette = mode => ({ ...BASELINE[mode], ...customRoles(mode) })
for (const mode of [ 'light', 'dark' ]) {
  const p = palette(mode)
  const pairs = []
  for (const role of [ 'primary', 'secondary', 'tertiary', 'error', 'positive', 'info', 'warning' ]) {
    pairs.push([ `on-${ role }`, role, 4.5 ], [ `on-${ role }-container`, `${ role }-container`, 4.5 ])
  }
  const surfaces = Object.keys(p).filter(k => /^surface($|-container|-dim|-bright)/.test(k))
  for (const s of surfaces) {
    pairs.push([ 'on-surface', s, 4.5 ], [ 'on-surface-variant', s, 4.5 ], [ 'primary', s, 3 ], [ 'outline', s, 3 ])
  }
  pairs.push([ 'inverse-on-surface', 'inverse-surface', 4.5 ], [ 'inverse-primary', 'inverse-surface', 3 ])
  const bad = pairs
    .map(([ fg, bg, min ]) => ({ fg, bg, min, r: wcagContrast(p[fg], p[bg]), lc: Math.abs(apcaContrast(p[fg], p[bg])) }))
    .filter(x => x.r < x.min)
  check(bad.length === 0, `${ mode }: ${ pairs.length } color pairs meet WCAG 2.2 (text 4.5:1, outline/primary 3:1)`,
    bad.map(x => `${ x.fg } on ${ x.bg } ${ x.r.toFixed(2) }`).join(', '))
}

// ------------------------------------------------------------ page

const sass = load('sass-embedded')
const { chromium } = load('playwright')

const sassOptions = {
  syntax: 'indented',
  loadPaths: [ join(root, 'ui/src/css'), join(theming, 'dist') ],
  silenceDeprecations: [ 'import', 'global-builtin', 'color-functions', 'slash-div', 'mixed-decls' ],
  logger: sass.Logger.silent
}
const out = join(here, 'demo/dist')
mkdirSync(out, { recursive: true })
writeFileSync(join(out, 'quasar.stock.css'), sass.compileString("@import 'index'\n", sassOptions).css)
writeFileSync(join(out, 'quasar.bridged.css'), sass.compileString("@import 'quasar.variables.scss'\n@import 'index'\n", sassOptions).css)

const url = p => pathToFileURL(p).href
const extras = dirname(resolve('@quasar/extras/package.json'))
const head = css => [
  `<link rel="stylesheet" href="${ url(join(extras, 'exports/roboto-font/roboto-font.css')) }">`,
  `<link rel="stylesheet" href="${ url(join(extras, 'exports/material-icons/material-icons.css')) }">`,
  ...css.map(f => `<link rel="stylesheet" href="${ url(f) }">`)
].join('\n')
// Quasar's UMD build needs <body> to exist
const scripts = [
  `<script src="${ url(join(dirname(resolve('vue/package.json', 'dist/vue.global.prod.js')), 'dist/vue.global.prod.js')) }"></script>`,
  `<script src="${ url(join(dirname(resolve('quasar/package.json', 'dist/quasar.umd.prod.js')), 'dist/quasar.umd.prod.js')) }"></script>`
].join('\n')

const gallery = readFileSync(join(here, 'demo/gallery.html'), 'utf8')
const variants = {
  stock: [ join(out, 'quasar.stock.css') ],
  md3: [ join(out, 'quasar.bridged.css'), join(here, 'quasarmdv3.css') ]
}
for (const [ name, css ] of Object.entries(variants)) {
  writeFileSync(join(out, `${ name }.html`), gallery.replace(/^%HEAD%$/m, head(css)).replace(/^%SCRIPTS%$/m, scripts))
}

const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1180, height: 1040 } })
const open = async (name, query = '') => {
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  await page.goto(`${ url(join(out, `${ name }.html`)) }${ query }`)
  await page.waitForSelector('#card')
  await page.evaluate(() => document.fonts.ready)
  // overlays fade in (dialog .3s, notification 1s)
  await page.waitForTimeout(query.includes('overlay') ? 1300 : 400)
  return { page, errors }
}

// ------------------------------------------------------------ 2. rendering

const hex = s => {
  const srgb = s.match(/^color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)$/)
  if (srgb) s = `rgba(${ srgb.slice(1, 4).map(v => v * 255).join(', ') }, ${ srgb[4] ?? 1 })`
  const m = s.match(/rgba?\(([\d.]+),?\s*([\d.]+),?\s*([\d.]+)(?:[,/]\s*([\d.]+))?\)/)
  if (!m) return s
  const h = [ m[1], m[2], m[3] ].map(v => Math.round(+v).toString(16).padStart(2, '0')).join('')
  return m[4] !== undefined && +m[4] < 1 ? `#${ h }/${ (+m[4]).toFixed(2) }` : `#${ h }`
}
const px = v => `${ v }px`
const typeSize = role => px(TYPESCALE[role][0])

async function measure (page) {
  return page.evaluate(() => {
    const $ = s => document.querySelector(s)
    const cs = (el, pseudo) => getComputedStyle(el, pseudo || null)
    const box = el => el.getBoundingClientRect()
    const r = {}
    const btn = $('#btn-filled')
    r.btnHeight = box(btn).height
    r.btnRadius = cs(btn).borderTopLeftRadius
    r.btnTransform = cs(btn).textTransform
    r.btnBg = cs(btn).backgroundColor
    r.btnColor = cs(btn).color
    r.btnShadow = cs(btn, '::before').boxShadow
    r.btnPadding = cs(btn).paddingLeft
    r.btnFontSize = cs(btn).fontSize
    r.flatPadding = cs($('#btn-flat')).paddingLeft
    r.iconPadding = cs($('#btn-icon')).paddingLeft
    r.iconSize = cs($('#btn-icon .q-icon')).fontSize
    r.outlineBorder = cs($('#btn-outline'), '::before').borderTopColor
    r.tonalBg = cs($('#btn-tonal')).backgroundColor
    r.elevatedShadow = cs($('#btn-elevated'), '::before').boxShadow
    r.disabledBg = cs($('#btn-disabled')).backgroundColor
    r.disabledOpacity = cs($('#btn-disabled')).opacity
    r.round = [ box($('#btn-round')).width, box($('#btn-round')).height ]
    r.fab = [ box($('#btn-fab')).height, cs($('#btn-fab')).borderTopLeftRadius ]
    r.toolbarHeight = box($('#toolbar')).height
    r.toolbarTitleSize = cs($('#toolbar .q-toolbar__title')).fontSize
    r.tabTransform = cs($('#tabs .q-tab')).textTransform
    r.tabIndicator = box($('#tabs .q-tab__indicator')).height
    const filled = $('.field-filled .q-field__control')
    r.filledBg = cs(filled).backgroundColor
    r.filledRadius = cs(filled).borderRadius
    r.filledHeight = box(filled).height
    r.outlinedRadius = cs($('.field-outlined .q-field__control')).borderTopLeftRadius
    r.outlinedBorder = cs($('.field-outlined .q-field__control'), '::before').borderTopColor
    r.fieldFontSize = cs($('.field-outlined .q-field__native')).fontSize
    r.track = [ box($('#toggle-on .q-toggle__track')).width, box($('#toggle-on .q-toggle__track')).height ]
    r.thumbOn = box($('#toggle-on .q-toggle__thumb')).width
    r.thumbOff = box($('#toggle-off .q-toggle__thumb')).width
    r.trackOnBg = cs($('#toggle-on .q-toggle__track')).backgroundColor
    const inset = id => box($(`${ id } .q-toggle__thumb`)).left - box($(`${ id } .q-toggle__track`)).left
    // off: from the track's left edge; on: from its right edge
    r.thumbInset = [ inset('#toggle-off'), box($('#toggle-on .q-toggle__track')).right - box($('#toggle-on .q-toggle__thumb')).right ]
    r.segmentBg = cs($('.q-btn-toggle [aria-pressed="true"]')).backgroundColor
    r.checkbox = box($('.q-checkbox__bg')).width
    r.chip = [ box($('#chip')).height, cs($('#chip')).borderTopLeftRadius ]
    r.badgeHeight = box($('#badge')).height
    r.badgeColor = cs($('#badge')).color
    r.card = [ cs($('#card')).borderTopLeftRadius, cs($('#card')).backgroundColor, cs($('#card')).boxShadow ]
    r.itemHeight = box($('#item')).height
    r.bodyBg = cs(document.body).backgroundColor
    r.bodyColor = cs(document.body).color
    r.h4 = cs($('.text-h4')).fontSize
    r.h6 = cs($('.text-h6')).fontSize
    r.progress = [ box($('#progress')).height, cs($('#progress .q-linear-progress__track')).backgroundColor ]
    const dialog = $('#dialog')
    if (dialog) r.dialog = [ cs(dialog).borderTopLeftRadius, cs(dialog).backgroundColor ]
    const notify = $('.q-notification')
    if (notify) r.notify = [ cs(notify).backgroundColor, cs(notify).borderTopLeftRadius, cs(notify.querySelector('.q-notification__message')).color ]
    return r
  })
}

const expect = (mode, r) => {
  const p = palette(mode)
  const eq = (label, got, want) => check(got === want, `${ mode }: ${ label }`, `${ got }${ got === want ? '' : ` ≠ ${ want }` }`)
  if (mode === 'light') {
    eq('button height', r.btnHeight, 40)
    eq('button corner full', r.btnRadius, SHAPE.full)
    eq('button no uppercase', r.btnTransform, 'none')
    eq('button label-large size', r.btnFontSize, typeSize('label-large'))
    eq('button padding 24', r.btnPadding, '24px')
    eq('text button padding 12', r.flatPadding, '12px')
    eq('button with icon: leading 16', r.iconPadding, '16px')
    eq('button icon 18', r.iconSize, '18px')
    eq('filled: no elevation', r.btnShadow, 'none')
    eq('elevated button: level 1', r.elevatedShadow.includes('1px 2px 0px') && r.elevatedShadow.includes('1px 3px 1px'), true)
    eq('icon button 40×40', r.round.join('×'), '40×40')
    eq('FAB 56, large corner', r.fab.join(' '), `56 ${ SHAPE.large }`)
    eq('disabled button opacity', r.disabledOpacity, '1')
    eq('top app bar 64', r.toolbarHeight, 64)
    eq('top app bar title-large', r.toolbarTitleSize, typeSize('title-large'))
    eq('tabs no uppercase', r.tabTransform, 'none')
    eq('tab indicator 3px', r.tabIndicator, 3)
    eq('filled field corner', r.filledRadius, '4px 4px 0px 0px')
    eq('text field 56', r.filledHeight, 56)
    eq('outlined field corner', r.outlinedRadius, SHAPE['extra-small'])
    eq('field body-large input', r.fieldFontSize, typeSize('body-large'))
    eq('switch track 52×32', r.track.join('×'), '52×32')
    eq('switch handle on 24 / off 16', `${ r.thumbOn }/${ r.thumbOff }`, '24/16')
    eq('switch handle inset: off 8 / on 4', r.thumbInset.join('/'), '8/4')
    eq('checkbox 18', r.checkbox, 18)
    eq('chip 32, small corner', r.chip.join(' '), `32 ${ SHAPE.small }`)
    eq('badge 16', r.badgeHeight, 16)
    eq('card medium corner', r.card[0], SHAPE.medium)
    eq('card level 1', r.card[2].includes('1px 2px 0px') && r.card[2].includes('1px 3px 1px'), true)
    eq('list item 56', r.itemHeight, 56)
    eq('text-h4 = headline-large', r.h4, typeSize('headline-large'))
    eq('text-h6 = title-large', r.h6, typeSize('title-large'))
    eq('linear progress 4', r.progress[0], 4)
    if (r.dialog) eq('dialog extra-large corner', r.dialog[0], SHAPE['extra-large'])
    if (r.notify) eq('snackbar extra-small corner', r.notify[1], SHAPE['extra-small'])
  }
  eq('page surface', hex(r.bodyBg), p.surface)
  eq('page on-surface', hex(r.bodyColor), p['on-surface'])
  eq('filled button primary', hex(r.btnBg), p.primary)
  eq('filled button on-primary', hex(r.btnColor), p['on-primary'])
  eq('tonal button secondary-container', hex(r.tonalBg), p['secondary-container'])
  eq('outlined button outline', hex(r.outlineBorder), p.outline)
  eq('disabled container on-surface 12 %', hex(r.disabledBg), `${ p['on-surface'] }/0.12`)
  eq('switch track primary', hex(r.trackOnBg), p.primary)
  eq('selected segment secondary-container', hex(r.segmentBg), p['secondary-container'])
  eq('filled field surface-container-highest', hex(r.filledBg), p['surface-container-highest'])
  eq('outlined field outline', hex(r.outlinedBorder), p.outline)
  eq('card surface-container-low', hex(r.card[1]), p['surface-container-low'])
  eq('progress track secondary-container', hex(r.progress[1]), p['secondary-container'])
  if (r.dialog) eq('dialog surface-container-high', hex(r.dialog[1]), p['surface-container-high'])
  if (r.notify) eq('snackbar inverse-surface', hex(r.notify[0]), p['inverse-surface'])
  if (r.notify) eq('snackbar text inverse-on-surface', hex(r.notify[2]), p['inverse-on-surface'])
  eq('badge label on-error', hex(r.badgeColor), p['on-error'])
}

for (const mode of [ 'light', 'dark' ]) {
  const { page, errors } = await open('md3', `?overlay=1${ mode === 'dark' ? '&dark=1' : '' }`)
  check(errors.length === 0, `${ mode }: gallery renders without errors`, errors.join(' | '))
  await page.mouse.move(0, 0)
  expect(mode, await measure(page))
  await page.close()
}

// ------------------------------------------------------------ 3. screenshots

if (shots) {
  mkdirSync(join(here, 'img'), { recursive: true })
  for (const name of [ 'stock', 'md3' ]) {
    for (const mode of [ 'light', 'dark' ]) {
      for (const overlay of name === 'md3' ? [ false, true ] : [ false ]) {
        const { page } = await open(name, `?x=1${ overlay ? '&overlay=1' : '' }${ mode === 'dark' ? '&dark=1' : '' }`)
        await page.mouse.move(0, 0)
        await page.screenshot({ path: join(here, `img/${ name }-${ mode }${ overlay ? '-overlays' : '' }.png`), fullPage: true })
        await page.close()
      }
    }
  }
  console.log('screenshots → md3/img/')
}

await browser.close()
console.log(failed ? `\n${ failed } check(s) failed` : '\nall checks passed')
process.exit(failed ? 1 : 0)
