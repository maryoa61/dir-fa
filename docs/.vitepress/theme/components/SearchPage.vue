<template>
  <div class="search-page">
    <header class="page-header">
      <h1>🔍 جستجوی کامل</h1>
      <p>در تمام لینک‌ها، دسته‌بندی‌ها و برچسب‌ها جستجو کنید</p>
    </header>

    <SearchBox class="main-search" @search="handleSearch" />

    <div class="search-stats" v-if="results.length > 0 || searchPerformed">
      <span v-if="results.length > 0">{{ results.length }} نتیجه برای «{{ query }}»</span>
      <span v-else-if="searchPerformed">نتیجه‌ای یافت نشد</span>
    </div>

    <div v-if="results.length > 0" class="results-grid">
      <article 
        v-for="result in results" 
        :key="result.url" 
        class="result-card"
        :class="{ 'result-category': result.type === 'category' }"
      >
        <div class="result-header">
          <span class="result-type" v-if="result.type === 'link'">🔗 لینک</span>
          <span class="result-type" v-if="result.type === 'category'">📂 دسته‌بندی</span>
          <span class="result-type" v-if="result.type === 'tag'">🏷 برچسب</span>
        </div>
        <h3 class="result-title">
          <a :href="result.url" target="_blank" rel="noopener noreferrer" v-html="highlight(result.title, query)" />
        </h3>
        <p v-if="result.description" class="result-description" v-html="highlight(result.description, query)" />
        <div class="result-meta">
          <span v-if="result.category" class="result-category-tag">{{ result.category }}</span>
          <span v-if="result.tags?.length" class="result-tags">
            {{ result.tags.slice(0, 3).join('، ') }}
          </span>
        </div>
      </article>
    </div>

    <div v-else-if="searchPerformed" class="no-results">
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <h3>نتیجه‌ای یافت نشد</h3>
      <p>عبارت جستجوی دیگری امتحان کنید یا برچسب‌های زیر را بررسی کنید</p>
    </div>

    <div v-if="!searchPerformed && popularTags.length" class="popular-section">
      <h2>برچسب‌های پرجستجو</h2>
      <div class="tag-cloud">
        <button 
          v-for="tag in popularTags" 
          :key="tag" 
          class="tag-btn"
          @click="searchTag(tag)"
        >
          {{ tag }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vitepress'
import SearchBox from './SearchBox.vue'

const router = useRouter()
const route = useRoute()

const query = ref(route.query.q || '')
const results = ref([])
const searchPerformed = ref(false)
const searchIndex = ref(null)

const popularTags = ref([
  'رایگان', 'اپن‌سورس', 'حریم‌خصوصی', 'امنیت', 'لینوکس', 'داکر', 
  'کوبرنتیز', 'پایتون', 'راست', 'گولنگ', 'هوش‌مصنوعی', 'استریم',
  'فیلم', 'سریال', 'موزیک', 'کتاب', 'بازی', 'وی‌پی‌ان', 'رمزعبور'
])

const handleSearch = async (q) => {
  query.value = q
  await performSearch()
}

const searchTag = async (tag) => {
  query.value = tag
  router.replace({ query: { q: tag } })
  await performSearch()
}

const performSearch = async () => {
  if (!query.value.trim()) {
    results.value = []
    searchPerformed.value = true
    return
  }

  searchPerformed.value = true
  router.replace({ query: { q: query.value } })

  if (!searchIndex.value) {
    await loadSearchIndex()
  }

  if (searchIndex.value) {
    try {
      const data = await searchIndex.value.search(query.value, { limit: 50 })
      results.value = data.results.map(r => ({
        title: r.meta.title,
        url: r.meta.url,
        description: r.meta.excerpt || '',
        category: r.meta.category,
        tags: r.meta.tags || [],
        type: r.meta.type || 'link'
      }))
    } catch (e) {
      console.error('Search error:', e)
      results.value = []
    }
  } else {
    results.value = []
  }
}

const loadSearchIndex = async () => {
  try {
    const mod = await import('/pagefind/pagefind-ui.js')
    searchIndex.value = mod.default
  } catch (e) {
    console.warn('Pagefind not available:', e)
  }
}

const highlight = (text, term) => {
  if (!term || !text) return text
  const regex = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
  return text.replace(regex, '<mark>$1</mark>')
}

watch(() => route.query.q, (newQuery) => {
  if (newQuery !== query.value) {
    query.value = newQuery || ''
    performSearch()
  }
})

onMounted(() => {
  if (query.value) {
    performSearch()
  }
})
</script>

<style module>
.search-page { max-width: 900px; margin: 0 auto; }
.page-header { text-align: center; margin-bottom: 2rem; }
.page-header h1 { margin: 0 0 0.5rem; font-size: 2rem; }
.page-header p { color: var(--vp-c-text-2); margin: 0; }
.main-search { margin-bottom: 2rem; }
.search-stats { 
  padding: 0.75rem 1rem; 
  background: var(--vp-c-bg-soft); 
  border-radius: 8px; 
  margin-bottom: 1.5rem;
  font-weight: 500;
  color: var(--vp-c-text-1);
}
.results-grid { display: grid; gap: 1rem; }
.result-card { 
  padding: 1.25rem; 
  background: var(--vp-c-bg-soft); 
  border: 1px solid var(--vp-c-divider-light); 
  border-radius: 12px; 
  transition: all 0.2s; 
}
.result-card:hover { 
  border-color: var(--vp-c-brand-light); 
  box-shadow: var(--vp-shadow-2); 
  transform: translateY(-2px); 
}
.result-header { margin-bottom: 0.5rem; }
.result-type { 
  font-size: 0.7rem; 
  padding: 0.125rem 0.5rem; 
  background: var(--vp-c-brand-soft); 
  color: var(--vp-c-brand); 
  border-radius: 999px; 
  font-weight: 500; 
}
.result-title { margin: 0 0 0.5rem; font-size: 1.1rem; font-weight: 600; }
.result-title a { color: var(--vp-c-text-1); text-decoration: none; transition: color 0.2s; }
.result-title a:hover { color: var(--vp-c-brand); }
.result-description { margin: 0 0 0.75rem; font-size: 0.9rem; color: var(--vp-c-text-2); line-height: 1.5; }
.result-meta { display: flex; flex-wrap: wrap; gap: 0.75rem; font-size: 0.75rem; color: var(--vp-c-text-3); }
.result-category-tag { background: var(--vp-c-bg); padding: 0.125rem 0.5rem; border-radius: 999px; }
.result-tags { }
.no-results { 
  display: flex; 
  flex-direction: column; 
  align-items: center; 
  justify-content: center; 
  padding: 3rem; 
  color: var(--vp-c-text-3); 
  text-align: center; 
}
.no-results svg { margin-bottom: 1rem; opacity: 0.5; }
.no-results h3 { margin: 0 0 0.5rem; color: var(--vp-c-text-1); }
.no-results p { margin: 0; }
.popular-section { margin-top: 3rem; padding-top: 2rem; border-top: 1px solid var(--vp-c-divider-light); }
.popular-section h2 { margin: 0 0 1rem; font-size: 1.25rem; }
.tag-cloud { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.tag-btn { 
  padding: 0.375rem 0.875rem; 
  background: var(--vp-c-bg-soft); 
  border: 1px solid var(--vp-c-divider-light); 
  border-radius: 999px; 
  font-size: 0.85rem; 
  color: var(--vp-c-text-2); 
  cursor: pointer; 
  transition: all 0.2s; 
}
.tag-btn:hover { 
  background: var(--vp-c-brand-soft); 
  border-color: var(--vp-c-brand); 
  color: var(--vp-c-brand); 
  transform: scale(1.05); 
}
mark { 
  background: var(--vp-c-brand-soft); 
  color: var(--vp-c-brand); 
  padding: 0 0.125rem; 
  border-radius: 2px; 
}
</style>