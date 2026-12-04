# Kontrastbericht der Farbschemata

> Generiert von `design-tokens/theming/build.mjs` – nicht von Hand bearbeiten.

Jede Paarung wird nach **WCAG 2.2** (Kontrastverhältnis) **und** **APCA** (Lc, Entwurf für WCAG 3)
geprüft. Der Build bricht ab, wenn ein Wert ein Ziel verfehlt.

| Stufe | Wofür | WCAG 2.2 | APCA |
| --- | --- | --- | --- |
| text | Fließtext auf Seite und Flächen | ≥ 7:1 (AAA) | Lc ≥ 90 |
| ui | Sekundärtext, Markenfarben als Text, Beschriftung auf Markenflächen | ≥ 4.5:1 (AA) | Lc ≥ 60 |
| nonText | Rahmen von Eingabefeldern/Bedienelementen (1.4.11) | ≥ 3:1 | Lc ≥ 45 |

## Farbübersicht

| Schema | Modus | Seite | Fläche | Text | primary | secondary | accent | positive | negative | info | warning |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Quasar Classic | light | `#f7faff` | `#ffffff` | `#131b26` | `#2672d6` | `#008275` | `#aa48c5` | `#008622` | `#dc2c34` | `#007e9a` | `#9d6900` |
| Quasar Classic | dark | `#0a1017` | `#141a22` | `#edf2fa` | `#81b6ff` | `#4dc6b4` | `#e693ff` | `#5dc965` | `#ff968e` | `#3fc1e4` | `#efa411` |
| Ocean | light | `#f4fcfe` | `#ffffff` | `#081e24` | `#00808b` | `#167ab1` | `#c64b3c` | `#008456` | `#d8324c` | `#007da6` | `#a26700` |
| Ocean | dark | `#041216` | `#0d1c21` | `#e7f4f9` | `#00c5d4` | `#63bcf6` | `#ff9786` | `#3cca8c` | `#ff9599` | `#42bff2` | `#f2a235` |
| Forest | light | `#f9fbf7` | `#ffffff` | `#171d13` | `#0f854c` | `#717837` | `#b45b2f` | `#2a850b` | `#d33b3c` | `#017e9a` | `#986c00` |
| Forest | dark | `#0d110a` | `#171b14` | `#eff3ec` | `#62c78a` | `#b0b975` | `#fb9b6e` | `#6ec85a` | `#ff968e` | `#5ec0dc` | `#e6a826` |
| Berry | light | `#fcf9fe` | `#ffffff` | `#1e1823` | `#845adb` | `#bf4688` | `#00817c` | `#00853c` | `#d83341` | `#1978b9` | `#9d6900` |
| Berry | dark | `#120d15` | `#1c1720` | `#f4f0f8` | `#bca6ff` | `#ff8fc6` | `#2fc6be` | `#5dc879` | `#ff9592` | `#64baff` | `#eca52c` |
| Graphite | light | `#f8fafd` | `#ffffff` | `#161b22` | `#66748c` | `#4e76a0` | `#bb5600` | `#188440` | `#d33b3c` | `#187ba9` | `#9d6900` |
| Graphite | dark | `#0c1015` | `#161a1f` | `#eff2f7` | `#a5b5ce` | `#8cb7e5` | `#ff995c` | `#65c77d` | `#ff968e` | `#64bded` | `#eca52c` |
| Noir Gold | light | `#fbfaf8` | `#ffffff` | `#1c1a16` | `#906e26` | `#7a7366` | `#7e734a` | `#49804b` | `#c64a47` | `#3f7a9b` | `#b45c04` |
| Noir Gold | dark | `#110f0c` | `#1b1916` | `#f3f1ef` | `#d2af69` | `#bab3a4` | `#bfb388` | `#87c188` | `#ff968e` | `#7ebbde` | `#fa9c57` |

## Quasar Classic

Quasar's own hues (blue / teal / purple), tuned to pass the contrast targets.

### Light

| Paarung | Vordergrund | Hintergrund | WCAG | APCA Lc | Stufe |
| --- | --- | --- | --- | --- | --- |
| Text / Seite | `#131b26` | `#f7faff` | 16,56:1 | 101 | text ✅ |
| Text / Fläche | `#131b26` | `#ffffff` | 17,32:1 | 104 | text ✅ |
| Sekundärtext / Seite | `#687485` | `#f7faff` | 4,54:1 | 70 | ui ✅ |
| Sekundärtext / Fläche | `#687485` | `#ffffff` | 4,75:1 | 73 | ui ✅ |
| Rahmen (Inputs) / Seite | `#8892a0` | `#f7faff` | 3,01:1 | 55 | nonText ✅ |
| Rahmen (Inputs) / Fläche | `#8892a0` | `#ffffff` | 3,15:1 | 59 | nonText ✅ |
| primary als Text / Seite | `#2672d6` | `#f7faff` | 4,50:1 | 69 | ui ✅ |
| primary als Text / Fläche | `#2672d6` | `#ffffff` | 4,71:1 | 72 | ui ✅ |
| on-primary / primary | `#ffffff` | `#2672d6` | 4,71:1 | 78 | ui ✅ |
| secondary als Text / Seite | `#008275` | `#f7faff` | 4,51:1 | 69 | ui ✅ |
| secondary als Text / Fläche | `#008275` | `#ffffff` | 4,72:1 | 72 | ui ✅ |
| on-secondary / secondary | `#ffffff` | `#008275` | 4,72:1 | 78 | ui ✅ |
| accent als Text / Seite | `#aa48c5` | `#f7faff` | 4,52:1 | 69 | ui ✅ |
| accent als Text / Fläche | `#aa48c5` | `#ffffff` | 4,73:1 | 72 | ui ✅ |
| on-accent / accent | `#ffffff` | `#aa48c5` | 4,73:1 | 78 | ui ✅ |
| positive als Text / Seite | `#008622` | `#f7faff` | 4,53:1 | 69 | ui ✅ |
| positive als Text / Fläche | `#008622` | `#ffffff` | 4,74:1 | 72 | ui ✅ |
| on-positive / positive | `#ffffff` | `#008622` | 4,74:1 | 78 | ui ✅ |
| negative als Text / Seite | `#dc2c34` | `#f7faff` | 4,51:1 | 68 | ui ✅ |
| negative als Text / Fläche | `#dc2c34` | `#ffffff` | 4,72:1 | 71 | ui ✅ |
| on-negative / negative | `#ffffff` | `#dc2c34` | 4,72:1 | 76 | ui ✅ |
| info als Text / Seite | `#007e9a` | `#f7faff` | 4,51:1 | 69 | ui ✅ |
| info als Text / Fläche | `#007e9a` | `#ffffff` | 4,72:1 | 72 | ui ✅ |
| on-info / info | `#ffffff` | `#007e9a` | 4,72:1 | 78 | ui ✅ |
| warning als Text / Seite | `#9d6900` | `#f7faff` | 4,51:1 | 69 | ui ✅ |
| warning als Text / Fläche | `#9d6900` | `#ffffff` | 4,71:1 | 72 | ui ✅ |
| on-warning / warning | `#ffffff` | `#9d6900` | 4,71:1 | 78 | ui ✅ |

