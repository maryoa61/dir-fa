<script setup>
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import './styles/index.css'
import './styles/vars.css'

import LinkCard from './components/LinkCard.vue'
import CategoryGrid from './components/CategoryGrid.vue'
import SearchBox from './components/SearchBox.vue'
import TagBadge from './components/TagBadge.vue'
import LastUpdated from './components/LastUpdated.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('LinkCard', LinkCard)
    app.component('CategoryGrid', CategoryGrid)
    app.component('SearchBox', SearchBox)
    app.component('TagBadge', TagBadge)
    app.component('LastUpdated', LastUpdated)
  }
}
</script>