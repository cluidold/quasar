# Quasar MD3 Demo

Eine Quasar-App (erzeugt mit `create-quasar` 5.0.40, Vite, Sass, oxlint;
Theme-Logik und die Dashboard-Bausteine in TypeScript) mit allem aus
[`../theming`](../theming/README.md) kombiniert, aufgebaut wie eine
Verwaltungsoberfläche:

- **Dashboard** mit Kennzahlen und Widgets (Ringdiagramme, Balkendiagramm,
  Fortschritt, Ereignisliste); über „Layout bearbeiten“ lassen sich die
  Widgets verschieben und in der Größe ändern, das Layout wird im
  `localStorage` gespeichert („Zurücksetzen“ stellt den Standard her)
- **Dashboard 2:** Widgets, deren Daten vom gewählten Unternehmen abhängen
  (Unternehmen wählen → Clients, Benachrichtigungen, Rollouts,
  Konfigurationsänderungen laden), eigenes gespeichertes Layout je
  Unternehmen, siehe
  [Dashboard mit abhängigen Widgets](#dashboard-mit-abhängigen-widgets-dashboard-2)
- **Navigation links:** eingeklappt als M3 Navigation Rail, ausgeklappt als
  Navigation Drawer, Gruppen als Abschnitte mit Label statt Untermenü
  (Menü-Button oben links, wird gespeichert); beide scrollen
- **Master-Detail:** Kassenliste (1 Spalte) → Detailseite mit Tabs
  Allgemein / History, vor/zurück durch die Liste, Speichern / Zurück;
  bei ungespeicherten Änderungen fragt ein Dialog vor dem Verlassen
  („Möchten Sie die ungespeicherten Änderungen wirklich verwerfen?“)
- **Kassenliste sortieren und filtern** (wie in Excel): Klick auf einen
  Spaltenkopf sortiert nach dieser Spalte, Umschalt + Klick fügt eine
  weitere Sortierebene hinzu (Reihenfolge als Zahl am Kopf); das
  Filter-Symbol öffnet je Spalte ein Menü mit Sortieren, Suche und den
  Werten zum An- und Abwählen (mit Anzahl, abhängig von den anderen
  Filtern). Aktive Sortierung und Filter stehen als Chips über der
  Tabelle; sie bleiben beim Wechsel zur Detailseite erhalten, deren
  vor/zurück der sortierten, gefilterten Liste folgt
- **Kassenliste gruppieren:** „Gruppieren nach“ über der Tabelle (oder
  „Nach dieser Spalte gruppieren“ im Spaltenmenü) gruppiert nach einer oder
  mehreren Spalten, z. B. Filiale › Status; Gruppenzeilen zeigen Anzahl und
  Σ „Belege heute“ und lassen sich auf- und zuklappen (einzeln oder alle)
- **Kassen (Server)** (Clients → Kassen (Server)): dieselbe Liste mit
  server-seitiger Pagination und Ladezustand (Dummy-Backend mit
  Verzögerung, abbrechbare Requests): Sortierung, Spaltenfilter und Suche
  gehen mit jedem Request an den Server, das Filtermenü lädt die Werte
  einer Spalte vom Server; gruppieren wie in der Kassenliste, nur gruppiert
  der Server (Gruppen mit Anzahl / Σ über alle Treffer, eine Seite, die in
  einer Gruppe beginnt, wiederholt deren Kopf als „Fortsetzung“);
  Detailseite `/kassen-server/<id>`
- **Rollen** (System → Rollen): Stift oder Doppelklick öffnet den Editor
  `/system/rollen/<id>`, „Neue Rolle“ `/system/rollen/neu` – aufgebaut
  wie die Kassen-Details: Kopfzeile (zurück, Name, Löschen, vor/zurück
  durch die Liste), Felder zweispaltig über die volle Breite (Name Pflicht
  und eindeutig, Code nur ganze Zahl), Fußzeile mit Abbrechen / OK unten
  an der Seite. „OK“ speichert und führt zurück zur Liste, „Abbrechen“ und
  vor/zurück fragen bei ungespeicherten Änderungen. Löschen (einzeln, die
  Auswahl oder im Editor) fragt per `AppDialog` und löscht nach der
  Bestätigung sofort. Die Änderungen gelten bis zum Neuladen
  (Beispieldaten)
- **Einstellungen** in drei Tabs (der Tab steht in der URL,
  `/einstellungen/allgemein|suche|darstellung`), jeweils mit Live-Vorschau:
  - **Allgemein:** Sprache (schaltet Quasars Sprachpaket um: Tabellen,
    Datumsauswahl, Dialoge), Startseite beim Öffnen der App und Schalter
    für die Navigation: Gruppen als Abschnitte mit Label (neu, Standard)
    oder als aufklappbare Untermenüs (alt)
  - **Suche:** Suchmodus (enthält / beginnt mit / genau), Groß-/Klein-
    schreibung, Akzente ignorieren, Mindestzeichen, durchsuchte Felder,
    Verzögerung, Einträge pro Seite – gilt für die Kassenliste und den
    Kassen-Monitor
  - **Darstellung:** Skalierung, Schriftgröße und `dense` pro
    Komponentengruppe oder für alle („Alle kompakt“)
- **Benutzermenü:** klappt am Avatar aus, mit Name und Rolle, Profil,
  Einstellungen und Logout
- **Skalierung:** Seitenskalierung per Slider (80–150 %, ganze Oberfläche)
  und Schriftgröße Klein / Mittel / Groß wie unter Android (nur Text),
  beides gespeichert
- **Detailseiten mit 1, 2 und 3 Spalten:** die Spalten sind genau so hoch
  wie der sichtbare Bereich, mit Splitter verstellbar (Breite wird
  gespeichert); jede Spalte scrollt ihren Inhalt selbst

- **Material Design 3** für alle Quasar-Komponenten:
  [`quasarmdv3.css`](../theming/md3/README.md)
- **Farbschema-Auswahl:** M3-Baseline plus die 6 Theming-Schemata (Classic,
  Ocean, Forest, Berry, Graphite, Noir Gold) als M3-Farbschemata;
  Standard ist Noir Gold
  ([`quasarmdv3-schemes.css`](../theming/md3/quasarmdv3-schemes.css))
- **Design-Umschalter Material 2 / Material 3** im Theme-Menü: MD2 ist
  Quasars eigenes Design mit dem Custom-Theming
  ([`schemes.css`](../theming/dist/schemes.css),
  [`theme-base.css`](../theming/dist/theme-base.css))
- **Hell / Dunkel / System**, alles gespeichert im Browser

| Dashboard, Noir Gold hell                                     | Dashboard, dunkel, Navigation ausgeklappt                   |
| ------------------------------------------------------------- | ----------------------------------------------------------- |
| ![Dashboard hell](screenshots/dashboard-light.png)            | ![Dashboard dunkel](screenshots/dashboard-dark.png)         |
| **Layout bearbeiten**                                         | **Eigenes Layout** (nach Verschieben / Größe ändern)        |
| ![Layout bearbeiten](screenshots/dashboard-edit.png)          | ![Eigenes Layout](screenshots/dashboard-custom.png)         |
| **Dashboard 2:** Widgets je Unternehmen                       |                                                             |
| ![Dashboard 2](screenshots/dashboard2.png)                    |                                                             |
| **1 Spalte:** Rollen                                          | **2 Spalten:** Clients                                      |
| ![1 Spalte](screenshots/layout-1-roles.png)                   | ![2 Spalten](screenshots/layout-2-clients.png)              |
| **3 Spalten:** POS-Konfiguration                              | **Navigation:** Drawer mit Gruppen-Labels                   |
| ![3 Spalten](screenshots/layout-3-pos-config.png)             | ![Navigation](screenshots/navigation-drawer.png)            |
| **Master-Detail:** Kassenliste                                | **Detail:** Allgemein                                       |
| ![Kassenliste](screenshots/master-list.png)                   | ![Detail Allgemein](screenshots/master-detail-general.png)  |
| **Detail:** History                                           | **Detail:** ungespeicherte Änderungen                       |
| ![Detail History](screenshots/master-detail-history.png)      | ![Verwerfen?](screenshots/unsaved-changes-dialog.png)       |
| **AppDialog:** Bestätigung                                    | **AppDialog:** eigener Inhalt                               |
| ![Bestätigung](screenshots/app-dialog-confirm.png)            | ![Eigener Inhalt](screenshots/app-dialog-content.png)       |
| **Logfiles anfordern** (eigene Dialog-Komponente)             | **Rolle bearbeiten** (Editor)                               |
| ![Logfiles anfordern](screenshots/logfile-request-dialog.png) | ![Rolle bearbeiten](screenshots/role-detail.png)            |
| **Rolle löschen** (`confirm`, destruktiv)                     |                                                             |
| ![Rolle löschen](screenshots/role-delete-dialog.png)          |                                                             |
| **Kassenliste:** nach 2 Spalten sortiert, 2 Filter            | **Kassenliste:** Filtermenü einer Spalte                    |
| ![Sortiert und gefiltert](screenshots/table-sort-filter.png)  | ![Filtermenü](screenshots/table-filter-menu.png)            |
| **Kassenliste:** gruppiert nach Filiale › Status              | **Kassen (Server):** gruppiert, Seite 3 mit „Fortsetzung“   |
| ![Gruppiert](screenshots/table-grouping.png)                  | ![Server gruppiert](screenshots/table-server-grouping.png)  |
| **Kassen (Server):** Suche, 2 Sortierebenen, Filter           | **Kassen (Server):** Werte werden vom Server geladen        |
| ![Server-Liste](screenshots/table-server.png)                 | ![Werte laden](screenshots/table-server-values-loading.png) |
| **Einstellungen:** Allgemein (English, Startseite Rollen)     | **Einstellungen:** Suche                                    |
| ![Allgemein](screenshots/settings-general.png)                | ![Suche](screenshots/settings-search.png)                   |
| **Einstellungen:** Darstellung                                | **Darstellung:** Alle kompakt                               |
| ![Einstellungen](screenshots/settings-default.png)            | ![Alle kompakt](screenshots/settings-dense-all.png)         |
| **Alle kompakt:** Rollen                                      | **Skalierung:** 125 %, Schrift groß                         |
| ![Rollen kompakt](screenshots/dense-roles.png)                | ![Skalierung 125 %](screenshots/settings-scale.png)         |
| **Skalierung:** 80 %, Schrift klein                           | **Benutzermenü** (dunkel)                                   |
| ![Skalierung 80 %](screenshots/dashboard-scale-80.png)        | ![Benutzermenü](screenshots/account-menu.png)               |
| **Material 2:** 3 Spalten                                     | **Handy**                                                   |
| ![MD2 3 Spalten](screenshots/md2-layout-3-pos-config.png)     | ![Handy](screenshots/mobile-dashboard.png)                  |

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

| Datei                                                                       | Aufgabe                                                                                                                                                                                                                                   |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/css/quasar.variables.scss`                                             | importiert die Brücke `../theming/dist/quasar.variables.scss`: Quasars Sass-Variablen werden zu CSS-Variablen                                                                                                                             |
| `src/css/app.scss`                                                          | nur App-Stile, **kein** Design-Import (das Design wird zur Laufzeit eingehängt, siehe unten)                                                                                                                                              |
| `src/css/design-md3.css`                                                    | MD3: `quasarmdv3.css` + `quasarmdv3-schemes.css`                                                                                                                                                                                          |
| `src/css/design-md2.css`                                                    | MD2: `theming/dist/schemes.css` + `theme-base.css` + `md2-compat.css`                                                                                                                                                                     |
| `src/css/md2-compat.css`                                                    | bildet die MD3-Hilfsklassen der Demo (`bg-primary-container`, `md3-tonal`, `text-title-large` …) auf MD2 ab                                                                                                                               |
| `src/composables/useTheme.ts`                                               | Zustand für Design, Schema und Modus: hängt beide Designs als `<style data-design>` ein und schaltet per `media` um, setzt `<html data-design/data-scheme>` und `Dark.set()`, speichert in `localStorage`                                 |
| `src/boot/theme.ts`                                                         | wendet die gespeicherte Auswahl vor dem ersten Rendern an                                                                                                                                                                                 |
| `src/components/ThemePicker.vue`                                            | Menü in der Toolbar: Design (Material 2 / 3), Schema mit Farbmustern, Hell / Dunkel / System                                                                                                                                              |
| `src/data/navigation.ts`                                                    | Menüstruktur (Einträge und Gruppen) für Rail und Drawer                                                                                                                                                                                   |
| `src/data/demo.ts`                                                          | erfundene Beispieldaten (Kassen, Ereignisse, Rollen, Konfiguration)                                                                                                                                                                       |
| `src/layouts/MainLayout.vue`                                                | Kopfleiste mit Seitentitel, Navigation (Rail / Drawer), Fußzeile                                                                                                                                                                          |
| `src/components/AppNavigation.vue`                                          | Navigation Rail (eingeklappt) und Drawer (ausgeklappt): Gruppen als Abschnitt mit Label, die Einträge darunter direkt anklickbar; ein Klick auf eine Gruppe in der Rail klappt aus und scrollt zu ihr                                     |
| `src/components/AccountMenu.vue`                                            | Avatar in der Kopfleiste mit ausklappendem Benutzermenü (Name, Rolle, Profil, Einstellungen, Logout)                                                                                                                                      |
| `src/components/FullHeightPage.vue`                                         | `q-page`, die genau den sichtbaren Bereich zwischen Kopf- und Fußzeile füllt                                                                                                                                                              |
| `src/components/PaneSplitter.vue`                                           | `q-splitter` mit M3-Ziehgriff, merkt sich die Position                                                                                                                                                                                    |
| `src/components/DetailPane.vue`                                             | eine Spalte: Titel, Aktionen, Toolbar fix, Inhalt scrollt                                                                                                                                                                                 |
| `src/components/DashboardWidget.vue`, `DonutChart.vue`, `BarChart.vue`      | Widget-Karte und Diagramme (SVG, ohne Chart-Bibliothek, mit Tooltip und Legende)                                                                                                                                                          |
| `src/pages/DashboardPage.vue`                                               | Dashboard: Raster mit 12 Spalten ([`grid-layout-plus`](https://github.com/qmhc/grid-layout-plus)), Bearbeiten-Modus; unter 1024 px untereinander in Layout-Reihenfolge                                                                    |
| `src/components/DashboardWidgetContent.vue`                                 | Inhalt jedes Widgets nach ID                                                                                                                                                                                                              |
| `src/composables/useDashboardLayout.ts`                                     | Positionen und Größen der Widgets, Speichern in `localStorage`, Standardlayout; `createDashboardLayout()` für weitere Dashboards, `useSwitchableDashboardLayout()` für ein Layout je Unternehmen                                          |
| `src/pages/Dashboard2Page.vue`                                              | Dashboard 2: gleiches Raster, Widgets aus `components/dashboard2/widgets.ts`, Daten über `provideDashboardData()`                                                                                                                         |
| `src/components/dashboard2/*.vue`, `widgets.ts`                             | je Widget eine Komponente; `widgets.ts` ordnet ID → Komponente und Standardplatz zu, `layoutKey()` ist der Speicherschlüssel je Unternehmen                                                                                               |
| `src/composables/useDashboardData.ts`                                       | Unternehmensauswahl und die Daten des Unternehmens (laden, veraltete Antworten verwerfen, Fehler je Quelle), per `provide`/`inject` für alle Widgets                                                                                      |
| `src/data/dashboardApi.ts`                                                  | erfundene API für Dashboard 2 (Unternehmen, Statistik, Dashboard-Info) mit Verzögerung; zwei Testfirmen zeigen leere Daten und einen Fehler                                                                                               |
| `src/composables/useScale.ts`, `src/boot/scale.ts`                          | Seitenskalierung (`zoom`) und Schriftgröße, gespeichert in `localStorage`; `viewportHeight` / `minHeightPage` für Seitenhöhen                                                                                                             |
| `src/pages/SettingsPage.vue`, `src/components/settings/*.vue`               | Einstellungen: Tabs (in der URL) mit je einer Komponente pro Thema                                                                                                                                                                        |
| `src/composables/useGeneralSettings.ts`, `src/boot/settings.ts`             | Sprache (Quasar-Sprachpaket, `<html lang>`), Startseite (beim App-Start per `router.beforeEach`) und Navigationsstil (`sections` / `submenus`)                                                                                            |
| `src/composables/useSearchSettings.ts`                                      | Sucheinstellungen und `matchClient()` / `useClientSearch()` für die Kassenlisten                                                                                                                                                          |
| `src/composables/useTableView.ts`                                           | Sortieren nach mehreren Spalten, Excel-ähnliche Werte-Filter und Gruppieren nach Spalten (`createTableView()`, `isGroupRow()`)                                                                                                            |
| `src/components/TableHeaderCell.vue`, `src/components/TableViewSummary.vue` | Spaltenkopf mit Sortierung und Filtermenü (Slot `header-cell`) und die Leiste mit den aktiven Sortierungen / Filtern als Chips                                                                                                            |
| `src/composables/useClientListView.ts`                                      | Spalten, Sortierung und Filter der Kassenliste (bleiben beim Wechsel zur Detailseite erhalten)                                                                                                                                            |
| `src/data/clientApi.ts`                                                     | Dummy-Backend der Server-Liste: `fetchClientsPaged()` (Seite, Sortierung, Filter, Suche) und `fetchClientColumnValues()` (Werte einer Spalte), mit Verzögerung und `AbortSignal`                                                          |
| `src/composables/useServerClients.ts`, `src/pages/ClientServerListPage.vue` | Server-Liste wie ein `useClients()` einer App: Pagination mit `rowsNumber`, `@request`, Ladezustand, Abbruch des vorigen Requests, Neuladen ab Seite 1 bei Sortierung / Filter / Suche                                                    |
| `src/components/TableGroupSelect.vue`, `src/components/ClientTableRow.vue`  | „Gruppieren nach“ mit Alle auf- / zuklappen, und eine Zeile einer gruppierten Kassentabelle (Gruppenzeile oder Kasse) für den `#body`-Slot – in beiden Kassenlisten                                                                       |
| `src/components/AppDialog.vue`, `src/composables/useAppDialog.ts`           | Dialog der App (Titel, Inhalt, Aktionen) und `open()` / `confirm()` / `alert()` für den Aufruf aus dem Code                                                                                                                               |
| `src/components/LogfileRequestDialog.vue`                                   | Beispiel für einen eigenen Dialog mit Eingaben auf Basis von `AppDialog` (Dateiname-Filter, Datum); gibt die Werte per `@request` zurück                                                                                                  |
| `src/composables/useRoles.ts`                                               | Rollen für Liste und Detailseite (Kopie der Beispieldaten im Speicher), `saveRole()` und `removeRoles()` (fragt per `AppDialog`, löscht nach Bestätigung)                                                                                 |
| `src/pages/RoleDetailPage.vue`                                              | Editor einer Rolle (`/system/rollen/<id>`, neu: `/system/rollen/neu`) wie die Kassen-Details: Kopfzeile mit Löschen und vor/zurück, Felder zweispaltig mit Prüfung, Fußzeile Abbrechen / OK unten, Abfrage bei ungespeicherten Änderungen |
| `src/composables/useUnsavedChanges.ts`                                      | fragt vor dem Verwerfen ungespeicherter Änderungen: Dialog beim Verlassen der Seite und beim Wechsel des Datensatzes, Browser-Warnung beim Schließen des Tabs                                                                             |
| `src/pages/RolesPage.vue`                                                   | 1 Spalte: Tabelle füllt die Seite, nur der Tabellenkörper scrollt, Kopfzeile bleibt stehen                                                                                                                                                |
| `src/pages/ClientsPage.vue`                                                 | 2 Spalten: Liste mit Suche und Filter-Chips, Details mit Tabs                                                                                                                                                                             |
| `src/pages/PosConfigPage.vue`                                               | 3 Spalten: zwei Bäume und eine Wertetabelle, zwei verschachtelte Splitter                                                                                                                                                                 |
| `src/pages/IndexPage.vue`                                                   | (Design → Komponenten) Komponenten im M3-Stil: Buttons, Felder, Auswahl, Karten, Chips, Tabs, Liste, Dialog, Snackbar, Menü, Tooltip                                                                                                      |
| `src/pages/ColorsPage.vue`                                                  | alle Farbrollen des aktiven Designs mit den aktuellen Werten und die Typografie-Rollen                                                                                                                                                    |
| `quasar.config.js`                                                          | Boot-Datei `theme`, `dark: 'auto'`, Plugins Dialog und Notify                                                                                                                                                                             |

Beide Designs werden mit `?inline` als CSS-Text gebündelt und nach Quasars CSS
als `<style>` eingefügt; nur das gewählte ist aktiv (`media="all"`, das andere
`media="not all"`). Das Umschalten wirkt sofort, die Selektoren behalten ihre
Spezifität. Die M3-Baseline gibt es nur in MD3; in MD2 gilt dann Quasar Classic.

**Standard-Farbschema:** `DEFAULT_SCHEME` in `useTheme.ts` (Demo: `'gold'`)
gilt beim ersten Besuch; ein vom Benutzer gewähltes Schema wird gespeichert
und hat danach Vorrang. Nicht verwechseln mit `BASE_SCHEME`: das sind die
Farben, die in der CSS-Datei selbst stehen (MD3 Baseline, MD2 Classic) und
ohne `data-scheme`-Attribut gelten.

**Nur ein festes Design** statt Umschalter: in `app.scss`
`@import './design-md3.css';` (oder `design-md2.css`) eintragen und in
`useTheme.ts` die `?inline`-Importe samt `applyDesign()` entfernen.

Die CSS-Dateien werden aus `../theming` importiert, damit die Demo immer den
aktuellen Stand zeigt. Für eine eigenständige App kopierst du
`quasar.variables.scss`, `quasarmdv3.css`, `quasarmdv3-schemes.css` und
`quasarmdv3-schemes.json` nach `src/css/` und passt die Importpfade an.

## Dashboard mit abhängigen Widgets (Dashboard 2)

Im Raster werden die Widgets in einer Schleife über das Layout gerendert
(`v-for` über `GridItem`). Es gibt daher keine Stelle mehr, an der man ein
Event des einen Widgets (`@dashboard-info-loaded` am Unternehmen-Widget) mit
einer Prop des anderen (`:chart-data` am Clients-Widget) verdrahtet. Der
Datenfluss wandert deshalb aus den Widgets in ein Composable, das die Seite
bereitstellt und jedes Widget selbst abholt:

```
Dashboard2Page ── provideDashboardData()   lädt Unternehmen, dann je Unternehmen
 │                                          Dashboard-Info + Statistik
 ├─ CompaniesWidget       selectCompany(), reload(), stats
 ├─ ClientsWidget         info.clients,  dataLoading
 ├─ EventsWidget          info.events,   dataLoading
 ├─ RolloutsWidget        info.rollouts
 └─ ConfigEntriesWidget   info.configEntries
```

**Seite:** stellt die Daten bereit und rendert die Widgets nach ID, ohne
Props:

```vue
<GridItem v-for="item in layout" :key="item.i" v-bind="item">
  <component :is="WIDGETS[item.i]?.component" />
</GridItem>
```

```ts
const { selectedCompany, reload } = provideDashboardData()
// ein Layout je Unternehmen
const { layout, reset, custom } = useSwitchableDashboardLayout(
  () => (selectedCompany.value ? layoutKey(selectedCompany.value.id) : null),
  DEFAULT_LAYOUT
)
```

**Widget, das die Auswahl ändert** (Unternehmen):

```ts
const { companies, selectedCompany, stats, selectCompany, reload } =
  useDashboardData()
```

```vue
<q-select
  :model-value="selectedCompany"
  :options="companies"
  option-label="displayName"
  @update:model-value="selectCompany"
/>
```

**Widget, das nur anzeigt** (Clients, Events, …):

```ts
const { info, dataLoading } = useDashboardData()
const segments = computed(() => /* aus info.value?.clients */)
```

**Layout je Unternehmen:** Jedes Unternehmen hat sein eigenes Layout
(`localStorage`-Schlüssel `md3-demo:dashboard2-layout:<id>`). Beim
Wechsel des Unternehmens lädt das Raster dessen Layout, ohne gespeichertes
Layout das Standardlayout. Gespeichert wird erst, wenn das Layout wirklich
geändert wird; reines Anschauen legt keine Kopie an. „Zurücksetzen“
löscht das Layout des aktuellen Unternehmens wieder. Solange noch kein
Unternehmen gewählt ist, zeigt das Raster den Standard und lässt sich nicht
bearbeiten. In einer echten App gehört das Layout eher auf den Server
(pro Benutzer und Unternehmen); dafür `load`/`save` in
`useSwitchableDashboardLayout()` durch API-Aufrufe ersetzen.

**Neues Widget:** Komponente anlegen und in `widgets.ts` eintragen (ID,
Komponente, Standardplatz). Seite und gespeicherte Layouts übernehmen es
automatisch; ein gespeichertes Layout behält die alten Plätze, das neue
Widget kommt an seinen Standardplatz. Braucht es neue Daten, kommt das
Feld in `DashboardInfo` bzw. ein weiterer Aufruf in `loadCompanyData()`.

Was vorher im Unternehmen-Widget stand, steht jetzt in
`useDashboardData.ts`:

- Laden der Unternehmen beim Öffnen der Seite (nicht mehr im Widget: das
  Laden hängt so nicht davon ab, wo oder ob das Widget im Layout steht)
- Auswahl wiederherstellen (gespeicherte ID, sonst das einzige bzw. erste
  Unternehmen)
- Dashboard-Info und Statistik mit `Promise.allSettled`: fällt eine
  Quelle aus, zeigt die andere trotzdem ihre Daten
- Request-Zähler: nur die Antwort der zuletzt gewählten Firma kommt an,
  auch wenn eine ältere später zurückkommt
- `dataLoading` beginnt mit `true`, damit die Widgets bis zur ersten
  Antwort einen Spinner zeigen und nicht „Keine Daten vorhanden“

Das Raster selbst (Bearbeiten, Speichern, Zurücksetzen, untereinander auf
schmalen Bildschirmen) ist dasselbe wie beim ersten Dashboard. Für ein
Dashboard mit nur einem festen Layout reicht
`createDashboardLayout('mein-schluessel', standard)`.

## Sortieren und Filtern in eigenen Tabellen

QTable sortiert nur nach einer Spalte und kennt keine Spaltenfilter.
`createTableView()` (`src/composables/useTableView.ts`) übernimmt beides
und gibt QTable die fertigen Zeilen; QTable blättert nur noch.

```ts
// außerhalb der Komponente: Sortierung und Filter bleiben beim
// Seitenwechsel erhalten
export const view = createTableView<Client>({
  columns, // sortable: true = sortierbar; format / sort werden genutzt
  rows: () => clients,
  filterable: ['status', 'store', 'version']
})
```

```vue
<TableViewSummary :view="view" />
<q-table :rows="view.rows.value" :columns="view.columns" row-key="id">
  <template #header-cell="props">
    <TableHeaderCell :cell="props" :view="view" />
  </template>
