// Generates everything in design-tokens/theming/dist plus the generated
// reference docs (VARIABLEN.md, KONTRAST.md):
//
//   dist/quasar.variables.scss   Sass → CSS custom property bridge
//   dist/theme-base.css          applies the --app-* semantics to Quasar
//   dist/schemes/<id>.css        one scheme (light on :root, dark on .body--dark)
//   dist/schemes.css             all schemes, switchable via <html data-scheme>
//
//   node design-tokens/theming/build.mjs
//
// Needs runtime-vars.json from probe-runtime-vars.mjs (rerun that after
// changing ui/src/css or any component .sass file).

import { createRequire } from 'node:module'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { ROLES, SCHEMES, TARGETS } from './schemes.config.mjs'
import { solveScheme } from './lib/solve-scheme.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '../..')
const cssDir = join(root, 'ui/src/css')
const dist = join(here, 'dist')

function loadSassEmbedded () {
  for (const base of [ join(root, 'ui/package.json'), import.meta.url ]) {
    try { return createRequire(base)('sass-embedded') }
    catch {}
  }
  throw new Error('sass-embedded not found: run `pnpm install` (or set NODE_PATH)')
}
const sass = loadSassEmbedded()

const write = (file, content) => {
  const full = join(here, file)
  mkdirSync(dirname(full), { recursive: true })
  writeFileSync(full, content)
  console.log('wrote', file)
}

// ------------------------------------------------------------------------
// 1. Quasar's Sass variables: names (source order), CSS default values

const sassOptions = {
  syntax: 'indented',
  loadPaths: [ cssDir ],
  silenceDeprecations: [ 'import', 'global-builtin', 'color-functions', 'slash-div', 'mixed-decls' ],
  logger: sass.Logger.silent
}

// every variable printed the way Sass would emit it into CSS
const dumped = sass.compileString(
  [
    "@use 'sass:meta'",
    "@use 'variables' as v",
    '.dump',
    '  @each $name, $value in meta.module-variables(v)',
    "    @if meta.type-of($value) != 'map'",
    '      --x-#{$name}: #{meta.inspect($value)}'
  ].join('\n') + '\n',
  sassOptions
).css
const defaults = new Map()
for (const m of dumped.matchAll(/--x-([\w-]+):\s*([^;]*);/g)) defaults.set(m[ 1 ], m[ 2 ].trim())

const source = readFileSync(join(cssDir, 'variables.sass'), 'utf8')
const names = [ ...source.matchAll(/^\$([\w-]+)\s*:/gm) ].map(m => m[ 1 ])
const aliasOf = {}
for (const m of source.matchAll(/^\$([\w-]+)\s*:\s*\$([\w-]+)\s*!default\s*$/gm)) aliasOf[ m[ 1 ] ] = m[ 2 ]

const probe = JSON.parse(readFileSync(join(here, 'runtime-vars.json'), 'utf8'))
const status = new Map(probe.results.map(r => [ r.name, r ]))

// Quasar already exposes these as runtime custom properties (core/colors.sass)
const NATIVE = [ 'primary', 'secondary', 'accent', 'positive', 'negative', 'info', 'warning', 'dark', 'dark-page', 'shadow-color', 'dark-shadow-color' ]

// Sass maps that work with var() inside every value (verified by compiling)
const SPACE_SIZES = [ 'none', 'xs', 'sm', 'md', 'lg', 'xl' ]
const HEADINGS = [ 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'subtitle1', 'subtitle2', 'body1', 'body2', 'overline', 'caption' ]
const HEADING_KEYS = { size: 'font-size', 'line-height': 'line-height', 'letter-spacing': 'letter-spacing', weight: 'font-weight' }
const WEIGHTS = [ 'thin', 'light', 'regular', 'medium', 'bold', 'bolder' ]

