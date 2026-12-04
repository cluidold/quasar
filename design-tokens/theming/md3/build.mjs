// Writes quasarmdv3.css: Quasar styled as Material Design 3.
//
// Three layers, in this order:
//   1. M3 system tokens (--md-sys-*), named like Material Theme Builder,
//      material-web and the Figma "Material 3 Design Kit" export them, with
//      the official baseline scheme (light + dark);
//   2. Quasar's tokens (--q-*) mapped onto them – the native ones work
//      everywhere, the rest need the bridge (../dist/quasar.variables.scss);
//   3. component rules for what Quasar exposes no token for (button height,
//      text-transform, switch geometry, state layers …) – plain CSS that
//      works with or without the bridge.
//
//   node design-tokens/theming/md3/build.mjs

import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { CUSTOM, customRoles } from './tones.mjs'

const here = dirname(fileURLToPath(import.meta.url))

// ---------------------------------------------------------------- tokens

// Material 3 baseline scheme (seed #6750A4), material-web / Theme Builder
export const BASELINE = {
  light: {
    primary: '#6750a4', 'on-primary': '#ffffff',
    'primary-container': '#eaddff', 'on-primary-container': '#4f378b',
    secondary: '#625b71', 'on-secondary': '#ffffff',
    'secondary-container': '#e8def8', 'on-secondary-container': '#4a4458',
    tertiary: '#7d5260', 'on-tertiary': '#ffffff',
    'tertiary-container': '#ffd8e4', 'on-tertiary-container': '#633b48',
    error: '#b3261e', 'on-error': '#ffffff',
    'error-container': '#f9dedc', 'on-error-container': '#8c1d18',
    background: '#fef7ff', 'on-background': '#1d1b20',
    surface: '#fef7ff', 'on-surface': '#1d1b20',
    'surface-variant': '#e7e0ec', 'on-surface-variant': '#49454f',
    'surface-container-lowest': '#ffffff', 'surface-container-low': '#f7f2fa',
    'surface-container': '#f3edf7', 'surface-container-high': '#ece6f0',
    'surface-container-highest': '#e6e0e9',
    'surface-dim': '#ded8e1', 'surface-bright': '#fef7ff', 'surface-tint': '#6750a4',
    outline: '#79747e', 'outline-variant': '#cac4d0',
    'inverse-surface': '#322f35', 'inverse-on-surface': '#f5eff7', 'inverse-primary': '#d0bcff',
    shadow: '#000000', scrim: '#000000'
  },
  dark: {
    primary: '#d0bcff', 'on-primary': '#381e72',
    'primary-container': '#4f378b', 'on-primary-container': '#eaddff',
    secondary: '#ccc2dc', 'on-secondary': '#332d41',
    'secondary-container': '#4a4458', 'on-secondary-container': '#e8def8',
    tertiary: '#efb8c8', 'on-tertiary': '#492532',
    'tertiary-container': '#633b48', 'on-tertiary-container': '#ffd8e4',
    error: '#f2b8b5', 'on-error': '#601410',
    'error-container': '#8c1d18', 'on-error-container': '#f9dedc',
    background: '#141218', 'on-background': '#e6e0e9',
    surface: '#141218', 'on-surface': '#e6e0e9',
    'surface-variant': '#49454f', 'on-surface-variant': '#cac4d0',
    'surface-container-lowest': '#0f0d13', 'surface-container-low': '#1d1b20',
    'surface-container': '#211f26', 'surface-container-high': '#2b2930',
    'surface-container-highest': '#36343b',
    'surface-dim': '#141218', 'surface-bright': '#3b383e', 'surface-tint': '#d0bcff',
    outline: '#938f99', 'outline-variant': '#49454f',
    'inverse-surface': '#e6e0e9', 'inverse-on-surface': '#322f35', 'inverse-primary': '#6750a4',
    shadow: '#000000', scrim: '#000000'
  }
}

// M3 type scale: [size px, line-height px, weight, tracking px]
export const TYPESCALE = {
  'display-large': [ 57, 64, 400, -0.25 ],
  'display-medium': [ 45, 52, 400, 0 ],
  'display-small': [ 36, 44, 400, 0 ],
  'headline-large': [ 32, 40, 400, 0 ],
  'headline-medium': [ 28, 36, 400, 0 ],
  'headline-small': [ 24, 32, 400, 0 ],
  'title-large': [ 22, 28, 400, 0 ],
  'title-medium': [ 16, 24, 500, 0.15 ],
  'title-small': [ 14, 20, 500, 0.1 ],
  'body-large': [ 16, 24, 400, 0.5 ],
  'body-medium': [ 14, 20, 400, 0.25 ],
  'body-small': [ 12, 16, 400, 0.4 ],
  'label-large': [ 14, 20, 500, 0.1 ],
  'label-medium': [ 12, 16, 500, 0.5 ],
  'label-small': [ 11, 16, 500, 0.5 ]
}

// Quasar typography class → M3 role (Quasar's sizes: h1 96, h2 60, h3 48,
// h4 34, h5 24, h6 20, subtitle1 16, subtitle2 14, body1 16, body2 14,
// caption 12, overline 12)
export const QUASAR_TYPE = {
  h1: 'display-large',
  h2: 'display-medium',
  h3: 'display-small',
  h4: 'headline-large',
  h5: 'headline-small',
  h6: 'title-large',
  subtitle1: 'title-medium',
  subtitle2: 'title-small',
  body1: 'body-large',
  body2: 'body-medium',
  caption: 'body-small',
  overline: 'label-small'
}

