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
        path: 'clients',
        meta: { title: 'Clients' },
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
