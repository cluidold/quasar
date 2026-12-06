import { defineBoot } from '#q-app'

import { installGeneralSettings } from '@/composables/useGeneralSettings'

// stored language before the first render, start page on app start
export default defineBoot(async ({ router }) => {
  await installGeneralSettings(router)
})
