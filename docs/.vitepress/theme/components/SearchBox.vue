<template>
  <div class="search-box-wrapper">
    <button 
      class="search-trigger" 
      @click="openSearch"
      :aria-label="locale.button.buttonAriaLabel"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <span class="search-placeholder">{{ locale.button.buttonText }}</span>
      <kbd class="search-shortcut">⌘K</kbd>
    </button>

    <Transition name="search-overlay">
      <div v-if="isOpen" class="search-overlay" @click="closeSearch">
        <div class="search-modal" @click.stop>
          <div class="search-header">
            <label for="search-input" class="sr-only">{{ locale.button.buttonAriaLabel }}</label>
            <input
              id="search-input"
              ref="inputRef"
              type="search"
              v-model="query"
              :placeholder="locale.modal.placeholder"
              @keydown.esc="closeSearch"
              @keydown.down="selectNext"
              @keydown.up="selectPrev"
              @keydown.enter="selectResult"
              autocomplete="off"
              aria-autocomplete="list"
              aria-controls="search-results"
              aria-expanded="true"
            />
            <kbd class="close-hint">Esc</kbd>
          </div>
          <div 
            id="search-results" 
            class="search-results" 
            role="listbox"
            v-if="results.length > 0"
          >
            <div 
              v-for="(result, index) in results" 
              :key="result.url" 
              class="search-result-item"
              :class="{ selected: selectedIndex === index }"
              role="option"
              @click="selectResult(result)"
              @mouseenter="selectedIndex = index"
            >
              <div class="result-icon">
                <component :is="result.icon" v-if="result.icon" />
                <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 12l-9 9-9-9"></path>
                  <path d="M12 3v18"></path>
                </svg>
              </div>
              <div class="result-content">
                <div class="result-title">
                  <mark v-for="part in highlight(result.title)" :key="part.text" :class="part.match ? 'highlight' : ''">
                    {{ part.text }}
                  </mark>
                </div>
                <div class="result-excerpt" v-if="result.excerpt">
                  <mark v-for="part in highlight(result.excerpt)" :key="part.text" :class="part.match ? 'highlight' : ''">
                    {{ part.text }}
                  </mark>
                </div>
                <div class="result-meta">
                  <span class="result-category" v-if="result.category">{{ result.category }}</span>
                  <span class="result-tags" v-if="result.tags?.length">
                    {{ result.tags.slice(0, 3).join(' · ') }}
                  </span>
                </div>
              </div>
              <kbd class="result-shortcut">Enter</kbd>
            </div>
          </div>
          <div class="search-empty" v-else-if="query.length > 0">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <p>{{ locale.modal.noResultsText }}</p>
          </div>
          <div class="search-footer" v-if="query.length === 0">
            <p class="search-hint">{{ locale.modal.footer.selectText }}</p>
            <kbd class="shortcut-hint">⌘K</kbd>
            <kbd class="shortcut-hint">/</kbd>
            <p class="search-hint">{{ locale.modal.footer.navigateText }}</p>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { useData } from 'vitepress'

const props = defineProps({
  modelValue: String
})
const emit = defineEmits(['update:modelValue'])

const { locale, theme, frontmatter } = useData()

const isOpen = ref(false)
const query = ref('')
const selectedIndex = ref(-1)
const inputRef = ref(null)
const searchIndex = ref(null)
const results = ref([])

const loadIndex = async () => {
  try {
    const res = await fetch('/pagefind/pagefind-ui.js')
    if (res.ok) {
      const mod = await import('/pagefind/pagefind-ui.js')
      searchIndex.value = mod.default
    }
  } catch (e) {
    console.warn('Pagefind not available:', e)
  }
}

const openSearch = async () => {
  isOpen.value = true
  await nextTick()
  inputRef.value?.focus()
  if (!searchIndex.value) await loadIndex()
}

const closeSearch = () => {
  isOpen.value = false
  query.value = ''
  selectedIndex.value = -1
  results.value = []
}

const search = async () => {
  if (!query.value.trim()) {
    results.value = []
    selectedIndex.value = -1
    return
  }
  if (searchIndex.value) {
    const data = await searchIndex.value.search(query.value, { limit: 10 })
    results.value = data.results.map(r => ({
      title: r.meta.title,
      url: r.meta.url,
      excerpt: r.meta.excerpt,
      category: r.meta.category,
      tags: r.meta.tags,
      icon: r.meta.icon
    }))
  }
  selectedIndex.value = -1
}

