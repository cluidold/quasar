// Generates W3C DTCG (2025.10) design token files from Quasar's Sass
// variables (ui/src/css/variables.sass) and the CSS custom properties
// derived from them (ui/src/css/core/colors.sass, core/dark.sass).
//
//   node design-tokens/build.mjs
//
// Needs a Sass compiler: `sass-embedded` from ui's dependencies
// (pnpm install) or any resolvable `sass` package (NODE_PATH works).

import { createRequire } from 'node:module'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const variablesFile = join(root, 'ui/src/css/variables.sass')

function loadSass () {
  for (const base of [ join(root, 'ui/package.json'), import.meta.url ]) {
    const req = createRequire(base)
    for (const name of [ 'sass-embedded', 'sass' ]) {
      try { return req(name) }
      catch {}
    }
  }
  throw new Error('No Sass compiler found: run `pnpm install` (ui uses sass-embedded) or set NODE_PATH to a dir containing `sass`')
}

// ---------------------------------------------------------------------------
// 1. Evaluate every Sass variable into a plain JS structure

const sass = loadSass()

function convert (v) {
  if (v instanceof sass.SassNumber) {
    return { t: 'num', v: v.value, u: v.numeratorUnits.toArray().join('*') }
  }
  if (v instanceof sass.SassColor) {
    const ch = n => (typeof v.channel === 'function' ? v.channel(n) : v[ n ])
    return { t: 'color', r: ch('red'), g: ch('green'), b: ch('blue'), a: v.alpha }
  }
  if (v instanceof sass.SassString) return { t: 'str', v: v.text }
  if (v instanceof sass.SassMap) {
    const o = {}
    for (const [ k, val ] of v.contents) o[ k.text ?? String(k) ] = convert(val)
    return { t: 'map', v: o }
  }
  if (v instanceof sass.SassList) {
    return { t: 'list', sep: v.separator, v: v.asList.toArray().map(convert) }
  }
  return { t: 'other', v: String(v) }
}

let vars
sass.compileString(
  `@use 'sass:meta';\n@use 'variables' as v;\n$x: dump(meta.module-variables(v));`,
  {
    loadPaths: [ dirname(variablesFile) ],
    functions: {
      'dump($m)': ([ m ]) => {
        vars = convert(m).v
        return sass.sassNull
      }
    }
  }
)
sass.dispose?.()

// Plain `$a : $b` assignments, so tokens can keep the alias instead of
// a copied value (e.g. $button-shadow -> $shadow-2)
const sourceAliases = {}
for (const line of readFileSync(variablesFile, 'utf8').split('\n')) {
  const m = line.match(/^\$([\w-]+)\s*:\s*\$([\w-]+)\s*!default\s*$/)
  if (m !== null) sourceAliases[ m[ 1 ] ] = m[ 2 ]
}

// ---------------------------------------------------------------------------
// 2. Value helpers

const REM = 16 // browser default root font size, Quasar does not change it
const round = (n, d = 4) => Math.round(n * 10 ** d) / 10 ** d
const hex2 = n => Math.round(n).toString(16).padStart(2, '0')

function color ({ r, g, b, a }) {
  const out = {
    colorSpace: 'srgb',
    components: [ round(r / 255), round(g / 255), round(b / 255) ],
    hex: `#${ hex2(r) }${ hex2(g) }${ hex2(b) }`
  }
  if (a !== 1) out.alpha = round(a)
  return out
}
const rgba = (r, g, b, a) => color({ r, g, b, a })

// px / rem -> px dimension (Figma's variable import only understands px)
function dimension (n) {
  if (n.t !== 'num') return null
  if (n.u === 'px') return { value: round(n.v), unit: 'px' }
  if (n.u === 'rem') return { value: round(n.v * REM), unit: 'px' }
  if (n.u === '' && n.v === 0) return { value: 0, unit: 'px' }
  return null
}
const px = value => ({ value, unit: 'px' })

function duration (n) {
  if (n.u === 's') return { value: round(n.v * 1000), unit: 'ms' }
  if (n.u === 'ms') return { value: n.v, unit: 'ms' }
  return null
}

