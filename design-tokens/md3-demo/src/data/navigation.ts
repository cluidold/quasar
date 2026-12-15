// Drawer navigation: top-level entries link to a page; groups expand.
// `layout` names the column layout the target page demonstrates.

export interface NavLink {
  label: string
  // short label for the collapsed navigation rail
  railLabel?: string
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

// a link is also active on its sub pages (/kassen → /kassen/AT-0100)
export const isLinkActive = (link: NavLink, path: string) =>
  link.to === '/'
    ? path === '/'
    : path === link.to || path.startsWith(`${link.to}/`)

export const navigation: NavEntry[] = [
  { label: 'Dashboard', icon: 'space_dashboard', to: '/' },
  {
    label: 'Dashboard 2',
    railLabel: 'Dash 2',
    icon: 'dashboard',
    to: '/dashboard2',
    caption: 'Widgets je Unternehmen'
  },
  {
    label: 'Clients',
    icon: 'point_of_sale',
    children: [
      {
        label: 'Kassen',
        icon: 'list_alt',
        to: '/kassen',
        caption: 'Master-Detail'
      },
      {
        label: 'Kassen (Server)',
        icon: 'cloud_sync',
        to: '/kassen-server',
        caption: 'Server-Pagination, Sortierung, Filter'
      },
      {
        label: 'Kassen-Monitor',
        icon: 'vertical_split',
        to: '/clients',
        caption: '2 Spalten'
      }
    ]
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
    label: 'Einstellungen',
    railLabel: 'Optionen',
    icon: 'display_settings',
    to: '/einstellungen',
    caption: 'Kompakte Darstellung'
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