### Dark

| Paarung | Vordergrund | Hintergrund | WCAG | APCA Lc | Stufe |
| --- | --- | --- | --- | --- | --- |
| Text / Seite | `#edf2fa` | `#0a1017` | 16,99:1 | 99 | text ✅ |
| Text / Fläche | `#edf2fa` | `#141a22` | 15,56:1 | 98 | text ✅ |
| Sekundärtext / Seite | `#a9b5c3` | `#0a1017` | 9,17:1 | 61 | ui ✅ |
| Sekundärtext / Fläche | `#a9b5c3` | `#141a22` | 8,40:1 | 60 | ui ✅ |
| Rahmen (Inputs) / Seite | `#8e99a6` | `#0a1017` | 6,60:1 | 46 | nonText ✅ |
| Rahmen (Inputs) / Fläche | `#8e99a6` | `#141a22` | 6,04:1 | 45 | nonText ✅ |
| primary als Text / Seite | `#81b6ff` | `#0a1017` | 9,16:1 | 61 | ui ✅ |
| primary als Text / Fläche | `#81b6ff` | `#141a22` | 8,39:1 | 60 | ui ✅ |
| on-primary / primary | `#0a1017` | `#81b6ff` | 9,16:1 | 63 | ui ✅ |
| secondary als Text / Seite | `#4dc6b4` | `#0a1017` | 9,14:1 | 61 | ui ✅ |
| secondary als Text / Fläche | `#4dc6b4` | `#141a22` | 8,37:1 | 60 | ui ✅ |
| on-secondary / secondary | `#0a1017` | `#4dc6b4` | 9,14:1 | 63 | ui ✅ |
| accent als Text / Seite | `#e693ff` | `#0a1017` | 9,08:1 | 61 | ui ✅ |
| accent als Text / Fläche | `#e693ff` | `#141a22` | 8,31:1 | 60 | ui ✅ |
| on-accent / accent | `#0a1017` | `#e693ff` | 9,08:1 | 62 | ui ✅ |
| positive als Text / Seite | `#5dc965` | `#0a1017` | 9,10:1 | 61 | ui ✅ |
| positive als Text / Fläche | `#5dc965` | `#141a22` | 8,34:1 | 60 | ui ✅ |
| on-positive / positive | `#0a1017` | `#5dc965` | 9,10:1 | 63 | ui ✅ |
| negative als Text / Seite | `#ff968e` | `#0a1017` | 9,10:1 | 61 | ui ✅ |
| negative als Text / Fläche | `#ff968e` | `#141a22` | 8,33:1 | 60 | ui ✅ |
| on-negative / negative | `#0a1017` | `#ff968e` | 9,10:1 | 63 | ui ✅ |
| info als Text / Seite | `#3fc1e4` | `#0a1017` | 9,06:1 | 61 | ui ✅ |
| info als Text / Fläche | `#3fc1e4` | `#141a22` | 8,30:1 | 60 | ui ✅ |
| on-info / info | `#0a1017` | `#3fc1e4` | 9,06:1 | 62 | ui ✅ |
| warning als Text / Seite | `#efa411` | `#0a1017` | 9,09:1 | 61 | ui ✅ |
| warning als Text / Fläche | `#efa411` | `#141a22` | 8,32:1 | 60 | ui ✅ |
| on-warning / warning | `#0a1017` | `#efa411` | 9,09:1 | 63 | ui ✅ |

## Ocean

Cool teal primary with deep-sea blue and coral accents.

### Light

