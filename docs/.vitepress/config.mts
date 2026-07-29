import { defineConfig } from 'vitepress'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  lang: 'fa-IR',
  dir: 'rtl',
  title: 'دایرکتوری لینک‌های فارسی',
  description: 'مجموعه‌ای دسته‌بندی شده از بهترین لینک‌های مفید، ابزارها و وب‌سایت‌های پرکاربرد به زبان فارسی',
  
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'preconnect', href: 'https://cdn.jsdelivr.net' }],
    ['meta', { name: 'theme-color', content: '#2563eb' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
  ],

  themeConfig: {
    logo: '/logo.svg',
    
    nav: [
      { text: 'خانه', link: '/' },
      { text: 'دسته‌بندی‌ها', link: '/categories/' },
      { text: 'جستجو', link: '/search/' },
      { text: 'مشارکت', link: '/contribute/' },
    ],

    sidebar: {
      '/categories/': [
        {
          text: 'دسته‌بندی‌ها',
          items: [
            { text: 'همه دسته‌بندی‌ها', link: '/categories/' },
            { text: '🌐 اینترنت و مرورگر', link: '/categories/internet/' },
            { text: '💻 برنامه‌نویسی و توسعه', link: '/categories/programming/' },
            { text: '🎬 سرگرمی و استریم', link: '/categories/entertainment/' },
            { text: '🛠 ابزارهای آنلاین', link: '/categories/tools/' },
            { text: '📚 آموزش و یادگیری', link: '/categories/education/' },
            { text: '🔒 حریم خصوصی و امنیت', link: '/categories/privacy/' },
            { text: '📱 موبایل و اپلیکیشن', link: '/categories/mobile/' },
            { text: '☁️ ابری و ذخیره‌سازی', link: '/categories/cloud/' },
            { text: '🤖 هوش مصنوعی', link: '/categories/ai/' },
          ]
        }
      ],
      '/contribute/': [
        {
          text: 'راهنمای مشارکت',
          items: [
            { text: 'شروع کار', link: '/contribute/' },
            { text: 'افزودن لینک جدید', link: '/contribute/add-link/' },
            { text: 'ایجاد دسته‌بندی', link: '/contribute/new-category/' },
            { text: 'قوانین و استانداردها', link: '/contribute/guidelines/' },
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/yourusername/dir-fa' },
    ],

    footer: {
      message: 'منتشر شده تحت لایسنس MIT',
      copyright: 'ساخته شده با ❤️ توسط جامعه فارسی‌زبان',
    },

    search: {
      provider: 'local',
      options: {
        locales: {
          fa: {
            translations: {
              button: { buttonText: 'جستجو', buttonAriaLabel: 'جستجو در سایت' },
              modal: { 
                displayDetails: 'نمایش جزئیات', 
                resetButtonTitle: 'پاک کردن جستجو', 
                backButtonTitle: 'بازگشت',
                noResultsText: 'نتیجه‌ای یافت نشد',
                footer: { selectText: 'انتخاب', navigateText: 'ناوبری' }
              }
            }
          }
        }
      }
    },

    outline: { level: [2, 3], label: 'در این صفحه' },
    lastUpdated: { text: 'به‌روزرسانی شده در', formatOptions: { dateStyle: 'full', locale: 'fa-IR' } },
    docFooter: { prev: 'صفحه قبل', next: 'صفحه بعد' },
    langMenuLabel: 'زبان',
    returnToTopLabel: 'بازگشت به بالا',
    sidebarMenuLabel: 'منو',
    darkModeSwitchLabel: 'حالت تاریک',
    lightModeSwitchTitle: 'تبدیل به حالت روشن',
    darkModeSwitchTitle: 'تبدیل به حالت تاریک',
  },

  vite: {
    resolve: {
      alias: {
        '@theme': fileURLToPath(new URL('./theme', import.meta.url)),
      }
    },
    build: {
      minify: 'terser',
      terserOptions: { compress: { drop_console: true, drop_debugger: true } },
      cssCodeSplit: true,
    },
    ssr: { noExternal: ['vitepress'] }
  },

  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' },
    lineNumbers: true,
    toc: { level: [2, 3] },
  },

  sitemap: { hostname: 'https://dir-fa.ir' },
  cleanUrls: true,
  metaChunk: true,
})