</q-table>
```

- Filterwerte sind die angezeigten Werte (nach `format`), leere Zellen
  erscheinen als „(Leer)“.
- Sortiert wird nach dem Rohwert: Zahlen numerisch, Texte natürlich
  („Kasse 2“ vor „Kasse 10“), mit eigener `sort`-Funktion der Spalte, wenn
  vorhanden (z. B. Status in der Reihenfolge Online, Warnung, Offline).
- `view.sortBy` und `view.filters` sind Refs: zum Speichern (z. B. im
  `localStorage`) oder um sie an ein Backend zu schicken, wenn sortiert
  und gefiltert auf dem Server werden soll.

### Mit server-seitiger Pagination

Bei Tabellen mit `@request` und `rowsNumber` sortiert und filtert der
Server. Statt `createTableView()` hält dann `createTableViewState()` nur
den Zustand; das Beispiel ist „Kassen (Server)“
(`useServerClients.ts`, `ClientServerListPage.vue`, Dummy-Server
`src/data/clientApi.ts`):

```ts
const view = createTableViewState<ClientResponse>({
  columns, // sortable: true = sortierbar
  filterable: ['status', 'store', 'version'],
  // Werte einer Spalte für das Filtermenü, vom Server (Promise)
  values: (name, otherFilters) =>
    api.getClientColumnValues(name, {
      filters: otherFilters,
      search: searchQuery.value
    })
})