const selectNext = () => {
  if (results.value.length) selectedIndex.value = (selectedIndex.value + 1) % results.value.length
}
const selectPrev = () => {
  if (results.value.length) selectedIndex.value = (selectedIndex.value - 1 + results.value.length) % results.value.length
}
const selectResult = () => {
  if (results.value[selectedIndex.value]) {
    window.location.href = results.value[selectedIndex.value].url
  }
}
const selectResult = (result) => {
  window.location.href = result.url
}

const highlight = (text) => {
  if (!query.value.trim() || !text) return [{ text, match: false }]
  const regex = new RegExp(`(${query.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
  const parts = text.split(regex)
  return parts.map(part => ({ text: part, match: regex.test(part) }))
}

watch(query, search, { debounce: 150 })

onMounted(() => {
  document.addEventListener('keydown', handleGlobalKeydown)
})
onUnmounted(() => {
  document.removeEventListener('keydown', handleGlobalKeydown)
})

const handleGlobalKeydown = (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault()
    openSearch()
  }
  if (e.key === '/' && !isOpen.value && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
    e.preventDefault()
    openSearch()
  }
}
</script>

<style module>
.search-box-wrapper { position: relative; }
.search-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.875rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider-light);
  border-radius: 8px;
  color: var(--vp-c-text-2);
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}
.search-trigger:hover {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand);
  color: var(--vp-c-brand);
}
.search-placeholder { font-weight: 500; }
.search-shortcut {
  padding: 0.125rem 0.375rem;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider-light);
  border-radius: 4px;
  font-size: 0.65rem;
  color: var(--vp-c-text-3);
  font-family: inherit;
}
.search-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 8vh;
  animation: fadeIn 0.15s ease;
}
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
.search-modal {
  width: 100%;
  max-width: 720px;
  margin: 0 1.5rem;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider-light);
  border-radius: 16px;
  box-shadow: var(--vp-shadow-3);
  overflow: hidden;
  animation: slideDown 0.2s ease;
}
@keyframes slideDown { from { opacity: 0; transform: translateY(-16px); } to { opacity: 1; transform: translateY(0); } }
.search-header { position: relative; padding: 1rem; border-bottom: 1px solid var(--vp-c-divider-light); }
.search-header input {
  width: 100%;
  padding: 0.75rem 1rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider-light);
  border-radius: 10px;
  font-size: 1rem;
  color: var(--vp-c-text-1);
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.search-header input:focus {
  border-color: var(--vp-c-brand);
  box-shadow: 0 0 0 3px var(--vp-c-brand-soft);
}
.close-hint {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  padding: 0.25rem 0.5rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider-light);
  border-radius: 6px;
  font-size: 0.65rem;
  color: var(--vp-c-text-3);
}
.search-results { max-height: 50vh; overflow-y: auto; padding: 0.5rem; }
.search-result-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.75rem;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.15s;
}
.search-result-item.selected,
.search-result-item:hover {
  background: var(--vp-c-brand-soft);
}
.result-icon {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--vp-c-brand-soft);
  border-radius: 8px;
  color: var(--vp-c-brand);
}
.result-content { flex: 1; min-width: 0; }
.result-title { font-weight: 600; color: var(--vp-c-text-1); margin-bottom: 0.25rem; }
.result-excerpt { font-size: 0.85rem; color: var(--vp-c-text-2); line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.result-meta { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem; font-size: 0.7rem; color: var(--vp-c-text-3); }
.result-category { background: var(--vp-c-bg); padding: 0.125rem 0.5rem; border-radius: 999px; }
.highlight { background: var(--vp-c-brand-soft); color: var(--vp-c-brand); padding: 0 0.125rem; border-radius: 2px; }
.result-shortcut {
  flex-shrink: 0;
  padding: 0.125rem 0.5rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider-light);
  border-radius: 4px;
  font-size: 0.65rem;
  color: var(--vp-c-text-3);
}
.search-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 3rem; color: var(--vp-c-text-3); text-align: center; }
.search-empty svg { margin-bottom: 1rem; opacity: 0.5; }
.search-footer { padding: 1rem; border-top: 1px solid var(--vp-c-divider-light); text-align: center; }
.search-hint { margin: 0 0 0.5rem; font-size: 0.8rem; color: var(--vp-c-text-3); }
.shortcut-hint {
  display: inline-block;
  margin: 0 0.25rem;
  padding: 0.125rem 0.5rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider-light);
  border-radius: 4px;
  font-size: 0.65rem;
  color: var(--vp-c-text-3);
}
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
</style>