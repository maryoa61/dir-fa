---
layout: page
title: همه دسته‌بندی‌ها
description: لیست کامل دسته‌بندی‌های دایرکتوری لینک‌های فارسی
---

<CategoryGrid :categories="categories" />

<script setup>
import CategoryGrid from '.vitepress/theme/components/CategoryGrid.vue'

const categories = [
  {
    name: 'اینترنت و مرورگر',
    icon: '🌐',
    count: 24,
    link: '/categories/internet/',
    description: 'مرورگرها، موتورهای جستجو، افزونه‌ها، پراکسی و ابزارهای وب',
    tags: ['مرورگر', 'جستجو', 'حریم خصوصی', 'افزونه', 'DNS', 'Proxy']
  },
  {
    name: 'برنامه‌نویسی و توسعه',
    icon: '💻',
    count: 42,
    link: '/categories/programming/',
    description: 'ویرایشگرها، فریم‌ورک‌ها، کتابخانه‌ها، ابزارهای CI/CD و دیباگ',
    tags: ['VS Code', 'Git', 'Node.js', 'Python', 'Rust', 'Go', 'Docker', 'CI/CD']
  },
  {
    name: 'سرگرمی و استریم',
    icon: '🎬',
    count: 38,
    link: '/categories/entertainment/',
    description: 'سایت‌های استریم فیلم/سریال، موزیک، کتاب، انیمه و بازی',
    tags: ['فیلم', 'سریال', 'موزیک', 'کتاب', 'انیمه', 'بازی', 'زیرنویس']
  },
  {
    name: 'ابزارهای آنلاین',
    icon: '🛠',
    count: 31,
    link: '/categories/tools/',
    description: 'مبدل‌ها، فرمت‌ها، ژنراتورها، محاسبه‌گرها و ابزارهای کاربردی وب',
    tags: ['JSON', 'Regex', 'CSS', 'تصویر', 'ویدیو', 'PDF', 'Base64', 'Hash']
  },
  {
    name: 'آموزش و یادگیری',
    icon: '📚',
    count: 29,
    link: '/categories/education/',
    description: 'پلتفرم‌های آموزشی، دوره‌ها، مستندات، ویدیوهای آموزشی و مراجع',
    tags: ['برنامه‌نویسی', 'زبان', 'دانشگاه', 'مهارت', 'رایگان', 'گواهی‌نامه']
  },
  {
    name: 'حریم خصوصی و امنیت',
    icon: '🔒',
    count: 18,
    link: '/categories/privacy/',
    description: 'VPN، رمزنگاری، مدیریت رمز، پریویت، ناشناس ماندن در وب',
    tags: ['VPN', 'رمزنگاری', 'Password Manager', 'TOR', 'DNS', 'Firewall']
  },
  {
    name: 'موبایل و اپلیکیشن',
    icon: '📱',
    count: 22,
    link: '/categories/mobile/',
    description: 'اپلیکیشن‌های اندروید/iOS، فایل‌های APK، ماژول‌های Magisk، روت',
    tags: ['اندروید', 'iOS', 'APK', 'Magisk', 'Termux', 'F-Droid', 'Xposed']
  },
  {
    name: 'ابری و ذخیره‌سازی',
    icon: '☁️',
    count: 15,
    link: '/categories/cloud/',
    description: 'درایوهای رایگان، بک‌آپ، اشتراک فایل، سینک و استوریج S3',
    tags: ['Google Drive', 'Mega', 'Dropbox', 'S3', 'WebDAV', 'Nextcloud', 'Rclone']
  },
  {
    name: 'هوش مصنوعی',
    icon: '🤖',
    count: 26,
    link: '/categories/ai/',
    description: 'چت‌بات‌ها،Generative AI، پرامپت‌های مهندسی، مدل‌های متن‌باز',
    tags: ['ChatGPT', 'Claude', 'Stable Diffusion', 'LLaMA', 'Prompt', 'API']
  },
  {
    name: 'سایر و متفرقه',
    icon: '📦',
    count: 12,
    link: '/categories/misc/',
    description: 'لینک‌های منحصر به فرد، ابزارهای تخصصی و موارد غیرمختصه',
    tags: ['کانال تلگرام', 'دسکورد', 'ردیت', 'ویکی', 'اخبار', 'RSS']
  }
]
</script>

---

## 🔤 جستجوی سریع بر اساس برچسب
<TagCloud :tags="allTags" />

<script setup>
import TagCloud from '.vitepress/theme/components/TagCloud.vue'

const allTags = [
  'مرورگر', 'جستجو', 'حریم خصوصی', 'افزونه', 'DNS', 'Proxy',
  'VS Code', 'Git', 'Node.js', 'Python', 'Rust', 'Go', 'Docker', 'CI/CD',
  'فیلم', 'سریال', 'موزیک', 'کتاب', 'انیمه', 'بازی', 'زیرنویس',
  'JSON', 'Regex', 'CSS', 'تصویر', 'ویدیو', 'PDF', 'Base64', 'Hash',
  'برنامه‌نویسی', 'زبان', 'دانشگاه', 'مهارت', 'رایگان', 'گواهی‌نامه',
  'VPN', 'رمزنگاری', 'Password Manager', 'TOR', 'DNS', 'Firewall',
  'اندروید', 'iOS', 'APK', 'Magisk', 'Termux', 'F-Droid', 'Xposed',
  'Google Drive', 'Mega', 'Dropbox', 'S3', 'WebDAV', 'Nextcloud', 'Rclone',
  'ChatGPT', 'Claude', 'Stable Diffusion', 'LLaMA', 'Prompt', 'API',
  'کانال تلگرام', 'دسکورد', 'ردیت', 'ویکی', 'اخبار', 'RSS'
]
</script>

<style module>
/* Inherits from global styles */
</style>