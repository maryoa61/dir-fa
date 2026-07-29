# اینترنت و مرورگر

دسته‌بندی ابزارها، مرورگرها و سرویس‌های مرتبط با وب و اینترنت.

<CategoryGrid :categories="subcategories" />

<script setup>
import CategoryGrid from '.vitepress/theme/components/CategoryGrid.vue'

const subcategories = [
  { slug: 'browsers', name: 'مرورگرها', emoji: '🌐', description: 'مرورگرهای اصلی، فوکس بر حریم خصوصی و سبک', count: 8, updated: '2024-12-01', color: '#3b82f6' },
  { slug: 'search-engines', name: 'موتورهای جستجو', emoji: '🔍', description: 'موتورهای جستجوی جایگزین، پرایوت و تخصصی', count: 6, updated: '2024-11-28', color: '#10b981' },
  { slug: 'extensions', name: 'افزونه‌های مرورگر', emoji: '🧩', description: 'افزونه‌های کاربری، حریم خصوصی، بلاک تبلیغ و توسعه', count: 12, updated: '2024-12-05', color: '#f59e0b' },
  { slug: 'dns-proxy', name: 'DNS و پراکسی', emoji: '🔀', description: 'سرورهای DNS، پراکسی، VPN و ابزارهای دور زدن فیلترینگ', count: 9, updated: '2024-11-30', color: '#ef4444' },
  { slug: 'download-managers', name: 'مدیریت دانلود', emoji: '⬇️', description: 'دانلود منیجرها، تسریع‌کننده‌ها و ابزارهای تورنت', count: 5, updated: '2024-11-25', color: '#8b5cf6' },
  { slug: 'web-tools', name: 'ابزارهای وب', emoji: '🛠', description: 'ابزارهای آنلاین برای توسعه، تست و آنالیز وب', count: 7, updated: '2024-12-03', color: '#06b6d4' }
]
</script>

---

## 🌐 مرورگرهای پیشنهادی

| مرورگر | ویژگی‌ها | پلتفرم | لایسنس |
|----------|----------|---------|---------|
| **Firefox** | حریم خصوصی قوی، بازمنبع، انعطاف‌پذیر | همه | MPL 2.0 |
| **LibreWolf** | فایرفاکس هاردند، بدون تلmetry | لینوکس/ویندوز/مک | MPL 2.0 |
| **Brave** | بلاک پیش‌فرض تبلیغ/رصد،kriptو | همه | MPL 2.0 |
| **Ungoogled Chromium** | کرومیوم بدون وابستگی گوگل | همه | BSD |
| **Vivaldi** | قابل سفارشی‌سازی بالا، ابزارهای內建 | همه | Proprietary |
| **Floorp** | مبتنی بر فایرفاکس، تمرکز حریم خصوصی | همه | MPL 2.0 |
| **Zen Browser** | ظریف، مینیمال، مبتنی بر فایرفاکس | مک/لینوکس | MPL 2.0 |
| **Mullvad Browser** | تور بدون تور، از Mullvad VPN | همه | MPL 2.0 |

---

## 🔍 موتورهای جستجوی جایگزین

| موتور | ویژگی | حریم خصوصی | منبع |
|-------|-------|-------------|------|
| **DuckDuckGo** | معروف، بدون رصد | عالی | بسته |
| **Startpage** | نتایج گوگل بدون رصد | عالی | بسته |
| **Brave Search** | ایندکس مستقل، AI | عالی | بخشی باز |
| **SearXNG** | متافر، خودمیزبانی | عالی | AGPL |
| **Kagi** | پرمیوم، بدون تبلیغ، شخصی‌سازی | عالی | بسته |
| **Mojeek** | ایندکس مستقل британی | خوب | بسته |

---

## 🧩 افزونه‌های ضروری

<LinkGrid :links="essentialExtensions" />

<script setup>
import LinkGrid from '.vitepress/theme/components/LinkGrid.vue'

const essentialExtensions = [
  { title: 'uBlock Origin', url: 'https://github.com/gorhill/uBlock', description: 'بلاک‌کننده تبلیغ و رصد مؤثر و سبک', category: 'افزونه', tags: ['بلاک تبلیغ', 'حریم خصوصی', 'بازمنبع'] },
  { title: 'Privacy Badger', url: 'https://privacybadger.org', description: 'یادگیری و بلاک رصدکننده‌ها', category: 'افزونه', tags: ['حریم خصوصی', 'EFF', 'بازمنبع'] },
  { title: 'HTTPS Everywhere', url: 'https://www.eff.org/https-everywhere', description: 'اجبار HTTPS روی سایت‌ها', category: 'افزونه', tags: ['امنیت', 'EFF', 'منسوخ'] },
  { title: 'Decentraleyes', url: 'https://decentraleyes.org', description: 'مصونیت از CDNهای مرکزی', category: 'افزونه', tags: ['حریم خصوصی', 'CDN', 'بازمنبع'] },
  { title: 'Cookie AutoDelete', url: 'https://github.com/Cookie-AutoDelete/Cookie-AutoDelete', description: 'حذف خودکار کوکی‌ها', category: 'افزونه', tags: ['کوکی', 'حریم خصوصی', 'بازمنبع'] },
  { title: 'Bitwarden', url: 'https://bitwarden.com', description: 'مدیر رمز عبور بازمنبع', category: 'افزونه', tags: ['رمز عبور', 'بازمنبع', 'امنیت'] },
  { title: 'SponsorBlock', url: 'https://sponsor.ajay.app', description: 'رد اسپانسرهای یوتیوب', category: 'افزونه', tags: ['یوتیوب', 'بازمنبع', 'جامعه'] },
  { title: 'Return YouTube Dislike', url: 'https://returnyoutubedislike.com', description: 'بازگرداندن دیسلایک یوتیوب', category: 'افزونه', tags: ['یوتیوب', 'بازمنوع'] },
  { title: 'Enhancer for YouTube', url: 'https://github.com/rfcx/Enhancer-for-YouTube', description: 'کنترل کامل یوتیوب', category: 'افزونه', tags: ['یوتیوب', 'بازمنبع'] },
  { title: 'Dark Reader', url: 'https://darkreader.org', description: 'حالت تاریک برای همه سایت‌ها', category: 'افزونه', tags: ['UI', 'حالت تاریک', 'بازمنبع'] },
  { title: 'Vimium', url: 'https://vimium.github.io', description: 'ناوبری با کیبورد مثل ویم', category: 'افزونه', tags: ['کیبورد', 'ویم', 'بازمنبع'] },
  { title: 'SingleFile', url: 'https://github.com/gildas-lormeau/SingleFile', description: 'ذخیره صفحه به عنوان فایل HTML واحد', category: 'افزونه', tags: ['بایگانی', 'HTML', 'بازمنبع'] }
]
</script>

<style module>
table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.9rem; }
th, td { padding: 0.75rem 1rem; text-align: right; border-bottom: 1px solid var(--vp-c-divider-light); }
th { background: var(--vp-c-bg-soft); font-weight: 600; color: var(--vp-c-text-1); }
td { color: var(--vp-c-text-2); }
tr:hover td { background: var(--vp-c-brand-soft); }
code { background: var(--vp-c-bg); padding: 0.125rem 0.375rem; border-radius: 4px; }
</style>