function cubicBezier (str) {
  const m = str.match(/^cubic-bezier\(([^)]+)\)$/)
  return m === null ? null : m[ 1 ].split(',').map(Number)
}

const token = ($type, $value, $description, ext) => {
  const t = { $type, $value }
  if ($description) t.$description = $description
  if (ext) t.$extensions = { 'com.quasar.source': ext }
  return t
}
const src = name => ({ sass: `$${ name }` })

// ---------------------------------------------------------------------------
// 3. Build the token tree

const tree = {}
const setPath = (obj, path, value) => {
  const keys = path.split('.')
  const last = keys.pop()
  for (const k of keys) obj = obj[ k ] ??= {}
  obj[ last ] = value
}
const paths = {} // sass var name -> token path, for aliases

function add (path, sassName, t) {
  setPath(tree, path, t)
  if (sassName !== null) paths[ sassName ] = path
}


// -- colors -----------------------------------------------------------------

const brand = [ 'primary', 'secondary', 'accent', 'positive', 'negative', 'info', 'warning', 'dark', 'dark-page' ]
for (const name of brand) {
  add(`color.brand.${ name }`, name, token('color', color(vars[ name ]), `--q-${ name }`, src(name)))
}

const palettes = [ ...new Set(
  Object.keys(vars).filter(k => /-1$/.test(k) && vars[ k ].t === 'color').map(k => k.slice(0, -2))
) ]
for (const p of palettes) {
  add(`color.palette.${ p }.base`, p, token('color', color(vars[ p ]), `.text-${ p } / .bg-${ p }`, src(p)))
  for (let i = 1; i <= 14; i++) {
    const n = `${ p }-${ i }`
    add(`color.palette.${ p }.${ i }`, n, token('color', color(vars[ n ]), i > 10 ? 'accent shade' : undefined, src(n)))
  }
}
// plain CSS in core/colors.sass, no Sass variable
add('color.white', null, token('color', rgba(255, 255, 255, 1), '.text-white / .bg-white', { css: 'core/colors.sass' }))
add('color.black', null, token('color', rgba(0, 0, 0, 1), '.text-black / .bg-black', { css: 'core/colors.sass' }))

const utilityColors = {
  'dimmed-background': 'overlay.dimmed',
  'light-dimmed-background': 'overlay.light-dimmed',
  'separator-color': 'separator.default',
  'separator-dark-color': 'separator.dark',
  'shadow-color': 'shadow.base',
  'dark-shadow-color': 'shadow.dark-base'
}
for (const [ n, p ] of Object.entries(utilityColors)) {
  add(`color.${ p }`, n, token('color', color(vars[ n ]), undefined, src(n)))
}

// --q-shadow-* are color-mix(shadow-color N%, transparent) in core/colors.sass
const shadowMix = { umbra: 0.2, penumbra: 0.14, ambient: 0.12, inset: 0.7, layout: 0.24 }
for (const [ mode, base ] of [ [ 'light', 'shadow-color' ], [ 'dark', 'dark-shadow-color' ] ]) {
  const c = vars[ base ]
  for (const [ part, a ] of Object.entries(shadowMix)) {
    const cssVar = mode === 'light' ? `--q-shadow-${ part }` : `--q-dark-shadow-${ part }`
    add(`color.shadow.${ mode }.${ part }`, null, token('color', rgba(c.r, c.g, c.b, a), `${ cssVar } = ${ Math.round(a * 100) }% of $${ base }`, { css: cssVar }))
  }
}
const cssVarToColor = {}
for (const part of Object.keys(shadowMix)) {
  cssVarToColor[ `--q-shadow-${ part }` ] = `{color.shadow.light.${ part }}`
  cssVarToColor[ `--q-dark-shadow-${ part }` ] = `{color.shadow.dark.${ part }}`
}

// -- spacing, gutters, breakpoints, grid --------------------------------------