// Sortierung / Filter mit jedem Request mitschicken
const result = await api.getClientsPaged({
  page,
  rowsPerPage,
  search,
  sortBy: view.sortBy.value, // [{ name: 'store', descending: false }, …]
  filters: view.filters.value // { status: ['Warnung', 'Offline'], … }
})

// andere Sortierung / Filter: zurück auf Seite 1 und neu laden
watch(
  [view.sortBy, view.filters],
  () => {
    if (pagination.value.page !== 1) pagination.value.page = 1
    else void loadClientsPaged()
  },
  { deep: true }
)
```

```vue
<q-table
  v-model:pagination="pagination"
  :rows="entities"
  :loading="isLoading"
  :columns="view.columns"
  @request="onRequest"
>
  <template #header-cell="props">
    <TableHeaderCell :cell="props" :view="view" />
  </template>
</q-table>
```

- `view.columns` schaltet QTables eigene Sortierung ab; `@request` meldet
  dann nur noch Seite und Zeilen pro Seite. `pagination.sortBy` /
  `descending` werden nicht mehr gebraucht – zum Speichern des Zustands
  (z. B. `usePaginationState`) `view.sortBy` und `view.filters` mit
  ablegen.
- Das Filtermenü zeigt beim Öffnen „Werte werden geladen …“; nur die
  zuletzt angefragten Werte werden übernommen.
- Die Werte einer Spalte sollte der Server unter Berücksichtigung der
  Suche und der Filter der anderen Spalten liefern (wie Excel).

### Gruppieren

`createTableView()` gruppiert auch: `groupable` nennt die Spalten, nach
denen gruppiert werden darf, `view.grouping.groupBy` (Ref, äußerste Spalte
zuerst) die aktive Gruppierung. Das Spaltenmenü von `TableHeaderCell` zeigt
dann „Nach dieser Spalte gruppieren“.

```ts
export const view = createTableView<Client>({
  columns,
  rows: () => clients,
  groupable: ['status', 'store', 'version'],
  groupSums: ['receiptsToday'] // Summe je Gruppe
})
view.grouping.groupBy.value = ['store', 'status'] // Filiale › Status
```

`view.grouping.group(rows)` macht aus den (sortierten) Zeilen eine flache
Liste aus Gruppenzeilen (`isGroupRow()`: `key`, `level`, `column`,
`label`, `count`, `sums`, `rows`) und Datenzeilen; zugeklappte Gruppen fehlen darin. Die
Seite zeigt sie mit einem `#body`-Slot (`ClientListPage.vue`):

