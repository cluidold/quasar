import { defineBoot } from '#q-app'

import { installScale } from '@/composables/useScale'

// apply the stored page scale and text size before the first render
export default defineBoot(() => {
  installScale()
})
