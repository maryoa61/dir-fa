<template>
  <section class="category-grid" aria-labelledby="categories-heading">
    <header v-if="title" class="grid-header">
      <h2 id="categories-heading" class="grid-title">{{ title }}</h2>
      <p v-if="description" class="grid-desc">{{ description }}</p>
    </header>
    <div class="grid" :class="{ 'grid-featured': hasFeatured }">
      <article 
        v-for="cat in categories" 
        :key="cat.slug" 
        class="category-card"
        :class="{ featured: cat.featured }"
      >
        <div class="card-icon" :style="{ background: cat.color || 'var(--vp-c-brand-soft)', color: cat.color || 'var(--vp-c-brand)' }">
          <component :is="cat.icon" v-if="cat.icon" class="icon-component" />
          <span v-else class="icon-emoji">{{ cat.emoji || '📁' }}</span>
        </div>
        <div class="card-content">
          <h3 class="card-name">
            <a :href="`/categories/${cat.slug}/`" class="card-link">{{ cat.name }}</a>
          </h3>
          <p v-if="cat.description" class="card-desc">{{ cat.description }}</p>
          <div class="card-meta">
            <span class="card-count">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 12l-9 9-9-9"></path>
                <path d="M12 3v18"></path>
              </svg>
              {{ cat.count }} لینک
            </span>
            <span v-if="cat.updated" class="card-updated">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              {{ formatDate(cat.updated) }}
            </span>
          </div>
        </div>
        <a :href="`/categories/${cat.slug}/`" class="card-overlay" aria-label="مشاهده {{ cat.name }}"></a>
      </article>
    </div>
    <div v-if="showViewAll" class="grid-footer">
      <a :href="viewAllLink" class="view-all-link">
        مشاهده همه دسته‌بندی‌ها
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 12h14"></path>
          <path d="m12 5 7 7-7 7"></path>
        </svg>
      </a>
    </div>
  </section>
</template>

<script setup>
defineProps({
  categories: { type: Array, required: true },
  title: { type: String, default: 'دسته‌بندی‌ها' },
  description: { type: String, default: '' },
  showViewAll: { type: Boolean, default: true },
  viewAllLink: { type: String, default: '/categories/' }
})

const hasFeatured = computed(() => categories.some(c => c.featured))

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString('fa-IR', { year: 'numeric', month: 'short', day: 'numeric' })
}
</script>

<style module>
.category-grid { margin: 2rem 0; }
.grid-header { text-align: center; margin-bottom: 2rem; }
.grid-title { margin: 0 0 0.5rem; font-size: 1.75rem; font-weight: 700; color: var(--vp-c-text-1); }
.grid-desc { margin: 0; color: var(--vp-c-text-2); font-size: 1rem; max-width: 600px; margin-inline: auto; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem; }
.grid-featured { grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }
.category-card { position: relative; display: flex; gap: 1rem; padding: 1.25rem; background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-divider-light); border-radius: 12px; transition: all 0.2s; text-decoration: none; color: inherit; overflow: hidden; }
.category-card:hover { border-color: var(--vp-c-brand); box-shadow: var(--vp-shadow-2); transform: translateY(-2px); }
.category-card.featured { border-color: var(--vp-c-brand); background: var(--vp-c-brand-soft); }
.category-card.featured:hover { box-shadow: 0 8px 24px var(--vp-c-brand-soft); }
.card-icon { flex-shrink: 0; width: 48px; height: 48px; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
.icon-component { width: 24px; height: 24px; }
.icon-emoji { font-size: 1.5rem; line-height: 1; }
.card-content { flex: 1; min-width: 0; }
.card-name { margin: 0 0 0.375rem; font-size: 1.05rem; font-weight: 600; }
.card-link { color: var(--vp-c-text-1); text-decoration: none; transition: color 0.2s; }
.card-link:hover { color: var(--vp-c-brand); }
.card-desc { margin: 0 0 0.5rem; font-size: 0.875rem; color: var(--vp-c-text-2); line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.card-meta { display: flex; flex-wrap: wrap; gap: 1rem; font-size: 0.75rem; color: var(--vp-c-text-3); }
.card-count, .card-updated { display: inline-flex; align-items: center; gap: 0.25rem; }
.card-overlay { position: absolute; inset: 0; }
.grid-footer { text-align: center; margin-top: 1.5rem; }
.view-all-link { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.75rem 1.5rem; background: var(--vp-c-brand-soft); color: var(--vp-c-brand); border-radius: 999px; font-weight: 500; text-decoration: none; transition: all 0.2s; }
.view-all-link:hover { background: var(--vp-c-brand); color: white; transform: translateX(4px); }
@media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }
</style>