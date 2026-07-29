# dir-fa — دایرکتوری لینک‌های فارسی

> یک دایرکتوری جامع، دسته‌بندی شده و به‌روز از بهترین لینک‌های مفید، ابزارها و وب‌سایت‌های پرکاربرد برای کاربران فارسی‌زبان.

[![Deploy to Cloudflare Pages](https://github.com/maryoa61/dir-fa/actions/workflows/deploy.yml/badge.svg)](https://github.com/maryoa61/dir-fa/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Contributions Welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)](CONTRIBUTING.md)

## ✨ ویژگی‌ها

- 📚 **۱۰ دسته‌بندی اصلی** — اینترنت، برنامه‌نویسی، سرگرمی، ابزارها، آموزش، حریم خصوصی، موبایل، ابری، AI و متفرقه
- 🔍 **جستجوی لحظه‌ای** — Pagefind، کاملاً سمت کلاینت، بدون سرور
- 🌙 **حالت تاریک/روشن** — با ذخیره ترجیح کاربر
- 📱 **واکنش‌گرا** — تجربه بهینه روی موبایل، تبلت و دسکتاپ
- 🚀 **استقرار رایگان** — Cloudflare Pages با CDN جهانی و HTTPS
- 🤝 **جامعه‌محور** — مشارکت آسان از طریق GitHub Issues/PRs
- 🏷 **برچسب‌گذاری استاندارد** — دسته‌بندی 체계ی با تاکسونومی یکپارچه
- ⚡ **بسیار سریع** — VitePress + Vue 3، SSG، بهینه‌سازی شده

## 🚀 استقرار سریع (Deploy)

### پیش‌نیازها
- Node.js 20+
- حساب Cloudflare (برای Pages)
- حساب GitHub

### یک‌کلیک Deploy

[![Deploy to Cloudflare Pages](https://deploy.workers.cloudflare.com/button)](https://dash.cloudflare.com/pages/new?repo=maryoa61/dir-fa)

### استقرار دستی

```bash
# کلون ریپو
git clone https://github.com/maryoa61/dir-fa.git
cd dir-fa

# نصب وابستگی‌ها
npm install

# توسعه لوکال
npm run docs:dev

# بیلد تولید
npm run docs:build

# پیش‌نمایش بیلد
npm run docs:preview
```

### متغیرهای محیطی Cloudflare Pages

| متغیر | توضیح | ضروری |
|--------|--------|-------|
| `CLOUDFLARE_API_TOKEN` | توکن API با مجوز Pages:Edit | ✅ |
| `CLOUDFLARE_ACCOUNT_ID` | شناسه حساب Cloudflare | ✅ |

## 📁 ساختار پروژه

```
dir-fa/
├── .github/workflows/       # GitHub Actions (CI/CD)
├── docs/
│   ├── .vitepress/
│   │   ├── config.mts       # کانفیگ اصلی VitePress
│   │   ├── theme/
│   │   │   ├── Layout.vue   # لایه اصلی
│   │   │   ├── index.ts     # ثبت کامپوننت‌ها
│   │   │   ├── styles/      # CSS Variables (RTL، تم)
│   │   │   └── components/  # کامپوننت‌های Vue
│   ├── categories/          # فایل‌های دسته‌بندی (Markdown)
│   │   ├── internet.md
│   │   ├── programming.md
│   │   ├── entertainment.md
│   │   ├── tools.md
│   │   ├── education.md
│   │   ├── privacy.md
│   │   ├── mobile.md
│   │   ├── cloud.md
│   │   └── ai.md
│   ├── contribute/          # راهنماهای مشارکت
│   ├── index.md             # صفحه اصلی
│   ├── categories.md        # لیست دسته‌بندی‌ها
│   └── search.md            # صفحه جستجو
├── scripts/                 # اسکریپت‌های کمکی
│   ├── new-category.js
│   └── new-link.js
├── package.json
└── README.md
```

## 🛠 توسعه

### دستورات مفید

```bash
# سرور توسعه
npm run docs:dev

# بیلد تولید
npm run docs:build

# پیش‌نمایش بیلد
npm run docs:preview

# ساخت ایندکس جستجو
npm run build:search

# ایجاد دسته‌بندی جدید
npm run new:category -- --name "AI Agents" --slug "ai-agents" --emoji "🤖"

# افزودن لینک جدید
npm run new:link -- --title "Example" --url "https://example.com" --category "programming" --tags "رایگان,اپن‌سورس"
```

### اضافه کردن دسته‌بندی جدید

1. اسکریپت اجرا کنید یا فایل `docs/categories/NEW.md` بسازید
2. در `docs/.vitepress/config.mts` → `sidebar` اضافه کنید
3. در `docs/categories/index.md` آرایه `categories` آپدیت کنید
4. PR بفرستید

### اضافه کردن لینک جدید

1. Issue: [New Link Template](https://github.com/maryoa61/dir-fa/issues/new?template=new-link.yml)
2. یا PR مستقیم: فایل مربوطه در `docs/categories/` را ویرایش کنید

## 🤝 مشارکت

ما از هر نوع مشارکت استقبال می‌کنیم! لطفاً [Contributing Guide](docs/contribute/index.md) را بخوانید.

### راه‌های مشارکت

| روش | مناسب برای |
|------|-----------|
| [GitHub Issue](https://github.com/maryoa61/dir-fa/issues/new/choose) | گزارش لینک خراب، پیشنهاد لینک/دسته‌بندی، باگ |
| [Pull Request](https://github.com/maryoa61/dir-fa/compare) | اصلاح محتوا، کد، ترجمه، طراحی |
| [Discussions](https://github.com/maryoa61/dir-fa/discussions) | بحث، ایده، سوال، راهنمایی |

### قالب‌های Issue

- 🐛 **Broken Link Report** — لینک خراب/قدیمی
- ✨ **New Link Suggestion** — لینک مفید جدید
- 📂 **New Category RFC** — دسته‌بندی جدید
- 📝 **Content Correction** — اصلاح توضیح/برچسب/قیمت
- 🐛 **Bug Report** — باگ سایت/کامپوننت
- 💡 **Feature Request** — ویژگی جدید

## 📜 لایسنس

MIT License — آزاد برای استفاده، تغییر و توزیع. فایل [LICENSE](LICENSE) را ببینید.

## 🙌 تشکر

- [VitePress](https://vitepress.dev) — Static Site Generator
- [Vue.js](https://vuejs.org) — Framework
- [Pagefind](https://pagefind.app) — Static Search
- [Cloudflare Pages](https://pages.cloudflare.com) — Hosting
- [Vazirmatn Font](https://rastikerdar.github.io/vazirmatn/) — فونت فارسی
- همه [مشارکت‌کنندگان](https://github.com/maryoa61/dir-fa/graphs/contributors) ❤️

## 📞 تماس

- **Issues**: [GitHub Issues](https://github.com/maryoa61/dir-fa/issues)
- **Discussions**: [GitHub Discussions](https://github.com/maryoa61/dir-fa/discussions)
- **Maintainer**: [@maryoa61](https://github.com/maryoa61)

---

<div align="center">
  <strong>ساخته شده با ❤️ توسط جامعه فارسی‌زبان</strong>
</div>