| Paarung | Vordergrund | Hintergrund | WCAG | APCA Lc | Stufe |
| --- | --- | --- | --- | --- | --- |
| Text / Seite | `#081e24` | `#f4fcfe` | 16,54:1 | 101 | text ✅ |
| Text / Fläche | `#081e24` | `#ffffff` | 17,19:1 | 104 | text ✅ |
| Sekundärtext / Seite | `#5b7882` | `#f4fcfe` | 4,54:1 | 70 | ui ✅ |
| Sekundärtext / Fläche | `#5b7882` | `#ffffff` | 4,72:1 | 73 | ui ✅ |
| Rahmen (Inputs) / Seite | `#7d969e` | `#f4fcfe` | 3,00:1 | 56 | nonText ✅ |
| Rahmen (Inputs) / Fläche | `#7d969e` | `#ffffff` | 3,12:1 | 58 | nonText ✅ |
| primary als Text / Seite | `#00808b` | `#f4fcfe` | 4,53:1 | 69 | ui ✅ |
| primary als Text / Fläche | `#00808b` | `#ffffff` | 4,71:1 | 72 | ui ✅ |
| on-primary / primary | `#ffffff` | `#00808b` | 4,71:1 | 78 | ui ✅ |
| secondary als Text / Seite | `#167ab1` | `#f4fcfe` | 4,54:1 | 70 | ui ✅ |
| secondary als Text / Fläche | `#167ab1` | `#ffffff` | 4,72:1 | 72 | ui ✅ |
| on-secondary / secondary | `#ffffff` | `#167ab1` | 4,72:1 | 78 | ui ✅ |
| accent als Text / Seite | `#c64b3c` | `#f4fcfe` | 4,52:1 | 69 | ui ✅ |
| accent als Text / Fläche | `#c64b3c` | `#ffffff` | 4,70:1 | 72 | ui ✅ |
| on-accent / accent | `#ffffff` | `#c64b3c` | 4,70:1 | 77 | ui ✅ |
| positive als Text / Seite | `#008456` | `#f4fcfe` | 4,56:1 | 70 | ui ✅ |
| positive als Text / Fläche | `#008456` | `#ffffff` | 4,74:1 | 72 | ui ✅ |
| on-positive / positive | `#ffffff` | `#008456` | 4,74:1 | 78 | ui ✅ |
| negative als Text / Seite | `#d8324c` | `#f4fcfe` | 4,51:1 | 68 | ui ✅ |
| negative als Text / Fläche | `#d8324c` | `#ffffff` | 4,69:1 | 71 | ui ✅ |
| on-negative / negative | `#ffffff` | `#d8324c` | 4,69:1 | 77 | ui ✅ |
| info als Text / Seite | `#007da6` | `#f4fcfe` | 4,51:1 | 69 | ui ✅ |
| info als Text / Fläche | `#007da6` | `#ffffff` | 4,68:1 | 72 | ui ✅ |
| on-info / info | `#ffffff` | `#007da6` | 4,68:1 | 77 | ui ✅ |
| warning als Text / Seite | `#a26700` | `#f4fcfe` | 4,51:1 | 70 | ui ✅ |
| warning als Text / Fläche | `#a26700` | `#ffffff` | 4,69:1 | 72 | ui ✅ |
| on-warning / warning | `#ffffff` | `#a26700` | 4,69:1 | 78 | ui ✅ |

### Dark

| Paarung | Vordergrund | Hintergrund | WCAG | APCA Lc | Stufe |
| --- | --- | --- | --- | --- | --- |
| Text / Seite | `#e7f4f9` | `#041216` | 16,96:1 | 99 | text ✅ |
| Text / Fläche | `#e7f4f9` | `#0d1c21` | 15,52:1 | 98 | text ✅ |
| Sekundärtext / Seite | `#9eb8c0` | `#041216` | 9,13:1 | 61 | ui ✅ |
| Sekundärtext / Fläche | `#9eb8c0` | `#0d1c21` | 8,36:1 | 60 | ui ✅ |
| Rahmen (Inputs) / Seite | `#839ca4` | `#041216` | 6,58:1 | 46 | nonText ✅ |
| Rahmen (Inputs) / Fläche | `#839ca4` | `#0d1c21` | 6,02:1 | 45 | nonText ✅ |
| primary als Text / Seite | `#00c5d4` | `#041216` | 9,01:1 | 61 | ui ✅ |
| primary als Text / Fläche | `#00c5d4` | `#0d1c21` | 8,25:1 | 60 | ui ✅ |
| on-primary / primary | `#041216` | `#00c5d4` | 9,01:1 | 63 | ui ✅ |
| secondary als Text / Seite | `#63bcf6` | `#041216` | 9,11:1 | 61 | ui ✅ |
| secondary als Text / Fläche | `#63bcf6` | `#0d1c21` | 8,34:1 | 60 | ui ✅ |
| on-secondary / secondary | `#041216` | `#63bcf6` | 9,11:1 | 63 | ui ✅ |
| accent als Text / Seite | `#ff9786` | `#041216` | 9,08:1 | 61 | ui ✅ |
| accent als Text / Fläche | `#ff9786` | `#0d1c21` | 8,32:1 | 60 | ui ✅ |
| on-accent / accent | `#041216` | `#ff9786` | 9,08:1 | 63 | ui ✅ |
| positive als Text / Seite | `#3cca8c` | `#041216` | 9,08:1 | 61 | ui ✅ |
| positive als Text / Fläche | `#3cca8c` | `#0d1c21` | 8,31:1 | 60 | ui ✅ |
| on-positive / positive | `#041216` | `#3cca8c` | 9,08:1 | 63 | ui ✅ |
| negative als Text / Seite | `#ff9599` | `#041216` | 9,07:1 | 61 | ui ✅ |
| negative als Text / Fläche | `#ff9599` | `#0d1c21` | 8,31:1 | 60 | ui ✅ |
| on-negative / negative | `#041216` | `#ff9599` | 9,07:1 | 63 | ui ✅ |
| info als Text / Seite | `#42bff2` | `#041216` | 9,03:1 | 61 | ui ✅ |
| info als Text / Fläche | `#42bff2` | `#0d1c21` | 8,27:1 | 60 | ui ✅ |
| on-info / info | `#041216` | `#42bff2` | 9,03:1 | 62 | ui ✅ |
| warning als Text / Seite | `#f2a235` | `#041216` | 9,06:1 | 61 | ui ✅ |
| warning als Text / Fläche | `#f2a235` | `#0d1c21` | 8,29:1 | 60 | ui ✅ |
| on-warning / warning | `#041216` | `#f2a235` | 9,06:1 | 62 | ui ✅ |

