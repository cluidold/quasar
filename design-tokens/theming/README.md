# Quasar anpassen: Theming mit CSS-Variablen und Figma-Design-Tokens

Diese Anleitung zeigt, wie man das Aussehen von Quasar vollständig über
**CSS-Variablen** steuert, und wie sich ein Design-System aus **Figma**
mit wenig Aufwand in eine Quasar-App übernehmen lässt.

```mermaid
flowchart LR
  F[Figma<br/>Variablen / Tokens Studio] -->|Export JSON| T[tokens-to-css.mjs]
  T --> D["design-tokens.css<br/>--ds-*"]
  D --> M["quasar-mapping.css<br/>--q-* = var(--ds-*)"]
  M --> Q[Quasar-Komponenten]
  B["quasar.variables.scss<br/>(Brücke Sass → CSS-Variablen)"] --> Q
  S["schemes.css<br/>6 Farbschemata, light + dark"] --> Q
```

**Inhalt**

1. [Wie Quasar gestylt wird](#1-wie-quasar-gestylt-wird)
2. [Schnellstart](#2-schnellstart)
3. [Beispiele](#3-beispiele)
4. [Design-System aus Figma übernehmen](#4-design-system-aus-figma-übernehmen)
5. [Die 6 Farbschemata](#5-die-6-farbschemata)
6. [Alle CSS-Variablen](#6-alle-css-variablen)
7. [Grenzen und Hinweise](#7-grenzen-und-hinweise)
8. [Dateien und Befehle](#8-dateien-und-befehle)

**Material Design 3:** [`md3/`](md3/README.md) enthält `quasarmdv3.css`. Damit
sehen die Quasar-Komponenten aus wie in Material Design 3 statt Material
Design 2, in Light und Dark. Die Datei baut auf derselben Brücke auf.

---

## 1. Wie Quasar gestylt wird

Quasar hat drei Stellschrauben:

| Ebene | Wann wirksam | Beispiel |
| --- | --- | --- |
| **Sass-Variablen** (`$button-border-radius`, `$h1` …, rund 650 Stück) | beim Build | `src/css/quasar.variables.scss` |
| **Native CSS-Variablen** (`--q-primary` … `--q-dark-page`, Schattenfarben) | zur Laufzeit | `setCssVar('primary', '#0a7')` |
| **Props** der Komponenten (`color`, `text-color`, `dense`, `flat` …) | pro Instanz | `<q-btn color="secondary" flat />` |

Das Problem: Fast alles außer den Markenfarben ist eine **Sass-Variable**. Die
wird beim Build in festes CSS übersetzt. Ein Design-System, das Werte zur Laufzeit
ändert (Light/Dark, Marken, Dichte), kommt so nicht an Radien, Abstände oder
Schriften heran.

**Die Lösung hier ist eine Brücke:** `dist/quasar.variables.scss` setzt jede
Sass-Variable, bei der das technisch geht, auf eine CSS-Variable mit Quasars
Originalwert als Fallback:

```scss
$button-border-radius: var(--q-button-border-radius, 3px);
$button-shadow: var(--q-button-shadow, #{$shadow-2});   // Verweise bleiben erhalten
$h1: (size: var(--q-h1-font-size, 6rem), line-height: var(--q-h1-line-height, 6rem), …);
```

So steuern **645 CSS-Variablen** Quasar zur Laufzeit: 11 native und 634 über
die Brücke. Ohne gesetzte Variable sieht alles aus wie vorher. Das ist geprüft:
Im Browser sind alle 480 berechneten CSS-Eigenschaften von 104 Elementen
identisch, siehe [`verify.mjs`](verify.mjs).

Welche Sass-Variablen sich so umstellen lassen, ist nicht geraten. Dafür hat
[`probe-runtime-vars.mjs`](probe-runtime-vars.mjs) Quasar für jede der 652
Variablen einzeln mit `var()` kompiliert und das Ergebnis ausgewertet
(Rohdaten: [`runtime-vars.json`](runtime-vars.json)).

## 2. Schnellstart

Für eine Quasar-CLI-App (`@quasar/app-vite`):

**1. Brücke einbinden.** `dist/quasar.variables.scss` nach
`src/css/quasar.variables.scss` kopieren. Quasar CLI erkennt die Datei automatisch
und kompiliert Quasar dann aus den Sass-Quellen. Bei Vite ohne CLI:
`quasar({ sassVariables: 'src/css/quasar.variables.scss' })`.

**2. Farbschemata und Basis-CSS einbinden.** `dist/schemes.css` (alle 5, per
Attribut umschaltbar) oder ein einzelnes `dist/schemes/<name>.css` sowie
`dist/theme-base.css` nach `src/css/` kopieren:

```js
// quasar.config.js
export default defineConfig(() => ({
  css: ['schemes.css', 'theme-base.css'], // relativ zu src/css, lädt nach Quasars CSS
  framework: {
    config: { dark: 'auto' } // folgt prefers-color-scheme; Dark-Plugin: $q.dark.set()
  }
}))
```

**3. Schema wählen.** Das Schema ist ein Attribut auf `<html>`, der Modus ist
Quasars Klasse `body--dark`:

```js
document.documentElement.dataset.scheme = 'ocean' // classic | ocean | forest | berry | graphite
$q.dark.set(true)                                 // oder false / 'auto'
```

Fertig zum Einbauen: [`examples/useColorScheme.js`](examples/useColorScheme.js)
(Composable mit Speicherung in `localStorage`) und
[`examples/SchemeSwitcher.vue`](examples/SchemeSwitcher.vue).

> **SSR/SSG:** Damit beim Laden kein falsches Schema aufblitzt, das
> `data-scheme`-Attribut serverseitig ins HTML schreiben, z. B. aus einem Cookie.

## 3. Beispiele

Alle Beispiele setzen die Brücke aus Schritt 1 voraus (außer 3.1).

### 3.1 Markenfarben zur Laufzeit (ohne Brücke)

```js
import { setCssVar } from 'quasar'

setCssVar('primary', '#00808b')
setCssVar('dark-page', '#041216')
```

```css
:root { --q-primary: #00808b; --q-secondary: #167ab1; }
```

### 3.2 Komponenten global anpassen

```css
/* src/css/app.css */
:root {
  --q-button-border-radius: 8px;
  --q-button-font-weight: 600;
  --q-button-padding: 6px 20px;
  --q-generic-border-radius: 12px;      /* Karten, Felder, Menüs … */
  --q-toolbar-min-height: 56px;
  --q-tooltip-background: #263238;
  --q-table-hover-background: rgba(0, 0, 0, 0.04);
}
```

Die Namen folgen der Sass-Variable (`$button-border-radius` →
`--q-button-border-radius`). Alle stehen in [VARIABLEN.md](VARIABLEN.md).

### 3.3 Nur einen Bereich anders gestalten (Scoped Theming)

CSS-Variablen vererben sich, also lässt sich jeder Teilbaum separat gestalten.
Mit Sass war das bisher unmöglich:

```html
<section class="marketing">
  <q-btn color="primary" label="Jetzt testen" />  <!-- rund, pink, fett -->
</section>
```

```css
.marketing {
  --q-primary: #bf4688;
  --q-button-border-radius: 28px;
  --q-button-font-weight: 700;
  --q-h3-font-size: 3.5rem;
}
```

### 3.4 Typografie

```css
:root {
  --q-typography-font-family: 'Inter', system-ui, sans-serif;
  --q-h1-font-size: 3.5rem;   --q-h1-font-weight: 700;   --q-h1-letter-spacing: -0.02em;
  --q-body1-font-size: 1rem;  --q-body1-line-height: 1.6;
  --q-font-weight-bold: 650;  /* .text-weight-bold */
}
```

Für die 12 Textstile (`h1`–`h6`, `subtitle1/2`, `body1/2`, `overline`,
`caption`) gibt es je `-font-size`, `-line-height`, `-letter-spacing` und
`-font-weight`.

### 3.5 Dichte und Abstände

Die Abstandsskala (`q-pa-md`, `q-ma-sm`, `q-gutter-md` …) hängt an
`--q-space-xs` … `--q-space-xl`. Ein kompakter Modus ist so eine einzige Regel:

```css
.compact {
  --q-space-xs: 2px; --q-space-sm: 4px; --q-space-md: 10px;
  --q-space-lg: 16px; --q-space-xl: 32px;
  --q-button-padding: 2px 12px;
}
```

### 3.6 Schatten und Elevation

```css
:root {
  --q-shadow-color: #1b2a4a;  /* färbt alle Schatten (nativ) */
  --q-shadow-2: 0 1px 2px rgb(0 0 0 / .08), 0 2px 6px rgb(0 0 0 / .06);
  /* Buttons, Tabellen und Menüs folgen automatisch, weil
     --q-button-shadow standardmäßig auf --q-shadow-2 verweist */
}
```

### 3.7 Build-Zeit-Variablen

Einige Werte verarbeitet Quasar in Sass, etwa Breakpoints in `@media`,
Flex-Gutter mit `-$gutter` oder Spalten in Schleifen. Sie bleiben Sass-Variablen und
werden **am Ende** von `src/css/quasar.variables.scss` gesetzt:

```scss
// am Ende von src/css/quasar.variables.scss
$breakpoint-md: 1279px;
$flex-gutter-md: 20px;
$flex-cols: 24;
```

### 3.8 Eigene Komponenten im Theme

Eigene Komponenten nutzen die semantischen `--app-*`-Variablen. Dann passen sie
automatisch zu jedem Schema und Modus:

```css
.kpi-card {
  background: var(--app-surface);
  color: var(--app-text);
  border: 1px solid var(--app-separator);
}
.kpi-card__label { color: var(--app-text-muted); }
.kpi-card__trend--up { color: var(--q-positive); }
```

## 4. Design-System aus Figma übernehmen

Der Weg von Figma zu Quasar hat drei Schritte. Nur Schritt 3 ist echte Arbeit,
und auch nur einmal.

### Schritt 1: Tokens aus Figma exportieren

Für den Export gibt es mehrere Wege:

| Weg | Ergebnis | Weiter mit |
| --- | --- | --- |
| **Tokens Studio** → *Export to file* (Single file, mit Themes) | JSON | `tokens-to-css.mjs` (Schritt 2) |
| **Figma-Variablen** → Plugin/REST-API → CSS | CSS-Variablen | direkt Schritt 3 |
| **Style Dictionary** (aus Tokens Studio/DTCG-JSON) | CSS-Variablen | direkt Schritt 3 |

Die Modi der Figma-Collection (z. B. *Light* / *Dark*) entsprechen in Quasar
`:root` und `body.body--dark`.

### Schritt 2: JSON in CSS-Variablen umwandeln

```bash
node design-tokens/theming/tokens-to-css.mjs mein-export.json \
  --light Light --dark Dark --prefix ds --out src/css/design-tokens.css
```

Ergebnis (Auszug, aus dem Quasar-eigenen Export erzeugt:
[`dist/figma/design-tokens.css`](dist/figma/design-tokens.css)):

```css
:root, body {
  --ds-color-brand-primary: #1976d2;
  --ds-component-button-border-radius: 3px;
  --ds-elevation-down-2: 0px 1px 5px 0px var(--ds-theme-shadow-umbra), …;
}
body.body--dark {
  --ds-theme-background-page: #121212;
  --ds-theme-shadow-umbra: rgba(255, 255, 255, 0.2);
}
```

Der Konverter macht dabei Folgendes:
- Aus Verweisen wie `{color.brand.primary}` wird `var(--ds-color-brand-primary)`.
- Schatten (`boxShadow`), Rahmen (`border`) und Textstile (`typography`) werden
  in CSS übersetzt.
- Schriftschnitte wie „Medium“ werden zur Zahl `500`.
- Zeilenhöhen werden einheitenlos ausgegeben.
- In den Dark-Block kommt nur, was sich wirklich vom Light-Modus unterscheidet.

### Schritt 3: Auf Quasar mappen (einmalig)

Eine Mapping-Datei verbindet die Namen aus Figma mit Quasars Variablen:

```css
/* src/css/quasar-mapping.css */
body {
  --q-primary: var(--ds-color-brand-primary);
  --q-button-border-radius: var(--ds-radius-control);
  --q-space-md: var(--ds-spacing-4);
  --q-shadow-2: var(--ds-elevation-2);
  --app-bg: var(--ds-surface-default);
  --app-text: var(--ds-text-primary);
}
```

Dazu gibt es zwei Vorlagen:
- [`dist/figma/quasar-mapping.css`](dist/figma/quasar-mapping.css) ist
  automatisch erzeugt. Sie bildet alle 549 Quasar-Tokens aus diesem Repository ab
  (Export: `design-tokens/tokens-studio/`).
- [`examples/mapping-eigenes-design-system.css`](examples/mapping-eigenes-design-system.css)
  ist ein Beispiel für ein Figma-System mit eigenen Namen wie `--brand-500` oder
  `--surface-raised`.

Danach alles einbinden:

```js
css: ['design-tokens.css', 'quasar-mapping.css', 'theme-base.css']
```

Ab jetzt reicht es, nach einer Änderung in Figma neu zu exportieren und Schritt 2
erneut auszuführen. Mapping und App-Code bleiben unverändert.

> **Wichtig: Mapping auf `body` deklarieren, nicht auf `:root`.** `var()`
> wird dort aufgelöst, wo eine Variable deklariert ist. Steht
> `--q-primary: var(--ds-…)` auf `:root`, erbt `body` den bereits aufgelösten
> Light-Wert, und die Dark-Werte auf `body.body--dark` greifen nicht.
> `verify.mjs` prüft genau diesen Fall.

**Geprüft:** Der Weg Tokens-Studio-Export → `tokens-to-css` → Mapping →
Quasar ergibt mit Quasars eigenen Tokens dieselbe Darstellung wie Quasar ohne
Theme, in Light und Dark.

## 5. Die 6 Farbschemata

| Schema | Charakter | Light | Dark |
| --- | --- | --- | --- |
| **Quasar Classic** | Quasars Farbtöne (Blau, Türkis, Lila), auf Kontrast optimiert | ![classic light](img/classic-light.png) | ![classic dark](img/classic-dark.png) |
| **Ocean** | Petrol als Primärfarbe, Tiefseeblau, Koralle | ![ocean light](img/ocean-light.png) | ![ocean dark](img/ocean-dark.png) |
| **Forest** | Grün, Moos, Terrakotta; warme Neutraltöne | ![forest light](img/forest-light.png) | ![forest dark](img/forest-dark.png) |
| **Berry** | Violett, Magenta, Türkis | ![berry light](img/berry-light.png) | ![berry dark](img/berry-dark.png) |
| **Graphite** | fast monochromes Schiefergrau, ein oranger Akzent; für datenlastige Apps | ![graphite light](img/graphite-light.png) | ![graphite dark](img/graphite-dark.png) |
| **Noir Gold** | Schwarz und Graphitgrau mit Gold `#cca862` als einziger Markenfarbe | ![gold light](img/gold-light.png) | ![gold dark](img/gold-dark.png) |

**Exakte Markenfarbe:** Eine Rolle kann mit `exact` einen festen Hex-Wert
bekommen, wie das Gold von Noir Gold. Er wird unverändert verwendet, wo er die
Kontrastziele erfüllt, sonst der nächstliegende passende Ton derselben
Farbe. Bei `#cca862`:
- **Light:** `#906e26`. Das helle Gold erreicht auf Weiß nur 2,2:1 und taugt
  dort weder als Textfarbe noch unter weißer Schrift.
- **Dark:** `#d2af69`. `#cca862` erfüllt hier WCAG (7,9:1), verfehlt aber
  knapp das APCA-Ziel (Lc 57 statt 60).

Alle Hex-Werte und jede einzelne Kontrastmessung stehen in [KONTRAST.md](KONTRAST.md).
Die Demo-Seite `demo/dist/index.html` zum Durchklicken erzeugt
`node design-tokens/theming/verify.mjs`.

### Kriterien

Jedes Schema erfüllt in **beiden Modi** alle folgenden Ziele. Der Build bricht
ab, wenn ein Wert ein Ziel verfehlt.

| Paarung | WCAG 2.2 | APCA (WCAG-3-Entwurf) |
| --- | --- | --- |
| Fließtext auf Seite und Flächen | ≥ 7:1 (**AAA**) | Lc ≥ 90 |
| Sekundärtext, Markenfarben als Text/Icon (`text-primary`, Flat/Outline-Buttons, Links) | ≥ 4,5:1 (AA) | Lc ≥ 60 |
| Beschriftung **auf** Markenflächen (`bg-primary` + Text, QBtn, QBadge, QChip, QBanner) | ≥ 4,5:1 (AA) | Lc ≥ 60 |
| Rahmen von Eingabefeldern und Bedienelementen (Erfolgskriterium 1.4.11) | ≥ 3:1 | Lc ≥ 45 |

Dahinter stehen diese Designentscheidungen:

- **WCAG 2.2 AA ist die rechtliche Basis** (EN 301 549, European Accessibility
  Act, ADA). **APCA** gilt zusätzlich, weil WCAG 2 den Kontrast heller Schrift auf
  dunklem Grund überschätzt. Im Dark Mode reicht WCAG allein deshalb nicht.
- **Gerechnet wird in OKLCH**, einem wahrnehmungsgleichmäßigen Farbraum. Pro
  Rolle sind nur Farbton und Sättigung festgelegt
  ([`schemes.config.mjs`](schemes.config.mjs)). Die Helligkeit ermittelt eine
  binäre Suche ([`lib/solve-scheme.mjs`](lib/solve-scheme.mjs)): im Light Mode
  der hellste, im Dark Mode der sattest mögliche Ton, der alle Ziele erfüllt.
- **Der Dark Mode ist keine Invertierung.** Die Markenfarben sind dort hellere,
  weniger gesättigte Töne. Hintergründe sind tiefes, leicht getöntes Grau statt
  Schwarz (`#0a1017` statt `#000`), Flächen eine Stufe heller. Das verringert
  Überstrahlen und erhält die Tiefenwirkung.
- **Auch die Beschriftung auf Markenflächen ist geprüft.** Quasar beschriftet
  farbige Buttons standardmäßig weiß. Auf den hellen Dark-Mode-Tönen ist Weiß
  nicht lesbar. `theme-base.css` setzt dort deshalb `--app-on-<farbe>`, eine
  dunkle Schrift.
- **Warning ist auch im Light Mode lesbar.** Gelb erreicht auf Weiß nie 4,5:1.
  `--q-warning` ist deshalb ein dunkles Amber, das als Text *und* als Fläche
  mit weißer Schrift funktioniert.
- **Eingabefelder bekommen erkennbare Rahmen.** Quasar zeichnet sie fest mit
  `rgba(0,0,0,.24)`, etwa 1,6:1. `theme-base.css` bindet sie an `--app-border`
  (≥ 3:1).
- **`color-scheme: light/dark`** ist gesetzt, damit Scrollbars und native
  Formularelemente dem Modus folgen.

### Eigenes Schema hinzufügen

1. In [`schemes.config.mjs`](schemes.config.mjs) einen Eintrag ergänzen, mit Farbton
   `h` (0–360) und Sättigung `C` (0–0,25) je Rolle.
2. `node design-tokens/theming/build.mjs` ausführen. Die Helligkeiten werden
   berechnet und alle Kontraste geprüft. `dist/schemes.css`, `KONTRAST.md` usw.
   werden neu geschrieben.
3. Optional mit `node design-tokens/theming/verify.mjs --screenshots` im Browser
   prüfen.

## 6. Alle CSS-Variablen

Die vollständige, gruppierte Liste mit Sass-Name, Standardwert und Steuerbarkeit
steht in **[VARIABLEN.md](VARIABLEN.md)** (generiert). Hier die Übersicht:

| Bereich | Zur Laufzeit steuerbar | Beispiele |
| --- | --- | --- |
| Farben – Marke & Dark Mode | 11 (nativ) | `--q-primary`, `--q-secondary`, `--q-dark`, `--q-dark-page`, `--q-shadow-color` |
| Farben – Hilfsfarben | 4 | `--q-separator-color`, `--q-dimmed-background` |
| Farben – Palette | 285 | `--q-red-5`, `--q-blue-grey-2` (19 Paletten für `.text-*` / `.bg-*`) |
| Abstände (Spacing) | 6 | `--q-space-none` … `--q-space-xl` |
| Typografie | 58 | `--q-typography-font-family`, `--q-h1-font-size`, `--q-body1-line-height`, `--q-font-weight-bold` |
| Radius | 1 | `--q-generic-border-radius` |
| Schatten & Elevation | 107 | `--q-shadow-0` … `--q-shadow-24`, `--q-shadow-up-*`, `--q-dark-shadow-*`, `--q-inset-shadow` |
| Ebenen (z-index) | 9 | `--q-z-menu`, `--q-z-tooltip`, `--q-z-notify` |
| Animation & Übergänge | 4 | `--q-animate-duration`, `--q-generic-hover-transition` |
| Komponenten | 160 | `--q-button-*`, `--q-table-*`, `--q-field-*`, `--q-tooltip-*`, `--q-toolbar-*` … (35 Komponenten) |
| Layout, Grid & Breakpoints | – (Build-Zeit) | `$breakpoint-*`, `$flex-gutter-*`, `$flex-cols` |
| Semantik (Erweiterung) | 13 | `--app-bg`, `--app-surface`, `--app-text`, `--app-text-muted`, `--app-border`, `--app-on-primary` … |

## 7. Grenzen und Hinweise

- **Build-Zeit-Variablen** (34, gekennzeichnet mit ⚙️ in VARIABLEN.md). Hier rechnet
  Quasar in Sass (`$badge-font-size * $badge-line-height`) oder nutzt den Wert in
  `@media`. Laufzeitänderungen sind dort nicht möglich. Breakpoints lassen sich
  grundsätzlich nicht über CSS-Variablen steuern, weil `@media` kein `var()` erlaubt.
- **Abgeleitete Werte folgen nicht automatisch.** Nur direkte Verweise wie
  `$button-shadow: $shadow-2` bleiben als Kette erhalten. Berechnete Werte wie
  `$bar-height: $bar-inner-font-size * 2` behalten ihren festen Fallback.
- **In Quasar fest kodierte Farben.** Manche Komponenten nutzen im Dark Mode
  feste Werte wie `rgba(255,255,255,.7)`. Diese sind als Abstufungen auf den
  Hintergrund ausgelegt und funktionieren mit allen Schemata. Wo das für
  Barrierefreiheit nicht reichte (Feldrahmen), korrigiert `theme-base.css` es.
- **Bewusste Abweichung bei Schatten.** Die exportierte Elevation nutzt im Dark
  Mode die Dark-Schattenfarbe, also Weiß mit geringer Deckkraft. Quasar selbst
  zeichnet Schatten von Komponenten ohne `dark`-Prop immer schwarz.
- **Leistung:** CSS-Variablen kosten zur Laufzeit praktisch nichts. Das
  kompilierte Quasar-CSS wird durch die Fallbacks etwas größer.
- **Farbe ist nie das einzige Signal.** Fehler und Status zusätzlich mit Icon
  oder Text kennzeichnen (WCAG 1.4.1). Das lösen kein Schema und keine Variable.

## 8. Dateien und Befehle

| Datei | Zweck |
| --- | --- |
| `dist/quasar.variables.scss` | Brücke Sass → CSS-Variablen; nach `src/css/` kopieren |
| `dist/schemes.css` | alle 6 Schemata, umschaltbar über `<html data-scheme="…">` |
| `dist/schemes/<id>.css` | ein einzelnes Schema (Light auf `:root`, Dark auf `body.body--dark`) |
| `dist/theme-base.css` | wendet `--app-*` an: Body-Farben, Beschriftung auf Markenflächen, Feldrahmen |
| `dist/figma/design-tokens.css` | Beispiel: Tokens-Studio-Export als CSS (`--ds-*`) |
| `dist/figma/quasar-mapping.css` | Beispiel: Mapping `--ds-*` → `--q-*` / `--app-*` |
| `tokens-to-css.mjs` | Konverter Tokens Studio JSON → CSS-Variablen |
| `examples/` | Composable, Umschalter, Mapping für ein fremdes Design-System |
| `VARIABLEN.md` / `KONTRAST.md` | Referenz aller Variablen / Kontrastbericht (generiert) |
| `schemes.config.mjs` | Definition der Schemata (Farbton und Sättigung je Rolle) |
| `md3/quasarmdv3.css` | Quasar im Material Design 3, siehe [`md3/README.md`](md3/README.md) |
| `md3/quasarmdv3-schemes.css` | die 6 Schemata als M3-Farbschemata, für `quasarmdv3.css` |
| `../md3-demo/` | Demo-App (Yarn 4): MD3 + Schema-Auswahl + Hell/Dunkel |

```bash
pnpm install   # stellt sass-embedded bereit (über ui); Playwright für verify.mjs

# nach Änderungen an Quasars Sass-Quellen (ca. 3 min):
node design-tokens/theming/probe-runtime-vars.mjs
# Brücke, Schemata, Mapping, VARIABLEN.md, KONTRAST.md neu erzeugen:
node design-tokens/theming/build.mjs
# im Browser prüfen (Transparenz, Steuerbarkeit, Schemata, Figma-Weg) + Screenshots:
node design-tokens/theming/verify.mjs --screenshots
```
