#!/usr/bin/env node
import { Command } from 'commander'
import { writeFileSync, existsSync, mkdirSync } from 'fs'
import { join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = join(fileURLToPath(import.meta.url), '..', '..')

const program = new Command()

program
  .name('new-category')
  .description('Create a new category for dir-fa')
  .requiredOption('-n, --name <name>', 'Category name (Persian)')
  .requiredOption('-s, --slug <slug>', 'URL slug (English, kebab-case)')
  .requiredOption('-e, --emoji <emoji>', 'Icon emoji')
  .option('-c, --color <color>', 'Hex color', '#3b82f6')
  .option('-d, --description <desc>', 'Description', '')
  .option('-p, --parent <parent>', 'Parent category slug', '')
  .option('--subcats <subcats>', 'Comma-separated subcategories', '')

program.parse()

const options = program.opts()

const { name, slug, emoji, color, description, parent, subcats } = options

// Generate subcategories array
const subcategories = subcats
  ? subcats.split(',').map((s, i) => s.trim()).filter(Boolean).map((sub, i) => ({
      slug: sub.toLowerCase().replace(/\s+/g, '-'),
      name: sub.trim(),
      emoji: '📁',
      description: '',
      count: 0,
      updated: new Date().toISOString().split('T')[0],
      color: color
    }))
  : [
      { slug: 'general', name: 'عمومی', emoji: '📁', description: '', count: 0, updated: new Date().toISOString().split('T')[0], color },
      { slug: 'tools', name: 'ابزارها', emoji: '🛠', description: '', count: 0, updated: new Date().toISOString().split('T')[0], color }
    ]

// Category file content
const categoryFile = `---
layout: page
title: ${name}
description: ${description || `مجموعه‌ای از لینک‌های مفید در حوزه ${name}`}
---

# ${name}

${description || `دسته‌بندی ${name} شامل لینک‌های مفید، ابزارها و منابع مرتبط است.`}

<CategoryGrid :categories="subcategories" />

<script setup>
import CategoryGrid from '.vitepress/theme/components/CategoryGrid.vue'

const subcategories = ${JSON.stringify(subcategories, null, 2)}
</script>

---

## زیرمجموعه‌ها

${subcategories.map(sub => `
### ${sub.emoji} ${sub.name}

<LinkGrid :links="links${sub.slug.charAt(0).toUpperCase() + sub.slug.slice(1)}" />

<script setup>
import LinkGrid from '.vitepress/theme/components/LinkGrid.vue'

const links${sub.slug.charAt(0).toUpperCase() + sub.slug.slice(1)} = [
  { title: 'مثال', url: 'https://example.com', description: 'توضیح مثال', category: '${sub.name}', tags: ['رایگان', 'اپن‌سورس'], pricing: 'رایگان', status: 'active' },
]
</script>
`).join('\n')}

<style module>
/* Add custom styles here if needed */
</style>
`

// Categories index update content
const indexUpdate = `
  {
    name: '${name}',
    icon: '${emoji}',
    count: ${subcategories.reduce((a, b) => a + b.count, 0)},
    link: '/categories/${slug}/',
    description: '${description || `مجموعه ${name}`}',
    tags: ${JSON.stringify(subcategories.map(s => s.name))},
    color: '${color}'
  },`

// Sidebar entry
const sidebarEntry = `        { text: '${emoji} ${name}', link: '/categories/${slug}/' },`

// Write category file
const categoryDir = parent 
  ? join(__dirname, 'docs', 'categories', parent)
  : join(__dirname, 'docs', 'categories')

if (!existsSync(categoryDir)) {
  mkdirSync(categoryDir, { recursive: true })
}

const categoryFilePath = join(categoryDir, `${slug}.md`)
writeFileSync(categoryFilePath, categoryFile)
console.log(`✅ Created: ${categoryFilePath}`)

// Output instructions
console.log('\n📋 Next steps:')
console.log('1. Add to docs/categories/index.md in the categories array:')
console.log(indexUpdate)
console.log('\n2. Add to docs/.vitepress/config.mts sidebar:')
console.log(sidebarEntry)
console.log('\n3. Run: npm run docs:build to verify')
console.log('\n4. Commit and push!')