## Forest

Earthy green primary with moss and terracotta; warm-tinted neutrals.

### Light

| Paarung | Vordergrund | Hintergrund | WCAG | APCA Lc | Stufe |
| --- | --- | --- | --- | --- | --- |
| Text / Seite | `#171d13` | `#f9fbf7` | 16,51:1 | 101 | text ✅ |
| Text / Fläche | `#171d13` | `#ffffff` | 17,19:1 | 104 | text ✅ |
| Sekundärtext / Seite | `#6e7667` | `#f9fbf7` | 4,53:1 | 70 | ui ✅ |
| Sekundärtext / Fläche | `#6e7667` | `#ffffff` | 4,72:1 | 73 | ui ✅ |
| Rahmen (Inputs) / Seite | `#8d9487` | `#f9fbf7` | 3,00:1 | 55 | nonText ✅ |
| Rahmen (Inputs) / Fläche | `#8d9487` | `#ffffff` | 3,13:1 | 58 | nonText ✅ |
| primary als Text / Seite | `#0f854c` | `#f9fbf7` | 4,50:1 | 69 | ui ✅ |
| primary als Text / Fläche | `#0f854c` | `#ffffff` | 4,69:1 | 72 | ui ✅ |
| on-primary / primary | `#ffffff` | `#0f854c` | 4,69:1 | 77 | ui ✅ |
| secondary als Text / Seite | `#717837` | `#f9fbf7` | 4,54:1 | 70 | ui ✅ |
| secondary als Text / Fläche | `#717837` | `#ffffff` | 4,73:1 | 73 | ui ✅ |
| on-secondary / secondary | `#ffffff` | `#717837` | 4,73:1 | 78 | ui ✅ |
| accent als Text / Seite | `#b45b2f` | `#f9fbf7` | 4,50:1 | 69 | ui ✅ |
| accent als Text / Fläche | `#b45b2f` | `#ffffff` | 4,69:1 | 72 | ui ✅ |
| on-accent / accent | `#ffffff` | `#b45b2f` | 4,69:1 | 78 | ui ✅ |
| positive als Text / Seite | `#2a850b` | `#f9fbf7` | 4,52:1 | 69 | ui ✅ |
| positive als Text / Fläche | `#2a850b` | `#ffffff` | 4,71:1 | 72 | ui ✅ |
| on-positive / positive | `#ffffff` | `#2a850b` | 4,71:1 | 78 | ui ✅ |
| negative als Text / Seite | `#d33b3c` | `#f9fbf7` | 4,52:1 | 69 | ui ✅ |
| negative als Text / Fläche | `#d33b3c` | `#ffffff` | 4,71:1 | 71 | ui ✅ |
| on-negative / negative | `#ffffff` | `#d33b3c` | 4,71:1 | 77 | ui ✅ |
| info als Text / Seite | `#017e9a` | `#f9fbf7` | 4,53:1 | 69 | ui ✅ |
| info als Text / Fläche | `#017e9a` | `#ffffff` | 4,72:1 | 72 | ui ✅ |
| on-info / info | `#ffffff` | `#017e9a` | 4,72:1 | 78 | ui ✅ |
| warning als Text / Seite | `#986c00` | `#f9fbf7` | 4,50:1 | 69 | ui ✅ |
| warning als Text / Fläche | `#986c00` | `#ffffff` | 4,69:1 | 72 | ui ✅ |
| on-warning / warning | `#ffffff` | `#986c00` | 4,69:1 | 78 | ui ✅ |

### Dark

