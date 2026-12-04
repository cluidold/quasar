# Quasar MD3 Demo

Eine leere Quasar-App (erzeugt mit `create-quasar` 5.0.40, Vite, JavaScript,
Sass, oxlint) mit allem aus [`../theming`](../theming/README.md) kombiniert:

- **Material Design 3** für alle Quasar-Komponenten:
  [`quasarmdv3.css`](../theming/md3/README.md)
- **Farbschema-Auswahl:** M3-Baseline plus die 6 Theming-Schemata (Classic,
  Ocean, Forest, Berry, Graphite, Noir Gold) als M3-Farbschemata
  ([`quasarmdv3-schemes.css`](../theming/md3/quasarmdv3-schemes.css))
- **Hell / Dunkel / System**, gespeichert im Browser

| Ocean, Dunkel, Auswahlmenü                                | Forest, Hell                                     |
| --------------------------------------------------------- | ------------------------------------------------ |
| ![Theme-Auswahl](screenshots/theme-picker.png)            | ![Forest hell](screenshots/forest-light.png)     |
| ![Farben Ocean dunkel](screenshots/ocean-dark-colors.png) | ![Baseline hell](screenshots/baseline-light.png) |
| ![Noir Gold dunkel](screenshots/gold-dark.png)            | ![Noir Gold hell](screenshots/gold-light.png)    |

## Starten

Paketmanager ist **Yarn 4** (`packageManager: yarn@4.19.0`, über Corepack):

```bash
corepack enable          # einmalig, aktiviert die Yarn-Version aus package.json
yarn install
yarn dev                 # Entwicklungsserver
yarn build               # Produktions-Build nach dist/spa
yarn lint                # oxfmt + oxlint
```

`.yarnrc.yml` setzt `nodeLinker: node-modules`. Quasar CLI braucht einen
klassischen `node_modules`-Ordner; Plug'n'Play wird nicht unterstützt.

## Wie das Design eingebunden ist

| Datei                            | Aufgabe                                                                                                       |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `src/css/quasar.variables.scss`  | importiert die Brücke `../theming/dist/quasar.variables.scss`: Quasars Sass-Variablen werden zu CSS-Variablen |
| `src/css/app.scss`               | importiert `quasarmdv3.css` (M3-Design) und `quasarmdv3-schemes.css` (6 Schemata), nach Quasars CSS           |
| `src/composables/useTheme.js`    | Zustand für Schema und Modus: setzt `<html data-scheme="…">` und `Dark.set()`, speichert in `localStorage`    |
| `src/boot/theme.js`              | wendet die gespeicherte Auswahl vor dem ersten Rendern an                                                     |
| `src/components/ThemePicker.vue` | Menü in der Toolbar: Schema mit Farbmustern, Hell / Dunkel / System                                           |
| `src/pages/IndexPage.vue`        | Komponenten im M3-Stil: Buttons, Felder, Auswahl, Karten, Chips, Tabs, Liste, Dialog, Snackbar, Menü, Tooltip |
| `src/pages/ColorsPage.vue`       | alle Farbrollen mit den gerade aktiven Werten und die 15 Typografie-Rollen                                    |
| `quasar.config.js`               | Boot-Datei `theme`, `dark: 'auto'`, Plugins Dialog und Notify                                                 |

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