```vue
<q-table
  :rows="grouped ? view.grouping.group(rows) : rows"
  :row-key="r => (isGroupRow(r) ? r.key : r.id)"
  …
>
  <template v-if="grouped" #body="props">
    <q-tr v-if="isGroupRow(props.row)" :key="props.key" @click="view.grouping.toggleCollapsed(props.row.key)">
      <q-td :colspan="props.cols.length">{{ props.row.label }} ({{ props.row.count }})</q-td>
    </q-tr>
    <q-tr v-else :key="props.key" :props="props">…</q-tr>
  </template>
</q-table>
```

- `:key="props.key"` an beiden `q-tr` ist nötig: Vue gibt `v-if` / `v-else`
  sonst allen Zeilen denselben Schlüssel und vertauscht beim Aktualisieren
  die Zeilen.
- `view.rows` ist nach den Gruppierungsspalten vorsortiert (in deren
  Sortierrichtung, falls sortiert), danach nach den übrigen
  Sortierebenen – auch vor/zurück auf der Detailseite folgt den Gruppen.
- `sums` enthält die Summen der `groupSums`-Spalten; anderes rechnet die
  Seite aus `row.rows`. Die Demo zeigt die Zeilen mit `ClientTableRow`
  und die Auswahl mit `<TableGroupSelect :view="view" />`.
