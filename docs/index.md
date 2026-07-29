---
layout: home
title: دایرکتوری لینک‌های فارسی
description: مجموعه‌ای دسته‌بندی شده از بهترین لینک‌های مفید، ابزارها و وب‌سایت‌های پرکاربرد برای کاربران فارسی‌زبان
hero:
  name: دایرکتوری لینک‌های فارسی
  text: 发现最好的资源
  tagline: "مجموعه‌ای کامل از لینک‌های کاربردی، ابزارها و وب‌سایت‌های پرکاربرد — دسته‌بندی شده، به‌روز و رایگان"
  actions:
    - theme: brand
      text: شروع کاوش
      link: /categories/
    - theme: alt
      text: مشارکت در پروژه
      link: /contribute/
  image:
    src: /logo.svg
    alt: دایرکتوری لینک‌های فارسی

features:
  - icon: 📚
    title: دسته‌بندی هوشمند
    details: بیش از ۱۰ دسته‌بندی اصلی و زیرمجموعه‌های زیاد برای یافتن سریع آنچه نیاز دارید
  - icon: 🔍
    title: جستجوی لحظه‌ای
    details: جستجوی کامل‌متن با Pagefind — بدون سرور، کاملاً سمت کلاینت
  - icon: 🌙
    title: حالت تاریک/روشن
    details: پشتیبانی کامل از تم تاریک و روشن با ذخیره ترجیح کاربر
  - icon: 📱
    title: کاملاً واکنش‌گرا
    details: تجربه بهینه روی موبایل، تبلت و دسکتاپ
  - icon: 🔄
    title: همیشه به‌روز
    details: آپدیت‌های مداوم از طریق جامعه فارسی‌زبان در گیت‌هاب
  - icon: 🚀
    title: استقرار رایگان
    details: میزبانی رایگان روی Cloudflare Pages با HTTPS و CDN جهانی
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
    tags: ['مرورگر', 'جستجو', 'حریم خصوصی', 'افزونه']
  },
  {
    name: 'برنامه‌نویسی و توسعه',
    icon: '💻',
    count: 42,
    link: '/categories/programming/',
    description: 'ویرایشگرها، فریم‌ورک‌ها، کتابخانه‌ها، ابزارهای CI/CD و دیباگ',
    tags: ['VS Code', 'Git', 'Node.js', 'Python', 'Rust']
  },
  {
    name: 'سرگرمی و استریم',
    icon: '🎬',
    count: 38,
    link: '/categories/entertainment/',
    description: 'سایت‌های استریم فیلم/سریال، موزیک، کتاب، انیمه و بازی',
    tags: ['فیلم', 'سریال', 'موزیک', 'کتاب', 'انیمه']
  },
  {
    name: 'ابزارهای آنلاین',
    icon: '🛠',
    count: 31,
    link: '/categories/tools/',
    description: 'مبدل‌ها، فرمت‌ها، ژنراتورها، محاسبه‌گرها و ابزارهای کاربردی وب',
    tags: ['JSON', 'Regex', 'CSS', 'تصویر', 'ویدیو']
  },
  {
    name: 'آموزش و یادگیری',
    icon: '📚',
    count: 29,
    link: '/categories/education/',
    description: 'پلتفرم‌های آموزشی، دوره‌ها، مستندات، ویدیوهای آموزشی و مراجع',
    tags: ['برنامه‌نویسی', 'زبان', 'دانشگاه', 'مهارت', 'رایگان']
  },
  {
    name: 'حریم خصوصی و امنیت',
    icon: '🔒',
    count: 18,
    link: '/categories/privacy/',
    description: 'VPN، رمزنگاری، مدیریت رمز، پریویت، ناشناس ماندن در وب',
    tags: ['VPN', 'رمزنگاری', 'Password Manager', 'TOR', 'DNS']
  },
  {
    name: 'موبایل و اپلیکیشن',
    icon: '📱',
    count: 22,
    link: '/categories/mobile/',
    description: 'اپلیکیشن‌های اندروید/iOS، فایل‌های APK، ماژول‌های Magisk، روت',
    tags: ['اندروید', 'iOS', 'APK', 'Magisk', 'Termux']
  },
  {
    name: 'ابری و ذخیره‌سازی',
    icon: '☁️',
    count: 15,
    link: '/categories/cloud/',
    description: 'درایوهای رایگان، بک‌آپ، اشتراک فایل، Синک و استوریج S3',
    tags: ['Google Drive', 'Mega', 'Dropbox', 'S3', 'WebDAV']
  },
  {
    name: 'هوش مصنوعی',
    icon: '🤖',
    count: 26,
    link: '/categories/ai/',
    description: 'چت‌بات‌ها،生成式 AI، پرامپت‌های مهندسی، مدل‌های متن‌باز',
    tags: ['ChatGPT', 'Claude', 'Stable Diffusion', 'LLaMA', 'Prompt']
  },
  {
    name: 'سایر و متفرقه',
    icon: '📦',
    count: 12,
    link: '/categories/misc/',
    description: 'لینک‌های منحصر به فرد، ابزارهای تخصصی و موارد غیرمختصه',
    tags: ['کانال تلگرام', 'دسکورد', 'ريدیت', 'ویکی', 'اخبار']
  }
]
</script>