add('spacing.base', 'space-base', token('dimension', dimension(vars[ 'space-base' ]), 'Base for the q-pa-* / q-ma-* / q-gutter-* scale', src('space-base')))
for (const [ size, val ] of Object.entries(vars.spaces.v)) {
  const x = dimension(val.v.x), y = dimension(val.v.y)
  add(`spacing.${ size }`, `space-${ size }`, token('dimension', x, `q-pa-${ size }, q-ma-${ size }`, src(`space-${ size }`)))
  if (x.value !== y.value) add(`spacing.${ size }-y`, null, token('dimension', y, undefined, src(`space-${ size }`)))
}
for (const [ size, val ] of Object.entries(vars[ 'flex-gutter' ].v)) {
  add(`gutter.${ size }`, size === 'none' ? null : `flex-gutter-${ size }`, token('dimension', dimension(val), `q-col-gutter-${ size }`, size === 'none' ? undefined : src(`flex-gutter-${ size }`)))
}
add('grid.columns', 'flex-cols', token('number', vars[ 'flex-cols' ].v, 'col-* grid columns', src('flex-cols')))

for (const s of [ 'xs', 'sm', 'md', 'lg' ]) {
  add(`breakpoint.${ s }.max`, `breakpoint-${ s }`, token('dimension', dimension(vars[ `breakpoint-${ s }` ]), `Screen.${ s } ends here`, src(`breakpoint-${ s }`)))
}
for (const [ s, val ] of Object.entries(vars.sizes.v)) {
  add(`breakpoint.${ s }.min`, s === 'xs' ? null : `breakpoint-${ s }-min`, token('dimension', dimension(val), undefined, src('sizes')))
}
add('size.ios-statusbar', 'ios-statusbar-height', token('dimension', dimension(vars[ 'ios-statusbar-height' ]), undefined, src('ios-statusbar-height')))

// -- typography -------------------------------------------------------------

const families = vars[ 'typography-font-family' ].v.map(s => s.v)
add('font.family.base', 'typography-font-family', token('fontFamily', families, undefined, src('typography-font-family')))
for (const [ w, val ] of Object.entries(vars[ 'text-weights' ].v)) {
  add(`font.weight.${ w }`, null, token('fontWeight', val.v, `text-weight-${ w }`, src('text-weights')))
}
add('font.size.body', 'body-font-size', token('dimension', dimension(vars[ 'body-font-size' ]), undefined, src('body-font-size')))
add('font.line-height.body', 'body-line-height', token('number', vars[ 'body-line-height' ].v, undefined, src('body-line-height')))
add('font.line-height.min', 'min-line-height', token('number', vars[ 'min-line-height' ].v, undefined, src('min-line-height')))

const weightAlias = {}
for (const [ w, val ] of Object.entries(vars[ 'text-weights' ].v)) weightAlias[ val.v ] = `{font.weight.${ w }}`

for (const [ name, def ] of Object.entries(vars.headings.v)) {
  const { size, 'line-height': lh, 'letter-spacing': ls, weight } = def.v
  const sizePx = dimension(size)
  const lsPx = ls.t === 'num' ? round(ls.v * sizePx.value, 3) : 0 // em -> px
  // Primitive parts too, so Figma (no composite variables) can bind them
  add(`font.size.${ name }`, null, token('dimension', sizePx, undefined, src(name)))
  add(`font.line-height.${ name }`, null, token('number', round(dimension(lh).value / sizePx.value), undefined, src(name)))
  add(`font.letter-spacing.${ name }`, null, token('dimension', px(lsPx), undefined, src(name)))
  add(`typography.${ name }`, name, token('typography', {
    fontFamily: '{font.family.base}',
    fontSize: `{font.size.${ name }}`,
    fontWeight: weightAlias[ weight.v ] ?? weight.v,
    letterSpacing: `{font.letter-spacing.${ name }}`,
    lineHeight: `{font.line-height.${ name }}`
  }, `.text-${ name }`, src(name)))
}

// -- radius, z-index ----------------------------------------------------------

