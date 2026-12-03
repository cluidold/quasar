import { defineBoot } from '#q-app'

import { initTheme } from '@/composables/useTheme.js'

// apply the stored color scheme and dark mode before the first render
export default defineBoot(() => {
  initTheme()
})
