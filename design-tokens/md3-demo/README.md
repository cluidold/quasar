# Quasar MD3 Demo

Eine leere Quasar-App (erzeugt mit `create-quasar` 5.0.40, Vite, JavaScript
mit TypeScript für Theme-Logik und Boot-Datei,
Sass, oxlint) mit allem aus [`../theming`](../theming/README.md) kombiniert:

- **Material Design 3** für alle Quasar-Komponenten:
  [`quasarmdv3.css`](../theming/md3/README.md)
- **Farbschema-Auswahl:** M3-Baseline plus die 6 Theming-Schemata (Classic,
  Ocean, Forest, Berry, Graphite, Noir Gold) als M3-Farbschemata
  ([`quasarmdv3-schemes.css`](../theming/md3/quasarmdv3-schemes.css))
- **Design-Umschalter Material 2 / Material 3** im Theme-Menü: MD2 ist
  Quasars eigenes Design mit dem Custom-Theming
  ([`schemes.css`](../theming/dist/schemes.css),
  [`theme-base.css`](../theming/dist/theme-base.css))
- **Hell / Dunkel / System**, alles gespeichert im Browser

| Ocean, Dunkel, Auswahlmenü                                | Forest, Hell                                           |
| --------------------------------------------------------- | ------------------------------------------------------ |
| ![Theme-Auswahl](screenshots/theme-picker.png)            | ![Forest hell](screenshots/forest-light.png)           |
| ![Farben Ocean dunkel](screenshots/ocean-dark-colors.png) | ![Baseline hell](screenshots/baseline-light.png)       |
| ![Noir Gold dunkel](screenshots/gold-dark.png)            | ![Noir Gold hell](screenshots/gold-light.png)          |
| ![MD2 Auswahlmenü](screenshots/md2-picker.png)            | ![MD2 Classic hell](screenshots/md2-classic-light.png) |
| ![MD2 Noir Gold dunkel](screenshots/md2-gold-dark.png)    |                                                        |

## Starten

Paketmanager ist **Yarn 4** (`packageManager: yarn@4.19.0`, über Corepack):

```bash
corepack enable          # einmalig, aktiviert die Yarn-Version aus package.json
yarn install
yarn dev                 # Entwicklungsserver
yarn build               # Produktions-Build nach dist/spa
yarn lint                # oxfmt + oxlint
yarn typecheck           # vue-tsc, strenge Typprüfung der .ts-Dateien
```

`.yarnrc.yml` setzt `nodeLinker: node-modules`. Quasar CLI braucht einen
klassischen `node_modules`-Ordner; Plug'n'Play wird nicht unterstützt.

## Wie das Design eingebunden ist

| Datei                            | Aufgabe                                                                                                                                                                                                   |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/css/quasar.variables.scss`  | importiert die Brücke `../theming/dist/quasar.variables.scss`: Quasars Sass-Variablen werden zu CSS-Variablen                                                                                             |
| `src/css/app.scss`               | nur App-Stile, **kein** Design-Import (das Design wird zur Laufzeit eingehängt, siehe unten)                                                                                                              |
| `src/css/design-md3.css`         | MD3: `quasarmdv3.css` + `quasarmdv3-schemes.css`                                                                                                                                                          |
| `src/css/design-md2.css`         | MD2: `theming/dist/schemes.css` + `theme-base.css` + `md2-compat.css`                                                                                                                                     |
| `src/css/md2-compat.css`         | bildet die MD3-Hilfsklassen der Demo (`bg-primary-container`, `md3-tonal`, `text-title-large` …) auf MD2 ab                                                                                               |
| `src/composables/useTheme.ts`    | Zustand für Design, Schema und Modus: hängt beide Designs als `<style data-design>` ein und schaltet per `media` um, setzt `<html data-design/data-scheme>` und `Dark.set()`, speichert in `localStorage` |
| `src/boot/theme.ts`              | wendet die gespeicherte Auswahl vor dem ersten Rendern an                                                                                                                                                 |
| `src/components/ThemePicker.vue` | Menü in der Toolbar: Design (Material 2 / 3), Schema mit Farbmustern, Hell / Dunkel / System                                                                                                              |
| `src/pages/IndexPage.vue`        | Komponenten im M3-Stil: Buttons, Felder, Auswahl, Karten, Chips, Tabs, Liste, Dialog, Snackbar, Menü, Tooltip                                                                                             |
| `src/pages/ColorsPage.vue`       | alle Farbrollen des aktiven Designs mit den aktuellen Werten und die Typografie-Rollen                                                                                                                    |
| `quasar.config.js`               | Boot-Datei `theme`, `dark: 'auto'`, Plugins Dialog und Notify                                                                                                                                             |

Beide Designs werden mit `?inline` als CSS-Text gebündelt und nach Quasars CSS
als `<style>` eingefügt; nur das gewählte ist aktiv (`media="all"`, das andere
`media="not all"`). Das Umschalten wirkt sofort, die Selektoren behalten ihre
Spezifität. Die M3-Baseline gibt es nur in MD3; in MD2 gilt dann Quasar Classic.

**Nur ein festes Design** statt Umschalter: in `app.scss`
`@import './design-md3.css';` (oder `design-md2.css`) eintragen und in
`useTheme.ts` die `?inline`-Importe samt `applyDesign()` entfernen.

Die CSS-Dateien werden aus `../theming` importiert, damit die Demo immer den
aktuellen Stand zeigt. Für eine eigenständige App kopierst du
`quasar.variables.scss`, `quasarmdv3.css`, `quasarmdv3-schemes.css` und
`quasarmdv3-schemes.json` nach `src/css/` und passt die Importpfade an.

## Eigenes Schema

- **Neues Schema:** in `../theming/schemes.config.mjs` eintragen, dann
  `node design-tokens/theming/md3/schemes.mjs` ausführen. Es erscheint
  automatisch in der Auswahl.
- **Eigene Markenfarben ohne Auswahl:** den Farbblock in `quasarmdv3.css`
  durch einen Export aus Material Theme Builder ersetzen, siehe
  [`../theming/md3/README.md`](../theming/md3/README.md).