add('radius.generic', 'generic-border-radius', token('dimension', dimension(vars[ 'generic-border-radius' ]), undefined, src('generic-border-radius')))
for (const k of Object.keys(vars).filter(k => k.startsWith('z-'))) {
  add(`z-index.${ k.slice(2) }`, k, token('number', vars[ k ].v, undefined, src(k)))
}

// -- motion -------------------------------------------------------------------

add('duration.animate', 'animate-duration', token('duration', duration(vars[ 'animate-duration' ]), 'animate.css helpers', src('animate-duration')))
add('duration.animate-delay', 'animate-delay', token('duration', duration(vars[ 'animate-delay' ]), undefined, src('animate-delay')))

const easings = {}
function transition (sassName, list) {
  const name = sassName.replace(/-transition$/, '')
  // [<property>] <duration> <cubic-bezier>
  const parts = list.v.filter(p => p.t === 'num' || p.t === 'str')
  const dur = parts.find(p => p.t === 'num')
  const bez = parts.map(p => (p.t === 'str' ? cubicBezier(p.v) : null)).find(Boolean)
  const key = bez.join(',')
  if (easings[ key ] === undefined) {
    easings[ key ] = `easing.${ name }`
    add(`easing.${ name }`, null, token('cubicBezier', bez, undefined, src(sassName)))
  }
  return token('transition', {
    duration: duration(dur),
    delay: { value: 0, unit: 'ms' },
    timingFunction: `{${ easings[ key ] }}`
  }, undefined, src(sassName))
}
for (const [ name, path ] of [
  [ 'generic-hover-transition', 'transition.hover' ],
  [ 'shadow-transition', 'transition.shadow' ],
  [ 'option-focus-transition', 'transition.option-focus' ]
]) add(path, name, transition(name, vars[ name ]))

// -- shadows ------------------------------------------------------------------

function shadowLayer (list) {
  const nums = list.v.filter(p => p.t === 'num')
  const colorPart = list.v.find(p => p.t === 'color' || (p.t === 'str' && p.v.startsWith('var(')))
  const inset = list.v.some(p => p.t === 'str' && p.v === 'inset')
  const shadowColor = colorPart.t === 'color' ? color(colorPart) : cssVarToColor[ colorPart.v.slice(4, -1) ]
  const [ offsetX, offsetY, blur, spread ] = nums.map(n => dimension(n) ?? px(0))
  return { color: shadowColor, offsetX, offsetY, blur, spread: spread ?? px(0), inset }
}
function shadow (name) {
  const v = vars[ name ]
  const layers = v.sep === ',' ? v.v : [ v ]
  return token('shadow', layers.map(shadowLayer), undefined, src(name))
}
for (const [ prefix, path ] of [
  [ 'shadow-', 'shadow.light.down' ], [ 'shadow-up-', 'shadow.light.up' ],
  [ 'dark-shadow-', 'shadow.dark.down' ], [ 'dark-shadow-up-', 'shadow.dark.up' ]
]) {
  for (let i = 0; i <= 24; i++) add(`${ path }.${ i }`, `${ prefix }${ i }`, shadow(`${ prefix }${ i }`))
}
add('shadow.light.inset', 'inset-shadow', shadow('inset-shadow'))
add('shadow.light.inset-down', 'inset-shadow-down', shadow('inset-shadow-down'))
add('shadow.dark.inset', 'inset-dark-shadow', shadow('inset-dark-shadow'))
add('shadow.dark.inset-down', 'inset-dark-shadow-down', shadow('inset-dark-shadow-down'))
add('shadow.light.layout', 'layout-shadow', shadow('layout-shadow'))
add('shadow.dark.layout', 'layout-shadow-dark', shadow('layout-shadow-dark'))

// -- component tokens ---------------------------------------------------------

const components = [
  'avatar', 'badge', 'banner', 'bar', 'breadcrumbs', 'button', 'carousel', 'chat-message',
  'checkbox', 'chip', 'color-picker', 'date', 'dialog', 'field', 'item', 'editor', 'knob',
  'radio', 'slide-item', 'slider', 'stepper', 'tabs', 'table', 'time', 'timeline', 'toolbar',
  'tree', 'layout', 'menu', 'rating', 'tooltip', 'uploader', 'option', 'input', 'img'
].sort((a, b) => b.length - a.length) // longest prefix wins (slide-item before slider…)