- Gruppiert zeigt die Liste alle Zeilen (keine Seiten), damit keine Gruppe
  auf zwei Seiten zerfällt; ohne Gruppierung gilt wieder die vorige
  Seitengröße.
- Zugeklappt ist „alle auf (bzw. mit `allCollapsed` alle zu) außer
  `toggled`“ – so geht „Alle zuklappen“ auch, wenn die Seite nicht alle
  Gruppen kennt (Server).

#### Gruppieren mit server-seitiger Pagination

Bei `createTableViewState()` hält die View nur `groupBy` und die
zugeklappten Gruppen; die Seite schickt sie mit und lädt bei Änderungen neu
(`useServerClients.ts`):

```ts
fetchClientsPaged({
  …,
  groupBy: view.grouping.groupBy.value, // z. B. ['store', 'status']
  collapsed: {
    all: view.grouping.allCollapsed.value,
    toggled: view.grouping.toggled.value
  }
})
```

Der Server (`clientApi.ts`) sortiert zuerst nach den Gruppierungsspalten
(`groupedSortOrder()`), baut mit `groupRows()` die flache Liste aus
Gruppenköpfen und Kassen und blättert in dieser Liste:

- `rowsNumber` zählt Gruppenköpfe und sichtbare Kassen; die Antwort nennt
  zusätzlich die Zahl der Kassen und Gruppen (Titel, „… · 36 Kassen in 9
  Gruppen“).
