# ابزارهای آنلاین

مبدل‌ها، فرمت‌کننده‌ها، ژنراتورها، محاسبه‌گرها و ابزارهای وب بدون نصب.

<CategoryGrid :categories="subcategories" />

<script setup>
import CategoryGrid from '.vitepress/theme/components/CategoryGrid.vue'

const subcategories = [
  { slug: 'formatters', name: 'فرمت‌کننده‌ها', emoji: '🎨', description: 'JSON، YAML، XML، SQL، CSS، HTML، Markdown', count: 8, updated: '2024-12-01', color: '#3b82f6' },
  { slug: 'converters', name: 'مبدل‌ها', emoji: '🔄', description: 'Base64، Hash، Unit، Color، Timestamp، Currency', count: 10, updated: '2024-11-28', color: '#10b981' },
  { slug: 'generators', name: 'ژنراتورها', emoji: '⚡', description: 'UUID، Password، QR، Barcode، Lorem Ipsum، Mock Data', count: 7, updated: '2024-12-05', color: '#f59e0b' },
  { slug: 'dev-tools', name: 'ابزار توسعه', emoji: '🛠', description: 'Regex، JWT، Cron، MIME، User Agent، HTTP Status', count: 9, updated: '2024-12-03', color: '#ef4444' },
  { slug: 'media-tools', name: 'رسانه', emoji: '🖼', description: 'Image Optimize، Video Convert، Audio، EXIF، Metadata', count: 8, updated: '2024-11-30', color: '#8b5cf6' },
  { slug: 'text-tools', name: 'متن و تحلیل', emoji: '📝', description: 'Word Count، Diff، Readability، Case Convert، Slugify', count: 6, updated: '2024-12-02', color: '#ec4899' },
  { slug: 'network-tools', name: 'شبکه و وب', emoji: '🌐', description: 'DNS، WHOIS، SSL، Headers، Redirect، Performance', count: 7, updated: '2024-11-29', color: '#06b6d4' },
  { slug: 'crypto-tools', name: 'رمزنگاری', emoji: '🔐', description: 'Encrypt/Decrypt، Sign/Verify، PGP، Age، SSH Keygen', count: 5, updated: '2024-12-04', color: '#84cc16' }
]
</script>

---

## 🎨 فرمت‌کننده‌ها (Formatters/Beautifiers)

<LinkGrid :links="formatters" />

<script setup>
import LinkGrid from '.vitepress/theme/components/LinkGrid.vue'

const formatters = [
  { title: 'JSON Formatter', url: 'https://jsonformatter.org', description: 'فرمت، ولیدیت، مینیفای، JSON ↔ CSV/XML/YAML', category: 'JSON', tags: ['Format', 'Validate', 'Convert'], status: 'active' },
  { title: 'JSON Crack', url: 'https://jsoncrack.com', description: 'نمایش گرافیکی درختی JSON/YAML/XML/TOML', category: 'Visualizer', tags: ['Graph', 'Interactive', 'Open Source'], status: 'active' },
  { title: 'Prettier Playground', url: 'https://prettier.io/playground', description: 'فرمت کد آنلاین (JS/TS/CSS/HTML/JSON/MD/YAML)', category: 'Code', tags: ['Prettier', 'Multi-lang', 'Config'], status: 'active' },
  { title: 'SQL Formatter', url: 'https://sql-formatter.com', description: 'فرمت SQL، پشتیبانی از Dialectهای مختلف', category: 'SQL', tags: ['SQL', 'Dialects', 'Open Source'], status: 'active' },
  { title: 'XML Formatter', url: 'https://xmlformatter.org', description: 'فرمت، ولیدیت، مینیفای XML', category: 'XML', tags: ['XML', 'Validate', 'XSD'], status: 'active' },
  { title: 'YAML Formatter', url: 'https://yamlformatter.com', description: 'فرمت، ولیدیت YAML ↔ JSON', category: 'YAML', tags: ['YAML', 'JSON', 'Validate'], status: 'active' },
  { title: 'CSS Beautifier', url: 'https://beautifier.io', description: 'فرمت CSS/SCSS/Less، مینیفای', category: 'CSS', tags: ['CSS', 'SCSS', 'Minify'], status: 'active' },
  { title: 'HTML Formatter', url: 'https://htmlformatter.com', description: 'فرمت HTML، انکود موجودیت‌ها', category: 'HTML', tags: ['HTML', 'Entities', 'Encode'], status: 'active' }
]
</script>

---

## 🔄 مبدل‌ها (Converters)

| ابزار | تبدیل‌ها | ویژگی | Open Source |
|------|----------|-------|-------------|
| **Base64.guru** | Base64 ↔ Text/File/Image | Encode/Decode، فایل | خیر |
| **CyberChef** | ۲۰۰+ عملیات (Enc/Dec/Hash/Compress) | The Cyber Swiss Army Knife | بله (Apache) |
| **Hash Generator** | MD5، SHA1، SHA256، SHA512، Bcrypt | File/Text، Compare | خیر |
| **Unix Timestamp** | Epoch ↔ Human Date | Timezone، Milliseconds | - |
| **Color Converter** | Hex ↔ RGB ↔ HSL ↔ CMYK ↔ LAB | Palette، Contrast، WCAG | - |
| **Unit Converter** | Length، Weight، Temp، Speed، Data | ۵۰+ واحد | - |
| **Currency Converter** | ۱۷۰+ ارز | Rates API، Historical | - |
| **Image Converter** | WebP، AVIF، JPG، PNG، SVG، ICO | Batch، Resize، Quality | - |
| **Video Converter** | MP4، WebM، MOV، GIF، HLS | FFmpeg.wasm، Browser | بله |
| **Audio Converter** | MP3، WAV، FLAC، OGG، M4A | Bitrate، Sample Rate | - |

