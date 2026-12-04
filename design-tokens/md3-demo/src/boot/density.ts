import { defineBoot } from '#q-app'

import { installDensity } from '@/composables/useDensity'

// the dense settings become the components' default before anything renders
export default defineBoot(() => {
  installDensity()
})
