<template>
  <div class="tag-cloud">
    <span 
      v-for="tag in tags" 
      :key="tag" 
      class="tag"
      @click="searchTag(tag)"
    >
      {{ tag }}
    </span>
  </div>
</template>

<script setup>
import { useRouter } from 'vitepress'

const router = useRouter()
const props = defineProps({
  tags: { type: Array, required: true }
})

const searchTag = (tag) => {
  router.push(`/search/?q=${encodeURIComponent(tag)}`)
}
</script>

<style module>
.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 2rem 0;
  padding: 1rem;
  background: var(--vp-c-bg-soft);
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider-light);
}
.tag {
  padding: 0.375rem 0.875rem;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider-light);
  border-radius: 999px;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}
.tag:hover {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand);
  color: var(--vp-c-brand);
  transform: scale(1.05);
}
</style>