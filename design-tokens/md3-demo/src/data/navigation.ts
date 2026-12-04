// Drawer navigation: top-level entries link to a page; groups expand.
// `layout` names the column layout the target page demonstrates.

export interface NavLink {
  label: string
  icon: string
  to: string
  caption?: string
}

export interface NavGroup {
  label: string
  // short label for the collapsed navigation rail
  railLabel?: string
  icon: string
  children: NavLink[]
}

export type NavEntry = NavLink | NavGroup

export const isGroup = (entry: NavEntry): entry is NavGroup =>
  'children' in entry

export const navigation: NavEntry[] = [
  { label: 'Dashboard', icon: 'space_dashboard', to: '/' },
  {
    label: 'Clients',
    icon: 'point_of_sale',
    to: '/clients',
    caption: '2 Spalten'
  },
  {
    label: 'Konfiguration',
    railLabel: 'Konfig.',
    icon: 'settings',
    children: [
      {
        label: 'POS-Konfiguration',
        icon: 'tune',
        to: '/konfiguration/pos',
        caption: '3 Spalten'
      }
    ]
  },
  {
    label: 'Systemverwaltung',
    railLabel: 'System',
    icon: 'admin_panel_settings',
    children: [
      {
        label: 'Rollen',
        icon: 'badge',
        to: '/system/rollen',
        caption: '1 Spalte'
      }
    ]
  },
  {
    label: 'Design',
    icon: 'palette',
    children: [
      { label: 'Komponenten', icon: 'widgets', to: '/design/komponenten' },
      {
        label: 'Farben & Typografie',
        icon: 'format_color_fill',
        to: '/design/farben'
      }
    ]
  }
]