| Paarung | Vordergrund | Hintergrund | WCAG | APCA Lc | Stufe |
| --- | --- | --- | --- | --- | --- |
| Text / Seite | `#eff3ec` | `#0d110a` | 16,98:1 | 99 | text ✅ |
| Text / Fläche | `#eff3ec` | `#171b14` | 15,54:1 | 98 | text ✅ |
| Sekundärtext / Seite | `#aeb6a8` | `#0d110a` | 9,13:1 | 61 | ui ✅ |
| Sekundärtext / Fläche | `#aeb6a8` | `#171b14` | 8,36:1 | 60 | ui ✅ |
| Rahmen (Inputs) / Seite | `#939a8d` | `#0d110a` | 6,58:1 | 46 | nonText ✅ |
| Rahmen (Inputs) / Fläche | `#939a8d` | `#171b14` | 6,02:1 | 45 | nonText ✅ |
| primary als Text / Seite | `#62c78a` | `#0d110a` | 9,13:1 | 61 | ui ✅ |
| primary als Text / Fläche | `#62c78a` | `#171b14` | 8,36:1 | 60 | ui ✅ |
| on-primary / primary | `#0d110a` | `#62c78a` | 9,13:1 | 63 | ui ✅ |
| secondary als Text / Seite | `#b0b975` | `#0d110a` | 9,12:1 | 61 | ui ✅ |
| secondary als Text / Fläche | `#b0b975` | `#171b14` | 8,35:1 | 60 | ui ✅ |
| on-secondary / secondary | `#0d110a` | `#b0b975` | 9,12:1 | 62 | ui ✅ |
| accent als Text / Seite | `#fb9b6e` | `#0d110a` | 9,09:1 | 61 | ui ✅ |
| accent als Text / Fläche | `#fb9b6e` | `#171b14` | 8,32:1 | 60 | ui ✅ |
| on-accent / accent | `#0d110a` | `#fb9b6e` | 9,09:1 | 63 | ui ✅ |
| positive als Text / Seite | `#6ec85a` | `#0d110a` | 9,14:1 | 61 | ui ✅ |
| positive als Text / Fläche | `#6ec85a` | `#171b14` | 8,37:1 | 60 | ui ✅ |
| on-positive / positive | `#0d110a` | `#6ec85a` | 9,14:1 | 63 | ui ✅ |
| negative als Text / Seite | `#ff968e` | `#0d110a` | 9,08:1 | 61 | ui ✅ |
| negative als Text / Fläche | `#ff968e` | `#171b14` | 8,31:1 | 60 | ui ✅ |
| on-negative / negative | `#0d110a` | `#ff968e` | 9,08:1 | 63 | ui ✅ |
| info als Text / Seite | `#5ec0dc` | `#0d110a` | 9,12:1 | 61 | ui ✅ |
| info als Text / Fläche | `#5ec0dc` | `#171b14` | 8,35:1 | 60 | ui ✅ |
| on-info / info | `#0d110a` | `#5ec0dc` | 9,12:1 | 63 | ui ✅ |
| warning als Text / Seite | `#e6a826` | `#0d110a` | 9,07:1 | 61 | ui ✅ |
| warning als Text / Fläche | `#e6a826` | `#171b14` | 8,31:1 | 60 | ui ✅ |
| on-warning / warning | `#0d110a` | `#e6a826` | 9,07:1 | 62 | ui ✅ |

## Berry

Violet primary with magenta and teal accents.

### Light

| Paarung | Vordergrund | Hintergrund | WCAG | APCA Lc | Stufe |
| --- | --- | --- | --- | --- | --- |
| Text / Seite | `#1e1823` | `#fcf9fe` | 16,63:1 | 101 | text ✅ |
| Text / Fläche | `#1e1823` | `#ffffff` | 17,35:1 | 104 | text ✅ |
| Sekundärtext / Seite | `#7a7082` | `#fcf9fe` | 4,50:1 | 70 | ui ✅ |
| Sekundärtext / Fläche | `#7a7082` | `#ffffff` | 4,70:1 | 73 | ui ✅ |
| Rahmen (Inputs) / Seite | `#978e9e` | `#fcf9fe` | 3,01:1 | 56 | nonText ✅ |
| Rahmen (Inputs) / Fläche | `#978e9e` | `#ffffff` | 3,14:1 | 59 | nonText ✅ |
| primary als Text / Seite | `#845adb` | `#fcf9fe` | 4,50:1 | 69 | ui ✅ |
| primary als Text / Fläche | `#845adb` | `#ffffff` | 4,70:1 | 72 | ui ✅ |
| on-primary / primary | `#ffffff` | `#845adb` | 4,70:1 | 78 | ui ✅ |
| secondary als Text / Seite | `#bf4688` | `#fcf9fe` | 4,52:1 | 69 | ui ✅ |
| secondary als Text / Fläche | `#bf4688` | `#ffffff` | 4,72:1 | 72 | ui ✅ |
| on-secondary / secondary | `#ffffff` | `#bf4688` | 4,72:1 | 77 | ui ✅ |
| accent als Text / Seite | `#00817c` | `#fcf9fe` | 4,54:1 | 69 | ui ✅ |
| accent als Text / Fläche | `#00817c` | `#ffffff` | 4,74:1 | 72 | ui ✅ |
| on-accent / accent | `#ffffff` | `#00817c` | 4,74:1 | 78 | ui ✅ |
| positive als Text / Seite | `#00853c` | `#fcf9fe` | 4,55:1 | 69 | ui ✅ |
| positive als Text / Fläche | `#00853c` | `#ffffff` | 4,75:1 | 72 | ui ✅ |
| on-positive / positive | `#ffffff` | `#00853c` | 4,75:1 | 78 | ui ✅ |
| negative als Text / Seite | `#d83341` | `#fcf9fe` | 4,50:1 | 68 | ui ✅ |
| negative als Text / Fläche | `#d83341` | `#ffffff` | 4,70:1 | 71 | ui ✅ |
| on-negative / negative | `#ffffff` | `#d83341` | 4,70:1 | 77 | ui ✅ |
| info als Text / Seite | `#1978b9` | `#fcf9fe` | 4,54:1 | 69 | ui ✅ |
| info als Text / Fläche | `#1978b9` | `#ffffff` | 4,74:1 | 72 | ui ✅ |
| on-info / info | `#ffffff` | `#1978b9` | 4,74:1 | 78 | ui ✅ |
| warning als Text / Seite | `#9d6900` | `#fcf9fe` | 4,52:1 | 69 | ui ✅ |
| warning als Text / Fläche | `#9d6900` | `#ffffff` | 4,71:1 | 72 | ui ✅ |
| on-warning / warning | `#ffffff` | `#9d6900` | 4,71:1 | 78 | ui ✅ |

### Dark

