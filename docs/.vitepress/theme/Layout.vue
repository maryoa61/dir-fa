<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { useData } from 'vitepress'
import './Layout.css'

const { frontmatter, isDark } = useData()
const showSidebar = ref(false)
const sidebarOpen = ref(false)
</script>

<template>
  <div class="vp-layout" :class="{ 'has-sidebar': sidebarOpen, dark: isDark }">
    <!-- Skip Link for Accessibility -->
    <a href="#main-content" class="skip-link">پرش به محتوای اصلی</a>

    <!-- Header -->
    <header class="vp-header" role="banner">
      <div class="vp-header-inner">
        <!-- Mobile Menu Button -->
        <button 
          class="vp-menu-toggle" 
          @click="sidebarOpen = !sidebarOpen"
          :aria-expanded="sidebarOpen"
          aria-label="منوی ناوبری"
          aria-controls="vp-sidebar"
        >
          <svg v-if="!sidebarOpen" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
          <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <!-- Logo & Title -->
        <a href="/" class="vp-logo" aria-label="دایرکتوری لینک‌های فارسی - خانه">
          <svg class="vp-logo-icon" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" width="32" height="32">
            <rect width="32" height="32" rx="8" fill="currentColor" opacity="0.15"/>
            <path d="M8 16L14 22L24 10" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="16" cy="16" r="6" stroke="currentColor" stroke-width="1.5"/>
          </svg>
          <span class="vp-logo-text">دایرکتوری لینک‌های فارسی</span>
        </a>

        <!-- Desktop Navigation -->
        <nav class="vp-nav desktop-only" role="navigation" aria-label="منوی اصلی">
          <a href="/" class="vp-nav-item" :class="{ active: frontmatter.layout === 'home' }">خانه</a>
          <a href="/categories/" class="vp-nav-item" :class="{ active: $page.relativePath.startsWith('categories') }">دسته‌بندی‌ها</a>
          <a href="/search/" class="vp-nav-item" :class="{ active: $page.relativePath.startsWith('search') }">جستجو</a>
          <a href="/contribute/" class="vp-nav-item" :class="{ active: $page.relativePath.startsWith('contribute') }">مشارکت</a>
        </nav>

        <!-- Actions -->
        <div class="vp-header-actions">
          <SearchBox class="desktop-only" />
          
          <button class="vp-theme-toggle" @click="toggleDark" :aria-label="isDark ? 'حالت روشن' : 'حالت تاریک'">
            <svg v-if="isDark" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="5"></circle>
              <line x1="12" y1="1" x2="12" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="23"></line>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
              <line x1="1" y1="12" x2="3" y2="12"></line>
              <line x1="21" y1="12" x2="23" y2="12"></line>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
            <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          </button>

          <a href="https://github.com/yourusername/dir-fa" target="_blank" rel="noopener noreferrer" class="vp-github-link" aria-label="مشاهده در گیت‌هاب">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
        </div>
      </div>
    </header>

    <!-- Mobile Sidebar Overlay -->
    <div v-if="sidebarOpen" class="vp-sidebar-overlay" @click="sidebarOpen = false" aria-hidden="true"></div>

    <!-- Sidebar -->
    <aside 
      id="vp-sidebar" 
      class="vp-sidebar" 
      :class="{ open: sidebarOpen }"
      role="navigation" 
      aria-label="منوی ناوبری"
    >
      <nav class="vp-sidebar-nav">
        <div class="vp-sidebar-header">
          <a href="/" class="vp-sidebar-logo">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" width="28" height="28">
              <rect width="32" height="32" rx="8" fill="currentColor" opacity="0.15"/>
              <path d="M8 16L14 22L24 10" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="16" cy="16" r="6" stroke="currentColor" stroke-width="1.5"/>
            </svg>
            <span>دایرکتوری لینک‌های فارسی</span>
          </a>
        </div>
        
        <ul class="vp-sidebar-list">
          <li><a href="/" class="vp-sidebar-link">🏠 خانه</a></li>
          <li><a href="/categories/" class="vp-sidebar-link">📂 دسته‌بندی‌ها</a></li>
          <li><a href="/search/" class="vp-sidebar-link">🔍 جستجو</a></li>
          <li><a href="/contribute/" class="vp-sidebar-link">🤝 مشارکت</a></li>
        </ul>

        <div class="vp-sidebar-footer">
          <div class="vp-sidebar-divider"></div>
          <SearchBox />
          <div class="vp-sidebar-theme">
            <button class="vp-theme-toggle" @click="toggleDark" :aria-label="isDark ? 'حالت روشن' : 'حالت تاریک'">
              <span>{{ isDark ? '☀️ حالت روشن' : '🌙 حالت تاریک' }}</span>
            </button>
          </div>
        </div>
      </nav>
    </aside>

    <!-- Main Content -->
    <main id="main-content" class="vp-main" role="main">
      <div class="vp-content-container">
        <slot />
      </div>
    </main>

    <!-- Footer -->
    <footer class="vp-footer" role="contentinfo">
      <div class="vp-footer-inner">
        <div class="vp-footer-links">
          <a href="https://github.com/yourusername/dir-fa" target="_blank" rel="noopener">گیت‌هاب</a>
          <a href="/contribute/guidelines/">قوانین مشارکت</a>
          <a href="https://github.com/yourusername/dir-fa/issues" target="_blank" rel="noopener">گزارش خطا</a>
        </div>
        <p class="vp-footer-copyright">
          منتشر شده تحت لایسنس MIT • ساخته شده با ❤️ توسط جامعه فارسی‌زبان • قدرت گرفته از VitePress
        </p>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'Layout',
  data() {
    return {
      sidebarOpen: false,
    }
  },
  computed: {
    isDark() {
      return this.$frontmatter?.dark !== false && (document.documentElement.classList.contains('dark') || window.matchMedia('(prefers-color-scheme: dark)').matches)
    }
  },
  methods: {
    toggleDark() {
      document.documentElement.classList.toggle('dark')
      localStorage.setItem('darkMode', document.documentElement.classList.contains('dark'))
    }
  },
  mounted() {
    const saved = localStorage.getItem('darkMode')
    if (saved === 'true') document.documentElement.classList.add('dark')
    else if (saved === 'false') document.documentElement.classList.remove('dark')
  }
}
</script>