---

## ⚡ ژنراتورها (Generators)

<LinkGrid :links="generators" />

<script setup>
const generators = [
  { title: 'UUID Generator', url: 'https://uuidgenerator.net', description: 'v1، v4، v7، ULID، NanoID، Bulk', category: 'ID', tags: ['v4', 'v7', 'ULID', 'Bulk'], status: 'active' },
  { title: 'Password Generator', url: 'https://bitwarden.com/password-generator', description: 'Entropy، Passphrase، PIN، Custom charset', category: 'Security', tags: ['Entropy', 'Passphrase', 'Open Source'], status: 'active' },
  { title: 'QR Code Generator', url: 'https://qrco.de', description: 'URL، Text، vCard، WiFi، Email، Logo', category: 'QR', tags: ['vCard', 'WiFi', 'Logo', 'SVG'], status: 'active' },
  { title: 'Barcode Generator', url: 'https://barcode.tec-it.com', description: 'Code128، EAN، UPC، QR، DataMatrix، PDF417', category: 'Barcode', tags: ['Code128', 'EAN', 'DataMatrix'], status: 'active' },
  { title: 'Lorem Ipsum', url: 'https://lipsum.com', description: 'پاراگراف، کلمه، بایت، HTML، Markdown', category: 'Text', tags: ['HTML', 'Markdown', 'Bytes'], status: 'active' },
  { title: 'Mockaroo', url: 'https://mockaroo.com', description: 'Test Data: CSV/JSON/SQL/Excel، ۱۰۰۰ ردیف رایگان', category: 'Mock Data', tags: ['CSV', 'JSON', 'SQL', 'API'], status: 'active' },
  { title: 'JSON Generator', url: 'https://json-generator.com', description: 'Template-based، Nested، Functions، CLI', category: 'Mock Data', tags: ['Template', 'Nested', 'CLI'], status: 'active' }
]
</script>

---

## 🛠 ابزارهای توسعه (Dev Tools)

| ابزار | کارکرد | API | Open Source |
|------|--------|-----|-------------|
| **Regex101** | تست/دیباگ Regex (PCRE/JS/Python/Go) | بله | خیر |
| **JWT.io** | Decode/Verify/Generate JWT | بله | بله |
| **Crontab.guru** | توضیح Cron Expression | خیر | بله |
| **MIME Types** | جستجوی MIME/Extension | خیر | بله |
| **User Agent Parser** | Parse UA String | بله | بله |
| **HTTP Status Codes** | مرجع کامل کدها | خیر | بله |
| **Public APIs** | لیست APIهای رایگان | بله | بله |
| **API Layer** | بازار API (Weather، IP، Currency) | بله | خیر |
| **Postman Echo** | تست Request/Response | بله | خیر |

---

## 🖼 ابزارهای رسانه (Media Tools)

<LinkGrid :links="mediaTools" />

<script setup>
const mediaTools = [
  { title: 'Squoosh', url: 'https://squoosh.app', description: 'بهینه‌سازی تصویر (WebP/AVIF/JXL)،Resize،Compare', category: 'Image', tags: ['WebP', 'AVIF', 'Compare', 'PWA'], status: 'active' },
  { title: 'Sharp (Web)', url: 'https://sharp.pixelplumber.com', description: 'Resize، Format، Pipeline، Metadata', category: 'Image', tags: ['Resize', 'Pipeline', 'Node'], status: 'active' },
  { title: 'FFmpeg.wasm', url: 'https://ffmpegwasm.netlify.app', description: 'Video/Audio Convert در مرورگر', category: 'Video', tags: ['WASM', 'Browser', 'FFmpeg'], status: 'active' },
  { title: 'Exif.tools', url: 'https://exif.tools', description: 'View/Edit/Remove EXIF، GPS، Metadata', category: 'Metadata', tags: ['EXIF', 'GPS', 'Privacy'], status: 'active' },
  { title: 'ImageOptim Online', url: 'https://imageoptim.com', description: 'Lossless Compression، PNG/JPG/GIF', category: 'Image', tags: ['Lossless', 'Batch'], status: 'active' },
  { title: 'Audio Cutter', url: 'https://audiocutter.pro', description: 'Trim، Fade، Convert، Merge در مرورگر', category: 'Audio', tags: ['Trim', 'Fade', 'WASM'], status: 'active' },
  { title: 'Video Compressor', url: 'https://videocompressor.io', description: 'Compress Video، Target Size، Browser', category: 'Video', tags: ['Compress', 'Target Size', 'WASM'], status: 'active' },
  { title: 'GIF Maker', url: 'https://gifmaker.me', description: 'Images/Video → GIF، Resize، Speed، Loop', category: 'GIF', tags: ['Video→GIF', 'Speed', 'Loop'], status: 'active' }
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