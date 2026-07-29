# برنامه‌نویسی و توسعه

دسته‌بندی ویرایشگرها، فریم‌ورک‌ها، کتابخانه‌ها و ابزارهای توسعه نرم‌افزار.

<CategoryGrid :categories="subcategories" />

<script setup>
import CategoryGrid from '.vitepress/theme/components/CategoryGrid.vue'

const subcategories = [
  { slug: 'editors-ides', name: 'ویرایشگرها و IDE', emoji: '⌨️', description: 'ویرایشگرهای کد، IDEها و محیط‌های توسعه', count: 12, updated: '2024-12-01', color: '#3b82f6' },
  { slug: 'version-control', name: 'کنترل نسخه', emoji: '📦', description: 'Git، GitHub، GitLab و ابزارهای مرتبط', count: 8, updated: '2024-11-28', color: '#10b981' },
  { slug: 'languages-runtimes', name: 'زبان‌ها و رانتایم‌ها', emoji: '🔧', description: 'Node.js، Python، Rust، Go، Bun، Deno و...', count: 10, updated: '2024-12-05', color: '#f59e0b' },
  { slug: 'frameworks', name: 'فریم‌ورک‌ها', emoji: '🏗', description: 'React، Vue، Svelte، Next.js، Astro، Django، Laravel', count: 15, updated: '2024-12-03', color: '#ef4444' },
  { slug: 'databases', name: 'پایگاه‌های داده', emoji: '🗄', description: 'PostgreSQL، MySQL، Redis، MongoDB، SQLite، SurrealDB', count: 7, updated: '2024-11-30', color: '#8b5cf6' },
  { slug: 'ci-cd', name: 'CI/CD و استقرار', emoji: '🚀', description: 'GitHub Actions، GitLab CI، Docker، Kubernetes، Vercel', count: 9, updated: '2024-12-02', color: '#06b6d4' },
  { slug: 'debugging', name: 'دیباگ و تست', emoji: '🐛', description: 'دیباگرها، تست واحد، تست E2E، پروفایلرها', count: 6, updated: '2024-11-27', color: '#ec4899' },
  { slug: 'api-tools', name: 'ابزارهای API', emoji: '🔌', description: 'Postman، Hoppscotch، Insomnia، برونو، Swagger', count: 5, updated: '2024-11-29', color: '#84cc16' }
]
</script>

---

## ⌨️ ویرایشگرها و IDEهای پیشنهادی

| ابزار | نوع | زبان‌ها | لایسنس | ویژگی کلیدی |
|-------|-----|---------|---------|-------------|
| **VS Code** | Editor | همه | MIT | اکستنشن‌های زیاد، نتایج جستجوی سریع |
| **VS Codium** | Editor | همه | MIT | VS Code بدون تلmetry |
| **Zed** | Editor | Rust/JS/TS | AGPL | سریع، همکاری بلادرنگ، Rust |
| **Neovim** | Editor | همه | Apache | ماژولار، Lua، LSP داخلی |
| **Helix** | Editor | همه | MPL | Modal، Tree-sitter، پیش‌فرض کارآمد |
| **JetBrains Fleet** | IDE | همه | Proprietary | توزیع شده، هوشمند، Polyglot |
| **IntelliJ IDEA** | IDE | JVM/JS/TS | Proprietary/Community | ریفکتور قدرتمند، تحلیل عمیق |
| **Cursor** | Editor | همه | Proprietary | AI-first، مبتنی بر VS Code |
| **Windsurf** | Editor | همه | Proprietary | AI flow، Codeium |
| **Sublime Text** | Editor | همه | Proprietary | بسیار سریع، سبک |
| **Micro** | Terminal Editor | همه | MIT | ساده، کیبوردمحور، ماوس‌پشتیبانی |
| **Lapce** | Editor | همه | Apache | Rust، GPU UI، LSP، پلاگین WASM |

---

## 📦 کنترل نسخه و Git

<LinkGrid :links="gitTools" />

<script setup>
import LinkGrid from '.vitepress/theme/components/LinkGrid.vue'

const gitTools = [
  { title: 'GitHub', url: 'https://github.com', description: 'بزرگترین هاستینگ گیت، Actions، Packages، Codespaces', category: 'Git Hosting', tags: ['Git', 'CI/CD', 'Codespaces'] },
  { title: 'GitLab', url: 'https://gitlab.com', description: 'Git hosting، CI/CD داخلی، Container Registry، Kubernetes', category: 'Git Hosting', tags: ['Git', 'CI/CD', 'Self-hosted'] },
  { title: 'Gitea', url: 'https://gitea.io', description: 'Self-hosted Git service، سبک، Go', category: 'Self-hosted', tags: ['Self-hosted', 'Go', 'MIT'] },
  { title: 'Forgejo', url: 'https://forgejo.org', description: 'فورك Gitea، جامعه‌محور، федеراسیون', category: 'Self-hosted', tags: ['Self-hosted', 'Federation', 'AGPL'] },
  { title: 'GitHub CLI (gh)', url: 'https://cli.github.com', description: 'GitHub در ترمینال، PR، Issue، Release، Workflow', category: 'CLI', tags: ['CLI', 'GitHub', 'MIT'] },
  { title: 'GitButler', url: 'https://gitbutler.com', description: 'Virtual branches، commit stacking، undo commit', category: 'Git Client', tags: ['Git', 'Branch', 'Rust'] },
  { title: 'LazyGit', url: 'https://github.com/jesseduffield/lazygit', description: 'TUI برای Git، ساده و سریع', category: 'Git Client', tags: ['TUI', 'Git', 'Go'] },
  { title: 'GitUI', url: 'https://github.com/extrawurst/gitui', description: 'TUI سریع Rust برای Git', category: 'Git Client', tags: ['TUI', 'Git', 'Rust'] }
]
</script>

---

## 🔧 زبان‌ها و رانتایم‌ها

| زبان | نسخه پایدار | مدیریت بسته | لایسنس | نکته |
|------|-------------|-------------|---------|------|
| **Node.js** | 20 LTS | npm/yarn/pnpm | MIT | لنگ-ترم، اکوسیستم بزرگ |
| **Bun** | 1.1+ | bun (built-in) | MIT | سریع، تایپ‌اسکریپت پیش‌فرض |
| **Deno** | 2.0+ | deno (built-in) | MIT | امن پیش‌فرض، TS ذاتی |
| **Python** | 3.12+ | pip/uv/poetry | PSF | علم داده، وب، اتوماسیون |
| **Rust** | 1.78+ | cargo | MIT/Apache | حافظه‌ایمن، سریع، WASM |
| **Go** | 1.22+ | go modules | BSD | Concurrency، باینری واحد |
| **Zig** | 0.12+ | zig (built-in) | MIT | کنترل حافظه دستی، C interop |
| **Elixir** | 1.17+ | mix/hex | Apache | BEAM، Fault-tolerant |
| **Gleam** | 1.3+ | gleam (built-in) | Apache | تایپ‌سیف، BEAM/JS |
| **Bun** | 1.1+ | bun | MIT | All-in-one JS runtime |

<style module>
table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.9rem; }
th, td { padding: 0.75rem 1rem; text-align: right; border-bottom: 1px solid var(--vp-c-divider-light); }
th { background: var(--vp-c-bg-soft); font-weight: 600; color: var(--vp-c-text-1); }
td { color: var(--vp-c-text-2); }
tr:hover td { background: var(--vp-c-brand-soft); }
code { background: var(--vp-c-bg); padding: 0.125rem 0.375rem; border-radius: 4px; }
</style>