const mapDefaults = sass.compileString(
  [
    "@use 'sass:map'",
    "@use 'sass:meta'",
    "@use 'variables' as v",
    '.dump',
    ...SPACE_SIZES.map(s => `  --x-space-${ s }: #{meta.inspect(map.get(v.$space-${ s }, x))}`),
    ...HEADINGS.flatMap(h => Object.keys(HEADING_KEYS).map(k => `  --x-${ h }-${ k }: #{meta.inspect(map.get(v.$${ h }, ${ k }))}`)),
    ...WEIGHTS.map(w => `  --x-weight-${ w }: #{meta.inspect(map.get(v.$text-weights, ${ w }))}`)
  ].join('\n') + '\n',
  sassOptions
).css
const mapDefault = key => mapDefaultsMap.get(key)
const mapDefaultsMap = new Map([ ...mapDefaults.matchAll(/--x-([\w-]+):\s*([^;]*);/g) ].map(m => [ m[ 1 ], m[ 2 ].trim() ]))

const cssVar = name => `--q-${ name }`

// ------------------------------------------------------------------------
// 2. Grouping for the bridge file and the reference

// color palettes: "<name>-1" … "<name>-14" holding colors ($shadow-1 is not one)
const PALETTES = [ ...new Set(names.filter(n => /-1$/.test(n) && /^#[0-9a-f]{3,8}$/i.test(defaults.get(n) ?? '')).map(n => n.slice(0, -2))) ]
const COMPONENTS = [
  'avatar', 'badge', 'banner', 'bar', 'breadcrumbs', 'button', 'carousel', 'chat-message',
  'checkbox', 'chip', 'color-picker', 'date', 'dialog', 'field', 'item', 'editor', 'knob',
  'radio', 'slide-item', 'slider', 'stepper', 'tabs', 'table', 'time', 'timeline', 'toolbar',
  'tree', 'layout', 'menu', 'rating', 'tooltip', 'uploader', 'option', 'input', 'img'
].sort((a, b) => b.length - a.length)

const GROUPS = [
  [ 'Farben – Marke & Dark Mode', n => NATIVE.includes(n) ],
  [ 'Farben – Palette', n => PALETTES.some(p => n === p || new RegExp(`^${ p }-\\d+$`).test(n)) ],
  [ 'Farben – Hilfsfarben', n => /^(dimmed-background|light-dimmed-background|separator-color|separator-dark-color)$/.test(n) ],
  [ 'Abstände (Spacing)', n => /^space/.test(n) || n === 'spaces' ],
  [ 'Layout, Grid & Breakpoints', n => /^(flex-|breakpoint-|sizes$|ios-statusbar-height)/.test(n) ],
  [ 'Typografie', n => /^(body-|typography-|min-line-height|headings|h-tags|text-weights)/.test(n) || HEADINGS.includes(n) ],
  [ 'Radius', n => n === 'generic-border-radius' ],
  [ 'Schatten & Elevation', n => /shadow|^elevation|^inset/.test(n) && !COMPONENTS.some(c => n.startsWith(`${ c }-`)) ],
  [ 'Ebenen (z-index)', n => /^z-/.test(n) ],
  [ 'Animation & Übergänge', n => /^animate-|^generic-hover-transition$/.test(n) ],
  [ 'Komponenten', n => COMPONENTS.some(c => n.startsWith(`${ c }-`)) ]
]
const groupOf = n => (GROUPS.find(([ , test ]) => test(n)) ?? [ 'Sonstiges' ])[ 0 ]
const componentOf = n => COMPONENTS.find(c => n.startsWith(`${ c }-`))

// ------------------------------------------------------------------------
// 3. Bridge: src/css/quasar.variables.scss

const bridged = new Map() // sass name -> { css, fallback }
const bridgeLines = []
const MAP_VARS = new Set([ ...SPACE_SIZES.map(s => `space-${ s }`), ...HEADINGS, 'text-weights' ])

let currentGroup = null
for (const name of names) {
  const group = groupOf(name)
  const st = status.get(name)
  let line = null

  if (MAP_VARS.has(name)) {
    if (name.startsWith('space-')) {
      const size = name.slice(6)
      const v = `var(${ cssVar(name) }, ${ mapDefault(`space-${ size }`) })`
      line = `$${ name }: (x: ${ v }, y: ${ v });`
      bridged.set(name, { css: cssVar(name), fallback: mapDefault(`space-${ size }`) })
    }
    else if (name === 'text-weights') {
      const parts = WEIGHTS.map(w => {
        const d = mapDefault(`weight-${ w }`)
        bridged.set(`text-weights.${ w }`, { css: `--q-font-weight-${ w }`, fallback: d })
        return `${ w }: var(--q-font-weight-${ w }, ${ d })`
      })
      line = `$text-weights: (${ parts.join(', ') });`
    }
    else {
      const parts = Object.entries(HEADING_KEYS).map(([ k, suffix ]) => {
        const d = mapDefault(`${ name }-${ k }`)
        bridged.set(`${ name }.${ k }`, { css: `--q-${ name }-${ suffix }`, fallback: d })
        return `${ k }: var(--q-${ name }-${ suffix }, ${ d })`
      })
      line = `$${ name }: (${ parts.join(', ') });`
    }
  }
  else if (st?.status === 'runtime' && !NATIVE.includes(name) && defaults.has(name)) {
    const alias = aliasOf[ name ]
    // keep Quasar's own aliasing alive at runtime: $button-shadow → $shadow-2
    const fallback = alias !== undefined && bridged.has(alias) ? `#{$${ alias }}` : defaults.get(name)
    line = `$${ name }: var(${ cssVar(name) }, ${ fallback });`
    bridged.set(name, { css: cssVar(name), fallback: alias !== undefined && bridged.has(alias) ? `var(${ cssVar(alias) })` : defaults.get(name), alias: bridged.has(alias) ? alias : undefined })
  }

  if (line !== null) {
    if (group !== currentGroup) {
      bridgeLines.push('', `// ${ group }`)
      currentGroup = group
    }
    bridgeLines.push(line)
  }
}

write('dist/quasar.variables.scss', [
  '// GENERATED by design-tokens/theming/build.mjs – do not edit by hand.',
  '//',
  '// Copy to src/css/quasar.variables.scss (Quasar CLI) or point the vite',
  '// plugin\'s `sassVariables` option at it. Every Quasar Sass variable that',
  '// can be driven at runtime becomes `var(--q-<name>, <Quasar default>)`,',
  '// so nothing changes until a theme sets the custom property.',
  '//',
  '// Not bridged (Sass-only, see VARIABLEN.md): brand colors (already',
  '// --q-primary …), breakpoints, flex gutters, values Quasar does math with.',
  ...bridgeLines,
  ''
].join('\n'))

// ------------------------------------------------------------------------
// 4. Color schemes

const solved = SCHEMES.map(s => ({ ...s, ...solveScheme(s) }))
const failing = solved.flatMap(s => s.checks.filter(c => !c.pass).map(c => `${ s.id } ${ c.mode }: ${ c.label }`))
if (failing.length > 0) throw new Error(`contrast targets missed:\n${ failing.join('\n') }`)

function schemeVars (p, other) {
  const v = {}
  for (const r of ROLES) v[ `--q-${ r }` ] = p[ r ]
  // --q-dark / --q-dark-page are the dark surfaces in both modes (bg-dark, q-dark)
  v[ '--q-dark' ] = other.surface ?? p.surface
  v[ '--q-dark-page' ] = other.bg ?? p.bg
  v[ '--app-bg' ] = p.bg
  v[ '--app-surface' ] = p.surface
  v[ '--app-text' ] = p.text
  v[ '--app-text-muted' ] = p.textMuted
  v[ '--app-border' ] = p.border
  v[ '--app-separator' ] = p.separator
  for (const r of ROLES) v[ `--app-on-${ r }` ] = p[ `on-${ r }` ]
  return v
}
const block = (selector, vars, extra = []) =>
  `${ selector } {\n${ [ ...Object.entries(vars).map(([ k, val ]) => `  ${ k }: ${ val };`), ...extra ].join('\n') }\n}`

// bridged Quasar variables a scheme sets on top of the brand colors
const bridgedSchemeVars = (light, dark) => ({
  light: {
    '--q-separator-color': light.separator,
    '--q-separator-dark-color': dark.separator,
    '--q-input-text-color': light.text,
    '--q-input-label-color': light.textMuted
  },
  dark: {}
})

function schemeCss (s, rootSel, darkSel) {
  const extra = bridgedSchemeVars(s.light, s.dark)
  const lightVars = { ...schemeVars(s.light, s.dark), ...extra.light }
  const darkVars = { ...schemeVars(s.dark, s.dark), ...extra.dark }
  return [
    `/* ${ s.name } – ${ s.description } */`,
    block(rootSel, lightVars, [ '  color-scheme: light;' ]),
    block(darkSel, darkVars, [ '  color-scheme: dark;' ])
  ].join('\n')
}

const header = '/* GENERATED by design-tokens/theming/build.mjs from schemes.config.mjs – do not edit by hand. */\n'
for (const s of solved) {
  write(`dist/schemes/${ s.id }.css`, header + schemeCss(s, ':root', 'body.body--dark') + '\n')
}
write('dist/schemes.css', header + solved.map((s, i) => schemeCss(
  s,
  i === 0 ? `:root, :root[data-scheme="${ s.id }"]` : `:root[data-scheme="${ s.id }"]`,
  i === 0 ? `body.body--dark, :root[data-scheme="${ s.id }"] body.body--dark` : `:root[data-scheme="${ s.id }"] body.body--dark`
)).join('\n\n') + '\n')

write('dist/theme-base.css', [
  '/* GENERATED by design-tokens/theming/build.mjs – do not edit by hand.',
  ' *',
  ' * Applies a scheme\'s --app-* semantics to Quasar. Load after quasar.css.',
  ' * Every rule falls back to Quasar\'s defaults when no scheme is loaded. */',
  '',
  'body, body.body--dark {',
  '  background: var(--app-bg, #fff);',
  '  color: var(--app-text, inherit);',
  '}',
  'body.body--dark {',
  '  background: var(--app-bg, var(--q-dark-page));',
  '  color: var(--app-text, #fff);',
  '}',
  '',
  '/* Labels on brand fills: QBtn, QBadge, QChip … default to text-white,',
  '   which is unreadable on light dark-mode tones (and on warning). */',
  ...ROLES.map(r => `.bg-${ r }.text-white { color: var(--app-on-${ r }, #fff) !important; }`),
  '',
  '/* QBadge has no text-* class unless text-color is set; its label is a',
  '   hard-coded white (QBadge.sass), unreadable on light dark-mode tones. */',
  '.q-badge { color: var(--app-on-primary, #fff); }',
  ...ROLES.map(r => `.q-badge.bg-${ r }:not([class*="text-"]) { color: var(--app-on-${ r }, #fff); }`),
  '',
  '/* QField borders are hard-coded in QField.sass (rgba(0,0,0,.24) /',
  '   rgba(255,255,255,.6), about 1.6:1) – below WCAG 1.4.11 (3:1). */',
  '.q-field--outlined .q-field__control:before,',
  '.q-field--standard .q-field__control:before {',
  '  border-color: var(--app-border, rgba(0, 0, 0, 0.24));',
  '}',
  '.q-field--dark.q-field--outlined .q-field__control:before,',
  '.q-field--dark.q-field--standard .q-field__control:before {',
  '  border-color: var(--app-border, rgba(255, 255, 255, 0.6));',
  '}',
  ''
].join('\n'))

// ------------------------------------------------------------------------
// 5. Docs: VARIABLEN.md (reference) and KONTRAST.md (contrast report)

const md = s => String(s).replaceAll('|', '\\|')
const STATUS_LABEL = {
  runtime: '✅ Laufzeit',
  native: '✅ nativ',
  'compile-time': '⚙️ Build-Zeit',
  broken: '⚙️ Build-Zeit',
  unused: '–',
  indirect: '⚙️ Build-Zeit'
}
function reason (name) {
  const st = status.get(name)
  if (st === undefined) return ''
  if (st.status === 'broken') return 'Quasar rechnet damit (z. B. `-$x`), `var()` ergäbe ungültiges CSS'
  if (st.status === 'unused') return 'wird von keiner CSS-Regel verwendet'
  if (st.status === 'compile-time') {
    if (/media query/.test(st.reason)) return '`@media` erlaubt kein `var()`'
    if (/is not a map/.test(st.reason)) return 'Map – Einzelwerte siehe Zeilen darunter'
    if (/Undefined operation|is not a number/.test(st.reason)) return 'Quasar rechnet damit in Sass'
    return 'wird in Sass ausgewertet'
  }
  return ''
}

const rows = [] // [group, component, cssVariable, sassVariable, default, status, note]
for (const name of names) {
  const group = groupOf(name)
  const comp = group === 'Komponenten' ? componentOf(name) : ''
  if (NATIVE.includes(name)) {
    rows.push([ group, comp, `--q-${ name }`, `$${ name }`, defaults.get(name), 'native', 'Quasar setzt die Variable selbst (`setCssVar()` möglich)' ])
    continue
  }
  if (MAP_VARS.has(name)) {
    rows.push([ group, comp, '', `$${ name }`, '(Map)', 'compile-time', 'Map – Einzelwerte siehe Zeilen darunter' ])
    for (const [ key, b ] of bridged) {
      if (key === name || key.startsWith(`${ name }.`)) rows.push([ group, comp, b.css, `$${ name }${ key.includes('.') ? ` → ${ key.split('.')[ 1 ] }` : '' }`, b.fallback, 'runtime', '' ])
    }
    continue
  }
  const b = bridged.get(name)
  if (b !== undefined) {
    rows.push([ group, comp, b.css, `$${ name }`, b.alias !== undefined ? `\`var(${ cssVar(b.alias) })\`` : b.fallback, 'runtime', b.alias !== undefined ? `folgt \`$${ b.alias }\`` : '' ])
  }
  else {
    const st = status.get(name)?.status ?? 'compile-time'
    rows.push([ group, comp, '', `$${ name }`, defaults.get(name) ?? '(Map)', st, reason(name) ])
  }
}

const NATIVE_RUNTIME = [
  [ '--q-transition-duration', 'Dauer der Quasar-Übergänge (`q-transition--*`)', 'wird von Komponenten pro Instanz gesetzt' ],
  [ '--q-transition-easing', 'Easing der Quasar-Übergänge', 'global überschreibbar' ],
  [ '--q-linear-progress-speed', 'Animationsdauer QLinearProgress (Standard `.3s`)', 'Prop `animation-speed` setzt sie inline' ],
  [ '--q-skeleton-speed', 'Animationsdauer QSkeleton (Standard `1500ms`)', 'Prop `animation-speed` setzt sie inline' ],
  [ '--q-safe-area-inset-top / -bottom', 'Sichere Bereiche (Notch) für Dialoge/Layout', 'von Quasar je Plattform gesetzt' ],
  [ '--q-drawer-width', 'Aktuelle Breite des QDrawer', 'nur lesen – Quasar setzt sie inline' ],
  [ '--q-dialog-viewport-height', 'Sichtbare Höhe für QDialog', 'nur lesen – Quasar setzt sie inline' ],
  [ '--q-fab-stagger', 'Verzögerung der QFab-Aktionen', 'Prop `stagger` setzt sie inline' ],
  [ '--q-pagination-gutter-parent / -child', 'Abstände in QPagination', 'Prop `gutter` setzt sie inline' ],
  [ '--q-virtual-scroll-item-height / -width', 'Platzhaltergröße im QVirtualScroll', 'Quasar setzt sie inline' ],
  [ '--q-shadow-umbra / -penumbra / -ambient / -inset / -layout', 'Schattenfarben, aus `--q-shadow-color` gemischt', 'über `--q-shadow-color` steuern' ],
  [ '--q-dark-shadow-umbra / … / -layout', 'dito für Dark Mode', 'über `--q-dark-shadow-color` steuern' ]
]

const counts = { runtime: 0, native: 0, build: 0 }
for (const r of rows) {
  if (r[ 5 ] === 'runtime') counts.runtime++
  else if (r[ 5 ] === 'native') counts.native++
  else if (r[ 5 ] !== 'unused' && !r[ 6 ].startsWith('Map')) counts.build++
}
// groups in GROUPS order (colors first), not in source order
const groupNames = GROUPS.map(([ g ]) => g).filter(g => rows.some(r => r[ 0 ] === g))

const ref = [
  '# Quasar CSS-Variablen – Referenz',
  '',
  '> Generiert von `design-tokens/theming/build.mjs` – nicht von Hand bearbeiten.',
  '',
  `Insgesamt **${ counts.native + counts.runtime } CSS-Variablen** steuern Quasar zur Laufzeit:`,
  `${ counts.native } stellt Quasar selbst bereit (✅ nativ), ${ counts.runtime } entstehen durch die`,
  'Brücke `dist/quasar.variables.scss` (✅ Laufzeit). Weitere ' + counts.build + ' Sass-Variablen lassen sich',
  'nur beim Build über `src/css/quasar.variables.scss` ändern (⚙️ Build-Zeit).',
  '',
  'Die Werte in „Standard“ sind Quasars Originalwerte; solange eine Variable nicht',
  'gesetzt ist, gilt dieser Wert (er steckt als Fallback in `var(--q-…, <Standard>)`).',
  '',
  '## Inhalt',
  '',
  ...groupNames.map(g => `- [${ g }](#${ g.toLowerCase().replaceAll(/[^a-z0-9äöüß -]/g, '').replaceAll(' ', '-') })`),
  '- [Weitere native Laufzeit-Variablen](#weitere-native-laufzeit-variablen)',
  '- [Erweiterung: semantische `--app-*`-Variablen](#erweiterung-semantische---app--variablen)',
  ''
]
const short = v => (v !== undefined && v.length > 90 ? `${ v.slice(0, 87) }…` : v)
const table = list => [
  '| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |',
  '| --- | --- | --- | --- | --- |',
  ...list.map(r => `| ${ r[ 2 ] ? `\`${ r[ 2 ] }\`` : '–' } | \`${ md(r[ 3 ]) }\` | ${ r[ 4 ] === undefined ? '' : r[ 4 ].startsWith('`') ? md(r[ 4 ]) : `\`${ md(short(r[ 4 ])) }\`` } | ${ STATUS_LABEL[ r[ 5 ] ] } | ${ md(r[ 6 ]) } |`)
]
for (const g of groupNames) {
  ref.push(`## ${ g }`, '')
  const inGroup = rows.filter(r => r[ 0 ] === g)
  if (g === 'Komponenten') {
    for (const c of [ ...new Set(inGroup.map(r => r[ 1 ])) ]) {
      ref.push(`### ${ c }`, '', ...table(inGroup.filter(r => r[ 1 ] === c)), '')
    }
  }
  else if (g === 'Farben – Palette') {
    ref.push('Die 19 Material-Paletten (`.text-red-5`, `.bg-blue-grey-2`, …) – jeweils Basis plus Stufen 1–14.', '', '<details><summary>Alle ' + inGroup.length + ' Palettenfarben anzeigen</summary>', '', ...table(inGroup), '', '</details>', '')
  }
  else ref.push(...table(inGroup), '')
}
ref.push(
  '## Weitere native Laufzeit-Variablen',
  '',
  'Diese Variablen stammen nicht aus Sass-Variablen, sondern stehen direkt in Quasars CSS/JS.',
  '',
  '| CSS-Variable | Zweck | Hinweis |',
  '| --- | --- | --- |',
  ...NATIVE_RUNTIME.map(([ v, purpose, note ]) => `| \`${ v }\` | ${ purpose } | ${ note } |`),
  '',
  '## Erweiterung: semantische `--app-*`-Variablen',
  '',
  'Nicht Teil von Quasar – sie kommen aus den Farbschemata und werden von',
  '`dist/theme-base.css` angewandt. Eigene Komponenten sollten sie statt fester Farben nutzen.',
  '',
  '| CSS-Variable | Zweck |',
  '| --- | --- |',
  '| `--app-bg` | Seitenhintergrund (`body`) |',
  '| `--app-surface` | Flächen: Karten, Menüs, Dialoge |',
  '| `--app-text` | Fließtext (Kontrast ≥ 7:1, APCA Lc ≥ 90) |',
  '| `--app-text-muted` | Sekundärtext (≥ 4,5:1, Lc ≥ 60) |',
  '| `--app-border` | Rahmen von Eingabefeldern & Bedienelementen (≥ 3:1, Lc ≥ 45) |',
  '| `--app-separator` | dekorative Trennlinien (keine Kontrastpflicht) |',
  ...ROLES.map(r => `| \`--app-on-${ r }\` | Text/Icons auf \`bg-${ r }\` |`),
  ''
)
write('VARIABLEN.md', ref.join('\n'))

const fmt = (x, d = 2) => x.toFixed(d).replace('.', ',')
const report = [
  '# Kontrastbericht der Farbschemata',
  '',
  '> Generiert von `design-tokens/theming/build.mjs` – nicht von Hand bearbeiten.',
  '',
  'Jede Paarung wird nach **WCAG 2.2** (Kontrastverhältnis) **und** **APCA** (Lc, Entwurf für WCAG 3)',
  'geprüft. Der Build bricht ab, wenn ein Wert ein Ziel verfehlt.',
  '',
  '| Stufe | Wofür | WCAG 2.2 | APCA |',
  '| --- | --- | --- | --- |',
  `| text | Fließtext auf Seite und Flächen | ≥ ${ TARGETS.text.wcag }:1 (AAA) | Lc ≥ ${ TARGETS.text.apca } |`,
  `| ui | Sekundärtext, Markenfarben als Text, Beschriftung auf Markenflächen | ≥ ${ TARGETS.ui.wcag }:1 (AA) | Lc ≥ ${ TARGETS.ui.apca } |`,
  `| nonText | Rahmen von Eingabefeldern/Bedienelementen (1.4.11) | ≥ ${ TARGETS.nonText.wcag }:1 | Lc ≥ ${ TARGETS.nonText.apca } |`,
  '',
  '## Farbübersicht',
  '',
  `| Schema | Modus | Seite | Fläche | Text | ${ ROLES.join(' | ') } |`,
  `| --- | --- | --- | --- | --- | ${ ROLES.map(() => '---').join(' | ') } |`,
  ...solved.flatMap(s => [ 'light', 'dark' ].map(mode => {
    const p = s[ mode ]
    return `| ${ s.name } | ${ mode } | \`${ p.bg }\` | \`${ p.surface }\` | \`${ p.text }\` | ${ ROLES.map(r => `\`${ p[ r ] }\``).join(' | ') } |`
  })),
  ''
]
for (const s of solved) {
  report.push(`## ${ s.name }`, '', s.description, '')
  for (const mode of [ 'light', 'dark' ]) {
    report.push(`### ${ mode === 'light' ? 'Light' : 'Dark' }`, '', '| Paarung | Vordergrund | Hintergrund | WCAG | APCA Lc | Stufe |', '| --- | --- | --- | --- | --- | --- |')
    for (const c of s.checks.filter(c => c.mode === mode)) {
      report.push(`| ${ c.label } | \`${ c.text }\` | \`${ c.bg }\` | ${ fmt(c.wcag) }:1 | ${ fmt(Math.abs(c.apca), 0) } | ${ c.level } ✅ |`)
    }
    report.push('')
  }
}
write('KONTRAST.md', report.join('\n'))

// ------------------------------------------------------------------------
// 6. Figma pipeline example: Tokens Studio export → CSS → Quasar mapping
//    The mapping is derived from quasar.tokens.json, whose tokens record
//    their Sass origin ($extensions.com.quasar.source).

const dtcg = JSON.parse(readFileSync(join(here, '../quasar.tokens.json'), 'utf8'))
const dsVar = path => `--ds-${ path.replaceAll('.', '-') }`
// Tokens Studio paths: light shadows live in the "elevation" set
const tsPath = path => path.replace(/^shadow\.light\./, 'elevation.')
const mapping = new Map() // quasar var -> css value
const composite = new Map() // padding shorthands: sass name -> { x, y }

function walkTokens (tree, path) {
  for (const [ k, t ] of Object.entries(tree)) {
    if (k.startsWith('$')) continue
    const p = path ? `${ path }.${ k }` : k
    if (t.$type === undefined) {
      walkTokens(t, p)
      continue
    }
    if (/^(shadow\.dark|color\.shadow|typography|transition|easing|duration)\b/.test(p)) continue
    const target = tsPath(p)
    const src = t.$extensions?.[ 'com.quasar.source' ]?.sass?.slice(1)
    let m
    if ((m = p.match(/^font\.(size|line-height|letter-spacing)\.([\w-]+)$/)) && HEADINGS.includes(m[ 2 ])) {
      mapping.set(`--q-${ m[ 2 ] }-${ m[ 1 ] === 'size' ? 'font-size' : m[ 1 ] }`, `var(${ dsVar(target) })`)
    }
    else if ((m = p.match(/^font\.weight\.(\w+)$/))) mapping.set(`--q-font-weight-${ m[ 1 ] }`, `var(${ dsVar(target) })`)
    else if ((m = p.match(/^spacing\.(\w+)$/)) && SPACE_SIZES.includes(m[ 1 ])) mapping.set(`--q-space-${ m[ 1 ] }`, `var(${ dsVar(target) })`)
    // "$button-padding: 4px 16px" was split into padding-y / padding-x tokens
    else if (src !== undefined && bridged.has(src) && /-(x|y)$/.test(k) && src.endsWith(k.slice(0, -2))) {
      const c = composite.get(src) ?? {}
      c[ p.slice(-1) ] = `var(${ dsVar(target) })`
      composite.set(src, c)
    }
    else if (src !== undefined && (NATIVE.includes(src) || (bridged.has(src) && !MAP_VARS.has(src)))) {
      mapping.set(`--q-${ src }`, `var(${ dsVar(target) })`)
    }
  }
}
walkTokens(dtcg, '')
for (const [ src, { x, y } ] of composite) mapping.set(`--q-${ src }`, `${ y } ${ x }`)

const APP_FROM_THEME = {
  '--app-bg': 'theme.background.page',
  '--app-surface': 'theme.background.surface',
  '--app-text': 'theme.text.default',
  '--app-text-muted': 'theme.text.muted',
  '--app-separator': 'theme.separator'
}

write('dist/figma/quasar-mapping.css', [
  '/* GENERATED by design-tokens/theming/build.mjs – the glue between a Figma',
  ' * design system (as --ds-* custom properties, see tokens-to-css.mjs) and',
  ' * Quasar (--q-*, native and bridged). Edit the right-hand sides when your',
  ' * Figma file uses other token names.',
  ' *',
  ' * Declared on body (not :root): body.body--dark redefines the --ds-* values,',
  ' * and a custom property is resolved on the element that declares it. */',
  'body {',
  ...[ ...mapping ].map(([ k, v ]) => `  ${ k }: ${ v };`),
  '',
  '  /* semantic theme colors (see theme-base.css) */',
  ...Object.entries(APP_FROM_THEME).map(([ k, v ]) => `  ${ k }: var(${ dsVar(v) });`),
  '}',
  ''
].join('\n'))
execFileSync(process.execPath, [
  join(here, 'tokens-to-css.mjs'), join(here, '../tokens-studio/quasar.tokens-studio.json'),
  '--out', join(dist, 'figma/design-tokens.css')
], { stdio: 'inherit' })
console.log(`mapping: ${ mapping.size + Object.keys(APP_FROM_THEME).length } Quasar variables mapped to --ds-* tokens`)

// palette summary for the guide
write('dist/schemes.json', JSON.stringify(solved.map(s => ({ id: s.id, name: s.name, description: s.description, light: s.light, dark: s.dark })), null, 2) + '\n')
console.log(`bridge: ${ bridged.size } variables, reference rows: ${ rows.length }, schemes: ${ solved.length } (${ solved[ 0 ].checks.length } checks each, all passing)`)