export const SHAPE = {
  none: '0',
  'extra-small': '4px',
  small: '8px',
  medium: '12px',
  large: '16px',
  'large-increased': '20px',
  'extra-large': '28px',
  'extra-large-increased': '32px',
  'extra-extra-large': '48px',
  full: '9999px'
}

// M3 elevation levels: two shadows (key + ambient) per level, [y, blur, spread]
const LEVELS = [
  null,
  [ [ 1, 2, 0 ], [ 1, 3, 1 ] ],
  [ [ 1, 2, 0 ], [ 2, 6, 2 ] ],
  [ [ 1, 3, 0 ], [ 4, 8, 3 ] ],
  [ [ 2, 3, 0 ], [ 6, 10, 4 ] ],
  [ [ 4, 4, 0 ], [ 8, 12, 6 ] ]
]
const level = (n, up = false) => {
  if (n === 0) return 'none'
  const [ key, ambient ] = LEVELS[n]
  const y = v => (up ? -v : v)
  return `0 ${ y(key[0]) }px ${ key[1] }px ${ key[2] }px var(--md-sys-elevation-key, rgb(0 0 0 / 0.3)), `
    + `0 ${ y(ambient[0]) }px ${ ambient[1] }px ${ ambient[2] }px var(--md-sys-elevation-ambient, rgb(0 0 0 / 0.15))`
}
// Quasar's shadow-N is N dp; M3 levels are 0 / 1 / 3 / 6 / 8 / 12 dp
const dpToLevel = dp => (dp <= 1 ? 1 : dp <= 3 ? 2 : dp <= 6 ? 3 : dp <= 8 ? 4 : 5)

// Quasar brand colors → M3 roles
const BRAND = {
  primary: 'primary',
  secondary: 'secondary',
  accent: 'tertiary',
  negative: 'error',
  positive: 'positive',
  info: 'info',
  warning: 'warning'
}
const roleVar = role => (role in CUSTOM || /^(on-)?(positive|info|warning)(-container)?$/.test(role)
  ? `--md-custom-color-${ role }`
  : `--md-sys-color-${ role }`)

// ---------------------------------------------------------------- css

const px = v => `${ v }px`
const rem = v => `${ +(v / 16).toFixed(4) }rem`
const block = (selector, decls, indent = '  ') => `${ selector } {\n${ decls.map(d => indent + d).join('\n') }\n}\n`

const colorDecls = mode => [
  ...Object.entries(BASELINE[mode]).map(([ k, v ]) => `--md-sys-color-${ k }: ${ v };`),
  ...Object.entries(customRoles(mode)).map(([ k, v ]) => `--md-custom-color-${ k }: ${ v };`),
  `color-scheme: ${ mode };`
]

const systemDecls = [
  ...Object.entries(SHAPE).map(([ k, v ]) => `--md-sys-shape-corner-${ k }: ${ v };`),
  '',
  `--md-sys-typescale-font: "Roboto", "-apple-system", "Helvetica Neue", Helvetica, Arial, sans-serif;`,
  ...Object.entries(TYPESCALE).flatMap(([ k, [ size, lh, weight, tracking ] ]) => [
    `--md-sys-typescale-${ k }-size: ${ rem(size) };`,
    `--md-sys-typescale-${ k }-line-height: ${ rem(lh) };`,
    `--md-sys-typescale-${ k }-weight: ${ weight };`,
    `--md-sys-typescale-${ k }-tracking: ${ px(tracking) };`
  ]),
  '',
  ...[ 0, 1, 2, 3, 4, 5 ].map(n => `--md-sys-elevation-level${ n }: ${ level(n) };`),
  '',
  '--md-sys-state-hover-state-layer-opacity: 0.08;',
  '--md-sys-state-focus-state-layer-opacity: 0.1;',
  '--md-sys-state-pressed-state-layer-opacity: 0.1;',
  '--md-sys-state-dragged-state-layer-opacity: 0.16;',
  '',
  '--md-sys-motion-easing-standard: cubic-bezier(0.2, 0, 0, 1);',
  '--md-sys-motion-easing-emphasized-decelerate: cubic-bezier(0.05, 0.7, 0.1, 1);',
  '--md-sys-motion-easing-emphasized-accelerate: cubic-bezier(0.3, 0, 0.8, 0.15);',
  '--md-sys-motion-duration-short4: 200ms;',
  '--md-sys-motion-duration-medium2: 300ms;',
  '--md-sys-motion-duration-medium4: 400ms;'
]

const c = role => `var(${ roleVar(role) })`
const mix = (role, pct) => `color-mix(in srgb, ${ c(role) } ${ pct }%, transparent)`

