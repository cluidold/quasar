# Quasar CSS-Variablen – Referenz

> Generiert von `design-tokens/theming/build.mjs` – nicht von Hand bearbeiten.

Insgesamt **645 CSS-Variablen** steuern Quasar zur Laufzeit:
11 stellt Quasar selbst bereit (✅ nativ), 634 entstehen durch die
Brücke `dist/quasar.variables.scss` (✅ Laufzeit). Weitere 34 Sass-Variablen lassen sich
nur beim Build über `src/css/quasar.variables.scss` ändern (⚙️ Build-Zeit).

Die Werte in „Standard“ sind Quasars Originalwerte; solange eine Variable nicht
gesetzt ist, gilt dieser Wert (er steckt als Fallback in `var(--q-…, <Standard>)`).

## Inhalt

- [Farben – Marke & Dark Mode](#farben--marke--dark-mode)
- [Farben – Palette](#farben--palette)
- [Farben – Hilfsfarben](#farben--hilfsfarben)
- [Abstände (Spacing)](#abstände-spacing)
- [Layout, Grid & Breakpoints](#layout-grid--breakpoints)
- [Typografie](#typografie)
- [Radius](#radius)
- [Schatten & Elevation](#schatten--elevation)
- [Ebenen (z-index)](#ebenen-z-index)
- [Animation & Übergänge](#animation--übergänge)
- [Komponenten](#komponenten)
- [Weitere native Laufzeit-Variablen](#weitere-native-laufzeit-variablen)
- [Erweiterung: semantische `--app-*`-Variablen](#erweiterung-semantische---app--variablen)

## Farben – Marke & Dark Mode

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-primary` | `$primary` | `#1976D2` | ✅ nativ | Quasar setzt die Variable selbst (`setCssVar()` möglich) |
| `--q-secondary` | `$secondary` | `#26A69A` | ✅ nativ | Quasar setzt die Variable selbst (`setCssVar()` möglich) |
| `--q-accent` | `$accent` | `#9C27B0` | ✅ nativ | Quasar setzt die Variable selbst (`setCssVar()` möglich) |
| `--q-dark-page` | `$dark-page` | `#121212` | ✅ nativ | Quasar setzt die Variable selbst (`setCssVar()` möglich) |
| `--q-dark` | `$dark` | `#1d1d1d` | ✅ nativ | Quasar setzt die Variable selbst (`setCssVar()` möglich) |
| `--q-positive` | `$positive` | `#21BA45` | ✅ nativ | Quasar setzt die Variable selbst (`setCssVar()` möglich) |
| `--q-negative` | `$negative` | `#C10015` | ✅ nativ | Quasar setzt die Variable selbst (`setCssVar()` möglich) |
| `--q-info` | `$info` | `#31CCEC` | ✅ nativ | Quasar setzt die Variable selbst (`setCssVar()` möglich) |
| `--q-warning` | `$warning` | `#F2C037` | ✅ nativ | Quasar setzt die Variable selbst (`setCssVar()` möglich) |
| `--q-shadow-color` | `$shadow-color` | `#000` | ✅ nativ | Quasar setzt die Variable selbst (`setCssVar()` möglich) |
| `--q-dark-shadow-color` | `$dark-shadow-color` | `#fff` | ✅ nativ | Quasar setzt die Variable selbst (`setCssVar()` möglich) |

## Farben – Palette

Die 19 Material-Paletten (`.text-red-5`, `.bg-blue-grey-2`, …) – jeweils Basis plus Stufen 1–14.

<details><summary>Alle 285 Palettenfarben anzeigen</summary>

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-red` | `$red` | `#f44336` | ✅ Laufzeit |  |
| `--q-red-1` | `$red-1` | `#ffebee` | ✅ Laufzeit |  |
| `--q-red-2` | `$red-2` | `#ffcdd2` | ✅ Laufzeit |  |
| `--q-red-3` | `$red-3` | `#ef9a9a` | ✅ Laufzeit |  |
| `--q-red-4` | `$red-4` | `#e57373` | ✅ Laufzeit |  |
| `--q-red-5` | `$red-5` | `#ef5350` | ✅ Laufzeit |  |
| `--q-red-6` | `$red-6` | `#f44336` | ✅ Laufzeit |  |
| `--q-red-7` | `$red-7` | `#e53935` | ✅ Laufzeit |  |
| `--q-red-8` | `$red-8` | `#d32f2f` | ✅ Laufzeit |  |
| `--q-red-9` | `$red-9` | `#c62828` | ✅ Laufzeit |  |
| `--q-red-10` | `$red-10` | `#b71c1c` | ✅ Laufzeit |  |
| `--q-red-11` | `$red-11` | `#ff8a80` | ✅ Laufzeit |  |
| `--q-red-12` | `$red-12` | `#ff5252` | ✅ Laufzeit |  |
| `--q-red-13` | `$red-13` | `#ff1744` | ✅ Laufzeit |  |
| `--q-red-14` | `$red-14` | `#d50000` | ✅ Laufzeit |  |
| `--q-pink` | `$pink` | `#e91e63` | ✅ Laufzeit |  |
| `--q-pink-1` | `$pink-1` | `#fce4ec` | ✅ Laufzeit |  |
| `--q-pink-2` | `$pink-2` | `#f8bbd0` | ✅ Laufzeit |  |
| `--q-pink-3` | `$pink-3` | `#f48fb1` | ✅ Laufzeit |  |
| `--q-pink-4` | `$pink-4` | `#f06292` | ✅ Laufzeit |  |
| `--q-pink-5` | `$pink-5` | `#ec407a` | ✅ Laufzeit |  |
| `--q-pink-6` | `$pink-6` | `#e91e63` | ✅ Laufzeit |  |
| `--q-pink-7` | `$pink-7` | `#d81b60` | ✅ Laufzeit |  |
| `--q-pink-8` | `$pink-8` | `#c2185b` | ✅ Laufzeit |  |
| `--q-pink-9` | `$pink-9` | `#ad1457` | ✅ Laufzeit |  |
| `--q-pink-10` | `$pink-10` | `#880e4f` | ✅ Laufzeit |  |
| `--q-pink-11` | `$pink-11` | `#ff80ab` | ✅ Laufzeit |  |
| `--q-pink-12` | `$pink-12` | `#ff4081` | ✅ Laufzeit |  |
| `--q-pink-13` | `$pink-13` | `#f50057` | ✅ Laufzeit |  |
| `--q-pink-14` | `$pink-14` | `#c51162` | ✅ Laufzeit |  |
| `--q-purple` | `$purple` | `#9c27b0` | ✅ Laufzeit |  |
| `--q-purple-1` | `$purple-1` | `#f3e5f5` | ✅ Laufzeit |  |
| `--q-purple-2` | `$purple-2` | `#e1bee7` | ✅ Laufzeit |  |
| `--q-purple-3` | `$purple-3` | `#ce93d8` | ✅ Laufzeit |  |
| `--q-purple-4` | `$purple-4` | `#ba68c8` | ✅ Laufzeit |  |
| `--q-purple-5` | `$purple-5` | `#ab47bc` | ✅ Laufzeit |  |
| `--q-purple-6` | `$purple-6` | `#9c27b0` | ✅ Laufzeit |  |
| `--q-purple-7` | `$purple-7` | `#8e24aa` | ✅ Laufzeit |  |
| `--q-purple-8` | `$purple-8` | `#7b1fa2` | ✅ Laufzeit |  |
| `--q-purple-9` | `$purple-9` | `#6a1b9a` | ✅ Laufzeit |  |
| `--q-purple-10` | `$purple-10` | `#4a148c` | ✅ Laufzeit |  |
| `--q-purple-11` | `$purple-11` | `#ea80fc` | ✅ Laufzeit |  |
| `--q-purple-12` | `$purple-12` | `#e040fb` | ✅ Laufzeit |  |
| `--q-purple-13` | `$purple-13` | `#d500f9` | ✅ Laufzeit |  |
| `--q-purple-14` | `$purple-14` | `#aa00ff` | ✅ Laufzeit |  |
| `--q-deep-purple` | `$deep-purple` | `#673ab7` | ✅ Laufzeit |  |
| `--q-deep-purple-1` | `$deep-purple-1` | `#ede7f6` | ✅ Laufzeit |  |
| `--q-deep-purple-2` | `$deep-purple-2` | `#d1c4e9` | ✅ Laufzeit |  |
| `--q-deep-purple-3` | `$deep-purple-3` | `#b39ddb` | ✅ Laufzeit |  |
| `--q-deep-purple-4` | `$deep-purple-4` | `#9575cd` | ✅ Laufzeit |  |
| `--q-deep-purple-5` | `$deep-purple-5` | `#7e57c2` | ✅ Laufzeit |  |
| `--q-deep-purple-6` | `$deep-purple-6` | `#673ab7` | ✅ Laufzeit |  |
| `--q-deep-purple-7` | `$deep-purple-7` | `#5e35b1` | ✅ Laufzeit |  |
| `--q-deep-purple-8` | `$deep-purple-8` | `#512da8` | ✅ Laufzeit |  |
| `--q-deep-purple-9` | `$deep-purple-9` | `#4527a0` | ✅ Laufzeit |  |
| `--q-deep-purple-10` | `$deep-purple-10` | `#311b92` | ✅ Laufzeit |  |
| `--q-deep-purple-11` | `$deep-purple-11` | `#b388ff` | ✅ Laufzeit |  |
| `--q-deep-purple-12` | `$deep-purple-12` | `#7c4dff` | ✅ Laufzeit |  |
| `--q-deep-purple-13` | `$deep-purple-13` | `#651fff` | ✅ Laufzeit |  |
| `--q-deep-purple-14` | `$deep-purple-14` | `#6200ea` | ✅ Laufzeit |  |
| `--q-indigo` | `$indigo` | `#3f51b5` | ✅ Laufzeit |  |
| `--q-indigo-1` | `$indigo-1` | `#e8eaf6` | ✅ Laufzeit |  |
| `--q-indigo-2` | `$indigo-2` | `#c5cae9` | ✅ Laufzeit |  |
| `--q-indigo-3` | `$indigo-3` | `#9fa8da` | ✅ Laufzeit |  |
| `--q-indigo-4` | `$indigo-4` | `#7986cb` | ✅ Laufzeit |  |
| `--q-indigo-5` | `$indigo-5` | `#5c6bc0` | ✅ Laufzeit |  |
| `--q-indigo-6` | `$indigo-6` | `#3f51b5` | ✅ Laufzeit |  |
| `--q-indigo-7` | `$indigo-7` | `#3949ab` | ✅ Laufzeit |  |
| `--q-indigo-8` | `$indigo-8` | `#303f9f` | ✅ Laufzeit |  |
| `--q-indigo-9` | `$indigo-9` | `#283593` | ✅ Laufzeit |  |
| `--q-indigo-10` | `$indigo-10` | `#1a237e` | ✅ Laufzeit |  |
| `--q-indigo-11` | `$indigo-11` | `#8c9eff` | ✅ Laufzeit |  |
| `--q-indigo-12` | `$indigo-12` | `#536dfe` | ✅ Laufzeit |  |
| `--q-indigo-13` | `$indigo-13` | `#3d5afe` | ✅ Laufzeit |  |
| `--q-indigo-14` | `$indigo-14` | `#304ffe` | ✅ Laufzeit |  |
| `--q-blue` | `$blue` | `#2196f3` | ✅ Laufzeit |  |
| `--q-blue-1` | `$blue-1` | `#e3f2fd` | ✅ Laufzeit |  |
| `--q-blue-2` | `$blue-2` | `#bbdefb` | ✅ Laufzeit |  |
| `--q-blue-3` | `$blue-3` | `#90caf9` | ✅ Laufzeit |  |
| `--q-blue-4` | `$blue-4` | `#64b5f6` | ✅ Laufzeit |  |
| `--q-blue-5` | `$blue-5` | `#42a5f5` | ✅ Laufzeit |  |
| `--q-blue-6` | `$blue-6` | `#2196f3` | ✅ Laufzeit |  |
| `--q-blue-7` | `$blue-7` | `#1e88e5` | ✅ Laufzeit |  |
| `--q-blue-8` | `$blue-8` | `#1976d2` | ✅ Laufzeit |  |
| `--q-blue-9` | `$blue-9` | `#1565c0` | ✅ Laufzeit |  |
| `--q-blue-10` | `$blue-10` | `#0d47a1` | ✅ Laufzeit |  |
| `--q-blue-11` | `$blue-11` | `#82b1ff` | ✅ Laufzeit |  |
| `--q-blue-12` | `$blue-12` | `#448aff` | ✅ Laufzeit |  |
| `--q-blue-13` | `$blue-13` | `#2979ff` | ✅ Laufzeit |  |
| `--q-blue-14` | `$blue-14` | `#2962ff` | ✅ Laufzeit |  |
| `--q-light-blue` | `$light-blue` | `#03a9f4` | ✅ Laufzeit |  |
| `--q-light-blue-1` | `$light-blue-1` | `#e1f5fe` | ✅ Laufzeit |  |
| `--q-light-blue-2` | `$light-blue-2` | `#b3e5fc` | ✅ Laufzeit |  |
| `--q-light-blue-3` | `$light-blue-3` | `#81d4fa` | ✅ Laufzeit |  |
| `--q-light-blue-4` | `$light-blue-4` | `#4fc3f7` | ✅ Laufzeit |  |
| `--q-light-blue-5` | `$light-blue-5` | `#29b6f6` | ✅ Laufzeit |  |
| `--q-light-blue-6` | `$light-blue-6` | `#03a9f4` | ✅ Laufzeit |  |
| `--q-light-blue-7` | `$light-blue-7` | `#039be5` | ✅ Laufzeit |  |
| `--q-light-blue-8` | `$light-blue-8` | `#0288d1` | ✅ Laufzeit |  |
| `--q-light-blue-9` | `$light-blue-9` | `#0277bd` | ✅ Laufzeit |  |
| `--q-light-blue-10` | `$light-blue-10` | `#01579b` | ✅ Laufzeit |  |
| `--q-light-blue-11` | `$light-blue-11` | `#80d8ff` | ✅ Laufzeit |  |
| `--q-light-blue-12` | `$light-blue-12` | `#40c4ff` | ✅ Laufzeit |  |
| `--q-light-blue-13` | `$light-blue-13` | `#00b0ff` | ✅ Laufzeit |  |
| `--q-light-blue-14` | `$light-blue-14` | `#0091ea` | ✅ Laufzeit |  |
| `--q-cyan` | `$cyan` | `#00bcd4` | ✅ Laufzeit |  |
| `--q-cyan-1` | `$cyan-1` | `#e0f7fa` | ✅ Laufzeit |  |
| `--q-cyan-2` | `$cyan-2` | `#b2ebf2` | ✅ Laufzeit |  |
| `--q-cyan-3` | `$cyan-3` | `#80deea` | ✅ Laufzeit |  |
| `--q-cyan-4` | `$cyan-4` | `#4dd0e1` | ✅ Laufzeit |  |
| `--q-cyan-5` | `$cyan-5` | `#26c6da` | ✅ Laufzeit |  |
| `--q-cyan-6` | `$cyan-6` | `#00bcd4` | ✅ Laufzeit |  |
| `--q-cyan-7` | `$cyan-7` | `#00acc1` | ✅ Laufzeit |  |
| `--q-cyan-8` | `$cyan-8` | `#0097a7` | ✅ Laufzeit |  |
| `--q-cyan-9` | `$cyan-9` | `#00838f` | ✅ Laufzeit |  |
| `--q-cyan-10` | `$cyan-10` | `#006064` | ✅ Laufzeit |  |
| `--q-cyan-11` | `$cyan-11` | `#84ffff` | ✅ Laufzeit |  |
| `--q-cyan-12` | `$cyan-12` | `#18ffff` | ✅ Laufzeit |  |
| `--q-cyan-13` | `$cyan-13` | `#00e5ff` | ✅ Laufzeit |  |
| `--q-cyan-14` | `$cyan-14` | `#00b8d4` | ✅ Laufzeit |  |
| `--q-teal` | `$teal` | `#009688` | ✅ Laufzeit |  |
| `--q-teal-1` | `$teal-1` | `#e0f2f1` | ✅ Laufzeit |  |
| `--q-teal-2` | `$teal-2` | `#b2dfdb` | ✅ Laufzeit |  |
| `--q-teal-3` | `$teal-3` | `#80cbc4` | ✅ Laufzeit |  |
| `--q-teal-4` | `$teal-4` | `#4db6ac` | ✅ Laufzeit |  |
| `--q-teal-5` | `$teal-5` | `#26a69a` | ✅ Laufzeit |  |
| `--q-teal-6` | `$teal-6` | `#009688` | ✅ Laufzeit |  |
| `--q-teal-7` | `$teal-7` | `#00897b` | ✅ Laufzeit |  |
| `--q-teal-8` | `$teal-8` | `#00796b` | ✅ Laufzeit |  |
| `--q-teal-9` | `$teal-9` | `#00695c` | ✅ Laufzeit |  |
| `--q-teal-10` | `$teal-10` | `#004d40` | ✅ Laufzeit |  |
| `--q-teal-11` | `$teal-11` | `#a7ffeb` | ✅ Laufzeit |  |
| `--q-teal-12` | `$teal-12` | `#64ffda` | ✅ Laufzeit |  |
| `--q-teal-13` | `$teal-13` | `#1de9b6` | ✅ Laufzeit |  |
| `--q-teal-14` | `$teal-14` | `#00bfa5` | ✅ Laufzeit |  |
| `--q-green` | `$green` | `#4caf50` | ✅ Laufzeit |  |
| `--q-green-1` | `$green-1` | `#e8f5e9` | ✅ Laufzeit |  |
| `--q-green-2` | `$green-2` | `#c8e6c9` | ✅ Laufzeit |  |
| `--q-green-3` | `$green-3` | `#a5d6a7` | ✅ Laufzeit |  |
| `--q-green-4` | `$green-4` | `#81c784` | ✅ Laufzeit |  |
| `--q-green-5` | `$green-5` | `#66bb6a` | ✅ Laufzeit |  |
| `--q-green-6` | `$green-6` | `#4caf50` | ✅ Laufzeit |  |
| `--q-green-7` | `$green-7` | `#43a047` | ✅ Laufzeit |  |
| `--q-green-8` | `$green-8` | `#388e3c` | ✅ Laufzeit |  |
| `--q-green-9` | `$green-9` | `#2e7d32` | ✅ Laufzeit |  |
| `--q-green-10` | `$green-10` | `#1b5e20` | ✅ Laufzeit |  |
| `--q-green-11` | `$green-11` | `#b9f6ca` | ✅ Laufzeit |  |
| `--q-green-12` | `$green-12` | `#69f0ae` | ✅ Laufzeit |  |
| `--q-green-13` | `$green-13` | `#00e676` | ✅ Laufzeit |  |
| `--q-green-14` | `$green-14` | `#00c853` | ✅ Laufzeit |  |
| `--q-light-green` | `$light-green` | `#8bc34a` | ✅ Laufzeit |  |
| `--q-light-green-1` | `$light-green-1` | `#f1f8e9` | ✅ Laufzeit |  |
| `--q-light-green-2` | `$light-green-2` | `#dcedc8` | ✅ Laufzeit |  |
| `--q-light-green-3` | `$light-green-3` | `#c5e1a5` | ✅ Laufzeit |  |
| `--q-light-green-4` | `$light-green-4` | `#aed581` | ✅ Laufzeit |  |
| `--q-light-green-5` | `$light-green-5` | `#9ccc65` | ✅ Laufzeit |  |
| `--q-light-green-6` | `$light-green-6` | `#8bc34a` | ✅ Laufzeit |  |
| `--q-light-green-7` | `$light-green-7` | `#7cb342` | ✅ Laufzeit |  |
| `--q-light-green-8` | `$light-green-8` | `#689f38` | ✅ Laufzeit |  |
| `--q-light-green-9` | `$light-green-9` | `#558b2f` | ✅ Laufzeit |  |
| `--q-light-green-10` | `$light-green-10` | `#33691e` | ✅ Laufzeit |  |
| `--q-light-green-11` | `$light-green-11` | `#ccff90` | ✅ Laufzeit |  |
| `--q-light-green-12` | `$light-green-12` | `#b2ff59` | ✅ Laufzeit |  |
| `--q-light-green-13` | `$light-green-13` | `#76ff03` | ✅ Laufzeit |  |
| `--q-light-green-14` | `$light-green-14` | `#64dd17` | ✅ Laufzeit |  |
| `--q-lime` | `$lime` | `#cddc39` | ✅ Laufzeit |  |
| `--q-lime-1` | `$lime-1` | `#f9fbe7` | ✅ Laufzeit |  |
| `--q-lime-2` | `$lime-2` | `#f0f4c3` | ✅ Laufzeit |  |
| `--q-lime-3` | `$lime-3` | `#e6ee9c` | ✅ Laufzeit |  |
| `--q-lime-4` | `$lime-4` | `#dce775` | ✅ Laufzeit |  |
| `--q-lime-5` | `$lime-5` | `#d4e157` | ✅ Laufzeit |  |
| `--q-lime-6` | `$lime-6` | `#cddc39` | ✅ Laufzeit |  |
| `--q-lime-7` | `$lime-7` | `#c0ca33` | ✅ Laufzeit |  |
| `--q-lime-8` | `$lime-8` | `#afb42b` | ✅ Laufzeit |  |
| `--q-lime-9` | `$lime-9` | `#9e9d24` | ✅ Laufzeit |  |
| `--q-lime-10` | `$lime-10` | `#827717` | ✅ Laufzeit |  |
| `--q-lime-11` | `$lime-11` | `#f4ff81` | ✅ Laufzeit |  |
| `--q-lime-12` | `$lime-12` | `#eeff41` | ✅ Laufzeit |  |
| `--q-lime-13` | `$lime-13` | `#c6ff00` | ✅ Laufzeit |  |
| `--q-lime-14` | `$lime-14` | `#aeea00` | ✅ Laufzeit |  |
| `--q-yellow` | `$yellow` | `#ffeb3b` | ✅ Laufzeit |  |
| `--q-yellow-1` | `$yellow-1` | `#fffde7` | ✅ Laufzeit |  |
| `--q-yellow-2` | `$yellow-2` | `#fff9c4` | ✅ Laufzeit |  |
| `--q-yellow-3` | `$yellow-3` | `#fff59d` | ✅ Laufzeit |  |
| `--q-yellow-4` | `$yellow-4` | `#fff176` | ✅ Laufzeit |  |
| `--q-yellow-5` | `$yellow-5` | `#ffee58` | ✅ Laufzeit |  |
| `--q-yellow-6` | `$yellow-6` | `#ffeb3b` | ✅ Laufzeit |  |
| `--q-yellow-7` | `$yellow-7` | `#fdd835` | ✅ Laufzeit |  |
| `--q-yellow-8` | `$yellow-8` | `#fbc02d` | ✅ Laufzeit |  |
| `--q-yellow-9` | `$yellow-9` | `#f9a825` | ✅ Laufzeit |  |
| `--q-yellow-10` | `$yellow-10` | `#f57f17` | ✅ Laufzeit |  |
| `--q-yellow-11` | `$yellow-11` | `#ffff8d` | ✅ Laufzeit |  |
| `--q-yellow-12` | `$yellow-12` | `#ffff00` | ✅ Laufzeit |  |
| `--q-yellow-13` | `$yellow-13` | `#ffea00` | ✅ Laufzeit |  |
| `--q-yellow-14` | `$yellow-14` | `#ffd600` | ✅ Laufzeit |  |
| `--q-amber` | `$amber` | `#ffc107` | ✅ Laufzeit |  |
| `--q-amber-1` | `$amber-1` | `#fff8e1` | ✅ Laufzeit |  |
| `--q-amber-2` | `$amber-2` | `#ffecb3` | ✅ Laufzeit |  |
| `--q-amber-3` | `$amber-3` | `#ffe082` | ✅ Laufzeit |  |
| `--q-amber-4` | `$amber-4` | `#ffd54f` | ✅ Laufzeit |  |
| `--q-amber-5` | `$amber-5` | `#ffca28` | ✅ Laufzeit |  |
| `--q-amber-6` | `$amber-6` | `#ffc107` | ✅ Laufzeit |  |
| `--q-amber-7` | `$amber-7` | `#ffb300` | ✅ Laufzeit |  |
| `--q-amber-8` | `$amber-8` | `#ffa000` | ✅ Laufzeit |  |
| `--q-amber-9` | `$amber-9` | `#ff8f00` | ✅ Laufzeit |  |
| `--q-amber-10` | `$amber-10` | `#ff6f00` | ✅ Laufzeit |  |
| `--q-amber-11` | `$amber-11` | `#ffe57f` | ✅ Laufzeit |  |
| `--q-amber-12` | `$amber-12` | `#ffd740` | ✅ Laufzeit |  |
| `--q-amber-13` | `$amber-13` | `#ffc400` | ✅ Laufzeit |  |
| `--q-amber-14` | `$amber-14` | `#ffab00` | ✅ Laufzeit |  |
| `--q-orange` | `$orange` | `#ff9800` | ✅ Laufzeit |  |
| `--q-orange-1` | `$orange-1` | `#fff3e0` | ✅ Laufzeit |  |
| `--q-orange-2` | `$orange-2` | `#ffe0b2` | ✅ Laufzeit |  |
| `--q-orange-3` | `$orange-3` | `#ffcc80` | ✅ Laufzeit |  |
| `--q-orange-4` | `$orange-4` | `#ffb74d` | ✅ Laufzeit |  |
| `--q-orange-5` | `$orange-5` | `#ffa726` | ✅ Laufzeit |  |
| `--q-orange-6` | `$orange-6` | `#ff9800` | ✅ Laufzeit |  |
| `--q-orange-7` | `$orange-7` | `#fb8c00` | ✅ Laufzeit |  |
| `--q-orange-8` | `$orange-8` | `#f57c00` | ✅ Laufzeit |  |
| `--q-orange-9` | `$orange-9` | `#ef6c00` | ✅ Laufzeit |  |
| `--q-orange-10` | `$orange-10` | `#e65100` | ✅ Laufzeit |  |
| `--q-orange-11` | `$orange-11` | `#ffd180` | ✅ Laufzeit |  |
| `--q-orange-12` | `$orange-12` | `#ffab40` | ✅ Laufzeit |  |
| `--q-orange-13` | `$orange-13` | `#ff9100` | ✅ Laufzeit |  |
| `--q-orange-14` | `$orange-14` | `#ff6d00` | ✅ Laufzeit |  |
| `--q-deep-orange` | `$deep-orange` | `#ff5722` | ✅ Laufzeit |  |
| `--q-deep-orange-1` | `$deep-orange-1` | `#fbe9e7` | ✅ Laufzeit |  |
| `--q-deep-orange-2` | `$deep-orange-2` | `#ffccbc` | ✅ Laufzeit |  |
| `--q-deep-orange-3` | `$deep-orange-3` | `#ffab91` | ✅ Laufzeit |  |
| `--q-deep-orange-4` | `$deep-orange-4` | `#ff8a65` | ✅ Laufzeit |  |
| `--q-deep-orange-5` | `$deep-orange-5` | `#ff7043` | ✅ Laufzeit |  |
| `--q-deep-orange-6` | `$deep-orange-6` | `#ff5722` | ✅ Laufzeit |  |
| `--q-deep-orange-7` | `$deep-orange-7` | `#f4511e` | ✅ Laufzeit |  |
| `--q-deep-orange-8` | `$deep-orange-8` | `#e64a19` | ✅ Laufzeit |  |
| `--q-deep-orange-9` | `$deep-orange-9` | `#d84315` | ✅ Laufzeit |  |
| `--q-deep-orange-10` | `$deep-orange-10` | `#bf360c` | ✅ Laufzeit |  |
| `--q-deep-orange-11` | `$deep-orange-11` | `#ff9e80` | ✅ Laufzeit |  |
| `--q-deep-orange-12` | `$deep-orange-12` | `#ff6e40` | ✅ Laufzeit |  |
| `--q-deep-orange-13` | `$deep-orange-13` | `#ff3d00` | ✅ Laufzeit |  |
| `--q-deep-orange-14` | `$deep-orange-14` | `#dd2c00` | ✅ Laufzeit |  |
| `--q-brown` | `$brown` | `#795548` | ✅ Laufzeit |  |
| `--q-brown-1` | `$brown-1` | `#efebe9` | ✅ Laufzeit |  |
| `--q-brown-2` | `$brown-2` | `#d7ccc8` | ✅ Laufzeit |  |
| `--q-brown-3` | `$brown-3` | `#bcaaa4` | ✅ Laufzeit |  |
| `--q-brown-4` | `$brown-4` | `#a1887f` | ✅ Laufzeit |  |
| `--q-brown-5` | `$brown-5` | `#8d6e63` | ✅ Laufzeit |  |
| `--q-brown-6` | `$brown-6` | `#795548` | ✅ Laufzeit |  |
| `--q-brown-7` | `$brown-7` | `#6d4c41` | ✅ Laufzeit |  |
| `--q-brown-8` | `$brown-8` | `#5d4037` | ✅ Laufzeit |  |
| `--q-brown-9` | `$brown-9` | `#4e342e` | ✅ Laufzeit |  |
| `--q-brown-10` | `$brown-10` | `#3e2723` | ✅ Laufzeit |  |
| `--q-brown-11` | `$brown-11` | `#d7ccc8` | ✅ Laufzeit |  |
| `--q-brown-12` | `$brown-12` | `#bcaaa4` | ✅ Laufzeit |  |
| `--q-brown-13` | `$brown-13` | `#8d6e63` | ✅ Laufzeit |  |
| `--q-brown-14` | `$brown-14` | `#5d4037` | ✅ Laufzeit |  |
| `--q-grey` | `$grey` | `#9e9e9e` | ✅ Laufzeit |  |
| `--q-grey-1` | `$grey-1` | `#fafafa` | ✅ Laufzeit |  |
| `--q-grey-2` | `$grey-2` | `#f5f5f5` | ✅ Laufzeit |  |
| `--q-grey-3` | `$grey-3` | `#eeeeee` | ✅ Laufzeit |  |
| `--q-grey-4` | `$grey-4` | `#e0e0e0` | ✅ Laufzeit |  |
| `--q-grey-5` | `$grey-5` | `#bdbdbd` | ✅ Laufzeit |  |
| `--q-grey-6` | `$grey-6` | `#9e9e9e` | ✅ Laufzeit |  |
| `--q-grey-7` | `$grey-7` | `#757575` | ✅ Laufzeit |  |
| `--q-grey-8` | `$grey-8` | `#616161` | ✅ Laufzeit |  |
| `--q-grey-9` | `$grey-9` | `#424242` | ✅ Laufzeit |  |
| `--q-grey-10` | `$grey-10` | `#212121` | ✅ Laufzeit |  |
| `--q-grey-11` | `$grey-11` | `#f5f5f5` | ✅ Laufzeit |  |
| `--q-grey-12` | `$grey-12` | `#eeeeee` | ✅ Laufzeit |  |
| `--q-grey-13` | `$grey-13` | `#bdbdbd` | ✅ Laufzeit |  |
| `--q-grey-14` | `$grey-14` | `#616161` | ✅ Laufzeit |  |
| `--q-blue-grey` | `$blue-grey` | `#607d8b` | ✅ Laufzeit |  |
| `--q-blue-grey-1` | `$blue-grey-1` | `#eceff1` | ✅ Laufzeit |  |
| `--q-blue-grey-2` | `$blue-grey-2` | `#cfd8dc` | ✅ Laufzeit |  |
| `--q-blue-grey-3` | `$blue-grey-3` | `#b0bec5` | ✅ Laufzeit |  |
| `--q-blue-grey-4` | `$blue-grey-4` | `#90a4ae` | ✅ Laufzeit |  |
| `--q-blue-grey-5` | `$blue-grey-5` | `#78909c` | ✅ Laufzeit |  |
| `--q-blue-grey-6` | `$blue-grey-6` | `#607d8b` | ✅ Laufzeit |  |
| `--q-blue-grey-7` | `$blue-grey-7` | `#546e7a` | ✅ Laufzeit |  |
| `--q-blue-grey-8` | `$blue-grey-8` | `#455a64` | ✅ Laufzeit |  |
| `--q-blue-grey-9` | `$blue-grey-9` | `#37474f` | ✅ Laufzeit |  |
| `--q-blue-grey-10` | `$blue-grey-10` | `#263238` | ✅ Laufzeit |  |
| `--q-blue-grey-11` | `$blue-grey-11` | `#cfd8dc` | ✅ Laufzeit |  |
| `--q-blue-grey-12` | `$blue-grey-12` | `#b0bec5` | ✅ Laufzeit |  |
| `--q-blue-grey-13` | `$blue-grey-13` | `#78909c` | ✅ Laufzeit |  |
| `--q-blue-grey-14` | `$blue-grey-14` | `#455a64` | ✅ Laufzeit |  |

</details>

## Farben – Hilfsfarben

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-dimmed-background` | `$dimmed-background` | `rgba(0, 0, 0, 0.4)` | ✅ Laufzeit |  |
| `--q-light-dimmed-background` | `$light-dimmed-background` | `rgba(255, 255, 255, 0.6)` | ✅ Laufzeit |  |
| `--q-separator-color` | `$separator-color` | `rgba(0, 0, 0, 0.12)` | ✅ Laufzeit |  |
| `--q-separator-dark-color` | `$separator-dark-color` | `rgba(255, 255, 255, 0.28)` | ✅ Laufzeit |  |

## Abstände (Spacing)

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| – | `$space-base` | `16px` | ⚙️ Build-Zeit | Quasar rechnet damit in Sass |
| – | `$space-x-base` | `16px` | ⚙️ Build-Zeit | Quasar rechnet damit in Sass |
| – | `$space-y-base` | `16px` | ⚙️ Build-Zeit | Quasar rechnet damit in Sass |
| – | `$space-none` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-space-none` | `$space-none` | `0` | ✅ Laufzeit |  |
| – | `$space-xs` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-space-xs` | `$space-xs` | `4px` | ✅ Laufzeit |  |
| – | `$space-sm` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-space-sm` | `$space-sm` | `8px` | ✅ Laufzeit |  |
| – | `$space-md` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-space-md` | `$space-md` | `16px` | ✅ Laufzeit |  |
| – | `$space-lg` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-space-lg` | `$space-lg` | `24px` | ✅ Laufzeit |  |
| – | `$space-xl` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-space-xl` | `$space-xl` | `48px` | ✅ Laufzeit |  |
| – | `$spaces` | `(Map)` | ⚙️ Build-Zeit | wird in Sass ausgewertet |

## Layout, Grid & Breakpoints

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| – | `$breakpoint-xs` | `599px` | ⚙️ Build-Zeit | Quasar rechnet damit in Sass |
| – | `$breakpoint-sm` | `1023px` | ⚙️ Build-Zeit | Quasar rechnet damit in Sass |
| – | `$breakpoint-md` | `1439px` | ⚙️ Build-Zeit | Quasar rechnet damit in Sass |
| – | `$breakpoint-lg` | `1919px` | ⚙️ Build-Zeit | Quasar rechnet damit in Sass |
| – | `$flex-cols` | `12` | ⚙️ Build-Zeit | Quasar rechnet damit in Sass |
| – | `$flex-gutter-xs` | `4px` | ⚙️ Build-Zeit | Quasar rechnet damit (z. B. `-$x`), `var()` ergäbe ungültiges CSS |
| – | `$flex-gutter-sm` | `8px` | ⚙️ Build-Zeit | Quasar rechnet damit (z. B. `-$x`), `var()` ergäbe ungültiges CSS |
| – | `$flex-gutter-md` | `16px` | ⚙️ Build-Zeit | Quasar rechnet damit (z. B. `-$x`), `var()` ergäbe ungültiges CSS |
| – | `$flex-gutter-lg` | `24px` | ⚙️ Build-Zeit | Quasar rechnet damit (z. B. `-$x`), `var()` ergäbe ungültiges CSS |
| – | `$flex-gutter-xl` | `48px` | ⚙️ Build-Zeit | Quasar rechnet damit (z. B. `-$x`), `var()` ergäbe ungültiges CSS |
| – | `$flex-gutter` | `(Map)` | ⚙️ Build-Zeit | wird in Sass ausgewertet |
| – | `$sizes` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| – | `$breakpoint-xs-max` | `599.98px` | ⚙️ Build-Zeit | `@media` erlaubt kein `var()` |
| – | `$breakpoint-sm-min` | `600px` | ⚙️ Build-Zeit | `@media` erlaubt kein `var()` |
| – | `$breakpoint-sm-max` | `1023.98px` | ⚙️ Build-Zeit | `@media` erlaubt kein `var()` |
| – | `$breakpoint-md-min` | `1024px` | ⚙️ Build-Zeit | `@media` erlaubt kein `var()` |
| – | `$breakpoint-md-max` | `1439.98px` | ⚙️ Build-Zeit | `@media` erlaubt kein `var()` |
| – | `$breakpoint-lg-min` | `1440px` | ⚙️ Build-Zeit | `@media` erlaubt kein `var()` |
| – | `$breakpoint-lg-max` | `1919.98px` | ⚙️ Build-Zeit | `@media` erlaubt kein `var()` |
| – | `$breakpoint-xl-min` | `1920px` | ⚙️ Build-Zeit | `@media` erlaubt kein `var()` |
| – | `$ios-statusbar-height` | `20px` | – | wird von keiner CSS-Regel verwendet |

## Typografie

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-body-font-size` | `$body-font-size` | `14px` | ✅ Laufzeit |  |
| `--q-body-line-height` | `$body-line-height` | `1.5` | ✅ Laufzeit |  |
| – | `$h1` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-h1-font-size` | `$h1 → size` | `6rem` | ✅ Laufzeit |  |
| `--q-h1-line-height` | `$h1 → line-height` | `6rem` | ✅ Laufzeit |  |
| `--q-h1-letter-spacing` | `$h1 → letter-spacing` | `-0.01562em` | ✅ Laufzeit |  |
| `--q-h1-font-weight` | `$h1 → weight` | `300` | ✅ Laufzeit |  |
| – | `$h2` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-h2-font-size` | `$h2 → size` | `3.75rem` | ✅ Laufzeit |  |
| `--q-h2-line-height` | `$h2 → line-height` | `3.75rem` | ✅ Laufzeit |  |
| `--q-h2-letter-spacing` | `$h2 → letter-spacing` | `-0.00833em` | ✅ Laufzeit |  |
| `--q-h2-font-weight` | `$h2 → weight` | `300` | ✅ Laufzeit |  |
| – | `$h3` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-h3-font-size` | `$h3 → size` | `3rem` | ✅ Laufzeit |  |
| `--q-h3-line-height` | `$h3 → line-height` | `3.125rem` | ✅ Laufzeit |  |
| `--q-h3-letter-spacing` | `$h3 → letter-spacing` | `normal` | ✅ Laufzeit |  |
| `--q-h3-font-weight` | `$h3 → weight` | `400` | ✅ Laufzeit |  |
| – | `$h4` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-h4-font-size` | `$h4 → size` | `2.125rem` | ✅ Laufzeit |  |
| `--q-h4-line-height` | `$h4 → line-height` | `2.5rem` | ✅ Laufzeit |  |
| `--q-h4-letter-spacing` | `$h4 → letter-spacing` | `0.00735em` | ✅ Laufzeit |  |
| `--q-h4-font-weight` | `$h4 → weight` | `400` | ✅ Laufzeit |  |
| – | `$h5` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-h5-font-size` | `$h5 → size` | `1.5rem` | ✅ Laufzeit |  |
| `--q-h5-line-height` | `$h5 → line-height` | `2rem` | ✅ Laufzeit |  |
| `--q-h5-letter-spacing` | `$h5 → letter-spacing` | `normal` | ✅ Laufzeit |  |
| `--q-h5-font-weight` | `$h5 → weight` | `400` | ✅ Laufzeit |  |
| – | `$h6` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-h6-font-size` | `$h6 → size` | `1.25rem` | ✅ Laufzeit |  |
| `--q-h6-line-height` | `$h6 → line-height` | `2rem` | ✅ Laufzeit |  |
| `--q-h6-letter-spacing` | `$h6 → letter-spacing` | `0.0125em` | ✅ Laufzeit |  |
| `--q-h6-font-weight` | `$h6 → weight` | `500` | ✅ Laufzeit |  |
| – | `$subtitle1` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-subtitle1-font-size` | `$subtitle1 → size` | `1rem` | ✅ Laufzeit |  |
| `--q-subtitle1-line-height` | `$subtitle1 → line-height` | `1.75rem` | ✅ Laufzeit |  |
| `--q-subtitle1-letter-spacing` | `$subtitle1 → letter-spacing` | `0.00937em` | ✅ Laufzeit |  |
| `--q-subtitle1-font-weight` | `$subtitle1 → weight` | `400` | ✅ Laufzeit |  |
| – | `$subtitle2` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-subtitle2-font-size` | `$subtitle2 → size` | `0.875rem` | ✅ Laufzeit |  |
| `--q-subtitle2-line-height` | `$subtitle2 → line-height` | `1.375rem` | ✅ Laufzeit |  |
| `--q-subtitle2-letter-spacing` | `$subtitle2 → letter-spacing` | `0.00714em` | ✅ Laufzeit |  |
| `--q-subtitle2-font-weight` | `$subtitle2 → weight` | `500` | ✅ Laufzeit |  |
| – | `$body1` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-body1-font-size` | `$body1 → size` | `1rem` | ✅ Laufzeit |  |
| `--q-body1-line-height` | `$body1 → line-height` | `1.5rem` | ✅ Laufzeit |  |
| `--q-body1-letter-spacing` | `$body1 → letter-spacing` | `0.03125em` | ✅ Laufzeit |  |
| `--q-body1-font-weight` | `$body1 → weight` | `400` | ✅ Laufzeit |  |
| – | `$body2` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-body2-font-size` | `$body2 → size` | `0.875rem` | ✅ Laufzeit |  |
| `--q-body2-line-height` | `$body2 → line-height` | `1.25rem` | ✅ Laufzeit |  |
| `--q-body2-letter-spacing` | `$body2 → letter-spacing` | `0.01786em` | ✅ Laufzeit |  |
| `--q-body2-font-weight` | `$body2 → weight` | `400` | ✅ Laufzeit |  |
| – | `$overline` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-overline-font-size` | `$overline → size` | `0.75rem` | ✅ Laufzeit |  |
| `--q-overline-line-height` | `$overline → line-height` | `2rem` | ✅ Laufzeit |  |
| `--q-overline-letter-spacing` | `$overline → letter-spacing` | `0.16667em` | ✅ Laufzeit |  |
| `--q-overline-font-weight` | `$overline → weight` | `500` | ✅ Laufzeit |  |
| – | `$caption` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-caption-font-size` | `$caption → size` | `0.75rem` | ✅ Laufzeit |  |
| `--q-caption-line-height` | `$caption → line-height` | `1.25rem` | ✅ Laufzeit |  |
| `--q-caption-letter-spacing` | `$caption → letter-spacing` | `0.03333em` | ✅ Laufzeit |  |
| `--q-caption-font-weight` | `$caption → weight` | `400` | ✅ Laufzeit |  |
| – | `$headings` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| – | `$h-tags` | `(Map)` | ⚙️ Build-Zeit | wird in Sass ausgewertet |
| – | `$text-weights` | `(Map)` | ⚙️ Build-Zeit | Map – Einzelwerte siehe Zeilen darunter |
| `--q-font-weight-thin` | `$text-weights → thin` | `100` | ✅ Laufzeit |  |
| `--q-font-weight-light` | `$text-weights → light` | `300` | ✅ Laufzeit |  |
| `--q-font-weight-regular` | `$text-weights → regular` | `400` | ✅ Laufzeit |  |
| `--q-font-weight-medium` | `$text-weights → medium` | `500` | ✅ Laufzeit |  |
| `--q-font-weight-bold` | `$text-weights → bold` | `700` | ✅ Laufzeit |  |
| `--q-font-weight-bolder` | `$text-weights → bolder` | `900` | ✅ Laufzeit |  |
| `--q-typography-font-family` | `$typography-font-family` | `"Roboto", "-apple-system", "Helvetica Neue", Helvetica, Arial, sans-serif` | ✅ Laufzeit |  |
| `--q-min-line-height` | `$min-line-height` | `1.12` | ✅ Laufzeit |  |

## Radius

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-generic-border-radius` | `$generic-border-radius` | `4px` | ✅ Laufzeit |  |

## Schatten & Elevation

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-shadow-transition` | `$shadow-transition` | `box-shadow 0.28s cubic-bezier(0.4, 0, 0.2, 1)` | ✅ Laufzeit |  |
| `--q-inset-shadow` | `$inset-shadow` | `0 7px 9px -7px var(--q-shadow-inset) inset` | ✅ Laufzeit |  |
| `--q-inset-shadow-down` | `$inset-shadow-down` | `0 -7px 9px -7px var(--q-shadow-inset) inset` | ✅ Laufzeit |  |
| `--q-elevation-umbra` | `$elevation-umbra` | `var(--q-shadow-umbra)` | ✅ Laufzeit |  |
| `--q-elevation-penumbra` | `$elevation-penumbra` | `var(--q-shadow-penumbra)` | ✅ Laufzeit |  |
| `--q-elevation-ambient` | `$elevation-ambient` | `var(--q-shadow-ambient)` | ✅ Laufzeit |  |
| – | `$shadow-0` | `0 0 0 var(--q-shadow-umbra), 0 0 0 var(--q-shadow-penumbra), 0 0 0 var(--q-shadow-ambient)` | – | wird von keiner CSS-Regel verwendet |
| `--q-shadow-1` | `$shadow-1` | `0 1px 3px var(--q-shadow-umbra), 0 1px 1px var(--q-shadow-penumbra), 0 2px 1px -1px var…` | ✅ Laufzeit |  |
| `--q-shadow-2` | `$shadow-2` | `0 1px 5px var(--q-shadow-umbra), 0 2px 2px var(--q-shadow-penumbra), 0 3px 1px -2px var…` | ✅ Laufzeit |  |
| `--q-shadow-3` | `$shadow-3` | `0 1px 8px var(--q-shadow-umbra), 0 3px 4px var(--q-shadow-penumbra), 0 3px 3px -2px var…` | ✅ Laufzeit |  |
| `--q-shadow-4` | `$shadow-4` | `0 2px 4px -1px var(--q-shadow-umbra), 0 4px 5px var(--q-shadow-penumbra), 0 1px 10px va…` | ✅ Laufzeit |  |
| `--q-shadow-5` | `$shadow-5` | `0 3px 5px -1px var(--q-shadow-umbra), 0 5px 8px var(--q-shadow-penumbra), 0 1px 14px va…` | ✅ Laufzeit |  |
| `--q-shadow-6` | `$shadow-6` | `0 3px 5px -1px var(--q-shadow-umbra), 0 6px 10px var(--q-shadow-penumbra), 0 1px 18px v…` | ✅ Laufzeit |  |
| `--q-shadow-7` | `$shadow-7` | `0 4px 5px -2px var(--q-shadow-umbra), 0 7px 10px 1px var(--q-shadow-penumbra), 0 2px 16…` | ✅ Laufzeit |  |
| `--q-shadow-8` | `$shadow-8` | `0 5px 5px -3px var(--q-shadow-umbra), 0 8px 10px 1px var(--q-shadow-penumbra), 0 3px 14…` | ✅ Laufzeit |  |
| `--q-shadow-9` | `$shadow-9` | `0 5px 6px -3px var(--q-shadow-umbra), 0 9px 12px 1px var(--q-shadow-penumbra), 0 3px 16…` | ✅ Laufzeit |  |
| `--q-shadow-10` | `$shadow-10` | `0 6px 6px -3px var(--q-shadow-umbra), 0 10px 14px 1px var(--q-shadow-penumbra), 0 4px 1…` | ✅ Laufzeit |  |
| `--q-shadow-11` | `$shadow-11` | `0 6px 7px -4px var(--q-shadow-umbra), 0 11px 15px 1px var(--q-shadow-penumbra), 0 4px 2…` | ✅ Laufzeit |  |
| `--q-shadow-12` | `$shadow-12` | `0 7px 8px -4px var(--q-shadow-umbra), 0 12px 17px 2px var(--q-shadow-penumbra), 0 5px 2…` | ✅ Laufzeit |  |
| `--q-shadow-13` | `$shadow-13` | `0 7px 8px -4px var(--q-shadow-umbra), 0 13px 19px 2px var(--q-shadow-penumbra), 0 5px 2…` | ✅ Laufzeit |  |
| `--q-shadow-14` | `$shadow-14` | `0 7px 9px -4px var(--q-shadow-umbra), 0 14px 21px 2px var(--q-shadow-penumbra), 0 5px 2…` | ✅ Laufzeit |  |
| `--q-shadow-15` | `$shadow-15` | `0 8px 9px -5px var(--q-shadow-umbra), 0 15px 22px 2px var(--q-shadow-penumbra), 0 6px 2…` | ✅ Laufzeit |  |
| `--q-shadow-16` | `$shadow-16` | `0 8px 10px -5px var(--q-shadow-umbra), 0 16px 24px 2px var(--q-shadow-penumbra), 0 6px …` | ✅ Laufzeit |  |
| `--q-shadow-17` | `$shadow-17` | `0 8px 11px -5px var(--q-shadow-umbra), 0 17px 26px 2px var(--q-shadow-penumbra), 0 6px …` | ✅ Laufzeit |  |
| `--q-shadow-18` | `$shadow-18` | `0 9px 11px -5px var(--q-shadow-umbra), 0 18px 28px 2px var(--q-shadow-penumbra), 0 7px …` | ✅ Laufzeit |  |
| `--q-shadow-19` | `$shadow-19` | `0 9px 12px -6px var(--q-shadow-umbra), 0 19px 29px 2px var(--q-shadow-penumbra), 0 7px …` | ✅ Laufzeit |  |
| `--q-shadow-20` | `$shadow-20` | `0 10px 13px -6px var(--q-shadow-umbra), 0 20px 31px 3px var(--q-shadow-penumbra), 0 8px…` | ✅ Laufzeit |  |
| `--q-shadow-21` | `$shadow-21` | `0 10px 13px -6px var(--q-shadow-umbra), 0 21px 33px 3px var(--q-shadow-penumbra), 0 8px…` | ✅ Laufzeit |  |
| `--q-shadow-22` | `$shadow-22` | `0 10px 14px -6px var(--q-shadow-umbra), 0 22px 35px 3px var(--q-shadow-penumbra), 0 8px…` | ✅ Laufzeit |  |
| `--q-shadow-23` | `$shadow-23` | `0 11px 14px -7px var(--q-shadow-umbra), 0 23px 36px 3px var(--q-shadow-penumbra), 0 9px…` | ✅ Laufzeit |  |
| `--q-shadow-24` | `$shadow-24` | `0 11px 15px -7px var(--q-shadow-umbra), 0 24px 38px 3px var(--q-shadow-penumbra), 0 9px…` | ✅ Laufzeit |  |
| – | `$shadows` | `(0 1px 3px var(--q-shadow-umbra), 0 1px 1px var(--q-shadow-penumbra), 0 2px 1px -1px va…` | – | wird von keiner CSS-Regel verwendet |
| – | `$shadow-up-0` | `0 0 0 var(--q-shadow-umbra), 0 0 0 var(--q-shadow-penumbra), 0 0 0 var(--q-shadow-ambient)` | – | wird von keiner CSS-Regel verwendet |
| `--q-shadow-up-1` | `$shadow-up-1` | `0 -1px 3px var(--q-shadow-umbra), 0 -1px 1px var(--q-shadow-penumbra), 0 -2px 1px -1px …` | ✅ Laufzeit |  |
| `--q-shadow-up-2` | `$shadow-up-2` | `0 -1px 5px var(--q-shadow-umbra), 0 -2px 2px var(--q-shadow-penumbra), 0 -3px 1px -2px …` | ✅ Laufzeit |  |
| `--q-shadow-up-3` | `$shadow-up-3` | `0 -1px 8px var(--q-shadow-umbra), 0 -3px 4px var(--q-shadow-penumbra), 0 -3px 3px -2px …` | ✅ Laufzeit |  |
| `--q-shadow-up-4` | `$shadow-up-4` | `0 -2px 4px -1px var(--q-shadow-umbra), 0 -4px 5px var(--q-shadow-penumbra), 0 -1px 10px…` | ✅ Laufzeit |  |
| `--q-shadow-up-5` | `$shadow-up-5` | `0 -3px 5px -1px var(--q-shadow-umbra), 0 -5px 8px var(--q-shadow-penumbra), 0 -1px 14px…` | ✅ Laufzeit |  |
| `--q-shadow-up-6` | `$shadow-up-6` | `0 -3px 5px -1px var(--q-shadow-umbra), 0 -6px 10px var(--q-shadow-penumbra), 0 -1px 18p…` | ✅ Laufzeit |  |
| `--q-shadow-up-7` | `$shadow-up-7` | `0 -4px 5px -2px var(--q-shadow-umbra), 0 -7px 10px 1px var(--q-shadow-penumbra), 0 -2px…` | ✅ Laufzeit |  |
| `--q-shadow-up-8` | `$shadow-up-8` | `0 -5px 5px -3px var(--q-shadow-umbra), 0 -8px 10px 1px var(--q-shadow-penumbra), 0 -3px…` | ✅ Laufzeit |  |
| `--q-shadow-up-9` | `$shadow-up-9` | `0 -5px 6px -3px var(--q-shadow-umbra), 0 -9px 12px 1px var(--q-shadow-penumbra), 0 -3px…` | ✅ Laufzeit |  |
| `--q-shadow-up-10` | `$shadow-up-10` | `0 -6px 6px -3px var(--q-shadow-umbra), 0 -10px 14px 1px var(--q-shadow-penumbra), 0 -4p…` | ✅ Laufzeit |  |
| `--q-shadow-up-11` | `$shadow-up-11` | `0 -6px 7px -4px var(--q-shadow-umbra), 0 -11px 15px 1px var(--q-shadow-penumbra), 0 -4p…` | ✅ Laufzeit |  |
| `--q-shadow-up-12` | `$shadow-up-12` | `0 -7px 8px -4px var(--q-shadow-umbra), 0 -12px 17px 2px var(--q-shadow-penumbra), 0 -5p…` | ✅ Laufzeit |  |
| `--q-shadow-up-13` | `$shadow-up-13` | `0 -7px 8px -4px var(--q-shadow-umbra), 0 -13px 19px 2px var(--q-shadow-penumbra), 0 -5p…` | ✅ Laufzeit |  |
| `--q-shadow-up-14` | `$shadow-up-14` | `0 -7px 9px -4px var(--q-shadow-umbra), 0 -14px 21px 2px var(--q-shadow-penumbra), 0 -5p…` | ✅ Laufzeit |  |
| `--q-shadow-up-15` | `$shadow-up-15` | `0 -8px 9px -5px var(--q-shadow-umbra), 0 -15px 22px 2px var(--q-shadow-penumbra), 0 -6p…` | ✅ Laufzeit |  |
| `--q-shadow-up-16` | `$shadow-up-16` | `0 -8px 10px -5px var(--q-shadow-umbra), 0 -16px 24px 2px var(--q-shadow-penumbra), 0 -6…` | ✅ Laufzeit |  |
| `--q-shadow-up-17` | `$shadow-up-17` | `0 -8px 11px -5px var(--q-shadow-umbra), 0 -17px 26px 2px var(--q-shadow-penumbra), 0 -6…` | ✅ Laufzeit |  |
| `--q-shadow-up-18` | `$shadow-up-18` | `0 -9px 11px -5px var(--q-shadow-umbra), 0 -18px 28px 2px var(--q-shadow-penumbra), 0 -7…` | ✅ Laufzeit |  |
| `--q-shadow-up-19` | `$shadow-up-19` | `0 -9px 12px -6px var(--q-shadow-umbra), 0 -19px 29px 2px var(--q-shadow-penumbra), 0 -7…` | ✅ Laufzeit |  |
| `--q-shadow-up-20` | `$shadow-up-20` | `0 -10px 13px -6px var(--q-shadow-umbra), 0 -20px 31px 3px var(--q-shadow-penumbra), 0 -…` | ✅ Laufzeit |  |
| `--q-shadow-up-21` | `$shadow-up-21` | `0 -10px 13px -6px var(--q-shadow-umbra), 0 -21px 33px 3px var(--q-shadow-penumbra), 0 -…` | ✅ Laufzeit |  |
| `--q-shadow-up-22` | `$shadow-up-22` | `0 -10px 14px -6px var(--q-shadow-umbra), 0 -22px 35px 3px var(--q-shadow-penumbra), 0 -…` | ✅ Laufzeit |  |
| `--q-shadow-up-23` | `$shadow-up-23` | `0 -11px 14px -7px var(--q-shadow-umbra), 0 -23px 36px 3px var(--q-shadow-penumbra), 0 -…` | ✅ Laufzeit |  |
| `--q-shadow-up-24` | `$shadow-up-24` | `0 -11px 15px -7px var(--q-shadow-umbra), 0 -24px 38px 3px var(--q-shadow-penumbra), 0 -…` | ✅ Laufzeit |  |
| – | `$shadows-up` | `(0 -1px 3px var(--q-shadow-umbra), 0 -1px 1px var(--q-shadow-penumbra), 0 -2px 1px -1px…` | – | wird von keiner CSS-Regel verwendet |
| `--q-inset-dark-shadow` | `$inset-dark-shadow` | `0 7px 9px -7px var(--q-dark-shadow-inset) inset` | ✅ Laufzeit |  |
| `--q-inset-dark-shadow-down` | `$inset-dark-shadow-down` | `0 -7px 9px -7px var(--q-dark-shadow-inset) inset` | ✅ Laufzeit |  |
| `--q-elevation-dark-umbra` | `$elevation-dark-umbra` | `var(--q-dark-shadow-umbra)` | ✅ Laufzeit |  |
| `--q-elevation-dark-penumbra` | `$elevation-dark-penumbra` | `var(--q-dark-shadow-penumbra)` | ✅ Laufzeit |  |
| `--q-elevation-dark-ambient` | `$elevation-dark-ambient` | `var(--q-dark-shadow-ambient)` | ✅ Laufzeit |  |
| – | `$dark-shadow-0` | `0 0 0 var(--q-dark-shadow-umbra), 0 0 0 var(--q-dark-shadow-penumbra), 0 0 0 var(--q-da…` | – | wird von keiner CSS-Regel verwendet |
| `--q-dark-shadow-1` | `$dark-shadow-1` | `0 1px 3px var(--q-dark-shadow-umbra), 0 1px 1px var(--q-dark-shadow-penumbra), 0 2px 1p…` | ✅ Laufzeit |  |
| `--q-dark-shadow-2` | `$dark-shadow-2` | `0 1px 5px var(--q-dark-shadow-umbra), 0 2px 2px var(--q-dark-shadow-penumbra), 0 3px 1p…` | ✅ Laufzeit |  |
| `--q-dark-shadow-3` | `$dark-shadow-3` | `0 1px 8px var(--q-dark-shadow-umbra), 0 3px 4px var(--q-dark-shadow-penumbra), 0 3px 3p…` | ✅ Laufzeit |  |
| `--q-dark-shadow-4` | `$dark-shadow-4` | `0 2px 4px -1px var(--q-dark-shadow-umbra), 0 4px 5px var(--q-dark-shadow-penumbra), 0 1…` | ✅ Laufzeit |  |
| `--q-dark-shadow-5` | `$dark-shadow-5` | `0 3px 5px -1px var(--q-dark-shadow-umbra), 0 5px 8px var(--q-dark-shadow-penumbra), 0 1…` | ✅ Laufzeit |  |
| `--q-dark-shadow-6` | `$dark-shadow-6` | `0 3px 5px -1px var(--q-dark-shadow-umbra), 0 6px 10px var(--q-dark-shadow-penumbra), 0 …` | ✅ Laufzeit |  |
| `--q-dark-shadow-7` | `$dark-shadow-7` | `0 4px 5px -2px var(--q-dark-shadow-umbra), 0 7px 10px 1px var(--q-dark-shadow-penumbra)…` | ✅ Laufzeit |  |
| `--q-dark-shadow-8` | `$dark-shadow-8` | `0 5px 5px -3px var(--q-dark-shadow-umbra), 0 8px 10px 1px var(--q-dark-shadow-penumbra)…` | ✅ Laufzeit |  |
| `--q-dark-shadow-9` | `$dark-shadow-9` | `0 5px 6px -3px var(--q-dark-shadow-umbra), 0 9px 12px 1px var(--q-dark-shadow-penumbra)…` | ✅ Laufzeit |  |
| `--q-dark-shadow-10` | `$dark-shadow-10` | `0 6px 6px -3px var(--q-dark-shadow-umbra), 0 10px 14px 1px var(--q-dark-shadow-penumbra…` | ✅ Laufzeit |  |
| `--q-dark-shadow-11` | `$dark-shadow-11` | `0 6px 7px -4px var(--q-dark-shadow-umbra), 0 11px 15px 1px var(--q-dark-shadow-penumbra…` | ✅ Laufzeit |  |
| `--q-dark-shadow-12` | `$dark-shadow-12` | `0 7px 8px -4px var(--q-dark-shadow-umbra), 0 12px 17px 2px var(--q-dark-shadow-penumbra…` | ✅ Laufzeit |  |
| `--q-dark-shadow-13` | `$dark-shadow-13` | `0 7px 8px -4px var(--q-dark-shadow-umbra), 0 13px 19px 2px var(--q-dark-shadow-penumbra…` | ✅ Laufzeit |  |
| `--q-dark-shadow-14` | `$dark-shadow-14` | `0 7px 9px -4px var(--q-dark-shadow-umbra), 0 14px 21px 2px var(--q-dark-shadow-penumbra…` | ✅ Laufzeit |  |
| `--q-dark-shadow-15` | `$dark-shadow-15` | `0 8px 9px -5px var(--q-dark-shadow-umbra), 0 15px 22px 2px var(--q-dark-shadow-penumbra…` | ✅ Laufzeit |  |
| `--q-dark-shadow-16` | `$dark-shadow-16` | `0 8px 10px -5px var(--q-dark-shadow-umbra), 0 16px 24px 2px var(--q-dark-shadow-penumbr…` | ✅ Laufzeit |  |
| `--q-dark-shadow-17` | `$dark-shadow-17` | `0 8px 11px -5px var(--q-dark-shadow-umbra), 0 17px 26px 2px var(--q-dark-shadow-penumbr…` | ✅ Laufzeit |  |
| `--q-dark-shadow-18` | `$dark-shadow-18` | `0 9px 11px -5px var(--q-dark-shadow-umbra), 0 18px 28px 2px var(--q-dark-shadow-penumbr…` | ✅ Laufzeit |  |
| `--q-dark-shadow-19` | `$dark-shadow-19` | `0 9px 12px -6px var(--q-dark-shadow-umbra), 0 19px 29px 2px var(--q-dark-shadow-penumbr…` | ✅ Laufzeit |  |
| `--q-dark-shadow-20` | `$dark-shadow-20` | `0 10px 13px -6px var(--q-dark-shadow-umbra), 0 20px 31px 3px var(--q-dark-shadow-penumb…` | ✅ Laufzeit |  |
| `--q-dark-shadow-21` | `$dark-shadow-21` | `0 10px 13px -6px var(--q-dark-shadow-umbra), 0 21px 33px 3px var(--q-dark-shadow-penumb…` | ✅ Laufzeit |  |
| `--q-dark-shadow-22` | `$dark-shadow-22` | `0 10px 14px -6px var(--q-dark-shadow-umbra), 0 22px 35px 3px var(--q-dark-shadow-penumb…` | ✅ Laufzeit |  |
| `--q-dark-shadow-23` | `$dark-shadow-23` | `0 11px 14px -7px var(--q-dark-shadow-umbra), 0 23px 36px 3px var(--q-dark-shadow-penumb…` | ✅ Laufzeit |  |
| `--q-dark-shadow-24` | `$dark-shadow-24` | `0 11px 15px -7px var(--q-dark-shadow-umbra), 0 24px 38px 3px var(--q-dark-shadow-penumb…` | ✅ Laufzeit |  |
| – | `$dark-shadows` | `(0 1px 3px var(--q-dark-shadow-umbra), 0 1px 1px var(--q-dark-shadow-penumbra), 0 2px 1…` | – | wird von keiner CSS-Regel verwendet |
| – | `$dark-shadow-up-0` | `0 0 0 var(--q-dark-shadow-umbra), 0 0 0 var(--q-dark-shadow-penumbra), 0 0 0 var(--q-da…` | – | wird von keiner CSS-Regel verwendet |
| `--q-dark-shadow-up-1` | `$dark-shadow-up-1` | `0 -1px 3px var(--q-dark-shadow-umbra), 0 -1px 1px var(--q-dark-shadow-penumbra), 0 -2px…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-2` | `$dark-shadow-up-2` | `0 -1px 5px var(--q-dark-shadow-umbra), 0 -2px 2px var(--q-dark-shadow-penumbra), 0 -3px…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-3` | `$dark-shadow-up-3` | `0 -1px 8px var(--q-dark-shadow-umbra), 0 -3px 4px var(--q-dark-shadow-penumbra), 0 -3px…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-4` | `$dark-shadow-up-4` | `0 -2px 4px -1px var(--q-dark-shadow-umbra), 0 -4px 5px var(--q-dark-shadow-penumbra), 0…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-5` | `$dark-shadow-up-5` | `0 -3px 5px -1px var(--q-dark-shadow-umbra), 0 -5px 8px var(--q-dark-shadow-penumbra), 0…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-6` | `$dark-shadow-up-6` | `0 -3px 5px -1px var(--q-dark-shadow-umbra), 0 -6px 10px var(--q-dark-shadow-penumbra), …` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-7` | `$dark-shadow-up-7` | `0 -4px 5px -2px var(--q-dark-shadow-umbra), 0 -7px 10px 1px var(--q-dark-shadow-penumbr…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-8` | `$dark-shadow-up-8` | `0 -5px 5px -3px var(--q-dark-shadow-umbra), 0 -8px 10px 1px var(--q-dark-shadow-penumbr…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-9` | `$dark-shadow-up-9` | `0 -5px 6px -3px var(--q-dark-shadow-umbra), 0 -9px 12px 1px var(--q-dark-shadow-penumbr…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-10` | `$dark-shadow-up-10` | `0 -6px 6px -3px var(--q-dark-shadow-umbra), 0 -10px 14px 1px var(--q-dark-shadow-penumb…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-11` | `$dark-shadow-up-11` | `0 -6px 7px -4px var(--q-dark-shadow-umbra), 0 -11px 15px 1px var(--q-dark-shadow-penumb…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-12` | `$dark-shadow-up-12` | `0 -7px 8px -4px var(--q-dark-shadow-umbra), 0 -12px 17px 2px var(--q-dark-shadow-penumb…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-13` | `$dark-shadow-up-13` | `0 -7px 8px -4px var(--q-dark-shadow-umbra), 0 -13px 19px 2px var(--q-dark-shadow-penumb…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-14` | `$dark-shadow-up-14` | `0 -7px 9px -4px var(--q-dark-shadow-umbra), 0 -14px 21px 2px var(--q-dark-shadow-penumb…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-15` | `$dark-shadow-up-15` | `0 -8px 9px -5px var(--q-dark-shadow-umbra), 0 -15px 22px 2px var(--q-dark-shadow-penumb…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-16` | `$dark-shadow-up-16` | `0 -8px 10px -5px var(--q-dark-shadow-umbra), 0 -16px 24px 2px var(--q-dark-shadow-penum…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-17` | `$dark-shadow-up-17` | `0 -8px 11px -5px var(--q-dark-shadow-umbra), 0 -17px 26px 2px var(--q-dark-shadow-penum…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-18` | `$dark-shadow-up-18` | `0 -9px 11px -5px var(--q-dark-shadow-umbra), 0 -18px 28px 2px var(--q-dark-shadow-penum…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-19` | `$dark-shadow-up-19` | `0 -9px 12px -6px var(--q-dark-shadow-umbra), 0 -19px 29px 2px var(--q-dark-shadow-penum…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-20` | `$dark-shadow-up-20` | `0 -10px 13px -6px var(--q-dark-shadow-umbra), 0 -20px 31px 3px var(--q-dark-shadow-penu…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-21` | `$dark-shadow-up-21` | `0 -10px 13px -6px var(--q-dark-shadow-umbra), 0 -21px 33px 3px var(--q-dark-shadow-penu…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-22` | `$dark-shadow-up-22` | `0 -10px 14px -6px var(--q-dark-shadow-umbra), 0 -22px 35px 3px var(--q-dark-shadow-penu…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-23` | `$dark-shadow-up-23` | `0 -11px 14px -7px var(--q-dark-shadow-umbra), 0 -23px 36px 3px var(--q-dark-shadow-penu…` | ✅ Laufzeit |  |
| `--q-dark-shadow-up-24` | `$dark-shadow-up-24` | `0 -11px 15px -7px var(--q-dark-shadow-umbra), 0 -24px 38px 3px var(--q-dark-shadow-penu…` | ✅ Laufzeit |  |
| – | `$dark-shadows-up` | `(0 -1px 3px var(--q-dark-shadow-umbra), 0 -1px 1px var(--q-dark-shadow-penumbra), 0 -2p…` | – | wird von keiner CSS-Regel verwendet |

## Ebenen (z-index)

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-z-fab` | `$z-fab` | `990` | ✅ Laufzeit |  |
| `--q-z-side` | `$z-side` | `1000` | ✅ Laufzeit |  |
| – | `$z-marginals` | `2000` | ⚙️ Build-Zeit | Quasar rechnet damit (z. B. `-$x`), `var()` ergäbe ungültiges CSS |
| `--q-z-fixed-drawer` | `$z-fixed-drawer` | `3000` | ✅ Laufzeit |  |
| `--q-z-fullscreen` | `$z-fullscreen` | `6000` | ✅ Laufzeit |  |
| `--q-z-menu` | `$z-menu` | `6000` | ✅ Laufzeit |  |
| `--q-z-top` | `$z-top` | `7000` | ✅ Laufzeit |  |
| `--q-z-tooltip` | `$z-tooltip` | `9000` | ✅ Laufzeit |  |
| `--q-z-notify` | `$z-notify` | `9500` | ✅ Laufzeit |  |
| `--q-z-max` | `$z-max` | `9998` | ✅ Laufzeit |  |

## Animation & Übergänge

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-animate-duration` | `$animate-duration` | `0.3s` | ✅ Laufzeit |  |
| `--q-animate-delay` | `$animate-delay` | `0.3s` | ✅ Laufzeit |  |
| `--q-animate-repeat` | `$animate-repeat` | `1` | ✅ Laufzeit |  |
| `--q-generic-hover-transition` | `$generic-hover-transition` | `0.3s cubic-bezier(0.25, 0.8, 0.5, 1)` | ✅ Laufzeit |  |

## Komponenten

### avatar

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-avatar-font-size` | `$avatar-font-size` | `48px` | ✅ Laufzeit |  |
| `--q-avatar-content-font-size` | `$avatar-content-font-size` | `0.5em` | ✅ Laufzeit |  |
| `--q-avatar-content-line-height` | `$avatar-content-line-height` | `0.5em` | ✅ Laufzeit |  |

### badge

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| – | `$badge-font-size` | `12px` | ⚙️ Build-Zeit | Quasar rechnet damit in Sass |
| – | `$badge-line-height` | `1` | ⚙️ Build-Zeit | Quasar rechnet damit in Sass |
| `--q-badge-min-height` | `$badge-min-height` | `12px` | ✅ Laufzeit |  |

### banner

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-banner-avatar-font-size` | `$banner-avatar-font-size` | `46px` | ✅ Laufzeit |  |
| `--q-banner-avatar-icon-font-size` | `$banner-avatar-icon-font-size` | `40px` | ✅ Laufzeit |  |
| `--q-banner-avatar-dense-font-size` | `$banner-avatar-dense-font-size` | `28px` | ✅ Laufzeit |  |

### bar

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| – | `$bar-inner-font-size` | `16px` | ⚙️ Build-Zeit | Quasar rechnet damit in Sass |
| `--q-bar-button-font-size` | `$bar-button-font-size` | `11px` | ✅ Laufzeit |  |
| – | `$bar-dense-font-size` | `14px` | ⚙️ Build-Zeit | Quasar rechnet damit (z. B. `-$x`), `var()` ergäbe ungültiges CSS |
| `--q-bar-dense-button-font-size` | `$bar-dense-button-font-size` | `8px` | ✅ Laufzeit |  |
| `--q-bar-height` | `$bar-height` | `32px` | ✅ Laufzeit |  |
| `--q-bar-dense-height` | `$bar-dense-height` | `24px` | ✅ Laufzeit |  |

### breadcrumbs

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-breadcrumbs-icon-font-size` | `$breadcrumbs-icon-font-size` | `125%` | ✅ Laufzeit |  |

### button

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-button-border-radius` | `$button-border-radius` | `3px` | ✅ Laufzeit |  |
| `--q-button-padding` | `$button-padding` | `4px 16px` | ✅ Laufzeit |  |
| `--q-button-dense-padding` | `$button-dense-padding` | `0.285em` | ✅ Laufzeit |  |
| `--q-button-fab-icon-font-size` | `$button-fab-icon-font-size` | `24px` | ✅ Laufzeit |  |
| `--q-button-transition` | `$button-transition` | `var(--q-generic-hover-transition)` | ✅ Laufzeit | folgt `$generic-hover-transition` |
| `--q-button-font-size` | `$button-font-size` | `14px` | ✅ Laufzeit |  |
| `--q-button-line-height` | `$button-line-height` | `1.715em` | ✅ Laufzeit |  |
| `--q-button-font-weight` | `$button-font-weight` | `500` | ✅ Laufzeit |  |
| `--q-button-shadow` | `$button-shadow` | `var(--q-shadow-2)` | ✅ Laufzeit | folgt `$shadow-2` |
| `--q-button-shadow-active` | `$button-shadow-active` | `var(--q-shadow-5)` | ✅ Laufzeit | folgt `$shadow-5` |
| `--q-button-rounded-border-radius` | `$button-rounded-border-radius` | `28px` | ✅ Laufzeit |  |
| `--q-button-push-border-radius` | `$button-push-border-radius` | `7px` | ✅ Laufzeit |  |

### carousel

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-carousel-arrow-icon-font-size` | `$carousel-arrow-icon-font-size` | `28px` | ✅ Laufzeit |  |

### chat-message

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-chat-message-name-font-size` | `$chat-message-name-font-size` | `small` | ✅ Laufzeit |  |
| `--q-chat-message-stamp-font-size` | `$chat-message-stamp-font-size` | `var(--q-chat-message-name-font-size)` | ✅ Laufzeit | folgt `$chat-message-name-font-size` |
| `--q-chat-message-label-font-size` | `$chat-message-label-font-size` | `var(--q-chat-message-name-font-size)` | ✅ Laufzeit | folgt `$chat-message-name-font-size` |
| `--q-chat-message-received-color` | `$chat-message-received-color` | `#000` | ✅ Laufzeit |  |
| `--q-chat-message-received-bg` | `$chat-message-received-bg` | `var(--q-green-4)` | ✅ Laufzeit | folgt `$green-4` |
| `--q-chat-message-sent-color` | `$chat-message-sent-color` | `#000` | ✅ Laufzeit |  |
| `--q-chat-message-sent-bg` | `$chat-message-sent-bg` | `var(--q-grey-4)` | ✅ Laufzeit | folgt `$grey-4` |
| `--q-chat-message-avatar-size` | `$chat-message-avatar-size` | `48px` | ✅ Laufzeit |  |
| `--q-chat-message-border-radius` | `$chat-message-border-radius` | `var(--q-generic-border-radius)` | ✅ Laufzeit | folgt `$generic-border-radius` |
| – | `$chat-message-distance` | `8px` | ⚙️ Build-Zeit | Quasar rechnet damit in Sass |
| `--q-chat-message-text-padding` | `$chat-message-text-padding` | `8px` | ✅ Laufzeit |  |

### checkbox

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-checkbox-inner-font-size` | `$checkbox-inner-font-size` | `40px` | ✅ Laufzeit |  |

### chip

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-chip-height` | `$chip-height` | `2em` | ✅ Laufzeit |  |
| `--q-chip-font-size` | `$chip-font-size` | `14px` | ✅ Laufzeit |  |
| `--q-chip-avatar-font-size` | `$chip-avatar-font-size` | `var(--q-chip-height)` | ✅ Laufzeit | folgt `$chip-height` |
| `--q-chip-dense-height` | `$chip-dense-height` | `1.5em` | ✅ Laufzeit |  |
| `--q-chip-dense-avatar-font-size` | `$chip-dense-avatar-font-size` | `var(--q-chip-dense-height)` | ✅ Laufzeit | folgt `$chip-dense-height` |

### color-picker

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-color-picker-tune-tab-input-font-size` | `$color-picker-tune-tab-input-font-size` | `11px` | ✅ Laufzeit |  |

### date

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-date-header-subtitle-font-size` | `$date-header-subtitle-font-size` | `14px` | ✅ Laufzeit |  |
| `--q-date-header-subtitle-line-height` | `$date-header-subtitle-line-height` | `1.75` | ✅ Laufzeit |  |
| `--q-date-header-subtitle-letter-spacing` | `$date-header-subtitle-letter-spacing` | `0.00938em` | ✅ Laufzeit |  |
| `--q-date-header-title-label-font-size` | `$date-header-title-label-font-size` | `24px` | ✅ Laufzeit |  |
| `--q-date-header-title-label-line-height` | `$date-header-title-label-line-height` | `1.2` | ✅ Laufzeit |  |
| `--q-date-header-title-label-letter-spacing` | `$date-header-title-label-letter-spacing` | `0.00735em` | ✅ Laufzeit |  |
| `--q-date-calendar-weekdays-inner-font-size` | `$date-calendar-weekdays-inner-font-size` | `12px` | ✅ Laufzeit |  |

### dialog

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-dialog-title-font-size` | `$dialog-title-font-size` | `1.25rem` | ✅ Laufzeit |  |
| `--q-dialog-title-line-height` | `$dialog-title-line-height` | `1.6` | ✅ Laufzeit |  |
| `--q-dialog-title-letter-spacing` | `$dialog-title-letter-spacing` | `0.0125em` | ✅ Laufzeit |  |
| `--q-dialog-progress-font-size` | `$dialog-progress-font-size` | `4rem` | ✅ Laufzeit |  |

### field

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-field-marginal-font-size` | `$field-marginal-font-size` | `24px` | ✅ Laufzeit |  |
| `--q-field-marginal-avatar-font-size` | `$field-marginal-avatar-font-size` | `32px` | ✅ Laufzeit |  |
| – | `$field-bottom-font-size` | `12px` | ⚙️ Build-Zeit | Quasar rechnet damit in Sass |
| – | `$field-bottom-line-height` | `1` | ⚙️ Build-Zeit | Quasar rechnet damit in Sass |
| `--q-field-with-bottom-padding-bottom` | `$field-with-bottom-padding-bottom` | `20px` | ✅ Laufzeit |  |
| `--q-field-label-font-size` | `$field-label-font-size` | `16px` | ✅ Laufzeit |  |
| `--q-field-label-line-height` | `$field-label-line-height` | `1.25` | ✅ Laufzeit |  |
| `--q-field-label-top` | `$field-label-top` | `18px` | ✅ Laufzeit |  |
| `--q-field-label-letter-spacing` | `$field-label-letter-spacing` | `0.00937em` | ✅ Laufzeit |  |
| – | `$field-dense-bottom-font-size` | `11px` | ⚙️ Build-Zeit | Quasar rechnet damit in Sass |
| – | `$field-dense-with-bottom-padding-bottom` | `19px` | – | wird von keiner CSS-Regel verwendet |
| `--q-field-dense-label-font-size` | `$field-dense-label-font-size` | `14px` | ✅ Laufzeit |  |
| `--q-field-dense-label-top` | `$field-dense-label-top` | `10px` | ✅ Laufzeit |  |
| `--q-field-dense-marginal-avatar-font-size` | `$field-dense-marginal-avatar-font-size` | `24px` | ✅ Laufzeit |  |

### item

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| – | `$item-base-color` | `#bdbdbd` | – | wird von keiner CSS-Regel verwendet |
| `--q-item-section-side-icon-font-size` | `$item-section-side-icon-font-size` | `24px` | ✅ Laufzeit |  |
| `--q-item-section-side-avatar-font-size` | `$item-section-side-avatar-font-size` | `40px` | ✅ Laufzeit |  |
| `--q-item-label-header-font-size` | `$item-label-header-font-size` | `0.875rem` | ✅ Laufzeit |  |
| `--q-item-label-header-line-height` | `$item-label-header-line-height` | `1.25rem` | ✅ Laufzeit |  |
| `--q-item-label-header-letter-spacing` | `$item-label-header-letter-spacing` | `0.01786em` | ✅ Laufzeit |  |

### editor

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-editor-border-color` | `$editor-border-color` | `var(--q-separator-color)` | ✅ Laufzeit | folgt `$separator-color` |
| `--q-editor-border-dark-color` | `$editor-border-dark-color` | `var(--q-separator-dark-color)` | ✅ Laufzeit | folgt `$separator-dark-color` |
| `--q-editor-content-padding` | `$editor-content-padding` | `10px` | ✅ Laufzeit |  |
| `--q-editor-content-min-height` | `$editor-content-min-height` | `10em` | ✅ Laufzeit |  |
| – | `$editor-toolbar-padding` | `4px` | – | wird von keiner CSS-Regel verwendet |
| `--q-editor-hr-color` | `$editor-hr-color` | `var(--q-editor-border-color)` | ✅ Laufzeit | folgt `$editor-border-color` |
| `--q-editor-hr-dark-color` | `$editor-hr-dark-color` | `var(--q-editor-border-dark-color)` | ✅ Laufzeit | folgt `$editor-border-dark-color` |
| – | `$editor-button-gutter` | `4px` | ⚙️ Build-Zeit | Quasar rechnet damit (z. B. `-$x`), `var()` ergäbe ungültiges CSS |

### knob

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-knob-font-size` | `$knob-font-size` | `48px` | ✅ Laufzeit |  |

### radio

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-radio-inner-font-size` | `$radio-inner-font-size` | `40px` | ✅ Laufzeit |  |

### slide-item

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-slide-item-active-text-font-size` | `$slide-item-active-text-font-size` | `14px` | ✅ Laufzeit |  |
| `--q-slide-item-active-icon-font-size` | `$slide-item-active-icon-font-size` | `1.714em` | ✅ Laufzeit |  |

### slider

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-slider-text-font-size` | `$slider-text-font-size` | `12px` | ✅ Laufzeit |  |

### stepper

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-stepper-title-font-size` | `$stepper-title-font-size` | `14px` | ✅ Laufzeit |  |
| `--q-stepper-title-line-height` | `$stepper-title-line-height` | `1.285714` | ✅ Laufzeit |  |
| `--q-stepper-title-letter-spacing` | `$stepper-title-letter-spacing` | `0.1px` | ✅ Laufzeit |  |
| `--q-stepper-caption-font-size` | `$stepper-caption-font-size` | `12px` | ✅ Laufzeit |  |
| `--q-stepper-caption-line-height` | `$stepper-caption-line-height` | `1.16667` | ✅ Laufzeit |  |
| `--q-stepper-dot-font-size` | `$stepper-dot-font-size` | `14px` | ✅ Laufzeit |  |
| `--q-stepper-tab-font-size` | `$stepper-tab-font-size` | `14px` | ✅ Laufzeit |  |
| `--q-stepper-dot-error-with-icon-font-size` | `$stepper-dot-error-with-icon-font-size` | `24px` | ✅ Laufzeit |  |

### tabs

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-tabs-icon-font-size` | `$tabs-icon-font-size` | `24px` | ✅ Laufzeit |  |
| `--q-tabs-icon-font-width` | `$tabs-icon-font-width` | `var(--q-tabs-icon-font-size)` | ✅ Laufzeit | folgt `$tabs-icon-font-size` |
| `--q-tabs-icon-font-height` | `$tabs-icon-font-height` | `var(--q-tabs-icon-font-size)` | ✅ Laufzeit | folgt `$tabs-icon-font-size` |
| `--q-tabs-alert-icon-font-size` | `$tabs-alert-icon-font-size` | `18px` | ✅ Laufzeit |  |
| `--q-tabs-arrow-font-size` | `$tabs-arrow-font-size` | `32px` | ✅ Laufzeit |  |

### table

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-table-transition` | `$table-transition` | `var(--q-generic-hover-transition)` | ✅ Laufzeit | folgt `$generic-hover-transition` |
| `--q-table-border-radius` | `$table-border-radius` | `var(--q-generic-border-radius)` | ✅ Laufzeit | folgt `$generic-border-radius` |
| `--q-table-box-shadow` | `$table-box-shadow` | `var(--q-shadow-2)` | ✅ Laufzeit | folgt `$shadow-2` |
| `--q-table-th-font-size` | `$table-th-font-size` | `12px` | ✅ Laufzeit |  |
| `--q-table-tbody-td-font-size` | `$table-tbody-td-font-size` | `13px` | ✅ Laufzeit |  |
| `--q-table-title-font-size` | `$table-title-font-size` | `20px` | ✅ Laufzeit |  |
| `--q-table-bottom-font-size` | `$table-bottom-font-size` | `12px` | ✅ Laufzeit |  |
| `--q-table-nodata-icon-font-size` | `$table-nodata-icon-font-size` | `200%` | ✅ Laufzeit |  |
| `--q-table-sort-icon-font-size` | `$table-sort-icon-font-size` | `120%` | ✅ Laufzeit |  |
| `--q-table-grid-item-title-font-size` | `$table-grid-item-title-font-size` | `12px` | ✅ Laufzeit |  |
| `--q-table-grid-item-value-font-size` | `$table-grid-item-value-font-size` | `13px` | ✅ Laufzeit |  |
| `--q-table-dense-sort-icon-font-size` | `$table-dense-sort-icon-font-size` | `110%` | ✅ Laufzeit |  |
| `--q-table-border-color` | `$table-border-color` | `var(--q-separator-color)` | ✅ Laufzeit | folgt `$separator-color` |
| `--q-table-hover-background` | `$table-hover-background` | `rgba(0, 0, 0, 0.03)` | ✅ Laufzeit |  |
| `--q-table-selected-background` | `$table-selected-background` | `rgba(0, 0, 0, 0.06)` | ✅ Laufzeit |  |
| `--q-table-dark-border-color` | `$table-dark-border-color` | `var(--q-separator-dark-color)` | ✅ Laufzeit | folgt `$separator-dark-color` |
| `--q-table-dark-hover-background` | `$table-dark-hover-background` | `rgba(255, 255, 255, 0.07)` | ✅ Laufzeit |  |
| `--q-table-dark-selected-background` | `$table-dark-selected-background` | `rgba(255, 255, 255, 0.1)` | ✅ Laufzeit |  |
| `--q-table-box-shadow-dark` | `$table-box-shadow-dark` | `var(--q-dark-shadow-2)` | ✅ Laufzeit | folgt `$dark-shadow-2` |

### time

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-time-header-label-font-size` | `$time-header-label-font-size` | `28px` | ✅ Laufzeit |  |
| `--q-time-clock-position-font-size` | `$time-clock-position-font-size` | `12px` | ✅ Laufzeit |  |

### timeline

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-timeline-subtitle-font-size` | `$timeline-subtitle-font-size` | `12px` | ✅ Laufzeit |  |
| `--q-timeline-subtitle-letter-spacing` | `$timeline-subtitle-letter-spacing` | `1px` | ✅ Laufzeit |  |
| `--q-timeline-dot-icon-font-size` | `$timeline-dot-icon-font-size` | `16px` | ✅ Laufzeit |  |
| `--q-timeline-comfortable-heading-font-size` | `$timeline-comfortable-heading-font-size` | `200%` | ✅ Laufzeit |  |

### toolbar

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-toolbar-min-height` | `$toolbar-min-height` | `50px` | ✅ Laufzeit |  |
| `--q-toolbar-padding` | `$toolbar-padding` | `0 12px` | ✅ Laufzeit |  |
| `--q-toolbar-inset-size` | `$toolbar-inset-size` | `58px` | ✅ Laufzeit |  |
| `--q-toolbar-title-font-size` | `$toolbar-title-font-size` | `21px` | ✅ Laufzeit |  |
| `--q-toolbar-title-font-weight` | `$toolbar-title-font-weight` | `normal` | ✅ Laufzeit |  |
| `--q-toolbar-title-letter-spacing` | `$toolbar-title-letter-spacing` | `0.01em` | ✅ Laufzeit |  |
| `--q-toolbar-title-padding` | `$toolbar-title-padding` | `0 12px` | ✅ Laufzeit |  |

### tree

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-tree-icon-font-size` | `$tree-icon-font-size` | `21px` | ✅ Laufzeit |  |

### layout

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-layout-border` | `$layout-border` | `1px solid rgba(0, 0, 0, 0.12)` | ✅ Laufzeit |  |
| `--q-layout-shadow` | `$layout-shadow` | `0 0 10px 2px var(--q-shadow-umbra), 0 0px 10px var(--q-shadow-layout)` | ✅ Laufzeit |  |
| `--q-layout-shadow-dark` | `$layout-shadow-dark` | `0 0 10px 2px var(--q-dark-shadow-umbra), 0 0px 10px var(--q-dark-shadow-layout)` | ✅ Laufzeit |  |
| `--q-layout-marginal-background` | `$layout-marginal-background` | `var(--q-primary)` | ✅ Laufzeit |  |
| `--q-layout-marginal-color` | `$layout-marginal-color` | `#fff` | ✅ Laufzeit |  |

### menu

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-menu-background` | `$menu-background` | `#fff` | ✅ Laufzeit |  |
| `--q-menu-box-shadow` | `$menu-box-shadow` | `var(--q-shadow-2)` | ✅ Laufzeit | folgt `$shadow-2` |
| `--q-menu-box-shadow-dark` | `$menu-box-shadow-dark` | `var(--q-dark-shadow-2)` | ✅ Laufzeit | folgt `$dark-shadow-2` |
| `--q-menu-max-width` | `$menu-max-width` | `95vw` | ✅ Laufzeit |  |
| `--q-menu-max-height` | `$menu-max-height` | `65vh` | ✅ Laufzeit |  |

### rating

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-rating-grade-color` | `$rating-grade-color` | `var(--q-yellow)` | ✅ Laufzeit | folgt `$yellow` |
| `--q-rating-shadow` | `$rating-shadow` | `0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)` | ✅ Laufzeit |  |

### tooltip

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-tooltip-color` | `$tooltip-color` | `#fafafa` | ✅ Laufzeit |  |
| `--q-tooltip-background` | `$tooltip-background` | `var(--q-grey-7)` | ✅ Laufzeit | folgt `$grey-7` |
| `--q-tooltip-padding` | `$tooltip-padding` | `6px 10px` | ✅ Laufzeit |  |
| `--q-tooltip-border-radius` | `$tooltip-border-radius` | `var(--q-generic-border-radius)` | ✅ Laufzeit | folgt `$generic-border-radius` |
| `--q-tooltip-fontsize` | `$tooltip-fontsize` | `10px` | ✅ Laufzeit |  |
| `--q-tooltip-mobile-padding` | `$tooltip-mobile-padding` | `8px 16px` | ✅ Laufzeit |  |
| `--q-tooltip-mobile-fontsize` | `$tooltip-mobile-fontsize` | `14px` | ✅ Laufzeit |  |
| `--q-tooltip-max-width` | `$tooltip-max-width` | `95vw` | ✅ Laufzeit |  |
| `--q-tooltip-max-height` | `$tooltip-max-height` | `65vh` | ✅ Laufzeit |  |

### uploader

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-uploader-title-font-size` | `$uploader-title-font-size` | `14px` | ✅ Laufzeit |  |
| `--q-uploader-title-line-height` | `$uploader-title-line-height` | `1.285714` | ✅ Laufzeit |  |
| `--q-uploader-subtitle-font-size` | `$uploader-subtitle-font-size` | `12px` | ✅ Laufzeit |  |
| `--q-uploader-subtitle-line-height` | `$uploader-subtitle-line-height` | `1.5` | ✅ Laufzeit |  |

### option

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-option-focus-transition` | `$option-focus-transition` | `0.22s cubic-bezier(0, 0, 0.2, 1)` | ✅ Laufzeit |  |

### input

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-input-font-size` | `$input-font-size` | `14px` | ✅ Laufzeit |  |
| `--q-input-text-color` | `$input-text-color` | `rgba(0, 0, 0, 0.87)` | ✅ Laufzeit |  |
| `--q-input-label-color` | `$input-label-color` | `rgba(0, 0, 0, 0.6)` | ✅ Laufzeit |  |
| `--q-input-autofill-color` | `$input-autofill-color` | `inherit` | ✅ Laufzeit |  |

### img

| CSS-Variable | Sass-Variable | Standard | Steuerbar | Hinweis |
| --- | --- | --- | --- | --- |
| `--q-img-loading-font-size` | `$img-loading-font-size` | `50px` | ✅ Laufzeit |  |
| `--q-img-content-position` | `$img-content-position` | `absolute` | ✅ Laufzeit |  |
| `--q-img-content-padding` | `$img-content-padding` | `16px` | ✅ Laufzeit |  |
| `--q-img-content-color` | `$img-content-color` | `#fff` | ✅ Laufzeit |  |
| `--q-img-content-background` | `$img-content-background` | `rgba(0, 0, 0, 0.47)` | ✅ Laufzeit |  |

## Weitere native Laufzeit-Variablen

Diese Variablen stammen nicht aus Sass-Variablen, sondern stehen direkt in Quasars CSS/JS.

| CSS-Variable | Zweck | Hinweis |
| --- | --- | --- |
| `--q-transition-duration` | Dauer der Quasar-Übergänge (`q-transition--*`) | wird von Komponenten pro Instanz gesetzt |
| `--q-transition-easing` | Easing der Quasar-Übergänge | global überschreibbar |
| `--q-linear-progress-speed` | Animationsdauer QLinearProgress (Standard `.3s`) | Prop `animation-speed` setzt sie inline |
| `--q-skeleton-speed` | Animationsdauer QSkeleton (Standard `1500ms`) | Prop `animation-speed` setzt sie inline |
| `--q-safe-area-inset-top / -bottom` | Sichere Bereiche (Notch) für Dialoge/Layout | von Quasar je Plattform gesetzt |
| `--q-drawer-width` | Aktuelle Breite des QDrawer | nur lesen – Quasar setzt sie inline |
| `--q-dialog-viewport-height` | Sichtbare Höhe für QDialog | nur lesen – Quasar setzt sie inline |
| `--q-fab-stagger` | Verzögerung der QFab-Aktionen | Prop `stagger` setzt sie inline |
| `--q-pagination-gutter-parent / -child` | Abstände in QPagination | Prop `gutter` setzt sie inline |
| `--q-virtual-scroll-item-height / -width` | Platzhaltergröße im QVirtualScroll | Quasar setzt sie inline |
| `--q-shadow-umbra / -penumbra / -ambient / -inset / -layout` | Schattenfarben, aus `--q-shadow-color` gemischt | über `--q-shadow-color` steuern |
| `--q-dark-shadow-umbra / … / -layout` | dito für Dark Mode | über `--q-dark-shadow-color` steuern |

## Erweiterung: semantische `--app-*`-Variablen

Nicht Teil von Quasar – sie kommen aus den Farbschemata und werden von
`dist/theme-base.css` angewandt. Eigene Komponenten sollten sie statt fester Farben nutzen.

| CSS-Variable | Zweck |
| --- | --- |
| `--app-bg` | Seitenhintergrund (`body`) |
| `--app-surface` | Flächen: Karten, Menüs, Dialoge |
| `--app-text` | Fließtext (Kontrast ≥ 7:1, APCA Lc ≥ 90) |
| `--app-text-muted` | Sekundärtext (≥ 4,5:1, Lc ≥ 60) |
| `--app-border` | Rahmen von Eingabefeldern & Bedienelementen (≥ 3:1, Lc ≥ 45) |
| `--app-separator` | dekorative Trennlinien (keine Kontrastpflicht) |
| `--app-on-primary` | Text/Icons auf `bg-primary` |
| `--app-on-secondary` | Text/Icons auf `bg-secondary` |
| `--app-on-accent` | Text/Icons auf `bg-accent` |
| `--app-on-positive` | Text/Icons auf `bg-positive` |
| `--app-on-negative` | Text/Icons auf `bg-negative` |
| `--app-on-info` | Text/Icons auf `bg-info` |
| `--app-on-warning` | Text/Icons auf `bg-warning` |