const skipped = []
for (const name of Object.keys(vars)) {
  const comp = components.find(c => name.startsWith(`${ c }-`))
  if (comp === undefined || paths[ name ] !== undefined) continue
  const prop = name.slice(comp.length + 1)
  const path = `component.${ comp }.${ prop }`
  const v = vars[ name ]
  const alias = sourceAliases[ name ]
  const aliasPath = alias !== undefined ? paths[ alias ] : undefined

  let t = null
  if (aliasPath !== undefined) {
    const target = aliasPath.split('.').reduce((o, k) => o[ k ], tree)
    t = token(target.$type, `{${ aliasPath }}`, undefined, src(name))
  }
  else if (v.t === 'color') t = token('color', color(v), undefined, src(name))
  else if (v.t === 'str' && v.v === 'normal' && /weight/.test(prop)) t = token('fontWeight', 400, undefined, src(name))
  else if (v.t === 'num' && v.u === 'em' && /letter-spacing/.test(prop)) {
    // em -> px against the sibling font size, when there is one in px/rem
    const fsName = name.replace(/letter-spacing$/, 'font-size')
    const fsPx = vars[ fsName ] === undefined ? null : dimension(vars[ fsName ])
    if (fsPx !== null) t = token('dimension', px(round(v.v * fsPx.value, 3)), `${ v.v }em of $${ fsName }`, src(name))
  }
  else if (v.t === 'num' && /weight/.test(prop)) t = token('fontWeight', v.v, undefined, src(name))
  else if (v.t === 'num' && v.u === '') t = token('number', v.v, undefined, src(name))
  else if (v.t === 'num' && dimension(v) !== null) t = token('dimension', dimension(v), undefined, src(name))
  else if (v.t === 'str' && v.v.startsWith('var(--q-')) {
    const brandName = v.v.slice(8, -1)
    if (paths[ brandName ] !== undefined) t = token('color', `{${ paths[ brandName ] }}`, undefined, src(name))
  }
  else if (v.t === 'list' && v.sep === ',' && v.v[ 0 ]?.t === 'list') {
    t = shadow(name)
  }
  else if (v.t === 'list' && v.sep === ' ' && v.v.length <= 4 && v.v.every(p => dimension(p) !== null)) {
    // CSS padding shorthand -> one token per side group
    const [ a, b ] = v.v.map(dimension)
    add(`${ path }-y`, null, token('dimension', a, undefined, src(name)))
    add(`${ path }-x`, null, token('dimension', b ?? a, undefined, src(name)))
    continue
  }
  else if (v.t === 'list' && v.sep === ' ' && v.v.length === 3 && v.v[ 2 ].t === 'color') {
    // border shorthand: <width> <style> <color>
    t = token('border', { width: dimension(v.v[ 0 ]), style: v.v[ 1 ].v, color: color(v.v[ 2 ]) }, undefined, src(name))
  }

  if (t === null) skipped.push(`$${ name }`)
  else add(path, name, t)
}

// QBtn's size="xs…xl" presets live in JS, not Sass
const useBtn = readFileSync(join(root, 'ui/src/components/btn/use-btn.js'), 'utf8')
const btnSizes = useBtn.match(/export const defaultSizes = \{([^}]+)\}/)[ 1 ]
for (const [ , size, value ] of btnSizes.matchAll(/(\w+):\s*(\d+)/g)) {
  add(`component.button.size.${ size }`, null, token('dimension', px(Number(value)), `QBtn size="${ size }" (font size)`, { js: `components/btn/use-btn.js defaultSizes.${ size }` }))
}
// .on-left / .on-right in core/positioning.sass
add('component.button.icon-gap', null, token('dimension', px(12), 'QBtn icon ↔ label gap (.on-left / .on-right)', { css: 'core/positioning.sass' }))
add('component.button.dense-icon-gap', null, token('dimension', px(6), 'QBtn dense icon ↔ label gap', { css: 'components/btn/QBtn.sass' }))