const quasarDecls = [
  '/* brand colors (native Quasar variables: work without the bridge) */',
  ...Object.entries(BRAND).map(([ q, role ]) => `--q-${ q }: ${ c(role) };`),
  // Quasar paints components with the `dark` prop on --q-dark in any mode,
  // so these stay dark in light mode too (M3 dark surface-container / surface)
  `--q-dark: ${ BASELINE.dark['surface-container'] };`,
  `--q-dark-page: ${ BASELINE.dark.surface };`,
  '',
  '/* ---- everything below needs the bridge (quasar.variables.scss) ---- */',
  '',
  '/* typography */',
  '--q-typography-font-family: var(--md-sys-typescale-font);',
  '--q-body-font-size: var(--md-sys-typescale-body-medium-size);',
  '--q-body-line-height: 1.4286; /* body-medium: 20 / 14 */',
  ...Object.entries(QUASAR_TYPE).flatMap(([ q, role ]) => [
    `--q-${ q }-font-size: var(--md-sys-typescale-${ role }-size);`,
    `--q-${ q }-line-height: var(--md-sys-typescale-${ role }-line-height);`,
    `--q-${ q }-font-weight: var(--md-sys-typescale-${ role }-weight);`,
    `--q-${ q }-letter-spacing: var(--md-sys-typescale-${ role }-tracking);`
  ]),
  '',
  '/* shape: medium (12px) for containers – cards, tables, pickers, editor,',
  '   uploader, stepper, rounded-borders; components that differ are set below */',
  '--q-generic-border-radius: var(--md-sys-shape-corner-medium);',
  '',
  '/* elevation: Quasar shadow-N (N dp) → nearest M3 level */',
  ...Array.from({ length: 24 }, (_, i) => i + 1).flatMap(n => [
    `--q-shadow-${ n }: var(--md-sys-elevation-level${ dpToLevel(n) });`
  ]),
  ...Array.from({ length: 24 }, (_, i) => i + 1).map(n => `--q-shadow-up-${ n }: ${ level(dpToLevel(n), true) };`),
  ...Array.from({ length: 24 }, (_, i) => i + 1).map(n => `--q-dark-shadow-${ n }: var(--q-shadow-${ n });`),
  ...Array.from({ length: 24 }, (_, i) => i + 1).map(n => `--q-dark-shadow-up-${ n }: var(--q-shadow-up-${ n });`),
  '--q-shadow-transition: box-shadow var(--md-sys-motion-duration-short4) var(--md-sys-motion-easing-standard);',
  '',
  '/* semantic surfaces */',
  `--q-separator-color: ${ c('outline-variant') };`,
  `--q-separator-dark-color: ${ c('outline-variant') };`,
  `--q-dimmed-background: ${ mix('scrim', 32) };`,
  `--q-light-dimmed-background: ${ mix('scrim', 32) };`,
  `--q-input-text-color: ${ c('on-surface') };`,
  `--q-input-label-color: ${ c('on-surface-variant') };`,
  `--q-editor-border-color: ${ c('outline-variant') };`,
  `--q-editor-border-dark-color: ${ c('outline-variant') };`,
  `--q-editor-hr-color: ${ c('outline-variant') };`,
  `--q-editor-hr-dark-color: ${ c('outline-variant') };`,
  '',
  '/* buttons: 40px, full corner, label-large, no elevation on filled */',
  '--q-button-border-radius: var(--md-sys-shape-corner-full);',
  '--q-button-rounded-border-radius: var(--md-sys-shape-corner-full);',
  '--q-button-push-border-radius: var(--md-sys-shape-corner-full);',
  '--q-button-padding: 0 24px;',
  '--q-button-dense-padding: 0 12px;',
  '--q-button-font-size: var(--md-sys-typescale-label-large-size);',
  '--q-button-line-height: 1.4286em; /* 20px label, 20px icons */',
  '--q-button-font-weight: var(--md-sys-typescale-label-large-weight);',
  '--q-button-shadow: none;',
  '--q-button-shadow-active: none;',
  '--q-button-transition: var(--md-sys-motion-duration-short4) var(--md-sys-motion-easing-standard);',
  '',
  '/* chips: 32px, label-large */',
  '--q-chip-height: calc(32em / 14);',
  '--q-chip-dense-height: calc(24em / 14);',
  '--q-chip-font-size: var(--md-sys-typescale-label-large-size);',
  '',
  '/* badge: large badge, 16px */',
  '--q-badge-min-height: 16px;',
  '',
  '/* top app bar (QToolbar): 64px, title-large */',
  '--q-toolbar-min-height: 64px;',
  '--q-toolbar-padding: 0 4px;',
  '--q-toolbar-title-padding: 0 12px;',
  '--q-toolbar-title-font-size: var(--md-sys-typescale-title-large-size);',
  '--q-toolbar-title-font-weight: var(--md-sys-typescale-title-large-weight);',
  '--q-toolbar-title-letter-spacing: var(--md-sys-typescale-title-large-tracking);',
  '',
  '/* QLayout header/footer: surface instead of a primary-colored bar */',
  `--q-layout-marginal-background: ${ c('surface-container') };`,
  `--q-layout-marginal-color: ${ c('on-surface') };`,
  '--q-layout-shadow: var(--md-sys-elevation-level2);',
  '--q-layout-shadow-dark: var(--md-sys-elevation-level2);',
  `--q-layout-border: 1px solid ${ c('outline-variant') };`,
  '',
  '/* menus: surface-container, level 2 */',
  `--q-menu-background: ${ c('surface-container') };`,
  '--q-menu-box-shadow: var(--md-sys-elevation-level2);',
  '--q-menu-box-shadow-dark: var(--md-sys-elevation-level2);',
  '',
  '/* plain tooltip: inverse surface, extra-small corner, body-small */',
  `--q-tooltip-background: ${ c('inverse-surface') };`,
  `--q-tooltip-color: ${ c('inverse-on-surface') };`,
  '--q-tooltip-padding: 4px 8px;',
  '--q-tooltip-mobile-padding: 4px 8px;',
  '--q-tooltip-border-radius: var(--md-sys-shape-corner-extra-small);',
  '--q-tooltip-fontsize: var(--md-sys-typescale-body-small-size);',
  '--q-tooltip-mobile-fontsize: var(--md-sys-typescale-body-small-size);',
  '',
  '/* dialogs: headline-small title */',
  '--q-dialog-title-font-size: var(--md-sys-typescale-headline-small-size);',
  '--q-dialog-title-line-height: var(--md-sys-typescale-headline-small-line-height);',
  '--q-dialog-title-letter-spacing: var(--md-sys-typescale-headline-small-tracking);',
  '',
  '/* fields: body-large input and label */',
  '--q-input-font-size: var(--md-sys-typescale-body-large-size);',
  '--q-field-label-font-size: var(--md-sys-typescale-body-large-size);',
  '--q-field-label-letter-spacing: var(--md-sys-typescale-body-large-tracking);',
  '',
  '/* lists: subheader in title-small */',
  '--q-item-label-header-font-size: var(--md-sys-typescale-title-small-size);',
  '--q-item-label-header-line-height: var(--md-sys-typescale-title-small-line-height);',
  '--q-item-label-header-letter-spacing: var(--md-sys-typescale-title-small-tracking);',
  '',
  '/* tables (M3 has none: outlined-card look) */',
  '--q-table-border-radius: var(--md-sys-shape-corner-medium);',
  '--q-table-box-shadow: var(--md-sys-elevation-level1);',
  '--q-table-box-shadow-dark: var(--md-sys-elevation-level1);',
  `--q-table-border-color: ${ c('outline-variant') };`,
  `--q-table-dark-border-color: ${ c('outline-variant') };`,
  `--q-table-hover-background: ${ mix('on-surface', 8) };`,
  `--q-table-dark-hover-background: ${ mix('on-surface', 8) };`,
  `--q-table-selected-background: ${ c('secondary-container') };`,
  `--q-table-dark-selected-background: ${ c('secondary-container') };`,
  '--q-table-th-font-size: var(--md-sys-typescale-title-small-size);',
  '--q-table-tbody-td-font-size: var(--md-sys-typescale-body-medium-size);',
  '',
  '/* chat bubbles */',
  `--q-chat-message-received-bg: ${ c('surface-container-high') };`,
  `--q-chat-message-received-color: ${ c('on-surface') };`,
  `--q-chat-message-sent-bg: ${ c('primary-container') };`,
  `--q-chat-message-sent-color: ${ c('on-primary-container') };`,
  '--q-chat-message-border-radius: var(--md-sys-shape-corner-large);',
  '',
  '/* motion */',
  '--q-generic-hover-transition: var(--md-sys-motion-duration-medium2) var(--md-sys-motion-easing-standard);',
  '--q-option-focus-transition: var(--md-sys-motion-duration-short4) var(--md-sys-motion-easing-standard);',
  '--q-table-transition: var(--md-sys-motion-duration-short4) var(--md-sys-motion-easing-standard);'
]

