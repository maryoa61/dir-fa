---
layout: page
title: مشارکت در پروژه
description: راهنمای مشارکت در دایرکتوری لینک‌های فارسی
---

# 🤝 مشارکت در دایرکتوری لینک‌های فارسی

این پروژه توسط جامعه فارسی‌زبان ساخته و نگهداری می‌شود. هر نوع مشارکتی — از اصلاح یک لینک خراب تا اضافه کردن دسته‌بندی جدید — ارزشمند و از جانب ما قدردانی شده است.

---

## 🚀 راه‌های مشارکت

### ۱. گزارش لینک خراب یا قدیمی
اگر لینکی کار نمی‌کند، تغییر کرده یا حذف شده:
1. به [Issues](https://github.com/maryoa61/dir-fa/issues/new?template=broken-link.yml) بروید
2. قالب «Broken Link Report» را پر کنید
3. Submit کنید — ما در کمتر از ۴۸ ساعت بررسی می‌کنیم

### ۲. پیشنهاد لینک جدید
لینک مفیدی می‌شناسید که در لیست نیست؟
1. [Issue جدید](https://github.com/maryoa61/dir-fa/issues/new?template=new-link.yml) باز کنید
2. اطلاعات لینک را تکمیل کنید:
   - **عنوان**: نام سایت/سرویس
   - **آدرس**: URL مستقیم
   - **توضیح**: ۱-۲ جمله توضیحی
   - **دسته‌بندی**: کدام زیرمجموعه؟
   - **برچسب‌ها**: مثل `رایگان`، `اپن‌سورس`، `حریم‌خصوصی`، `موبایل`
   - **وضعیت**: `active` / `maintenance` / `deprecated`
   - **قیمت‌گذاری**: `رایگان` / `فریمیوم` / `پریمیوم` / `خرید`

### ۳. ایجاد دسته‌بندی جدید
پیشنهاد دسته‌بندی جدید دارید؟
1. [RFC Issue](https://github.com/maryoa61/dir-fa/issues/new?template=new-category.yml) باز کنید
2. دلیل، نام پیشنهادی، زیرمجموعه‌ها و ۵+ لینک نمونه را ارائه دهید
3. پس از بحث جامعه و تایید، ما آن را اضافه می‌کنیم

### ۴. اصلاح محتوا (Straight to PR)
برای اصلاحات کوچک (تایپو، لینک، توضیح):
1. فایل مربوطه را در `docs/categories/` پیدا کنید
2. دکمه **Edit** (پنسل) را در گیت‌هاب بزنید
3. تغییرات را اعمال و PR بفرستید

---

## 📝 استانداردهای محتوا

### فرمت لینک (Frontmatter در جداول Markdown)
```markdown
| **عنوان** | آدرس | توضیح کوتاه | دسته | برچسب‌ها | قیمت | وضعیت |
|-----------|------|-------------|-------|----------|------|-------|
| **Example** | https://example.com | توضیح ۱-۲ جمله‌ای | Category | `tag1`, `tag2` | رایگان | active |
```

### برچسب‌های استاندارد (Tag Taxonomy)

| گروه | برچسب‌ها |
|-------|----------|
| **قیمت‌گذاری** | `رایگان`، `فریمیوم`، `پریمیوم`، `خرید`، `اشتراک`، `दान` |
| **لایسنس/منبع** | `اپن‌سورس`، `FOSS`، `MIT`، `GPL`، `AGPL`، `Apache-2`، `Proprietary` |
| **حریم‌خصوصی** | `حریم‌خصوصی`، `E2EE`، `بدون-لاگ`، ` ناشناس`، `خودمیزبانی`، `سوییس`، `یوئی` |
| **پلتفرم** | `وب`، `اندروید`، `آی‌او‌اس`، `ویندوز`، `مک`، `لینوکس`، `CLI`، `دسکتاپ`، `موبایل` |
| **فنی** | `API`، `CLI`، `Docker`، `Kubernetes`، `Self-hosted`، `P2P`، `فدرسیو`، `WebRTC` |
| **کاربرد** | `استریم`، `دانلود`، `ابزار`، `توسعه`، `آموزش`، `امنیت`، `مدیاسنتر`، `بک‌آپ` |
| **زبان** | `فارسی`، `انگلیسی`، `چندزبانه`، `RTL` |

### وضعیت لینک (Status)
| مقدار | Meaning |
|--------|---------|
| `active` | کار می‌کند، در دسترس |
| `maintenance` | در حال تعمیر، موقتا قطع |
| `limited` | محدود (مثلا فقط ایران، نیاز به VPN، Invite-only) |
| `deprecated` | منسوخ، جایگزین شده، استفاده نکنید |
| `unknown` | وضعیت مشخص نیست |

---

## 🛠 راهنمای توسعه (Development)

### پیش‌نیازها
- Node.js 20+
- pnpm (یا npm/yarn)

### اجرا لوکال
```bash
# کلون ریپو
git clone https://github.com/maryoa61/dir-fa.git
cd dir-fa

# نصب وابستگی‌ها
pnpm install

# سرور توسعه
pnpm docs:dev

# بیلد تولید
pnpm docs:build

# پیش‌نمایش بیلد
pnpm docs:preview
```

### ساختار پروژه
```
docs/
├── .vitepress/
│   ├── config.mts          # کانفیگ اصلی
│   ├── theme/
│   │   ├── index.ts        # ثبت کامپوننت‌ها
│   │   ├── Layout.vue      # لایه اصلی
│   │   ├── styles/         # CSS Variables
│   │   └── components/     # کامپوننت‌های Vue
│   │       ├── LinkCard.vue
│   │       ├── LinkGrid.vue
│   │       ├── CategoryGrid.vue
│   │       ├── TagBadge.vue
│   │       ├── SearchBox.vue
│   │       ├── SearchPage.vue
│   │       └── LastUpdated.vue
├── categories/             # فایل‌های دسته‌بندی (Markdown)
│   ├── internet.md
│   ├── programming.md
│   ├── entertainment.md
│   ├── tools.md
│   ├── education.md
│   ├── privacy.md
│   ├── mobile.md
│   ├── cloud.md
│   └── ai.md
├── contribute/             # راهنماهای مشارکت
│   ├── add-link.md
│   ├── new-category.md
│   └── guidelines.md
├── index.md                # صفحه اصلی
├── categories.md           # لیست دسته‌بندی‌ها
├── search.md               # صفحه جستجو
└── public/                 # استاتیک‌ها (logo، favicon، _headers)
```

### اضافه کردن دسته‌بندی جدید
1. فایل `docs/categories/NEW_CATEGORY.md` بسازید (از فایل‌های موجود الگو بگیرید)
2. در `config.mts` → `sidebar` → `/categories/` آیتم جدید اضافه کنید
3. در `docs/categories/index.md` → آرایه `categories` ایتم جدید اضافه کنید

---

## ✅ چک‌لیست Pull Request

قبل از باز کردن PR، مطمئن شوید:
- [ ] لینک‌ها با `https://` شروع می‌شوند (truly HTTPS)
- [ ] لینک‌هاRedirect ندارند (مستقیم به مقصد)
- [ ] توضیحات خلاصه و مفید هستند (نه کپی پیج)
- [ ] برچسب‌ها از [Tag Taxonomy](#برچسب‌های-استاندارد-tag-taxonomy) استفاده شده
- [ ] وضعیت لینک (`active`/`maintenance`/...) درست ست شده
- [ ] جدول Markdown فرمت درستی دارد (Pipe `|` align شده)
- [ ] دسته‌بندی در جای درست قرار دارد
- [ ] `pnpm docs:build` بدون خطا اجرا می‌شود

---

## 📋 قالب‌های Issue

گیت‌هاب دارای قالب‌های از پیش‌تعریف شده است:
- **🐛 Broken Link Report** — گزارش لینک خراب
- **✨ New Link Suggestion** — پیشنهاد لینک جدید
- **📂 New Category RFC** — درخواست دسته‌بندی جدید
- **📝 Content Correction** — اصلاح محتوای موجود
- **🐛 Bug Report** — باگ سایت/کامپوننت
- **💡 Feature Request** — درخواست ویژگی جدید

---

## 💬 ارتباط با ما

- **GitHub Discussions**: برای بحث‌های عمومی، ایده‌ها و پرسش‌ها
- **GitHub Issues**: برای باگ، پیشنهاد محتوا، RFC
- **Pull Requests**: برای مشارکت مستقیم در کد/محتوا

---

## 🏷 برچسب‌های Issue/PR

| برچسب | کاربرد |
|--------|--------|
| `content` | مربوط به محتوای لینک/دسته‌بندی |
| `bug` | باگ در سایت/کامپوننت |
| `enhancement` | بهبود UI/UX/Feature |
| `good first issue` | مناسب برای اولین مشارکت |
| `help wanted` | نیاز به کمک جامعه |
| `rfc` | Request for Comments (دسته‌بندی جدید) |
| `documentation` | اصلاح داکیومنت/راهنما |

---

## 🙌 تشکر از مشارکت‌کنندگان

همه کسانی که Issue باز می‌کنند، PR می‌فرستند، تایپو می‌گیرند یا ایده می‌دهند — این پروژه متعلق به شماست.

<a href="https://github.com/maryoa61/dir-fa/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=maryoa61/dir-fa" alt="Contributors" />
</a>

---

> **نکته**: اگر مطمئن نیستید تغییر شما مناسب است یا نه، ابتدا یک **Issue** یا **Discussion** باز کنید. ما خوشحال می‌شویم قبل از زحمت کدنویسی، با هم صحبت کنیم.