// ---------------------------------------------------------------------------
// 4. Figma variable files (native "Import variables", DTCG):
//    no composites, no aliases across files; one file per mode.

function resolve (value) {
  if (typeof value !== 'string' || !value.startsWith('{')) return value
  const target = value.slice(1, -1).split('.').reduce((o, k) => o[ k ], tree)
  return resolve(target.$value)
}

const figmaTypes = new Set([ 'color', 'dimension', 'number', 'fontWeight', 'fontFamily' ])
function pick (srcTree, filter) {
  const out = {}
  for (const [ k, v ] of Object.entries(srcTree)) {
    if (k.startsWith('$')) continue
    if (v.$type !== undefined) {
      if (!figmaTypes.has(v.$type) || !filter(v)) continue
      const n = { $type: v.$type, $value: v.$value }
      if (v.$type === 'fontWeight') n.$type = 'number'
      if (v.$type === 'fontFamily') {
        n.$type = 'string'
        n.$value = resolve(v.$value)[ 0 ]
      }
      if (v.$description) n.$description = v.$description
      out[ k ] = n
    }
    else {
      const sub = pick(v, filter)
      if (Object.keys(sub).length > 0) out[ k ] = sub
    }
  }
  return out
}
// within one file aliases are fine, but only if the target is in that file
function inlineForeignAliases (fileTree) {
  const has = p => p.split('.').reduce((o, k) => o?.[ k ], fileTree) !== undefined
  const walk = o => {
    for (const v of Object.values(o)) {
      if (v.$type !== undefined) {
        if (typeof v.$value === 'string' && v.$value.startsWith('{') && !has(v.$value.slice(1, -1))) {
          v.$value = resolve(v.$value)
        }
      }
      else if (typeof v === 'object') walk(v)
    }
  }
  walk(fileTree)
  return fileTree
}

const { component, ...base } = tree
const primitives = inlineForeignAliases(pick(base, () => true))
delete primitives.color.shadow // mode-dependent, lives in the theme files
const components_ = inlineForeignAliases({ component: pick({ component }, () => true).component })

// Semantic light/dark theme, values from variables.sass + core/dark.sass
const C = n => color(vars[ n ])
const theme = mode => {
  const dark = mode === 'dark'
  const sh = dark ? 'dark' : 'light'
  const c = p => ({ $type: 'color', $value: resolve(`{${ p }}`) })
  const v = (value, $description) => ({ $type: 'color', $value: value, $description })
  return {
    color: {
      background: {
        page: dark ? v(C('dark-page'), 'body.body--dark background (--q-dark-page)') : v(rgba(255, 255, 255, 1), 'body background'),
        surface: dark ? v(C('dark'), '.q-dark background (--q-dark)') : v(rgba(255, 255, 255, 1), '$menu-background'),
        dimmed: v(dark ? C('light-dimmed-background') : C('dimmed-background'), dark ? '$light-dimmed-background' : '$dimmed-background')
      },
      text: {
        default: dark ? v(rgba(255, 255, 255, 1), 'body.body--dark color') : v(C('input-text-color'), '$input-text-color'),
        muted: dark ? v(rgba(255, 255, 255, 0.7), 'QField dark label color') : v(C('input-label-color'), '$input-label-color')
      },
      separator: v(dark ? C('separator-dark-color') : C('separator-color'), dark ? '$separator-dark-color' : '$separator-color'),
      table: {
        hover: v(dark ? C('table-dark-hover-background') : C('table-hover-background')),
        selected: v(dark ? C('table-dark-selected-background') : C('table-selected-background'))
      },
      shadow: Object.fromEntries(Object.keys(shadowMix).map(p => [ p, c(`color.shadow.${ sh }.${ p }`) ]))
    }
  }
}

// ---------------------------------------------------------------------------
// 5. Tokens Studio for Figma (single file, sets + themes)
//    Tokens Studio predates the 2025.10 value objects: it wants strings
//    ("#1976d2", "16px"), its own type names and boxShadow layers, and
//    reads every top-level key as a token set.