// ---------------------------------------------------------------- components

const S = 'var(--md-sys-shape-corner-'
const COMPONENTS = String.raw`
/* =========================================================================
   3. Components – plain CSS for what Quasar has no token for.
      Load AFTER Quasar's CSS (quasar.config.js "css" is loaded after it).
   ========================================================================= */

body {
  background: ${ c('surface') };
  color: ${ c('on-surface') };
}
body.body--dark {
  background: ${ c('surface') };
  color: ${ c('on-surface') };
}
.body--dark .q-dark {
  color: ${ c('on-surface') };
}

/* ---- brand fills: on-color labels (Quasar defaults to text-white) ---- */
${ Object.entries(BRAND).map(([ q, role ]) => `.bg-${ q }.text-white { color: ${ c(`on-${ role }`) } !important; }`).join('\n') }
/* QBadge has no text-* class unless text-color is set; its label is a
   hard-coded white, unreadable on the light dark-mode tones */
.q-badge { color: ${ c('on-primary') }; }
${ Object.entries(BRAND).map(([ q, role ]) => `.q-badge.bg-${ q }:not([class*="text-"]) { color: ${ c(`on-${ role }`) }; }`).join('\n') }

/* ---- state layers: hover 8 %, focus 10 %, pressed 10 % of the content color */
.q-focus-helper:before,
.q-focus-helper:after {
  content: none;
}
@media (any-hover: hover) {
  .q-hoverable:hover > .q-focus-helper {
    background: currentColor;
    opacity: var(--md-sys-state-hover-state-layer-opacity);
  }
}
.q-focusable:focus-visible > .q-focus-helper,
.q-manual-focusable--focused > .q-focus-helper,
.q-hoverable:active > .q-focus-helper {
  background: currentColor;
  opacity: var(--md-sys-state-focus-state-layer-opacity);
}
.q-ripple__inner {
  opacity: var(--md-sys-state-pressed-state-layer-opacity) !important;
}
/* M3 focus indicator: 3px secondary ring */
.q-btn.q-focusable:focus-visible,
.q-chip.q-focusable:focus-visible {
  outline: 3px solid ${ c('secondary') };
  outline-offset: 2px;
}
.q-tab.q-focusable:focus-visible,
.q-item.q-focusable:focus-visible {
  outline: 3px solid ${ c('secondary') };
  outline-offset: -3px;
}

.disabled,
[disabled] {
  opacity: 0.38 !important;
}

/* ---- typography roles as classes: text-display-large … text-label-small */
${ Object.keys(TYPESCALE).map(k => `.text-${ k } { font-size: var(--md-sys-typescale-${ k }-size); line-height: var(--md-sys-typescale-${ k }-line-height); font-weight: var(--md-sys-typescale-${ k }-weight); letter-spacing: var(--md-sys-typescale-${ k }-tracking); }`).join('\n') }

/* ---- every M3 color role as Quasar color: color="primary-container",
        text-color="on-primary-container", bg-surface-container-high … */
${ [ ...Object.keys(BASELINE.light), ...Object.keys(customRoles('light')) ]
  .filter(k => !(k in BRAND))
  .map(k => `.text-${ k } { color: ${ c(k) } !important; }\n.bg-${ k } { background: ${ c(k) } !important; }`)
  .join('\n') }

/* ---- QBtn: filled (default/unelevated), outlined, text (flat) ------------ */
.q-btn {
  min-height: calc(40em / 14); /* 40px at 14px */
  letter-spacing: var(--md-sys-typescale-label-large-tracking);
  text-transform: none;
}
.q-btn--dense {
  min-height: calc(32em / 14);
}
.q-btn .q-btn__content .on-left { margin-right: 8px; }
.q-btn .q-btn__content .on-right { margin-left: 8px; }
.q-btn:not(.q-btn--round) .q-icon,
.q-btn:not(.q-btn--round) .q-spinner {
  font-size: calc(18em / 14);
}
/* leading / trailing icon: 16px on that side */
.q-btn:not(.q-btn--round):has(> .q-btn__content > .on-left) { padding-left: 16px; }
.q-btn:not(.q-btn--round):has(> .q-btn__content > .on-right) { padding-right: 16px; }
/* text button */
.q-btn--flat:not(.q-btn--round) { padding-left: 12px; padding-right: 12px; }
.q-btn--flat:not(.q-btn--round):has(> .q-btn__content > .on-right) { padding-right: 16px; }
/* outlined button */
.q-btn--outline:before {
  border-color: ${ c('outline') };
}
/* filled: level 1 on hover */
@media (any-hover: hover) {
  .q-btn--standard.q-btn--actionable:not(.disabled):hover:before,
  .q-btn--unelevated.q-btn--actionable:not(.disabled):hover:before {
    box-shadow: var(--md-sys-elevation-level1);
  }
}
/* disabled: on-surface 12 % container, 38 % label */
.q-btn.disabled {
  opacity: 1 !important;
  color: ${ mix('on-surface', 38) } !important;
}
.q-btn.disabled:not(.q-btn--flat):not(.q-btn--outline) {
  background: ${ mix('on-surface', 12) } !important;
}
.q-btn.disabled:before {
  box-shadow: none !important;
  border-color: ${ mix('on-surface', 12) };
}
/* icon button (round) */
.q-btn--round {
  min-width: calc(40em / 14);
  min-height: calc(40em / 14);
}
.q-btn--round.q-btn--dense {
  min-width: calc(32em / 14);
  min-height: calc(32em / 14);
}
/* FAB: 56px / small FAB 40px, large / medium corner, level 3 */
.q-btn--fab {
  min-height: 56px;
  min-width: 56px;
  border-radius: ${ S }large);
}
.q-btn--fab-mini {
  min-height: 40px;
  min-width: 40px;
  border-radius: ${ S }medium);
}
.q-btn--fab:before,
.q-btn--fab-mini:before {
  box-shadow: var(--md-sys-elevation-level3);
}
@media (any-hover: hover) {
  .q-btn--fab:not(.disabled):hover:before,
  .q-btn--fab-mini:not(.disabled):hover:before {
    box-shadow: var(--md-sys-elevation-level4);
  }
}
.q-btn--fab.q-btn--flat:before,
.q-btn--fab-mini.q-btn--flat:before,
.q-btn--fab.q-btn--outline:before,
.q-btn--fab-mini.q-btn--outline:before {
  box-shadow: none;
}
/* variants M3 has and Quasar has not: class="md3-elevated" / "md3-tonal" */
.q-btn.md3-elevated {
  background: ${ c('surface-container-low') };
  color: ${ c('primary') };
}
.q-btn.md3-elevated:before {
  box-shadow: var(--md-sys-elevation-level1);
}
@media (any-hover: hover) {
  .q-btn.md3-elevated:not(.disabled):hover:before {
    box-shadow: var(--md-sys-elevation-level2);
  }
}
.q-btn.md3-tonal {
  background: ${ c('secondary-container') };
  color: ${ c('on-secondary-container') };
}
/* segmented buttons: QBtnToggle outline, selected segment filled */
.q-btn-group--outline > .q-btn-item + .q-btn-item:before {
  border-left: 1px solid ${ c('outline') };
}
.q-btn-toggle.q-btn-group--outline > .q-btn-item[aria-pressed="true"] {
  background: ${ c('secondary-container') } !important;
  color: ${ c('on-secondary-container') } !important;
}

/* ---- QCard: elevated (default), outlined (bordered), filled (md3-filled) */
.q-card {
  background: ${ c('surface-container-low') };
  color: ${ c('on-surface') };
  box-shadow: var(--md-sys-elevation-level1);
}
.body--dark .q-card--dark {
  background: ${ c('surface-container-low') };
  box-shadow: var(--md-sys-elevation-level1);
}
.q-card--flat,
.body--dark .q-card--dark.q-card--flat {
  box-shadow: none;
}
.q-card--bordered,
.body--dark .q-card--dark.q-card--bordered {
  background: ${ c('surface') };
  border-color: ${ c('outline-variant') };
}
.q-card.md3-filled,
.body--dark .q-card--dark.md3-filled {
  background: ${ c('surface-container-highest') };
  box-shadow: none;
}

/* ---- QDialog: extra-large corner, surface-container-high, level 3 ------- */
.q-dialog__inner--minimized > div {
  border-radius: ${ S }extra-large);
}
.q-dialog__inner > .q-card,
.body--dark .q-dialog__inner > .q-card--dark {
  background: ${ c('surface-container-high') };
  box-shadow: var(--md-sys-elevation-level3);
}
.q-dialog__title {
  font-weight: var(--md-sys-typescale-headline-small-weight);
}

/* ---- QMenu / QSelect options: extra-small corner, 48px items ----------- */
.q-menu {
  border-radius: ${ S }extra-small);
  color: ${ c('on-surface') };
}
.q-menu .q-item:not(.q-item--dense) {
  min-height: 48px;
  padding: 0 12px;
}

/* ---- QTooltip ----------------------------------------------------------- */
.q-tooltip {
  line-height: var(--md-sys-typescale-body-small-line-height);
  letter-spacing: var(--md-sys-typescale-body-small-tracking);
  min-height: 24px;
}

/* ---- Notify (snackbar): inverse surface, extra-small corner, level 3 ----
        (the default notification has no color class; colored types keep theirs) */
.q-notification {
  border-radius: ${ S }extra-small);
  box-shadow: var(--md-sys-elevation-level3);
}
.q-notification:not([class*="bg-"]) {
  background: ${ c('inverse-surface') };
  color: ${ c('inverse-on-surface') };
}
/* Notify puts its default text-color "white" on as .text-white (!important) */
.q-notification.text-white:not([class*="bg-"]) {
  color: ${ c('inverse-on-surface') } !important;
}
.q-notification:not([class*="bg-"]) .q-notification__actions .q-btn {
  color: ${ c('inverse-primary') } !important;
}

/* ---- QBadge: large badge, full corner, label-small --------------------- */
.q-badge {
  border-radius: ${ S }full);
  padding: 0 4px;
  min-width: 16px;
  justify-content: center;
  font-size: var(--md-sys-typescale-label-small-size);
  line-height: var(--md-sys-typescale-label-small-line-height);
  font-weight: var(--md-sys-typescale-label-small-weight);
  letter-spacing: var(--md-sys-typescale-label-small-tracking);
}

/* ---- QChip: assist/filter chip, small corner, outline ------------------- */
.q-chip,
.q-chip--dense,
.q-chip--square {
  border-radius: ${ S }small);
}
.q-chip {
  padding: 0 calc(16em / 14);
  font-weight: var(--md-sys-typescale-label-large-weight);
  letter-spacing: var(--md-sys-typescale-label-large-tracking);
}
.q-chip--dense {
  padding: 0 calc(8em / 14);
}
.q-chip:not(.q-chip--colored):not(.q-chip--selected),
.q-chip--dark:not(.q-chip--colored):not(.q-chip--selected) {
  background: transparent;
  color: ${ c('on-surface-variant') };
  box-shadow: inset 0 0 0 1px ${ c('outline-variant') };
}
.q-chip--selected:not(.q-chip--colored) {
  background: ${ c('secondary-container') };
  color: ${ c('on-secondary-container') };
}
.q-chip .q-chip__icon {
  font-size: calc(18em / 14);
}

/* ---- QField: filled / outlined text fields ------------------------------ */
.q-field--filled .q-field__control,
.q-field--filled.q-field--dark .q-field__control {
  background: ${ c('surface-container-highest') };
  border-radius: ${ S }extra-small) ${ S }extra-small) 0 0;
}
.q-field--filled .q-field__control:before,
.q-field--filled.q-field--dark .q-field__control:before {
  background: ${ c('on-surface') };
  border-bottom-color: ${ c('on-surface-variant') };
  opacity: 0;
}
.q-field--filled .q-field__control:after {
  height: 1px;
  background: ${ c('on-surface-variant') };
  transform: scale3d(1, 1, 1);
}
.q-field--filled.q-field--highlighted .q-field__control:after {
  height: 2px;
  background: currentColor;
}
@media (any-hover: hover) {
  .q-field--filled .q-field__control:hover:before {
    opacity: var(--md-sys-state-hover-state-layer-opacity);
  }
}
.q-field--filled.q-field--highlighted .q-field__control:before,
.q-field--filled.q-field--dark.q-field--highlighted .q-field__control:before {
  opacity: 0;
}
.q-field--outlined .q-field__control {
  border-radius: ${ S }extra-small);
}
.q-field--outlined .q-field__control:before,
.q-field--outlined.q-field--dark .q-field__control:before {
  border-color: ${ c('outline') };
}
.q-field--outlined .q-field__control:hover:before,
.q-field--outlined.q-field--dark .q-field__control:hover:before {
  border-color: ${ c('on-surface') };
}
.q-field--standard .q-field__control:before,
.q-field--standard.q-field--dark .q-field__control:before {
  border-bottom-color: ${ c('on-surface-variant') };
}
.q-field--standard .q-field__control:hover:before,
.q-field--standard.q-field--dark .q-field__control:hover:before {
  border-bottom-color: ${ c('on-surface') };
}
.q-field__marginal,
.q-field__bottom,
.q-field--dark .q-field__marginal,
.q-field--dark .q-field__bottom {
  color: ${ c('on-surface-variant') };
}
.q-field--dark .q-field__label {
  color: ${ c('on-surface-variant') };
}
.q-field--dark .q-field__native,
.q-field--dark .q-field__prefix,
.q-field--dark .q-field__suffix,
.q-field--dark .q-field__input {
  color: ${ c('on-surface') };
}
.q-field__bottom {
  font-size: var(--md-sys-typescale-body-small-size);
  letter-spacing: var(--md-sys-typescale-body-small-tracking);
  padding: 4px 16px 0;
}
.q-field--outlined .q-field__control,
.q-field--filled .q-field__control {
  padding: 0 16px;
}
.q-field--error .q-field__bottom {
  color: ${ c('error') };
}

/* ---- QCheckbox / QRadio ------------------------------------------------- */
.q-checkbox .q-checkbox__inner,
.q-checkbox--dark .q-checkbox__inner,
.q-radio .q-radio__inner,
.q-radio--dark .q-radio__inner {
  color: ${ c('on-surface-variant') };
}
.q-checkbox .q-checkbox__inner--truthy,
.q-checkbox .q-checkbox__inner--indet,
.q-checkbox--dark .q-checkbox__inner--truthy,
.q-checkbox--dark .q-checkbox__inner--indet,
.q-radio .q-radio__inner--truthy,
.q-radio--dark .q-radio__inner--truthy {
  color: var(--q-primary);
}
.q-checkbox__bg {
  top: 0.275em;
  left: 0.275em;
  width: 0.45em; /* 18px */
  height: 0.45em;
}
.q-checkbox__svg {
  color: ${ c('on-primary') };
}

/* ---- QToggle → M3 switch: 52 × 32 track, 16 / 24px handle ---------------
        (inner: 4px before, 12px after the track; em of the 40px inner) */
.q-toggle .q-toggle__inner {
  width: 1.7em;
  min-width: 1.7em;
  height: 1em;
  padding: 0.1em 0.3em 0.1em 0.1em;
}
.q-toggle .q-toggle__track {
  box-sizing: border-box;
  height: 0.8em;
  border-radius: 0.4em;
  opacity: 1;
  background: ${ c('surface-container-highest') };
  border: 0.05em solid ${ c('outline') };
  transition: background var(--md-sys-motion-duration-short4), border-color var(--md-sys-motion-duration-short4);
}
.q-toggle .q-toggle__inner--truthy .q-toggle__track {
  background: currentColor;
  border-color: currentColor;
}
.q-toggle .q-toggle__thumb {
  top: 0.3em;
  left: 0.3em;
  width: 0.4em;
  height: 0.4em;
  transition: all var(--md-sys-motion-duration-short4) var(--md-sys-motion-easing-standard);
}
.q-toggle .q-toggle__thumb:after,
.q-toggle--dark .q-toggle__thumb:after {
  background: ${ c('outline') };
  box-shadow: none;
}
.q-toggle .q-toggle__inner--truthy .q-toggle__thumb,
.q-toggle .q-toggle__thumb:has(.q-icon) {
  top: 0.2em;
  width: 0.6em;
  height: 0.6em;
}
.q-toggle .q-toggle__inner--truthy .q-toggle__thumb {
  left: 0.7em;
}
.q-toggle .q-toggle__thumb:has(.q-icon) {
  left: 0.2em;
}
.q-toggle .q-toggle__inner--truthy .q-toggle__thumb:has(.q-icon) {
  left: 0.7em;
}
.q-toggle .q-toggle__inner--indet .q-toggle__thumb {
  left: 0.55em;
}
.q-toggle .q-toggle__inner--truthy .q-toggle__thumb:after {
  background: ${ c('on-primary') };
}
.q-toggle .q-toggle__thumb .q-icon {
  font-size: 0.4em;
  color: ${ c('surface-container-highest') };
  opacity: 1;
}
.q-toggle .q-toggle__inner--truthy .q-toggle__thumb .q-icon {
  color: ${ c('on-primary-container') };
}
.q-toggle:not(.disabled) .q-toggle__inner .q-toggle__thumb:before {
  opacity: var(--md-sys-state-hover-state-layer-opacity);
}
@media (any-hover: hover) {
  .q-toggle:not(.disabled):hover .q-toggle__inner .q-toggle__thumb:before {
    transform: scale(2.5);
  }
  .q-toggle:not(.disabled):hover .q-toggle__inner--truthy .q-toggle__thumb:before {
    transform: scale(1.667);
  }
}
.q-toggle:not(.disabled):focus-visible .q-toggle__inner .q-toggle__thumb:before {
  transform: scale(2.5);
}
.q-toggle:not(.disabled):focus-visible .q-toggle__inner--truthy .q-toggle__thumb:before {
  transform: scale(1.667);
}
/* dense: the same switch at 20px height */
.q-toggle--dense .q-toggle__inner {
  width: 0.8em;
  min-width: 0.8em;
  height: 0.5em;
  padding: 0;
}
.q-toggle--dense .q-toggle__track {
  height: 0.5em;
  border-radius: 0.25em;
  border-width: 0.04em;
}
.q-toggle--dense .q-toggle__thumb {
  top: 0.125em;
  left: 0.125em;
  width: 0.25em;
  height: 0.25em;
}
.q-toggle--dense .q-toggle__inner--truthy .q-toggle__thumb {
  top: 0.0625em;
  left: 0.3625em;
  width: 0.375em;
  height: 0.375em;
}
.q-toggle--dense .q-toggle__inner--indet .q-toggle__thumb {
  left: 0.275em;
}

/* ---- QSlider / QRange ---------------------------------------------------- */
.q-slider .q-slider__track,
.q-slider--dark .q-slider__track {
  background: none;
  border-radius: ${ S }full);
}
.q-slider .q-slider__inner,
.q-slider--dark .q-slider__inner {
  background: ${ c('secondary-container') };
}
.q-slider .q-slider__markers,
.q-slider--dark .q-slider__markers {
  color: ${ c('on-secondary-container') };
  opacity: 0.38;
}
.q-slider__pin .q-slider__text-container {
  background: ${ c('inverse-surface') };
  color: ${ c('inverse-on-surface') };
}

/* ---- QLinearProgress ----------------------------------------------------- */
.q-linear-progress {
  border-radius: ${ S }full);
}
.q-linear-progress .q-linear-progress__track,
.q-linear-progress .q-linear-progress__track--light,
.q-linear-progress .q-linear-progress__track--dark {
  opacity: 1;
  background: ${ c('secondary-container') };
}

/* ---- QTabs: primary tabs ------------------------------------------------- */
.q-tab {
  text-transform: none;
}
.q-tab--full {
  min-height: 64px;
}
.q-tab__label {
  letter-spacing: var(--md-sys-typescale-title-small-tracking);
}
.q-tab__indicator {
  height: 3px;
  border-radius: 3px 3px 0 0;
}
.q-tabs:not([class*="bg-"]) .q-tab--inactive {
  opacity: 1;
  color: ${ c('on-surface-variant') };
}
.q-tabs--horizontal:not([class*="bg-"]) {
  box-shadow: inset 0 -1px 0 ${ c('outline-variant') };
}

/* ---- QItem / QList ------------------------------------------------------- */
.q-item:not(.q-item--dense) {
  min-height: 56px;
  padding: 8px 24px 8px 16px;
}
.q-item {
  font-size: var(--md-sys-typescale-body-large-size);
  line-height: var(--md-sys-typescale-body-large-line-height);
  letter-spacing: var(--md-sys-typescale-body-large-tracking);
}
.q-item__label--caption,
.q-item--dark .q-item__label--caption {
  color: ${ c('on-surface-variant') };
  font-size: var(--md-sys-typescale-body-medium-size);
  line-height: var(--md-sys-typescale-body-medium-line-height);
  letter-spacing: var(--md-sys-typescale-body-medium-tracking);
}
.q-item__label--header,
.q-item--dark .q-item__label--header {
  color: ${ c('on-surface-variant') };
  font-weight: var(--md-sys-typescale-title-small-weight);
}
.q-item__section--side,
.q-item--dark .q-item__section--side {
  color: ${ c('on-surface-variant') };
}
.q-item__section--side > .q-icon {
  font-size: 24px;
}

/* ---- QDrawer (navigation drawer) ---------------------------------------- */
.q-drawer,
.body--dark .q-drawer--dark {
  background: ${ c('surface-container-low') };
}
.q-drawer--on-top.q-drawer--left,
.q-drawer--mobile.q-drawer--left {
  border-radius: 0 ${ S }large) ${ S }large) 0;
}
.q-drawer--on-top.q-drawer--right,
.q-drawer--mobile.q-drawer--right {
  border-radius: ${ S }large) 0 0 ${ S }large);
}
.q-drawer .q-list > .q-item {
  border-radius: ${ S }full);
  margin: 0 12px;
  padding-left: 16px;
}
.q-drawer .q-item.q-item--active,
.q-drawer .q-item.q-router-link--active {
  background: ${ c('secondary-container') };
  color: ${ c('on-secondary-container') };
}

/* groups (QExpansionItem) in the drawer: pill headers, children indented */
.q-drawer .q-expansion-item .q-item {
  border-radius: ${ S }full);
  margin: 0 12px;
  padding-left: 16px;
}

/* ---- selected list item (QItem active): secondary container ------------- */
.q-list .q-item.q-item--active {
  background: ${ c('secondary-container') };
  color: ${ c('on-secondary-container') };
}

/* ---- QTree: on-surface labels, outline-variant guides, pill selection --- */
.q-tree {
  color: ${ c('outline-variant') };
}
.q-tree__node-header-content,
.q-tree--dark .q-tree__node-header-content {
  color: ${ c('on-surface') };
}
.q-tree__arrow,
.q-tree__spinner {
  color: ${ c('on-surface-variant') };
}
.q-tree__node-header {
  border-radius: ${ S }full);
  padding: 4px 12px 4px 4px;
}
.q-tree__node-header.q-tree__node--selected {
  background: ${ c('secondary-container') };
}
.q-tree__node--selected .q-tree__node-header-content,
.q-tree--dark .q-tree__node--selected .q-tree__node-header-content {
  color: ${ c('on-secondary-container') };
  font-weight: 500;
}

/* ---- QSplitter: outline-variant divider --------------------------------- */
.q-splitter__separator {
  background: ${ c('outline-variant') };
}

/* ---- QLayout header / footer -------------------------------------------- */
.q-footer {
  background-color: ${ c('surface-container') };
}

/* ---- skeleton, banner, expansion ---------------------------------------- */
.q-skeleton--type-text,
.q-skeleton--type-rect {
  border-radius: ${ S }extra-small);
}
.q-banner {
  border-radius: ${ S }medium);
}
`

