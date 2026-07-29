<template>
  <span class="tag-badge" :class="[variant, sizeClass, { removable: removable }]">
    <slot>{{ label }}</slot>
    <button v-if="removable" @click="$emit('remove')" class="tag-remove" aria-label="حذف تگ">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>
  </span>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  variant: { type: String, default: 'default', validator: v => ['default', 'tech', 'warning', 'premium', 'success', 'info'].includes(v) },
  size: { type: String, default: 'md', validator: v => ['sm', 'md', 'lg'].includes(v) },
  removable: { type: Boolean, default: false }
})

defineEmits(['remove'])

const sizeClass = computed(() => `tag-${props.size}`)
</script>

<style module>
.tag-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.125rem 0.5rem;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  border: 1px solid transparent;
  transition: all 0.15s;
}
.tag-sm { padding: 0.0625rem 0.375rem; font-size: 0.625rem; }
.tag-md { padding: 0.125rem 0.5rem; font-size: 0.7rem; }
.tag-lg { padding: 0.25rem 0.625rem; font-size: 0.75rem; }
.tag-default { background: var(--vp-c-bg); border-color: var(--vp-c-divider-light); color: var(--vp-c-text-2); }
.tag-tech { background: var(--vp-c-brand-soft); color: var(--vp-c-brand); }
.tag-warning { background: var(--vp-c-yellow-soft); color: var(--vp-c-yellow-1); }
.tag-premium { background: var(--vp-c-purple-soft); color: var(--vp-c-purple-1); }
.tag-success { background: var(--vp-c-green-soft); color: var(--vp-c-green-1); }
.tag-info { background: var(--vp-c-cyan-soft); color: var(--vp-c-cyan-1); }
.tag-removable { cursor: pointer; padding-right: 0.25rem; }
.tag-remove { display: inline-flex; align-items: center; justify-content: center; margin-left: 0.125rem; padding: 0.0625rem; border: none; background: transparent; color: inherit; opacity: 0.6; cursor: pointer; border-radius: 50%; transition: opacity 0.15s, background 0.15s; }
.tag-remove:hover { opacity: 1; background: rgba(0,0,0,0.08); }
.dark .tag-remove:hover { background: rgba(255,255,255,0.1); }
</style>