| Paarung | Vordergrund | Hintergrund | WCAG | APCA Lc | Stufe |
| --- | --- | --- | --- | --- | --- |
| Text / Seite | `#f4f0f8` | `#120d15` | 17,06:1 | 99 | text ✅ |
| Text / Fläche | `#f4f0f8` | `#1c1720` | 15,65:1 | 98 | text ✅ |
| Sekundärtext / Seite | `#b9b0c0` | `#120d15` | 9,17:1 | 61 | ui ✅ |
| Sekundärtext / Fläche | `#b9b0c0` | `#1c1720` | 8,41:1 | 60 | ui ✅ |
| Rahmen (Inputs) / Seite | `#9d94a4` | `#120d15` | 6,59:1 | 46 | nonText ✅ |
| Rahmen (Inputs) / Fläche | `#9d94a4` | `#1c1720` | 6,04:1 | 45 | nonText ✅ |
| primary als Text / Seite | `#bca6ff` | `#120d15` | 9,17:1 | 61 | ui ✅ |
| primary als Text / Fläche | `#bca6ff` | `#1c1720` | 8,41:1 | 60 | ui ✅ |
| on-primary / primary | `#120d15` | `#bca6ff` | 9,17:1 | 63 | ui ✅ |
| secondary als Text / Seite | `#ff8fc6` | `#120d15` | 9,14:1 | 61 | ui ✅ |
| secondary als Text / Fläche | `#ff8fc6` | `#1c1720` | 8,38:1 | 60 | ui ✅ |
| on-secondary / secondary | `#120d15` | `#ff8fc6` | 9,14:1 | 63 | ui ✅ |
| accent als Text / Seite | `#2fc6be` | `#120d15` | 9,09:1 | 61 | ui ✅ |
| accent als Text / Fläche | `#2fc6be` | `#1c1720` | 8,34:1 | 60 | ui ✅ |
| on-accent / accent | `#120d15` | `#2fc6be` | 9,09:1 | 63 | ui ✅ |
| positive als Text / Seite | `#5dc879` | `#120d15` | 9,14:1 | 61 | ui ✅ |
| positive als Text / Fläche | `#5dc879` | `#1c1720` | 8,39:1 | 60 | ui ✅ |
| on-positive / positive | `#120d15` | `#5dc879` | 9,14:1 | 63 | ui ✅ |
| negative als Text / Seite | `#ff9592` | `#120d15` | 9,11:1 | 61 | ui ✅ |
| negative als Text / Fläche | `#ff9592` | `#1c1720` | 8,36:1 | 60 | ui ✅ |
| on-negative / negative | `#120d15` | `#ff9592` | 9,11:1 | 62 | ui ✅ |
| info als Text / Seite | `#64baff` | `#120d15` | 9,15:1 | 61 | ui ✅ |
| info als Text / Fläche | `#64baff` | `#1c1720` | 8,39:1 | 60 | ui ✅ |
| on-info / info | `#120d15` | `#64baff` | 9,15:1 | 63 | ui ✅ |
| warning als Text / Seite | `#eca52c` | `#120d15` | 9,13:1 | 61 | ui ✅ |
| warning als Text / Fläche | `#eca52c` | `#1c1720` | 8,37:1 | 60 | ui ✅ |
| on-warning / warning | `#120d15` | `#eca52c` | 9,13:1 | 63 | ui ✅ |

## Graphite

Near-monochrome slate primary with a single orange accent, for data-dense apps.

### Light

| Paarung | Vordergrund | Hintergrund | WCAG | APCA Lc | Stufe |
| --- | --- | --- | --- | --- | --- |
| Text / Seite | `#161b22` | `#f8fafd` | 16,54:1 | 101 | text ✅ |
| Text / Fläche | `#161b22` | `#ffffff` | 17,30:1 | 104 | text ✅ |
| Sekundärtext / Seite | `#6d7480` | `#f8fafd` | 4,50:1 | 70 | ui ✅ |
| Sekundärtext / Fläche | `#6d7480` | `#ffffff` | 4,71:1 | 73 | ui ✅ |
| Rahmen (Inputs) / Seite | `#8b929b` | `#f8fafd` | 3,01:1 | 55 | nonText ✅ |
| Rahmen (Inputs) / Fläche | `#8b929b` | `#ffffff` | 3,14:1 | 59 | nonText ✅ |
| primary als Text / Seite | `#66748c` | `#f8fafd` | 4,52:1 | 70 | ui ✅ |
| primary als Text / Fläche | `#66748c` | `#ffffff` | 4,73:1 | 73 | ui ✅ |
| on-primary / primary | `#ffffff` | `#66748c` | 4,73:1 | 78 | ui ✅ |
| secondary als Text / Seite | `#4e76a0` | `#f8fafd` | 4,54:1 | 70 | ui ✅ |
| secondary als Text / Fläche | `#4e76a0` | `#ffffff` | 4,75:1 | 73 | ui ✅ |
| on-secondary / secondary | `#ffffff` | `#4e76a0` | 4,75:1 | 78 | ui ✅ |
| accent als Text / Seite | `#bb5600` | `#f8fafd` | 4,52:1 | 69 | ui ✅ |
| accent als Text / Fläche | `#bb5600` | `#ffffff` | 4,73:1 | 72 | ui ✅ |
| on-accent / accent | `#ffffff` | `#bb5600` | 4,73:1 | 78 | ui ✅ |
| positive als Text / Seite | `#188440` | `#f8fafd` | 4,55:1 | 69 | ui ✅ |
| positive als Text / Fläche | `#188440` | `#ffffff` | 4,76:1 | 73 | ui ✅ |
| on-positive / positive | `#ffffff` | `#188440` | 4,76:1 | 78 | ui ✅ |
| negative als Text / Seite | `#d33b3c` | `#f8fafd` | 4,50:1 | 68 | ui ✅ |
| negative als Text / Fläche | `#d33b3c` | `#ffffff` | 4,71:1 | 71 | ui ✅ |
| on-negative / negative | `#ffffff` | `#d33b3c` | 4,71:1 | 77 | ui ✅ |
| info als Text / Seite | `#187ba9` | `#f8fafd` | 4,52:1 | 69 | ui ✅ |
| info als Text / Fläche | `#187ba9` | `#ffffff` | 4,72:1 | 72 | ui ✅ |
| on-info / info | `#ffffff` | `#187ba9` | 4,72:1 | 78 | ui ✅ |
| warning als Text / Seite | `#9d6900` | `#f8fafd` | 4,51:1 | 69 | ui ✅ |
| warning als Text / Fläche | `#9d6900` | `#ffffff` | 4,71:1 | 72 | ui ✅ |
| on-warning / warning | `#ffffff` | `#9d6900` | 4,71:1 | 78 | ui ✅ |