<style scoped>
/* Layout Reset */
.vp-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  transition: background-color 0.25s, color 0.25s;
}

.skip-link {
  position: absolute;
  top: -100%;
  left: 50%;
  transform: translateX(-50%);
  padding: 0.75rem 1.5rem;
  background: var(--vp-c-brand);
  color: white;
  border-radius: 0 0 8px 8px;
  z-index: 1000;
  text-decoration: none;
  font-weight: 600;
}
.skip-link:focus { top: 0; }

/* Header */
.vp-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--vp-c-bg-soft);
  border-bottom: 1px solid var(--vp-c-divider);
  backdrop-filter: blur(8px);
}
.vp-header-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1.5rem;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.vp-logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: var(--vp-c-text-1);
  font-weight: 700;
  font-size: 1.125rem;
}
.vp-logo-icon { flex-shrink: 0; color: var(--vp-c-brand); }
.vp-logo-text { white-space: nowrap; }

/* Desktop Nav */
.vp-nav {
  display: flex;
  gap: 0.5rem;
}
.vp-nav-item {
  padding: 0.5rem 1rem;
  border-radius: 8px;
  text-decoration: none;
  color: var(--vp-c-text-2);
  font-weight: 500;
  font-size: 0.9375rem;
  transition: all 0.2s;
}
.vp-nav-item:hover { color: var(--vp-c-text-1); background: var(--vp-c-bg); }
.vp-nav-item.active { color: var(--vp-c-brand); background: var(--vp-c-brand-soft); }