const cssColor = c => {
  if (typeof c === 'string') return c // alias
  if (c.alpha === undefined) return c.hex
  const [ r, g, b ] = c.components.map(n => Math.round(n * 255))
  return `rgba(${ r }, ${ g }, ${ b }, ${ c.alpha })`
}
const cssDim = d => (typeof d === 'string' ? d : `${ d.value }${ d.unit }`)
const percent = n => `${ round(n * 100, 2) }%`
const weightNames = { 100: 'Thin', 200: 'ExtraLight', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold', 900: 'Black' }

// shadows & shadow colors become mode-agnostic; the theme set decides
const tsAlias = v => v
  .replace(/^\{shadow\.(light|dark)\.(down|up)\.(\d+)\}$/, '{elevation.$2.$3}')
  .replace(/^\{shadow\.(light|dark)\.([\w-]+)\}$/, '{elevation.$2}')
  .replace(/^\{color\.shadow\.(light|dark)\.([\w-]+)\}$/, '{theme.shadow.$2}')

function tsDimensionType (path) {
  if (/(^|\.)font-size|\.size\./.test(path) || /font-size$|fontsize$/.test(path)) return 'fontSizes'
  if (/letter-spacing/.test(path)) return 'letterSpacing'
  if (/line-height/.test(path)) return 'lineHeights'
  if (/radius/.test(path)) return 'borderRadius'
  if (/^spacing\.|^gutter\.|padding|gutter|distance/.test(path)) return 'spacing'
  if (/^breakpoint\.|height|width|size|top/.test(path)) return 'sizing'
  return 'dimension'
}

function tsToken (t, path) {
  const v = t.$value
  const out = (type, value) => {
    const n = { $type: type, $value: value }
    if (t.$description) n.$description = t.$description
    return n
  }
  const isAlias = typeof v === 'string' && v.startsWith('{')
  switch (t.$type) {
    case 'color': return out('color', isAlias ? tsAlias(v) : cssColor(v))
    case 'dimension': return out(tsDimensionType(path), isAlias ? v : cssDim(v))
    case 'number':
      if (/line-height/.test(path)) return out('lineHeights', isAlias ? v : percent(v))
      return out('number', v)
    case 'fontWeight': return out('fontWeights', isAlias ? v : (weightNames[ v ] ?? String(v)))
    case 'fontFamily': {
      const n = out('fontFamilies', v[ 0 ])
      n.$description = `CSS stack: ${ v.join(', ') }`
      return n
    }
    case 'typography': return out('typography', { ...v })
    case 'shadow': {
      if (isAlias) return out('boxShadow', tsAlias(v))
      return out('boxShadow', v.map(l => ({
        x: cssDim(l.offsetX),
        y: cssDim(l.offsetY),
        blur: cssDim(l.blur),
        spread: cssDim(l.spread),
        color: tsAlias(cssColor(l.color)),
        type: l.inset ? 'innerShadow' : 'dropShadow'
      })))
    }
    case 'border': return out('border', { color: cssColor(v.color), width: cssDim(v.width), style: v.style })
    case 'duration': return out('other', cssDim(v))
    case 'cubicBezier': return out('other', `cubic-bezier(${ v.join(', ') })`)
    case 'transition': {
      if (isAlias) return out('other', v)
      const bez = resolve(v.timingFunction)
      return out('other', `${ cssDim(v.duration) } cubic-bezier(${ bez.join(', ') })`)
    }
  }
  throw new Error(`no Tokens Studio mapping for ${ t.$type } (${ path })`)
}

function tsTree (srcTree, prefix = '') {
  const out = {}
  for (const [ k, v ] of Object.entries(srcTree)) {
    if (k.startsWith('$')) continue
    const path = prefix ? `${ prefix }.${ k }` : k
    out[ k ] = v.$type !== undefined ? tsToken(v, path) : tsTree(v, path)
  }
  return out
}

const { shadow: shadowTree, component: componentTree, ...coreTree } = tree
const { shadow: _modeShadowColors, ...coreColors } = coreTree.color
const tsCore = tsTree({ ...coreTree, color: coreColors })

const tsElevation = { elevation: tsTree(shadowTree.light, 'shadow.light') }

const tsTheme = mode => {
  const { color: c } = theme(mode)
  return { theme: tsTree(c, 'theme') }
}

const tokensStudio = {
  core: tsCore,
  'theme/light': tsTheme('light'),
  'theme/dark': tsTheme('dark'),
  elevation: tsElevation,
  components: tsTree({ component: componentTree }),
  $themes: [ 'light', 'dark' ].map(mode => ({
    id: mode,
    name: mode === 'light' ? 'Light' : 'Dark',
    group: 'Mode',
    selectedTokenSets: {
      core: 'enabled',
      [ `theme/${ mode }` ]: 'enabled',
      elevation: 'enabled',
      components: 'enabled'
    }
  })),
  $metadata: { tokenSetOrder: [ 'core', 'theme/light', 'theme/dark', 'elevation', 'components' ] }
}

// ---------------------------------------------------------------------------
// 6. Figma component-kit plugin: tokens inlined into figma-plugin/code.js
//    Variable names follow Tokens Studio's export ("color/brand/primary",
//    "theme/shadow/umbra"), so variables it created are reused.

const figmaValue = t => {
  const v = resolve(t.$value)
  switch (t.$type) {
    case 'color': {
      const [ r, g, b ] = v.components
      return { type: 'COLOR', value: { r, g, b, a: v.alpha ?? 1 } }
    }
    case 'dimension': return { type: 'FLOAT', value: v.value }
    case 'number': case 'fontWeight': return { type: 'FLOAT', value: v }
    case 'fontFamily': return { type: 'STRING', value: v[ 0 ] }
  }
  return null
}
const pluginVariables = {}
function collectVariables (srcTree, prefix) {
  for (const [ k, v ] of Object.entries(srcTree)) {
    if (k.startsWith('$')) continue
    const name = `${ prefix }/${ k }`
    if (v.$type === undefined) collectVariables(v, name)
    else {
      const fv = figmaValue(v)
      if (fv !== null) pluginVariables[ name ] = { ...fv, description: v.$description ?? '' }
    }
  }
}
collectVariables(coreColors, 'color')
collectVariables(tree.font, 'font')
collectVariables(component.button, 'component/button')
collectVariables(theme('light').color, 'theme')

const pluginElevation = {}
for (const [ level, t ] of Object.entries(shadowTree.light.down)) {
  pluginElevation[ `elevation/down/${ level }` ] = t.$value.map(l => ({
    color: tsAlias(l.color).slice(1, -1).replaceAll('.', '/'),
    x: l.offsetX.value, y: l.offsetY.value, blur: l.blur.value, spread: l.spread.value
  }))
}

const pluginCode = [
  '// GENERATED by design-tokens/build.mjs from figma-plugin/src/*.js; do not edit.',
  `const VARIABLES = ${ JSON.stringify(pluginVariables) }`,
  `const ELEVATION = ${ JSON.stringify(pluginElevation) }`,
  readFileSync(join(here, 'figma-plugin/src/button.js'), 'utf8')
].join('\n')

// ---------------------------------------------------------------------------
// 7. Write

const write = (file, data) => {
  const full = join(here, file)
  mkdirSync(dirname(full), { recursive: true })
  writeFileSync(full, JSON.stringify(data, null, 2) + '\n')
  console.log('wrote', file)
}
write('quasar.tokens.json', tree)
write('figma/primitives.tokens.json', primitives)
write('figma/components.tokens.json', components_)
write('figma/theme.light.tokens.json', theme('light'))
write('figma/theme.dark.tokens.json', theme('dark'))
write('tokens-studio/quasar.tokens-studio.json', tokensStudio)
writeFileSync(join(here, 'figma-plugin/code.js'), pluginCode)
console.log('wrote figma-plugin/code.js')
if (skipped.length > 0) console.log(`not representable as DTCG (em/%/vw/keywords): ${ skipped.join(', ') }`)
