# Quasar im Material Design 3

Quasar ist nach [Material Design 2](https://m2.material.io/) gestaltet. Mit
[`quasarmdv3.css`](quasarmdv3.css) sehen die Quasar-Komponenten so aus wie in
[Material Design 3](https://m3.material.io/): Farbrollen, Formen (Ecken),
Typografie-Skala, Elevation, State Layers und die Maße der einzelnen
Komponenten. Light und Dark Mode sind enthalten.

| Quasar (MD2)                        | Mit `quasarmdv3.css` (MD3)      |
| ----------------------------------- | ------------------------------- |
| ![Stock Light](img/stock-light.png) | ![MD3 Light](img/md3-light.png) |
| ![Stock Dark](img/stock-dark.png)   | ![MD3 Dark](img/md3-dark.png)   |

Dialog und Snackbar: [Light](img/md3-light-overlays.png), [Dark](img/md3-dark-overlays.png).

Die Screenshots zeigen die echten Quasar-Komponenten mit identischem Markup,
links ohne, rechts mit der Datei ([`demo/gallery.html`](demo/gallery.html)).

## Einbinden

Voraussetzung ist die **Brücke** aus der [Theming-Anleitung](../README.md#2-schnellstart).
Sie macht Quasars Sass-Variablen zu CSS-Variablen, die `quasarmdv3.css` dann setzt.

1. `../dist/quasar.variables.scss` nach `src/css/quasar.variables.scss` kopieren.
2. `quasarmdv3.css` nach `src/css/` kopieren und einbinden:

   ```js
   // quasar.config.js
   export default defineConfig(() => ({
     css: ['quasarmdv3.css'], // wird nach Quasars CSS geladen
     extras: ['roboto-font', 'material-icons'],
     framework: { config: { dark: 'auto' } } // optional: Dark Mode nach System
   }))
   ```

3. Nicht zusätzlich `schemes.css` oder `theme-base.css` einbinden. Diese
   Dateien erledigen dieselbe Aufgabe mit anderen Farben.

**Ohne Brücke** wirken nur die Markenfarben (`--q-primary` …) und die
Komponenten-Regeln aus Teil 3 der Datei. Radien, Typografie, Schatten,
Toolbar, Tooltip und Menü bleiben dann im MD2-Stil.

## Aufbau der Datei

Die Datei ist generiert ([`build.mjs`](build.mjs)) und hat drei Teile:

1. **M3-System-Tokens** auf `:root, body`, Dark-Werte auf `body.body--dark`.
   Die Namen sind dieselben, die Material Theme Builder, `material-web` und das
   Figma-Kit „Material 3 Design Kit“ verwenden:
   - `--md-sys-color-*`: die offizielle Baseline (Seed `#6750A4`)
   - `--md-sys-shape-corner-*`: `extra-small` 4px, `small` 8, `medium` 12, `large` 16, `extra-large` 28, `full`
   - `--md-sys-typescale-*`: die 15 Rollen `display-large` … `label-small`
   - `--md-sys-elevation-level0` … `level5`
   - `--md-sys-state-*`: Hover 8 %, Fokus 10 %, Pressed 10 %
   - `--md-sys-motion-*`: Easing und Dauer
2. **Quasar-Tokens → M3**: 232 `--q-*`-Variablen verweisen auf die M3-Tokens.
3. **Komponenten-Regeln** für das, was Quasar nicht über Variablen steuert:
   Höhe der Buttons, Großschreibung, Geometrie des Switches, State Layers,
   Feldstile und anderes.

## Eigene Markenfarben (Material Theme Builder / Figma)

1. Farben in [Material Theme Builder](https://material-foundation.github.io/material-theme-builder/)
   oder im Figma-Plugin „Material Theme Builder“ erzeugen, Export **Web (CSS)**.
2. Im Export enthält `.light { … }` die Light-Werte und `.dark { … }` die Dark-Werte.
3. Diese Werte in Teil 1 von `quasarmdv3.css` einsetzen: den Light-Block in
   `:root, body`, den Dark-Block in `body.body--dark`. Die Variablennamen
   (`--md-sys-color-primary` …) sind identisch.

Teil 2 und Teil 3 bleiben unverändert, da sie nur auf die Tokens verweisen.

Für Farben, die M3 nicht kennt, gibt es eigene Tokens:
`--md-custom-color-positive`, `--md-custom-color-info` und
`--md-custom-color-warning`. Für jede gibt es auch `on-…`, `…-container` und
`on-…-container`. [`tones.mjs`](tones.mjs) berechnet sie nach dem Tonsystem
von M3 (Ton 40/80, 100/20, 90/30, 30/90).

## Die 6 Farbschemata als M3-Schemata

[`quasarmdv3-schemes.css`](quasarmdv3-schemes.css) macht aus den 6
Theming-Schemata (Classic, Ocean, Forest, Berry, Graphite, Noir Gold) vollständige
M3-Farbschemata in Light und Dark. Du lädst die Datei nach `quasarmdv3.css`
und wählst ein Schema mit `<html data-scheme="ocean">`. Ohne das Attribut gilt
die M3-Baseline.

[`schemes.mjs`](schemes.mjs) erzeugt aus den Farbtönen jedes Schemas die
M3-Tonpaletten und vergibt jede Rolle mit dem Ton, den M3 dafür vorsieht
(z. B. `primary` 40/80, `surface` 98/6). Das Skript bricht ab, wenn eines der
576 Farbpaare (48 je Schema und Modus) WCAG 2.2 verfehlt.
Bei Noir Gold steht das exakte Gold `#cca862` im Dark Mode als `primary`
und im Light Mode als `primary-container` (mit schwarzer Beschriftung).
`primary` ist im Light Mode der dunklere Ton `#7a5904`, weil das helle Gold
auf hellen Flächen als Text- und Rahmenfarbe nicht reicht.
`quasarmdv3-schemes.json` enthält alle Werte, etwa für eine Schema-Auswahl.

Eine fertige App mit Schema-Auswahl und Hell/Dunkel/System liegt in
[`../../md3-demo`](../../md3-demo/README.md).

## Welche Quasar-Komponente für welche M3-Komponente

| M3                               | Quasar                                                                                                         |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Filled Button                    | `<q-btn color="primary">` (Standard oder `unelevated`)                                                         |
| Filled Tonal Button              | `<q-btn class="md3-tonal">`                                                                                    |
| Elevated Button                  | `<q-btn class="md3-elevated">`                                                                                 |
| Outlined Button                  | `<q-btn outline color="primary">`                                                                              |
| Text Button                      | `<q-btn flat color="primary">`                                                                                 |
| Icon Button                      | `<q-btn round flat icon="…">`                                                                                  |
| FAB / Small FAB                  | `<q-btn fab color="primary-container" text-color="on-primary-container">`, `fab-mini`                          |
| Segmented Button                 | `<q-btn-toggle outline toggle-color="secondary-container" toggle-text-color="on-secondary-container" no-caps>` |
| Card: Elevated, Outlined, Filled | `<q-card>`, `<q-card flat bordered>`, `<q-card flat class="md3-filled">`                                       |
| Text Field: Filled, Outlined     | `<q-input filled>`, `<q-input outlined>` (ebenso `q-select`)                                                   |
| Switch                           | `<q-toggle>`, mit Icons über `checked-icon` / `unchecked-icon`                                                 |
| Checkbox, Radio                  | `<q-checkbox>`, `<q-radio>`                                                                                    |
| Chips: Assist, Filter, Input     | `<q-chip clickable>`, `<q-chip v-model:selected>`, `<q-chip removable>`                                        |
| Top App Bar                      | `<q-toolbar>` / `<q-header>`                                                                                   |
| Tabs (Primary)                   | `<q-tabs>`                                                                                                     |
| Navigation Drawer                | `<q-drawer :width="360">` mit `<q-list>` / `<q-item>`                                                          |
| Baum                             | `<q-tree>`: Auswahl als Pille in secondary-container                                                           |
| Geteilte Bereiche                | `<q-splitter>`: Trennlinie in outline-variant                                                                  |
| Lists                            | `<q-list>`, `<q-item>`, `<q-item-label caption/header>`                                                        |
| Menu                             | `<q-menu>`, Optionen von `q-select`                                                                            |
| Dialog                           | `<q-dialog>` mit `<q-card>`                                                                                    |
| Snackbar                         | `Notify` ohne `color`                                                                                          |
| Plain Tooltip                    | `<q-tooltip>`                                                                                                  |
| Badge                            | `<q-badge>`                                                                                                    |
| Progress, Slider                 | `<q-linear-progress>`, `<q-slider>`, `<q-range>`                                                               |

**Alle M3-Farbrollen sind als Quasar-Farben verfügbar.** Du kannst sie überall
dort angeben, wo Quasar `color` und `text-color` annimmt, etwa
`color="tertiary-container"`, `text-color="on-surface-variant"` oder
`class="bg-surface-container-high"`. Die Typografie-Rollen gibt es zusätzlich
als Klassen, z. B. `text-headline-medium` oder `text-label-large`.

### Typografie

| Quasar-Klasse           | M3-Rolle       | Größe / Zeilenhöhe |
| ----------------------- | -------------- | ------------------ |
| `text-h1`               | display-large  | 57 / 64            |
| `text-h2`               | display-medium | 45 / 52            |
| `text-h3`               | display-small  | 36 / 44            |
| `text-h4`               | headline-large | 32 / 40            |
| `text-h5`               | headline-small | 24 / 32            |
| `text-h6`               | title-large    | 22 / 28            |
| `text-subtitle1`        | title-medium   | 16 / 24            |
| `text-subtitle2`        | title-small    | 14 / 20            |
| `text-body1`            | body-large     | 16 / 24            |
| `text-body2`, Fließtext | body-medium    | 14 / 20            |
| `text-caption`          | body-small     | 12 / 16            |
| `text-overline`         | label-small    | 11 / 16            |

`headline-medium` (28/36) hat kein Quasar-Gegenstück; dafür gibt es die
Klasse `text-headline-medium`.

### Maße

| Komponente  | MD2 (Quasar)                              | MD3                                            |
| ----------- | ----------------------------------------- | ---------------------------------------------- |
| Button      | 36px, Ecke 3px, GROSSBUCHSTABEN, Schatten | 40px, Ecke voll rund, Normalschrift, flach     |
| Icon Button | 42px                                      | 40px                                           |
| FAB         | rund                                      | Ecke 16px (Small FAB: 12px)                    |
| Text Field  | Ecke 4px, Rahmen ca. 1,6:1                | Ecke 4px, Rahmen in `outline` (≥ 3:1)          |
| Switch      | Spur 14px, Griff 20px                     | Spur 52 × 32, Griff 16 / 24px                  |
| Checkbox    | 20px                                      | 18px                                           |
| Chip        | 28px, Ecke 16px                           | 32px, Ecke 8px                                 |
| Card        | Ecke 4px, Schatten 2                      | Ecke 12px, Elevation 1                         |
| Dialog      | Ecke 4px                                  | Ecke 28px, `surface-container-high`            |
| Menu        | Ecke 4px, Weiß                            | Ecke 4px, `surface-container`, Einträge 48px   |
| Top App Bar | 50px, `primary`                           | 64px, Fläche, `title-large`                    |
| Tabs        | GROSSBUCHSTABEN, Indikator 2px            | Normalschrift, Indikator 3px mit runden Ecken  |
| List Item   | 48px                                      | 56px, `body-large`                             |
| Tooltip     | grau, 10px                                | `inverse-surface`, 12px, Ecke 4px              |
| Snackbar    | `#323232`                                 | `inverse-surface`, Aktion in `inverse-primary` |

## Grenzen

- **Props ändern Standardwerte nicht per CSS.** Einige M3-Werte stecken in
  Props, die ein Stylesheet nicht ändern kann. Diese musst du selbst setzen:
  - Breite des Navigation Drawers: `:width="360"`
  - schmaler Tab-Indikator: `narrow-indicator`
  - Farben der FABs: `color="primary-container"`
  - Badge in `error`: `color="negative"`

  Für dauerhafte Standardwerte eignen sich eigene Wrapper-Komponenten.

- **Komponenten mit `dark`-Prop auf einer hellen Seite** verwenden weiterhin
  `--q-dark`, das auf die Fläche des M3-Dark-Schemas gesetzt ist. Alles andere
  folgt dem Modus der Seite (`body--dark`).
- **Nicht umgesetzt ist M3 Expressive (2025):**
  - Feder-Animationen
  - Formen-Morphing
  - 16px-Slider-Spur
  - Button-Gruppen mit wechselnder Breite

  Umgesetzt ist der stabile M3-Stand: Slider mit 4px-Spur und runden Griffen,
  wie Quasar sie schon hat.

- **Dense-Varianten** (`dense`) gibt es in M3 nicht. Sie bleiben kompakter,
  übernehmen aber Farben und Formen.
- **Ripple:** Quasar zeigt den Ripple weiterhin als Kreis. Die Deckkraft ist an
  den M3-Pressed-State (10 %) angepasst.
- **Build-Zeit-Werte** wie Breakpoints und Grid lassen sich nicht über
  CSS-Variablen ändern. M3 nutzt dafür ohnehin Layout-Regeln statt Tokens.

## Prüfung

```bash
node design-tokens/theming/md3/build.mjs                 # quasarmdv3.css erzeugen
node design-tokens/theming/md3/schemes.mjs               # 6 Schemata als M3 (+ Kontrastprüfung)
node design-tokens/theming/md3/verify.mjs --screenshots  # prüfen + Screenshots
```

[`verify.mjs`](verify.mjs) rendert die echten Quasar-Komponenten (UMD-Build) in
Chromium und prüft zwei Dinge:

- **Kontraste:** alle 96 M3-Farbpaare in Light und Dark (Rolle / on-Rolle,
  Text auf jeder Fläche, Outline auf jeder Fläche) gegen WCAG 2.2: Text 4,5:1,
  Outline und `primary` 3:1.
- **Darstellung:** gerenderte Maße, Ecken, Farben und Typografie gegen die
  M3-Spezifikation. Dazu gehören z. B. die Button-Höhe 40px, der Switch mit
  52 × 32 und Griffen von 16/24px, die Chip-Höhe 32px, die Dialog-Ecke 28px und
  die Farben aller Flächen in beiden Modi.

Es benötigt `sass-embedded`, `playwright`, `vue`, `quasar` (mit `dist/` für
den UMD-Build) und `@quasar/extras`.