/* Header Actions */
.vp-header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.vp-theme-toggle,
.vp-github-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  color: var(--vp-c-text-2);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
}
.vp-theme-toggle:hover,
.vp-github-link:hover {
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
}
.vp-github-link { text-decoration: none; }

/* Mobile Menu Toggle */
.vp-menu-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  border: none;
  background: transparent;
  color: var(--vp-c-text-1);
  cursor: pointer;
}
.vp-menu-toggle:hover { background: var(--vp-c-bg); }

/* Sidebar Overlay */
.vp-sidebar-overlay {
  position: fixed;
  inset: 0;
  z-index: 199;
  background: rgba(0,0,0,0.4);
  animation: fadeIn 0.2s ease;
}
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

/* Sidebar */
.vp-sidebar {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 280px;
  max-width: 85vw;
  z-index: 200;
  background: var(--vp-c-bg);
  border-left: 1px solid var(--vp-c-divider);
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
}
.vp-sidebar.open { transform: translateX(0); }
.vp-sidebar-nav { flex: 1; overflow-y: auto; padding: 1.5rem; }
.vp-sidebar-header { padding-bottom: 1.5rem; margin-bottom: 1rem; border-bottom: 1px solid var(--vp-c-divider); }
.vp-sidebar-logo {
  display: flex; align-items: center; gap: 0.75rem;
  color: var(--vp-c-text-1); text-decoration: none; font-weight: 700; font-size: 1.1rem;
}
.vp-sidebar-logo:hover { color: var(--vp-c-brand); }
.vp-sidebar-list { list-style: none; padding: 0; margin: 0; }
.vp-sidebar-link {
  display: block; padding: 0.875rem 1rem; margin: 0.25rem 0;
  border-radius: 10px; text-decoration: none; color: var(--vp-c-text-2);
  font-weight: 500; font-size: 1rem; transition: all 0.2s;
}
.vp-sidebar-link:hover { color: var(--vp-c-brand); background: var(--vp-c-brand-soft); }

.vp-sidebar-footer { padding: 1.5rem; border-top: 1px solid var(--vp-c-divider); }
.vp-sidebar-divider { height: 1px; background: var(--vp-c-divider); margin: 1rem 0; }
.vp-sidebar-theme .vp-theme-toggle {
  width: 100%; justify-content: flex-start; padding: 0.75rem 1rem;
  font-size: 1rem; font-weight: 500;
}

/* Main Content */
.vp-main { flex: 1; }
.vp-content-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  width: 100%;
  box-sizing: border-box;
}

/* Footer */
.vp-footer {
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  padding: 2rem 1.5rem;
  margin-top: auto;
}
.vp-footer-inner { max-width: 1280px; margin: 0 auto; text-align: center; }
.vp-footer-links { display: flex; justify-content: center; gap: 1.5rem; margin-bottom: 1rem; flex-wrap: wrap; }
.vp-footer-links a { color: var(--vp-c-text-2); text-decoration: none; font-size: 0.9rem; transition: color 0.2s; }
.vp-footer-links a:hover { color: var(--vp-c-brand); }
.vp-footer-copyright { color: var(--vp-c-text-3); font-size: 0.875rem; margin: 0; }

/* Responsive */
@media (max-width: 960px) {
  .vp-nav.desktop-only { display: none; }
  .vp-header-actions .desktop-only { display: none; }
  .vp-menu-toggle { display: flex; }
  .vp-header-inner { padding: 0 1rem; }
  .vp-content-container { padding: 1.5rem 1rem; }
}

@media (max-width: 640px) {
  .vp-sidebar { width: 100%; max-width: none; }
  .vp-logo-text { display: none; }
  .vp-footer-links { gap: 1rem; }
}

/* Dark mode handled by VitePress root .dark class */
</style>