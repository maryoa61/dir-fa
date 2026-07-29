---
layout: page
title: ایجاد دسته‌بندی جدید
description: راهنمای پیشنهاد و ایجاد دسته‌بندی جدید در دایرکتوری
---

# 📂 ایجاد دسته‌بندی جدید

روند پیشنهاد، بررسی و اضافه کردن یک دسته‌بندی (Category) یا زیرمجموعه (Subcategory) جدید.

---

## 🤔 قبل از پیشنهاد

**پرسش‌های کلیدی:**
1. آیا این موضوع در دسته‌بندی‌های موجود جا نمی‌شود؟
2. آیا حداقل ۵-۱۰ لینک معتبر برای پر کردن آن داریم؟
3. آیا برای مخاطب فارسی‌زبان مفید و پرجستجو است؟
4. آیا تداخل با زیرمجموعه‌های فعلی دارد؟

اگر جوابها **بله** است → ادامه دهید.

---

## 📝 مرحله ۱: باز کردن RFC Issue

به [New Category Template](https://github.com/maryoa61/dir-fa/issues/new?template=new-category.yml) بروید و پر کنید:

```yaml
title: "[RFC] Category: نام پیشنهادی"
labels: ["rfc", "enhancement"]
```

**فیلدها:**
| فیلد | مثال |
|--------|-------|
| **Category Name** | `AI Agents` |
| **Parent Category** | `ai` (یا `new` برای اصلی) |
| **Persian Name** | `عامل‌های هوشمند` |
| **Description** | `ابزارها و فریم‌ورک‌های agenteic AI، اتوماسیون، RAG` |
| **Icon/Emoji** | `🤖` |
| **Color (Hex)** | `#8b5cf6` |
| **Sample Links (5+)** | 1. LangChain - ...<br>2. AutoGPT - ...<br>... |
| **Justification** | `موضوع داغ، ۵۰+ ابزار جدید، جستجوی بالا` |

---

## 🗣 مرحله ۲: بحث جامعه (Discussion Period)

- Issue باز می‌ماند **۷-۱۴ روز**
- اعضای جامعه: 👍/👎، نظر، لینک پیشنهاد می‌دهند
- Maintainers: بررسی تداخل، namnig، ساختاری بودن

**معیارهای پذیرش:**
- ✅ ۵+ 👍 از مشارکت‌کنندگان فعال
- ✅ حداقل ۵ لینک باکیفیت ارائه شده
- ✅ تداخل با دسته‌های موجود نیست
- ✅ نام و آیکون مناسب فارسی

---

## ✅ مرحله ۳: تایید و اجرا

اگر پذیرفته شد:
1. Issue با `approved` برچسب‌گذاری می‌شود
2. Maintainer یا Contributor پیاده‌سازی می‌کند:
   - فایل Markdown در `docs/categories/`
   - آپدیت `config.mts` (Sidebar)
   - آپدیت `docs/categories/index.md` (Category Grid)
3. PR مرج می‌شود → دیپلوی اتوماتیک

---

## 🛠 پیاده‌سازی تکنیکی (برای Contributors)

### ۱. فایل Markdown بسازید
`docs/categories/NEW_CATEGORY.md` (از فایل‌های موجود کپی کنید):

```markdown
---
layout: page
title: نام فارسی دسته‌بندی
description: توضیح کوتاه برای SEO و کارت دسته‌بندی
---

# نام فارسی دسته‌بندی

توضیح کامل‌تر اینجا...

<CategoryGrid :categories="subcategories" />

<script setup>
import CategoryGrid from '.vitepress/theme/components/CategoryGrid.vue'

const subcategories = [
  { slug: 'subcat1', name: 'زیرمجموعه ۱', emoji: '🔧', description: '...', count: 8, updated: '2024-12-01', color: '#3b82f6' },
  { slug: 'subcat2', name: 'زیرمجموعه ۲', emoji: '📦', description: '...', count: 5, updated: '2024-11-28', color: '#10b981' },
]
</script>

---

## 🔧 زیرمجموعه ۱

<LinkGrid :links="linksSubcat1" />

<script setup>
import LinkGrid from '.vitepress/theme/components/LinkGrid.vue'

const linksSubcat1 = [
  { title: 'Example', url: 'https://example.com', description: 'توضیح', category: 'Subcat1', tags: ['رایگان', 'اپن‌سورس'], pricing: 'رایگان', status: 'active' },
]
</script>
```

### ۲. Sidebar در `config.mts` آپدیت کنید

```typescript
sidebar: {
  '/categories/': [
    {
      text: 'دسته‌بندی‌ها',
      items: [
        // ... existing
        { text: '🤖 هوش مصنوعی', link: '/categories/ai/' },
        { text: '🤖 عامل‌های هوشمند', link: '/categories/ai-agents/' },  // NEW
      ]
    }
  ]
}
```

### ۳. Category Grid در `docs/categories/index.md` آپدیت کنید

```javascript
const categories = [
  // ... existing
  {
    name: 'عامل‌های هوشمند',
    icon: '🤖',
    count: 13,
    link: '/categories/ai-agents/',
    description: 'فریم‌ورک‌ها و ابزارهای Agentic AI',
    tags: ['Agent', 'RAG', 'Automation', 'LLM'],
    color: '#8b5cf6'
  }
]
```

### ۴. تست و PR

```bash
pnpm docs:build  # باید بدون خطا بیلد شود
```

---

## 📋 چک‌لیست دسته‌بندی جدید

| مورد | توضیح |
|------|-------|
| ☐ **RFC Issue** باز و تایید شده |
| ☐ **فایل Markdown** با فرمت صحیح |
| ☐ **زیرمجموعه‌ها** تعریف شده (حداقل ۲) |
| ☐ **لینک‌های نمونه** در هر زیرمجموعه (حداقل ۳) |
| ☐ **Sidebar** در `config.mts` آپدیت شده |
| ☐ **Category Grid** در `categories/index.md` آپدیت شده |
| ☐ **آیکون/اموجی** منحصر به فرد |
| ☐ **رنگ Hex** با سایر تداخل نداره |
| ☐ **بیلد موفق** `pnpm docs:build` |
| ☐ **PR** با توضیح کامل باز شده |

---

## 🎨 راهنمای نامگذاری و طراحی

### نام فارسی
- کوتاه، توصیفی، رایج
- از اصطلاحات تخصصی بی‌نیاز (مگر جامعه هدف فنی باشد)
- مثال: ✅ `هوش مصنوعی` ❌ `Large Language Models`

### آیکون
- اموجی واحد (Unicode Emoji)
- بصری و مرتبط
- در سایز ۲۴px خوانا باشد

### رنگ (Hex)
- از پالت VitePress/Theme استفاده کنید:
  - Blue: `#3b82f6` (اینترنت، برنامه‌نویسی)
  - Green: `#10b981` (امنیت، اپن‌سورس، لینوکس)
  - Amber: `#f59e0b` (ابزار، موبایل)
  - Red: `#ef4444` (سرگرمی، استریم)
  - Purple: `#8b5cf6` (AI، ابری)
  - Cyan: `#06b6d4` (تعليم، مستندات)
  - Pink: `#ec4899` (طراحی، مدیا)
  - Lime: `#84cc16` (ابزارهای CLI، DevOps)

### Slug (URL)
- انگلیسی، kebab-case
- کوتاه، SEO-friendly
- مثال: `ai-agents`، `privacy-tools`، `cloud-storage`

---

## ❓ سوالات متداول

### زیرمجموعه یا دسته اصلی؟
- **زیرمجموعه**: اگر طبیعیاً زیر دسته‌ای موجود می‌افتد (مثلا `VPN` زیر `Privacy`)
- **دسته اصلی**: اگر حوزه وسیعی دارد و ۳+ زیرمجموعه طبیعی دارد

### چند زیرمجموعه نیاز است؟
حداقل ۲، ایده‌آل ۳-۶. بیشتر از ۸ شاید شلوغ باشد.

### اگر بعداً خالی بماند؟
Maintainers به طور دوره‌ای بررسی می‌کنند. زیرمجموعه‌های خالی > ۶ ماه → بایگانی/حذف.

---

## 📞 کمک نیاز دارید؟

- [Discussions](https://github.com/maryoa61/dir-fa/discussions) — ایده را پیش از RFC بپرسید
- Maintainers را در Issue منشن کنید: `@maryoa61`
- فایل‌های موجود در `docs/categories/` را کپی/تغییر دهید — آسان‌ترین راه

---

> **نکته**: ما ترجیح می‌دهیم دسته‌بندی‌های کمتر اما پر و باکیفیت داشته باشیم تا دسته‌بندی‌های زیاد و خالی. کیفیت بر كمیت.