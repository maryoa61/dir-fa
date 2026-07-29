<template>
  <span v-if="updated" class="last-updated">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
    <time :datetime="isoDate">{{ formattedDate }}</time>
  </span>
</template>

<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'

const { page, frontmatter } = useData()

const updated = computed(() => {
  const gitUpdated = page.value.git?.updatedTime
  const fmUpdated = frontmatter.value.updated
  return gitUpdated ? new Date(gitUpdated) : (fmUpdated ? new Date(fmUpdated) : null)
})

const isoDate = computed(() => updated.value?.toISOString())
const formattedDate = computed(() => 
  updated.value?.toLocaleDateString('fa-IR', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
)
</script>

<style module>
.last-updated {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
}
.last-updated time { font-style: normal; }
</style>