- Anzahl und Summen eines Gruppenkopfs gelten für alle Treffer der Gruppe,
  nicht nur für die geladene Seite; die Zeilen der Gruppe schickt der
  Server nicht mit.
- Beginnt eine Seite mitten in einer Gruppe, stehen deren Köpfe
  (`continued: true`, „Fortsetzung“) oben – die Seite hat dann ein paar
  Zeilen mehr als „Zeilen pro Seite“.
- Neue Gruppierung → Seite 1; Gruppe auf- / zuklappen → aktuelle Seite
  neu laden (ist sie danach leer, die letzte Seite).
- Ob die Tabelle gruppiert darstellt, richtet sich nach den geladenen
  Zeilen (`entities.some(isGroupRow)`), nicht nach `groupBy` – bis der
  Server antwortet, steht noch die vorige Seite da.

## Spaltenlayout in eigenen Seiten

```vue
<FullHeightPage>
  <PaneSplitter storage-key="meine-seite" :initial="30">
    <template #before>
      <DetailPane title="Liste">…</DetailPane>
    </template>
    <template #after>
      <DetailPane title="Details">…</DetailPane>
    </template>
  </PaneSplitter>
</FullHeightPage>
```

Für 3 Spalten steckt im `#after`-Slot ein zweiter `PaneSplitter`. Eine
Tabelle, die die ganze Spalte füllen und nur im Körper scrollen soll, bekommt
die Klasse `sticky-header-table` und eine `body-class` am `DetailPane` mit
`display: flex; overflow: hidden` (siehe `RolesPage.vue`).