const header = `/* GENERATED by design-tokens/theming/md3/build.mjs – do not edit by hand.
 *
 * quasarmdv3.css – Quasar in Material Design 3 (light + dark).
 *
 *   1. --md-sys-* tokens: M3 baseline scheme, shape, type scale, elevation,
 *      state layers, motion. Replace the color block with your own Material
 *      Theme Builder / Figma "Material 3 Design Kit" export to rebrand.
 *   2. --q-* tokens mapped onto them. Brand colors work everywhere; the
 *      rest needs the bridge ../dist/quasar.variables.scss.
 *   3. Component rules (plain CSS) for what has no Quasar token.
 *
 * Load after Quasar's CSS. Dark mode follows Quasar's body--dark.
 * Not combined with ../dist/schemes.css / theme-base.css (same job). */
`

const css = [
  header,
  '/* =========================================================================',
  '   1. Material 3 system tokens',
  '   ========================================================================= */',
  '',
  block(':root,\nbody', [ ...colorDecls('light'), '', ...systemDecls ]),
  block('body.body--dark', colorDecls('dark')),
  '/* =========================================================================',
  '   2. Quasar tokens → M3 (declared on body so body--dark values apply)',
  '   ========================================================================= */',
  '',
  block('body', quasarDecls),
  COMPONENTS
].join('\n')
  .replace(/^ {2}$/gm, '')
  .replace(/\n{3,}/g, '\n\n')

if (import.meta.url === `file://${ process.argv[1] }`) {
  writeFileSync(join(here, 'quasarmdv3.css'), css)
  console.log(`md3/quasarmdv3.css: ${ css.split('\n').length } lines`)
}
