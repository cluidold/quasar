const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        meta: { title: 'Dashboard' },
        component: () => import('@/pages/DashboardPage.vue')
      },
      {
        path: 'dashboard2',
        meta: { title: 'Dashboard 2' },
        component: () => import('@/pages/Dashboard2Page.vue')
      },
      {
        path: 'kassen',
        meta: { title: 'Kassen' },
        component: () => import('@/pages/ClientListPage.vue')
      },
      {
        path: 'kassen/:id',
        meta: { title: 'Kassen-Details' },
        component: () => import('@/pages/ClientDetailPage.vue')
      },
      {
        // same list, paged / sorted / filtered by a (dummy) server
        path: 'kassen-server',
        meta: { title: 'Kassen (Server)' },
        component: () => import('@/pages/ClientServerListPage.vue')
      },
      {
        path: 'kassen-server/:id',
        meta: { title: 'Kassen-Details', listPath: '/kassen-server' },
        component: () => import('@/pages/ClientDetailPage.vue')
      },
      {
        path: 'clients',
        meta: { title: 'Kassen-Monitor' },
        component: () => import('@/pages/ClientsPage.vue')
      },
      {
        path: 'konfiguration/pos',
        meta: { title: 'POS-Konfiguration' },
        component: () => import('@/pages/PosConfigPage.vue')
      },
      {
        path: 'system/rollen',
        meta: { title: 'Rollen' },
        component: () => import('@/pages/RolesPage.vue')
      },
      {
        // role editor: create (neu) or edit (id); the title is in the app bar
        path: 'system/rollen/neu',
        meta: { title: 'Neue Rolle' },
        component: () => import('@/pages/RoleDetailPage.vue')
      },
      {
        path: 'system/rollen/:id(\\d+)',
        meta: { title: 'Rolle bearbeiten' },
        component: () => import('@/pages/RoleDetailPage.vue')
      },
      { path: 'einstellungen', redirect: '/einstellungen/allgemein' },
      {
        // one tab per topic, the tab is part of the URL
        path: 'einstellungen/:tab(allgemein|suche|darstellung)',
        meta: { title: 'Einstellungen' },
        component: () => import('@/pages/SettingsPage.vue')
      },
      {
        path: 'design/komponenten',
        meta: { title: 'Komponenten' },
        component: () => import('@/pages/IndexPage.vue')
      },
      {
        path: 'design/farben',
        meta: { title: 'Farben & Typografie' },
        component: () => import('@/pages/ColorsPage.vue')
      }
    ]
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue')
  }
]

export default routes