## Kompakte Darstellung (dense) in einer eigenen App

`useDensity.ts` und `boot/density.ts` übernehmen, `'density'` in
`quasar.config.js` unter `boot` eintragen und in `App.vue`
`<router-view :key="densityVersion" />` setzen. Danach folgt jede Komponente
ohne eigenes `dense` der Einstellung; `dense` bzw. `:dense="false"` im
Template hat weiterhin Vorrang. Betroffen sind auch Quasar-interne
Bausteine ohne festes `dense`, z. B. die Blätter-Buttons der Tabelle.

## Dialoge (AppDialog)

Alle Dialoge der Demo nutzen `src/components/AppDialog.vue`: Titel, Inhalt
und Aktionen im M3-Stil (28px-Ecken, Titel _headline-small_). Die sichere
Wahl ist ein Outline-Button, die Hauptaktion ein gefüllter Button,
destruktive Aktionen in der Fehlerfarbe.

Aus dem Code mit `useAppDialog()` (Promise statt Callbacks):

```ts
const { confirm, alert, open } = useAppDialog()

if (
  await confirm({
    title: 'Kasse löschen?',
    message: 'Das kann nicht rückgängig gemacht werden.',
    confirmLabel: 'Löschen',
    destructive: true
  })
) {
  /* löschen */
}

await alert({ title: 'Export fertig', message: '36 Kassen exportiert.' })

const format = await open<'csv' | 'pdf'>({
  title: 'Export',
  message: 'In welchem Format?',
  actions: [
    { label: 'Abbrechen', variant: 'outline' }, // ohne value = abbrechen → undefined
    { label: 'CSV', value: 'csv', variant: 'outline' },
    { label: 'PDF', value: 'pdf', variant: 'filled', autofocus: true }
  ]
})
```

