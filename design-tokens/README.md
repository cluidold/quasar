# Quasar Design Tokens (DTCG)

Design tokens in the [W3C DTCG format](https://www.designtokens.org/tr/2025.10/format/)
(2025.10), generated from `ui/src/css/variables.sass` plus the CSS custom
properties in `ui/src/css/core/colors.sass` / `core/dark.sass`.

```bash
pnpm install                     # provides sass-embedded via ui
node design-tokens/build.mjs     # regenerates all files below
```

The generated JSON is never edited by hand; change the Sass variables (or the
generator) and rebuild.

## Files

| File | Content | Use it with |
| --- | --- | --- |
| `tokens-studio/quasar.tokens-studio.json` | Everything below in Tokens Studio's own value format (`"#1976d2"`, `"16px"`, `boxShadow`, `fontWeights: "Medium"`), split into the sets `core`, `theme/light`, `theme/dark`, `elevation`, `components`, with the themes *Light* / *Dark* (group "Mode") | **Tokens Studio for Figma**: Tools → Load from file/folder or preset → File |
| `quasar.tokens.json` | Everything, in DTCG 2025.10 value objects (Tokens Studio cannot read these): colors, spacing, gutters, breakpoints, z-index, radius, fonts, **typography**, **shadow** (light/dark, down/up, 0–24), **transition**/easing, component tokens. Aliases (`{color.brand.primary}`) are kept. | Tokens Studio, Terrazzo, Style Dictionary, other DTCG tools |
| `figma/primitives.tokens.json` | Color, dimension and number tokens only (no composites) | Figma → Variables → Import, collection "Primitives" |
| `figma/components.tokens.json` | Component tokens (`$button-*`, `$table-*`, …), aliases resolved | Figma import, collection "Components" |
| `figma/theme.light.tokens.json`, `figma/theme.dark.tokens.json` | Semantic colors (page/surface background, text, separator, table states, shadow colors) | Figma import, collection "Theme" with the two files as modes *Light* and *Dark* |

## Conventions

- All sizes are `px` (`rem` × 16), since Figma variables only understand px.
  Letter spacing given in `em` is converted using the matching font size.
- Typography `lineHeight` is a unitless multiplier (Quasar's rem line heights ÷ font size).
- Shadow colors mirror `--q-shadow-{umbra,penumbra,ambient,inset,layout}`
  (20 / 14 / 12 / 70 / 24 % of `$shadow-color`, `$dark-shadow-color` in dark mode).
- `$extensions["com.quasar.source"]` names the originating Sass variable / CSS property.
- Variables with values relative to their context (`em`, `%`, `vw`/`vh`,
  CSS keywords) are not exported; `build.mjs` prints the list.

## Figma UI kit (plugin)

`figma-plugin/` builds the component pages straight into a Figma file, every
variant bound to the variables and elevation effect styles above. So far:
**Button**.

1. Figma desktop app → *Plugins → Development → Import plugin from manifest…* →
   `design-tokens/figma-plugin/manifest.json`
2. Optional but recommended: first export the variables with Tokens Studio
   (`tokens-studio/quasar.tokens-studio.json`). The plugin reuses variables with
   the same names (`color/brand/primary`, `component/button/padding-x`,
   `theme/shadow/umbra`, …) and effect styles named `elevation/down/<n>`; anything
   missing is created in a "Quasar" collection.
3. *Plugins → Development → Quasar UI Kit Builder*. It creates (or, on a re-run,
   rebuilds) the page "Button".

`figma-plugin/code.js` is generated: edit `figma-plugin/src/*.js` and rerun
`node design-tokens/build.mjs`.

## Theming guide (Deutsch)

[`theming/README.md`](theming/README.md): Quasar über CSS-Variablen anpassen,
Figma-Tokens anwenden, 6 kontrastgeprüfte Farbschemata (Light + Dark) und eine
Referenz aller CSS-Variablen ([`theming/VARIABLEN.md`](theming/VARIABLEN.md)).

[`theming/md3/`](theming/md3/README.md): `quasarmdv3.css`, Quasar im Material
Design 3 (Light + Dark).

[`md3-demo/`](md3-demo/README.md): leere Quasar-App (Yarn 4) mit MD3-Design,
Schema-Auswahl und Hell/Dunkel/System.