### Dark

| Paarung | Vordergrund | Hintergrund | WCAG | APCA Lc | Stufe |
| --- | --- | --- | --- | --- | --- |
| Text / Seite | `#eff2f7` | `#0c1015` | 17,00:1 | 99 | text ✅ |
| Text / Fläche | `#eff2f7` | `#161a1f` | 15,57:1 | 98 | text ✅ |
| Sekundärtext / Seite | `#adb4be` | `#0c1015` | 9,13:1 | 61 | ui ✅ |
| Sekundärtext / Fläche | `#adb4be` | `#161a1f` | 8,36:1 | 60 | ui ✅ |
| Rahmen (Inputs) / Seite | `#9298a1` | `#0c1015` | 6,57:1 | 46 | nonText ✅ |
| Rahmen (Inputs) / Fläche | `#9298a1` | `#161a1f` | 6,02:1 | 45 | nonText ✅ |
| primary als Text / Seite | `#a5b5ce` | `#0c1015` | 9,18:1 | 61 | ui ✅ |
| primary als Text / Fläche | `#a5b5ce` | `#161a1f` | 8,41:1 | 60 | ui ✅ |
| on-primary / primary | `#0c1015` | `#a5b5ce` | 9,18:1 | 63 | ui ✅ |
| secondary als Text / Seite | `#8cb7e5` | `#0c1015` | 9,10:1 | 61 | ui ✅ |
| secondary als Text / Fläche | `#8cb7e5` | `#161a1f` | 8,34:1 | 60 | ui ✅ |
| on-secondary / secondary | `#0c1015` | `#8cb7e5` | 9,10:1 | 62 | ui ✅ |
| accent als Text / Seite | `#ff995c` | `#0c1015` | 9,05:1 | 61 | ui ✅ |
| accent als Text / Fläche | `#ff995c` | `#161a1f` | 8,29:1 | 60 | ui ✅ |
| on-accent / accent | `#0c1015` | `#ff995c` | 9,05:1 | 62 | ui ✅ |
| positive als Text / Seite | `#65c77d` | `#0c1015` | 9,10:1 | 61 | ui ✅ |
| positive als Text / Fläche | `#65c77d` | `#161a1f` | 8,34:1 | 60 | ui ✅ |
| on-positive / positive | `#0c1015` | `#65c77d` | 9,10:1 | 63 | ui ✅ |
| negative als Text / Seite | `#ff968e` | `#0c1015` | 9,09:1 | 61 | ui ✅ |
| negative als Text / Fläche | `#ff968e` | `#161a1f` | 8,33:1 | 60 | ui ✅ |
| on-negative / negative | `#0c1015` | `#ff968e` | 9,09:1 | 63 | ui ✅ |
| info als Text / Seite | `#64bded` | `#0c1015` | 9,13:1 | 61 | ui ✅ |
| info als Text / Fläche | `#64bded` | `#161a1f` | 8,36:1 | 60 | ui ✅ |
| on-info / info | `#0c1015` | `#64bded` | 9,13:1 | 63 | ui ✅ |
| warning als Text / Seite | `#eca52c` | `#0c1015` | 9,07:1 | 61 | ui ✅ |
| warning als Text / Fläche | `#eca52c` | `#161a1f` | 8,31:1 | 60 | ui ✅ |
| on-warning / warning | `#0c1015` | `#eca52c` | 9,07:1 | 62 | ui ✅ |

## Noir Gold