Im Template mit eigenem Inhalt (Slot) und `v-model`:

```vue
<AppDialog
  v-model="show"
  title="Kasse umbenennen"
  :actions="[
    { label: 'Abbrechen', variant: 'outline' },
    { label: 'Speichern', value: 'save', variant: 'filled', disable: !name }
  ]"
  @ok="save"
>
  <q-input v-model="name" outlined label="Name der Kasse" autofocus />
</AppDialog>
```

| Prop         | Bedeutung                                                                                                                  |
| ------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `title`      | Überschrift                                                                                                                |
| `message`    | Text (Zeilenumbrüche bleiben); eigenes Markup über den Standard-Slot                                                       |
| `icon`       | M3-Icon über dem Titel, Titel dann zentriert                                                                               |
| `actions`    | Buttons: `label`, `value` (ohne = Abbrechen), `variant` `filled`/`outline`/`text`, `color`, `icon`, `autofocus`, `disable` |
| `persistent` | kein Schließen mit Esc oder Klick daneben                                                                                  |
| `width`      | Breite als CSS-Wert, z. B. `'90vw'` oder `'800px'`, nie breiter als das Fenster (Standard 560px)                           |

Slot `actions` ersetzt die Buttons ganz und bekommt `{ ok, cancel }`.

**Eigene Dialog-Komponente mit Eingaben:** `LogfileRequestDialog.vue` zeigt
das Muster: Felder im Standard-Slot, ein `computed` mit den Eingaben als
`value` der Hauptaktion, `@ok` gibt es per eigenem Event (`request`) an den
Aufrufer weiter; beim Öffnen werden die Felder geleert.

```vue
<q-btn label="Logfiles anfordern" @click="logfileDialog = true" />
<LogfileRequestDialog v-model="logfileDialog" @request="requestLogfiles" />
```

```ts
function requestLogfiles(value: LogfileRequest) {
  // value.fileFilter: string | null, value.dateFrom: 'TT.MM.JJJJ' | null
}
```

Löschen der Rollen (`removeRoles()` in `useRoles.ts`) ist ein `confirm()`;
nach der Bestätigung wird sofort gelöscht:

```ts
const { confirm } = useAppDialog()

async function deleteRoles(targets: Role[]) {
  const ok = await confirm({
    title: 'Rolle löschen?',
    message: `Die Rolle „${targets[0].name}“ wird gelöscht. …`,
    icon: 'delete',
    confirmLabel: 'Löschen',
    destructive: true
  })
  if (!ok) return
  // … löschen
}
```

**Hinweis zu `$q.dialog({ ok: { … }, cancel: { … } })`:** bei QBtn gewinnt
`flat` immer vor `outline` (`flat` wird zuerst geprüft); für einen
Outline-Button also nur `outline: true` setzen, ohne `flat`.

## Ungespeicherte Änderungen in einer eigenen App

`useUnsavedChanges.ts` übernehmen und in der Seite mit dem Formular
aufrufen:

```ts
const dirty = computed(() => /* Formular geändert? */)
useUnsavedChanges(dirty)
```

Das Composable meldet sich mit `onBeforeRouteLeave` (Seite verlassen) und
`onBeforeRouteUpdate` (anderer Datensatz auf derselben Seite, z. B. vor/zurück)
beim Router an. Es muss deshalb in der Seitenkomponente der Route aufgerufen
werden, nicht in einer Unterkomponente. Beim Schließen oder Neuladen des Tabs
zeigt der Browser seine eigene Warnung; deren Text lässt sich nicht ändern.

## Skalierung in einer eigenen App

`useScale.ts` und `boot/scale.ts` übernehmen, `'scale'` in
`quasar.config.js` unter `boot` eintragen und die Regeln für `.q-layout` und
`body` aus `css/app.scss` kopieren.

- **Seitenskalierung** setzt CSS `zoom` auf `<html>`. Quasar misst die
  Fensterhöhe ungezoomt: Seiten mit voller Höhe nehmen deshalb
  `viewportHeight` statt des `height`-Arguments der `style-fn` (siehe
  `FullHeightPage.vue`), andere Seiten `:style-fn="minHeightPage"`. Ein
  `GridLayout` braucht `:transform-scale="pageScale"`, sonst stimmt
  Ziehen/Größe ändern nicht.
- **Schriftgröße** ändert die Schriftgröße von `<html>`. Die MD3-Typografie
  und Quasars Textklassen sind in `rem` und wachsen mit; feste Maße
  (Feldhöhen, Symbole, Abstände) bleiben gleich.

## Eigenes Schema

- **Neues Schema:** in `../theming/schemes.config.mjs` eintragen, dann
  `node design-tokens/theming/md3/schemes.mjs` ausführen. Es erscheint
  automatisch in der Auswahl.
- **Eigene Markenfarben ohne Auswahl:** den Farbblock in `quasarmdv3.css`
  durch einen Export aus Material Theme Builder ersetzen, siehe
  [`../theming/md3/README.md`](../theming/md3/README.md).