---

## 📊 آمار کلی
<div class="stats-grid">
  <div class="stat-card">
    <span class="stat-number">{{ totalLinks }}+</span>
    <span class="stat-label">لینک معتبر</span>
  </div>
  <div class="stat-card">
    <span class="stat-number">{{ categories.length }}</span>
    <span class="stat-label">دسته‌بندی اصلی</span>
  </div>
  <div class="stat-card">
    <span class="stat-number">{{ totalSubcategories }}+</span>
    <span class="stat-label">زیرمجموعه</span>
  </div>
  <div class="stat-card">
    <span class="stat-number">۷/۲۴</span>
    <span class="stat-label">دسترسی آزاد</span>
  </div>
</div>

<script setup>
const totalLinks = 257
const totalSubcategories = 48
</script>

---

## 🆕 جدیدترین لینک‌های اضافه شده
<LatestLinks :links="latestLinks" />

<script setup>
import LatestLinks from '.vitepress/theme/components/LatestLinks.vue'

const latestLinks = [
  { title: 'Raycast', url: 'https://raycast.com', desc: 'لانچر قدرتمند مک‌او‌اس با اکستنشن‌های زیاد', category: 'ابزارها', date: '۲۰۲۴-۱۲-۱۵', tags: ['مک', 'لانچر', 'رایگان'] },
  { title: 'Obsidian', url: 'https://obsidian.md', desc: 'نوت‌برداری مبتنی بر مارک‌داون با گراف دانش', category: 'برنامه‌نویسی', date: '۲۰۲۴-۱۲-۱۰', tags: ['نوت', 'Markdown', 'PKM'] },
  { title: 'Perplexity AI', url: 'https://perplexity.ai', desc: 'موتور جستجوی هوش مصنوعی با استناد منبع', category: 'هوش مصنوعی', date: '۲۰۲۴-۱۲-۰۸', tags: ['AI', 'جستجو', 'رایگان'] },
  { title: 'Proton Drive', url: 'https://proton.me/drive', desc: 'ذخیره‌سازی ابری رمزنگاری‌شده و پرایوت', category: 'ابری', date: '۲۰۲۴-۱۲-۰۵', tags: ['حریم خصوصی', 'رمزنگاری', 'رایگان'] },
  { title: 'Heroicons', url: 'https://heroicons.com', desc: 'آیکون‌های SVG زیبا و رایگان از سازندگان Tailwind', category: 'طراحی', date: '۲۰۲۴-۱۲-۰۱', tags: ['آیکون', 'SVG', 'Tailwind', 'رایگان'] }
]
</script>

---

## 🤝 مشارکت کنید
این پروژه توسط جامعه فارسی‌زبان ساخته و نگهداری می‌شود. شما هم می‌توانید به آن کمک کنید:

<div class="contribute-grid">
  <div class="contribute-card">
    <h3>➕ افزودن لینک جدید</h3>
    <p>یک لینک مفید پیدا کردید؟ از طریق PR یا Issue به ما پیشنهاد دهید.</p>
    <a href="/contribute/add-link/" class="vp-button medium brand">راهنمای افزودن لینک</a>
  </div>
  <div class="contribute-card">
    <h3>🐛 گزارش لینک خراب</h3>
    <p>لینکی کار نمی‌کند؟ Issue باز کنید تا بررسی و جایگزین شود.</p>
    <a href="https://github.com/maryoa61/dir-fa/issues/new?template=broken-link.yml" class="vp-button medium alt" target="_blank">گزارش لینک خراب</a>
  </div>
  <div class="contribute-card">
    <h3>📝 ایجاد دسته‌بندی</h3>
    <p>پیشنهاد دارید برای دسته‌بندی جدید؟ RFC باز کنید.</p>
    <a href="/contribute/new-category/" class="vp-button medium brand">راهنمای دسته‌بندی</a>
  </div>
</div>

<style module>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1rem;
  margin: 2rem 0;
}
.stat-card {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider-light);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s;
}
.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--vp-shadow-2);
}
.stat-number {
  display: block;
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--vp-c-brand);
  line-height: 1.2;
}
.stat-label {
  display: block;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
  margin-top: 0.25rem;
}
.contribute-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
}
.contribute-card {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider-light);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
}
.contribute-card h3 {
  margin-top: 0;
  margin-bottom: 0.75rem;
  font-size: 1.1rem;
}
.contribute-card p {
  color: var(--vp-c-text-2);
  margin-bottom: 1rem;
  font-size: 0.95rem;
}
@media (max-width: 640px) {
  .stat-number { font-size: 2rem; }
}
</style>