#!/usr/bin/env node
/**
 * Create a new link entry from template
 * Usage: npm run new:link -- --title "Site Name" --url "https://..." --category "category-slug" --desc "Description" --tags "tag1,tag2" --pricing "رایگان"
 */

import { writeFileSync, existsSync, readFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'
import { program } from 'commander'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')

program
  .requiredOption('-t, --title <title>', 'Link title')
  .requiredOption('-u, --url <url>', 'Link URL (must be HTTPS)')
  .requiredOption('-c, --category <category>', 'Category slug (e.g., programming, ai, privacy)')
  .option('-d, --desc <description>', 'Short description (Persian)', '')
  .option('--tags <tags>', 'Comma-separated tags', '')
  .option('--pricing <pricing>', 'Pricing: رایگان|فریمیوم|پریمیوم|خرید|اشتراک', 'رایگان')
  .option('--status <status>', 'Status: active|maintenance|limited|deprecated', 'active')
  .option('--language <language>', 'Language: فارسی|انگلیسی|چندزبانه', 'فارسی')
  .option('-f, --file <file>', 'Target markdown file (relative to docs/categories/)', '')
  .parse()

const options = program.opts()

// Validate URL
if (!options.url.startsWith('https://')) {
  console.error('❌ URL must start with https://')
  process.exit(1)
}

// Validate pricing
const validPricing = ['رایگان', 'فریمیوم', 'پریمیوم', 'خرید', 'اشتراک']
if (!validPricing.includes(options.pricing)) {
  console.error(`❌ Invalid pricing. Must be one of: ${validPricing.join(', ')}`)
  process.exit(1)
}

// Validate status
const validStatus = ['active', 'maintenance', 'limited', 'deprecated']
if (!validStatus.includes(options.status)) {
  console.error(`❌ Invalid status. Must be one of: ${validStatus.join(', ')}`)
  process.exit(1)
}

const categoryFile = options.file || `${options.category}.md`
const filePath = resolve(ROOT, 'docs/categories', categoryFile)

if (!existsSync(filePath)) {
  console.error(`❌ Category file not found: ${filePath}`)
  console.error(`   Available files:`)
  // List available category files
  import('fs').then(fs => {
    const files = fs.readdirSync(resolve(ROOT, 'docs/categories'))
      .filter(f => f.endsWith('.md') && f !== 'index.md')
    files.forEach(f => console.error(`   - ${f.replace('.md', '')}`))
  })
  process.exit(1)
}

const content = readFileSync(filePath, 'utf-8')

// Find the last LinkGrid or script block to insert before
const linkEntry = `
  { 
    title: '${options.title.replace(/'/g, "\\'")}', 
    url: '${options.url}', 
    description: '${options.desc.replace(/'/g, "\\'")}', 
    category: '${options.category}', 
    tags: [${options.tags.split(',').map(t => `'${t.trim()}'`).join(', ')}], 
    pricing: '${options.pricing}', 
    status: '${options.status}',
    language: '${options.language}'
  },`

// Try to find a LinkGrid array to append to
const linkGridRegex = /(const\s+\w+\s*=\s*\[)([\s\S]*?)(\]\s*<\/script>)/
const match = content.match(linkGridRegex)

let newContent
if (match) {
  // Insert before the closing bracket of the first LinkGrid array
  const before = content.slice(0, match.index + match[1].length + match[2].length)
  const after = content.slice(match.index + match[1].length + match[2].length)
  newContent = before + '\n' + linkEntry + after
} else {
  // Append at end of file before any trailing whitespace
  newContent = content.trimEnd() + '\n\n' + linkEntry + '\n'
}

writeFileSync(filePath, newContent, 'utf-8')
console.log(`✅ Link added to ${filePath}`)
console.log(`\n📝 Entry:`)
console.log(linkEntry.trim())
console.log(`\n🔍 Next: Run 'npm run docs:dev' to preview`)