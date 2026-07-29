<template>
  <article class="link-card" :class="{ featured: props.featured, 'has-tags': props.tags?.length }">
    <a :href="props.url" target="_blank" rel="noopener noreferrer" class="card-link">
      <header class="card-header">
        <div class="card-title-row">
          <h3 class="card-title">{{ props.title }}</h3>
          <TagBadge v-for="tag in props.tags?.slice(0, 3)" :key="tag" :label="tag" :variant="getTagVariant(tag)" />
        </div>
        <p class="card-desc" v-if="props.description">{{ props.description }}</p>
      </header>
      <footer class="card-footer">
        <div class="card-meta">
          <span v-if="props.category" class="card-category">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            {{ props.category }}
          </span>
          <span v-if="props.language" class="card-language">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 8l6 6"></path>
              <path d="M4 14l6-6 2-3"></path>
              <path d="M2 5h12"></path>
              <path d="M7 2h1"></path>
              <path d="M22 22l-5-10-5 10"></path>
              <path d="M14 18h-2a2 2 0 0 1 0-4h2"></path>
            </svg>
            {{ props.language }}
          </span>
          <span v-if="props.pricing" :class="['card-pricing', props.pricing.toLowerCase()]">
            {{ props.pricing }}
          </span>
        </div>
        <div class="card-actions">
          <a :href="props.url" target="_blank" rel="noopener noreferrer" class="btn-primary">
            بازدید
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
          </a>
          <button v-if="props.copyUrl" @click="copyUrl" class="btn-copy" :title="'کپی لینک'">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
          </button>
        </div>
      </footer>
    </a>
    <div v-if="props.status" class="card-status" :class="props.status.toLowerCase()">
      <span class="status-dot"></span>
      {{ props.status }}
    </div>
  </article>
</template>

<script setup>
import { ref } from 'vue'
import TagBadge from './TagBadge.vue'

const props = defineProps({
  title: { type: String, required: true },
  url: { type: String, required: true },
  description: { type: String, default: '' },
  category: { type: String, default: '' },
  tags: { type: Array, default: () => [] },
  language: { type: String, default: '' },
  pricing: { type: String, default: '' },
  status: { type: String, default: '' },
  featured: { type: Boolean, default: false },
  copyUrl: { type: Boolean, default: true }
})

const copied = ref(false)

const getTagVariant = (tag) => {
  const techTags = ['api', 'open source', 'github', 'cli', 'library', 'framework', 'sdk']
  const warningTags = ['beta', 'alpha', 'deprecated', 'unmaintained', 'archived']
  const premiumTags = ['premium', 'paid', 'subscription', 'freemium']
  
  if (techTags.some(t => tag.toLowerCase().includes(t))) return 'tech'
  if (warningTags.some(t => tag.toLowerCase().includes(t))) return 'warning'
  if (premiumTags.some(t => tag.toLowerCase().includes(t))) return 'premium'
  return 'default'
}

const copyUrl = async () => {
  try {
    await navigator.clipboard.writeText(props.url)
    copied.value = true
    setTimeout(() => copied.value = false, 2000)
  } catch (e) {
    console.error('Copy failed:', e)
  }
}
</script>

<style module>
.link-card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider-light);
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.25s ease;
}
.link-card:hover {
  border-color: var(--vp-c-brand);
  box-shadow: var(--vp-shadow-2);
  transform: translateY(-2px);
}
.link-card.featured {
  border-color: var(--vp-c-brand);
  background: var(--vp-c-brand-soft);
}
.card-link {
  display: flex;
  flex-direction: column;
  height: 100%;
  text-decoration: none;
  color: inherit;
  padding: 1.25rem;
}
.card-header { flex: 1; }
.card-title-row { display: flex; align-items: flex-start; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.5rem; }
.card-title { margin: 0; font-size: 1.05rem; font-weight: 600; color: var(--vp-c-text-1); line-height: 1.35; flex: 1; min-width: 0; }
.card-desc { margin: 0; font-size: 0.875rem; color: var(--vp-c-text-2); line-height: 1.6; }
.card-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--vp-c-divider-light); flex-wrap: wrap; gap: 0.75rem; }
.card-meta { display: flex; flex-wrap: wrap; gap: 0.75rem; font-size: 0.75rem; color: var(--vp-c-text-3); }
.card-category, .card-language, .card-pricing { display: inline-flex; align-items: center; gap: 0.25rem; }
.card-pricing { padding: 0.125rem 0.5rem; border-radius: 999px; font-weight: 500; }
.card-pricing.free { background: var(--vp-c-green-soft); color: var(--vp-c-green-1); }
.card-pricing.freemium { background: var(--vp-c-yellow-soft); color: var(--vp-c-yellow-1); }
.card-pricing.paid { background: var(--vp-c-orange-soft); color: var(--vp-c-orange-1); }
.card-pricing.subscription { background: var(--vp-c-purple-soft); color: var(--vp-c-purple-1); }
.card-actions { display: flex; align-items: center; gap: 0.5rem; }
.btn-primary { display: inline-flex; align-items: center; gap: 0.375rem; padding: 0.5rem 1rem; background: var(--vp-c-brand); color: white; border-radius: 8px; font-size: 0.8rem; font-weight: 500; transition: all 0.2s; text-decoration: none; white-space: nowrap; }
.btn-primary:hover { background: var(--vp-c-brand-dark); transform: translateX(-2px); }
.btn-copy { display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider-light); border-radius: 8px; color: var(--vp-c-text-2); cursor: pointer; transition: all 0.2s; }
.btn-copy:hover { background: var(--vp-c-brand-soft); border-color: var(--vp-c-brand); color: var(--vp-c-brand); }
.card-status { position: absolute; bottom: 0; left: 0; right: 0; display: inline-flex; align-items: center; justify-content: center; gap: 0.375rem; padding: 0.375rem; font-size: 0.7rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
.card-status.active { background: var(--vp-c-green-soft); color: var(--vp-c-green-1); }
.card-status.beta { background: var(--vp-c-yellow-soft); color: var(--vp-c-yellow-1); }
.card-status.maintenance { background: var(--vp-c-orange-soft); color: var(--vp-c-orange-1); }
.card-status.deprecated { background: var(--vp-c-red-soft); color: var(--vp-c-red-1); }
.status-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; animation: pulse 2s infinite; }
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
@media (max-width: 640px) { .card-link { padding: 1rem; } .card-footer { flex-direction: column; align-items: flex-start; } .card-actions { width: 100%; justify-content: space-between; } }
</style>