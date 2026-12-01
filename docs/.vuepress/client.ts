import { defineClientConfig } from 'vuepress/client'

import TallyFeedback from './components/TallyFeedback.vue'

export default defineClientConfig({
  enhance({ app }) {
    app.component('TallyFeedback', TallyFeedback)
  },
})
