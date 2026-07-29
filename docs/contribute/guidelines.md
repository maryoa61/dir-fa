---
layout: page
title: راهنمای مشارکت
description: قوانین، استانداردها و فرآیند مشارکت در دایرکتوری لینک‌های فارسی
---

# 🤝 راهنمای مشارکت در dir-fa

خوش آمدید! این پروژه توسط جامعه فارسی‌زبان ساخته و نگهداری می‌شود. هر مشارکتی — کوچک یا بزرگ — ارزشمند است.

---

## 📋 فهرست مطالب

- [سلوك مهربانانه (Code of Conduct)](#-code-of-conduct)
- [انواع مشارکت](#-انواع-مشارکت)
- [استانداردهای لینک](#-استانداردهای-لینک)
- [برچسب‌های استاندارد (Tag Taxonomy)](#-برچسب‌های-استاندارد-tag-taxonomy)
- [فرآیند Pull Request](#-فرآیند-pull-request)
- [مرور کد (Code Review)](#-مرور-کد-code-review)
- [نمایه مشارکت‌کنندگان](#-نمایه-مشارکت‌کنندگان)

---

## 📜 Code of Conduct

ما از [Contributor Covenant v2.1](https://www.contributor-covenant.org/version/2/1/code_of_conduct/) پیروی می‌کنیم. خلاصه:

| ✅ می‌پذیریم | ❌ نمی‌پذیریم |
|-------------|-------------|
| احترام متقابل | توهین، تحقیر، تبعیض |
| نقد سازنده | حملات شخصی |
| صبر با تازه‌واردها | Gatekeeping |
| تمرکز بر محتوای مفید | اسپم، تبلیغ، Self-promotion بی‌رویه |

**گزارش наруش:** از [این فرم](https://github.com/maryoa61/dir-fa/issues/new?template=conduct-report.yml) یا به طور مستقیم به `@maryoa61` پیام دهید.

---

## 🎯 انواع مشارکت

| نوع | توضیح | سختی | شروع از کجا |
|------|-------|--------|-------------|
| 🔗 **افزودن لینک** | لینک مفید جدید پیشنهاد دادن | ⭐ | [Add Link Guide](/contribute/add-link/) |
| 📂 **دسته‌بندی جدید** | پیشنهاد Category/Subcategory | ⭐⭐ | [New Category RFC](/contribute/new-category/) |
| 🐛 **گزارش لینک خراب** | لینکی کار نمی‌کند / قدیمی شده | ⭐ | [Broken Link Template](https://github.com/maryoa61/dir-fa/issues/new?template=broken-link.yml) |
| ✏️ **اصلاح اطلاعات** | توضیح، برچسب، قیمت، وضعیت | ⭐ | Edit on GitHub (✏️ آیکون صفحه) |
| 🌐 **ترجمه/به فارسی‌سازی** | ترجمه توضیحات، اصلاح فارسی | ⭐⭐ | صفحات با آیکون 🌐 |
| 💻 **کد/ویژگی** | کامپوننت، جستجو، Theme، Script | ⭐⭐⭐ | [Good First Issues](https://github.com/maryoa61/dir-fa/labels/good%20first%20issue) |
| 📖 **مستندات** | راهنما، FAQ، Contribute Guide | ⭐ | این صفحه و زیرمجموعه‌ها |
| 🎨 **طراحی/UX** | Logo، آیکون، CSS، Accessibility | ⭐⭐ | Issues با برچسب `design` |

---

## ✅ استانداردهای لینک (Link Standards)

هر لینک باید این معیارها را داشته باشد:

### الزاماتی (Must Have)

| معیار | توضیح |
|--------|-------|
| **HTTPS** | لینک با `https://` شروع شود |
| **مستقیم** | نه Redirector، نه Shortlink، مستقیم به سرویس |
| **فارسی/فارسی‌پسند** | محتوای اصلی فارسی باشد یا رابط کاربری فارسی داشته باشد |
| **معتبر/قابل اعتماد** | سابقه سوءاستفاده، مال‌ویر، فیشینگ نداشته باشد |
| **مفید برای مخاطب** | مشکل واقعی را حل کند، نه تبلیغ صرف |
| **منحصر به فرد** | تکرار لینک موجود نباشد |

### توصیه‌شده (Should Have)

| معیار | توضیح |
|--------|-------|
| **بدون لاگین اجباری** | محتوای اصلی بدون ثبت‌نام قابل دسترسی باشد |
| **بدون تبلیغات агреسیو** | UX خراب نشود (Popover، Malvertising، Crypto-miner) |
| **API/Export** | برای ابزارها: خروجی JSON، CSV، API موجود باشد |
| **Self-hostable** | برای سرویس‌ها: گزینه Self-host وجود داشته باشد |
| **Open Source** | کد باز باشد (GitHub/GitLab/Gitea) |

---

## 🏷 برچسب‌های استاندارد (Tag Taxonomy)

**استفاده از برچسب‌های زیر الزامی/توصیه شده است تا فیلترها و جستجو کار کند.**

### 💰 قیمت‌گذاری (Pricing) — **یکی الزامی**
| برچسب | تعریف |
|--------|--------|
| `رایگان` | کاملاً رایگان، بدون محدودیت اصلی |
| `فریمیوم` | رایگان با محدودیت، پریمیوم برای بیشتر |
| `پریمیوم` | فقط پریمیوم، یا رایگان بسیار محدود |
| `خرید` | خرید یک‌باره (Lifetime) |
| `اشتراک` | اشتراک ماهانه/سالانه اجباری |
| `دان` | Donationware، حمایت اختیاری |

### 🔒 حریم‌خصوصی و امنیت (Privacy/Security)
| برچسب | تعریف |
|--------|--------|
| `E2EE` | رمزنگاری End-to-End |
| `بدون-لاگ` | No-logs policy (معمولاً VPN) |
| `ناشناس` | بدون نیاز به اطلاعات شخصی |
| `خودمیزبانی` | Self-hostable (Docker، Binary، Helm) |
| `سوییس` | Swiss jurisdiction |
| `یوئی` | EU/GDPR compliant |
| `اپن‌سورس` | کد منبع باز (FOSS) |

### 📄 لایسنس (License) — برای ابزارهای اپن‌سورس
`MIT`، `Apache-2`، `GPL-3`، `AGPL-3`، `MPL-2`، `BSD-3`، `Unlicense`، `Proprietary`

### 💻 پلتفرم (Platform)
`وب`، `اندروید`، `آی‌او‌اس`، `ویندوز`، `مک`، `لینوکس`، `CLI`، `ترمینال`، `دسکتاپ`، `موبایل`، `برآزوی`، `سرویس`

### 📦 دسته‌بندی موضوعی (Category Tags) — از زیرمجموعه‌ها
`VPN`، `رمزنگاری`، `Password Manager`، `TOR`، `DNS`، `Firewall`، `آنتی‌ویروس`، `SandBox`، `مرورگر`، `جستجو`، `افزونه`، `Proxy`، `فیلم`، `سریال`، `موزیک`، `کتاب`، `انیمه`، `بازی`، `زیرنویس`، `داکر`، `کوبرنتیز`، `CI/CD`، `Git`، `VS Code`، `نیم`، `پایتون`، `راست`، `گولنگ`، `تایپ‌اسکریپت`، `React`، `Vue`، `Svelte`، `Astro`، `Next.js`، `Tailwind`، `PostgreSQL`، `Redis`، `MongoDB`، `SQLite`، `S3`، `Rclone`، `Sync`، `Backup`، `File Sharing`، `P2P`، `WebRTC`، `BitTorrent`، `IPFS`، `AI`، `LLM`، `ChatGPT`، `Claude`، `Stable Diffusion`، `ComfyUI`، `LoRA`، `Fine-tuning`، `RAG`، `Vector DB`، `Embeddings`، `Prompt Engineering`، `Code Gen`، `Copilot`، `Cursor`

---

## 🔄 فرآیند Pull Request

### ۱. Fork & Clone
```bash
git clone https://github.com/YOUR_USERNAME/dir-fa.git
cd dir-fa
pnpm install
```

### ۲. Branch بسازید
```bash
git checkout -b add/link-awesome-tool
# یا
git checkout -b fix/typo-privacy-page
# یا
git checkout -b feat/ai-agents-category
```

### ۳. تغییرات انجام دهید
- فایل‌های Markdown در `docs/categories/` ویرایش کنید
- یا کامپوننت/اسکریپت در `.vitepress/theme/` اضافه کنید

### ۴. تست لوکال
```bash
pnpm docs:dev      # پیش‌نمایش زنده
pnpm docs:build    # بیلد پروداکشن (باید بدون خطا پاس شود)
```

### ۵. Commit با پیام معنادار
```bash
git add .
git commit -m "add: Awesome Tool - privacy-focused file sync

- Add to cloud/sync-tools
- Tags: E2EE, Self-hosted, Open Source, Free
- Pricing: Free
- Closes #123"
```

**Conventional Commits پیشنهادی:**
| Prefix | Usage |
|--------|-------|
| `add:` | لینک/دسته‌بندی جدید |
| `fix:` | اصلاح اطلاعات/لینک خراب |
| `update:` | آپدیت توضیح/برچسب/قیمت |
| `remove:` | حذف لینک منسوخ/خراب |
| `refactor:` | ریفکتور کد/ساختار |
| `docs:` | مستندات/راهنما |
| `chore:` | Dependency، Config، Scripts |

### ۶. Push و PR باز کنید
```bash
git push origin your-branch
# بعد در GitHub: Compare & Pull Request
```

**PR Template پر کنید:**
- توضیح تغییرات
- لینک Issue مرتبط (`Closes #123`)
- اسکرین‌شوت (اگر UI تغییر کرده)
- چک‌لیست: `pnpm docs:build` می‌گذرد، Линت می‌گذرد

---

## 👀 مرور کد (Code Review)

| نوع تغییر | Reviewer | زمان تقریبی |
|-----------|----------|-------------|
| لینک جدید/اصلاح | هر Maintainer | < ۲۴ ساعت |
| دسته‌بندی جدید | ۲ Maintainer + RFC Approved | ۲-۳ روز |
| کد/کامپوننت | Maintainer با تجربه Vue/VitePress | ۱-۲ روز |
| مستندات | هر Contributor | < ۱۲ ساعت |

**معیارهای Merge:**
- ✅ `pnpm docs:build` سبز است
- ✅ لینک‌ها کار می‌کنند (بررسی دستی یا Link Checker)
- ✅ برچسب‌های استاندارد استفاده شده
- ✅ پیام Commit معنادار
- ✅ بدون تبلیغ/Spam/Self-promotion بی‌رویه

---

## 🌟 نمایه مشارکت‌کنندگان

همه مشارکت‌کنندگان در [Contributors Page](https://github.com/maryoa61/dir-fa/graphs/contributors) و صفحه `CONTRIBUTORS.md` لیست می‌شوند.

**انواع مشارکت شناخته‌شده:**
- 💻 Code (کامپوننت، اسکریپت، بیلد)
- 📖 Documentation (مستندات، ترجمه، راهنما)
- 🔗 Links (افزودن/اصلاح لینک‌ها)
- 📂 Categories (سازماندهی، دسته‌بندی)
- 🐛 Bug Reports (گزارش لینک خراب، باگ UI)
- 💡 Ideas (RFC، پیشنهاد ویژگی، طراحی)
- 🎨 Design (Logo، CSS، Accessibility، Icon)
- ❓ Answering (پاسخ در Discussions، Issues)

---

## ❓ سوالات متداول مشارکت

### باید برنامه‌نویس باشم؟
**نه.** بیشتر مشارکت‌ها ویرایش فایل‌های Markdown است — فقط Git و GitHub بلد باشید. ویرایش آنلاین GitHub هم کار می‌کند (دکمه ✏️ روی هر صفحه).

### لینک من رد شد، اعتراض کنم؟
بله. در Issue مربوطهReason بپرسید. Maintainers دلیل می‌دهند. اگر با استدلال موافق نیستید، در Discussions بگذارید.

### چقدر طول می‌کشد مرج شود؟
- لینک/اصلاح: معمولاً < ۲۴ ساعت
- دسته‌بندی جدید: ۲-۳ روز (بابت RFC)
- کد/پیچیده: ۱-۲ روز

### می‌توانم مستقیماً به Main کامیت کنم؟
**نه.** همه تغییرات از طریق PR + Review می‌روند. حتی Maintainers هم.

### Self-promotion اجازه دارد؟
**فقط اگر واقعاً مفید و استانداردها را دارد.** لینک به پروژه خودتان باbiaित्यشفاف (`Self-hosted`، `Open Source`، `Free`) و در دسته درست، پذیرفته می‌شود. تبلیغ صرف، پنهان کردن affiliation، یا اسپم → رد.

---

## 📞 ارتباط با تیم

- **GitHub Discussions:** [github.com/maryoa61/dir-fa/discussions](https://github.com/maryoa61/dir-fa/discussions) — سوالات، ایده‌ها، راهنما
- **Issues:** باگ، لینک خراب، درخواست ویژگی
- **Maintainers:** `@maryoa61` (Lead)

---

> **یادتان باشد:** این پروژه از **شما** ساخته شده. هر ویرایش کوچک، یک گام به سمت دایرکتوری بهتر است. ممنون که اینجاید! ❤️