Black and graphite grays with a single gold (#cca862) brand color.

### Light

| Paarung | Vordergrund | Hintergrund | WCAG | APCA Lc | Stufe |
| --- | --- | --- | --- | --- | --- |
| Text / Seite | `#1c1a16` | `#fbfaf8` | 16,66:1 | 101 | text ✅ |
| Text / Fläche | `#1c1a16` | `#ffffff` | 17,37:1 | 104 | text ✅ |
| Sekundärtext / Seite | `#77736d` | `#fbfaf8` | 4,52:1 | 70 | ui ✅ |
| Sekundärtext / Fläche | `#77736d` | `#ffffff` | 4,71:1 | 73 | ui ✅ |
| Rahmen (Inputs) / Seite | `#94918c` | `#fbfaf8` | 3,01:1 | 56 | nonText ✅ |
| Rahmen (Inputs) / Fläche | `#94918c` | `#ffffff` | 3,14:1 | 58 | nonText ✅ |
| primary als Text / Seite | `#906e26` | `#fbfaf8` | 4,53:1 | 70 | ui ✅ |
| primary als Text / Fläche | `#906e26` | `#ffffff` | 4,73:1 | 73 | ui ✅ |
| on-primary / primary | `#ffffff` | `#906e26` | 4,73:1 | 78 | ui ✅ |
| secondary als Text / Seite | `#7a7366` | `#fbfaf8` | 4,50:1 | 70 | ui ✅ |
| secondary als Text / Fläche | `#7a7366` | `#ffffff` | 4,70:1 | 73 | ui ✅ |
| on-secondary / secondary | `#ffffff` | `#7a7366` | 4,70:1 | 78 | ui ✅ |
| accent als Text / Seite | `#7e734a` | `#fbfaf8` | 4,54:1 | 70 | ui ✅ |
| accent als Text / Fläche | `#7e734a` | `#ffffff` | 4,73:1 | 73 | ui ✅ |
| on-accent / accent | `#ffffff` | `#7e734a` | 4,73:1 | 78 | ui ✅ |
| positive als Text / Seite | `#49804b` | `#fbfaf8` | 4,50:1 | 70 | ui ✅ |
| positive als Text / Fläche | `#49804b` | `#ffffff` | 4,70:1 | 72 | ui ✅ |
| on-positive / positive | `#ffffff` | `#49804b` | 4,70:1 | 78 | ui ✅ |
| negative als Text / Seite | `#c64a47` | `#fbfaf8` | 4,50:1 | 69 | ui ✅ |
| negative als Text / Fläche | `#c64a47` | `#ffffff` | 4,70:1 | 72 | ui ✅ |
| on-negative / negative | `#ffffff` | `#c64a47` | 4,70:1 | 77 | ui ✅ |
| info als Text / Seite | `#3f7a9b` | `#fbfaf8` | 4,51:1 | 70 | ui ✅ |
| info als Text / Fläche | `#3f7a9b` | `#ffffff` | 4,70:1 | 72 | ui ✅ |
| on-info / info | `#ffffff` | `#3f7a9b` | 4,70:1 | 78 | ui ✅ |
| warning als Text / Seite | `#b45c04` | `#fbfaf8` | 4,50:1 | 69 | ui ✅ |
| warning als Text / Fläche | `#b45c04` | `#ffffff` | 4,69:1 | 72 | ui ✅ |
| on-warning / warning | `#ffffff` | `#b45c04` | 4,69:1 | 77 | ui ✅ |

### Dark

| Paarung | Vordergrund | Hintergrund | WCAG | APCA Lc | Stufe |
| --- | --- | --- | --- | --- | --- |
| Text / Seite | `#f3f1ef` | `#110f0c` | 16,98:1 | 98 | text ✅ |
| Text / Fläche | `#f3f1ef` | `#1b1916` | 15,57:1 | 98 | text ✅ |
| Sekundärtext / Seite | `#b6b3ad` | `#110f0c` | 9,15:1 | 61 | ui ✅ |
| Sekundärtext / Fläche | `#b6b3ad` | `#1b1916` | 8,39:1 | 60 | ui ✅ |
| Rahmen (Inputs) / Seite | `#9a9792` | `#110f0c` | 6,57:1 | 46 | nonText ✅ |
| Rahmen (Inputs) / Fläche | `#9a9792` | `#1b1916` | 6,03:1 | 45 | nonText ✅ |
| primary als Text / Seite | `#d2af69` | `#110f0c` | 9,18:1 | 61 | ui ✅ |
| primary als Text / Fläche | `#d2af69` | `#1b1916` | 8,42:1 | 60 | ui ✅ |
| on-primary / primary | `#110f0c` | `#d2af69` | 9,18:1 | 63 | ui ✅ |
| secondary als Text / Seite | `#bab3a4` | `#110f0c` | 9,18:1 | 61 | ui ✅ |
| secondary als Text / Fläche | `#bab3a4` | `#1b1916` | 8,41:1 | 60 | ui ✅ |
| on-secondary / secondary | `#110f0c` | `#bab3a4` | 9,18:1 | 63 | ui ✅ |
| accent als Text / Seite | `#bfb388` | `#110f0c` | 9,13:1 | 61 | ui ✅ |
| accent als Text / Fläche | `#bfb388` | `#1b1916` | 8,37:1 | 60 | ui ✅ |
| on-accent / accent | `#110f0c` | `#bfb388` | 9,13:1 | 62 | ui ✅ |
| positive als Text / Seite | `#87c188` | `#110f0c` | 9,12:1 | 61 | ui ✅ |
| positive als Text / Fläche | `#87c188` | `#1b1916` | 8,36:1 | 60 | ui ✅ |
| on-positive / positive | `#110f0c` | `#87c188` | 9,12:1 | 62 | ui ✅ |
| negative als Text / Seite | `#ff968e` | `#110f0c` | 9,12:1 | 61 | ui ✅ |
| negative als Text / Fläche | `#ff968e` | `#1b1916` | 8,36:1 | 60 | ui ✅ |
| on-negative / negative | `#110f0c` | `#ff968e` | 9,12:1 | 63 | ui ✅ |
| info als Text / Seite | `#7ebbde` | `#110f0c` | 9,16:1 | 61 | ui ✅ |
| info als Text / Fläche | `#7ebbde` | `#1b1916` | 8,39:1 | 60 | ui ✅ |
| on-info / info | `#110f0c` | `#7ebbde` | 9,16:1 | 63 | ui ✅ |
| warning als Text / Seite | `#fa9c57` | `#110f0c` | 9,07:1 | 61 | ui ✅ |
| warning als Text / Fläche | `#fa9c57` | `#1b1916` | 8,32:1 | 60 | ui ✅ |
| on-warning / warning | `#110f0c` | `#fa9c57` | 9,07:1 | 62 | ui ✅ |
