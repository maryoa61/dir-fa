# سرگرمی و استریم

سایت‌های استریم فیلم، سریال، موزیک، کتاب، انیمه و بازی.

<CategoryGrid :categories="subcategories" />

<script setup>
import CategoryGrid from '.vitepress/theme/components/CategoryGrid.vue'

const subcategories = [
  { slug: 'streaming-movies', name: 'استریم فیلم و سریال', emoji: '🎬', description: 'سایت‌های xem phim، сериал، با زیرنویس فارسی', count: 12, updated: '2024-12-01', color: '#ef4444' },
  { slug: 'anime', name: 'انیمه و مانگا', emoji: '🎌', description: 'استریم انیمه، خواندن مانگا، ترکرها', count: 8, updated: '2024-11-28', color: '#ec4899' },
  { slug: 'music', name: 'موزیک و پادکست', emoji: '🎵', description: 'استریم موزیک، دانلود، پادکست، lời bài hát', count: 7, updated: '2024-12-05', color: '#8b5cf6' },
  { slug: 'books', name: 'کتاب و کتاب‌صوتی', emoji: '📚', description: 'کتاب الکترونیکی، کتاب‌صوتی، PDF، EPUB', count: 6, updated: '2024-12-03', color: '#f59e0b' },
  { slug: 'games', name: 'بازی', emoji: '🎮', description: 'بازی PC، کنسول، موبایل، Repack، عریض', count: 9, updated: '2024-11-30', color: '#10b981' },
  { slug: 'subtitles', name: 'زیرنویس', emoji: '💬', description: 'دانلود زیرنویس فارسی/انگلیسی، سینک، جستجو', count: 5, updated: '2024-12-02', color: '#06b6d4' }
]
</script>

---

## 🎬 استریم فیلم و سریال

<LinkGrid :links="streamingSites" />

<script setup>
import LinkGrid from '.vitepress/theme/components/LinkGrid.vue'

const streamingSites = [
  { title: 'Fmovies', url: 'https://fmovies.to', description: 'مجموعه بزرگ فیلم/سریال، سرورهای متعدد، زیرنویس فارسی', category: 'Streaming', tags: ['فیلم', 'سریال', 'زیرنویس فارسی', 'HD'], status: 'active' },
  { title: 'SWatchSeries', url: 'https://swatchseries.to', description: 'سریال‌های روز، آپدیت سریع، جستجوی هوشمند', category: 'TV Series', tags: ['سریال', 'روزانه', 'جستجو'], status: 'active' },
  { title: 'HiMovies', url: 'https://himovies.to', description: 'فیلم/سریال، UI تمیز، سرورهای السريع، زیرنویس', category: 'Streaming', tags: ['فیلم', 'سریال', 'UI تمیز', 'زیرنویس'], status: 'active' },
  { title: 'Braflix', url: 'https://braflix.io', description: 'بدون تبلیغ، کیفیت بالا، apoya Chromecast', category: 'Streaming', tags: ['بدون تبلیغ', 'Chromecast', 'کیفیت بالا'], status: 'active' },
  { title: 'MyFlixer', url: 'https://myflixer.to', description: 'مجموعه کامل، فیلتر ژانر/سال/کشور', category: 'Streaming', tags: ['فیلتر پیشرفته', 'سریال', 'فیلم'], status: 'active' },
  { title: 'SFlix', url: 'https://sflix.to', description: 'سبک، سریع، زیرنویس چندزبانه', category: 'Streaming', tags: ['سبک', 'سریع', 'چندزبانه'], status: 'active' },
  { title: '123Movies', url: 'https://123moviesfree.net', description: 'کلاسیک، آرشیو قدیمی، سرورهای پیش‌فرض', category: 'Streaming', tags: ['آرشیو', 'کلاسیک', 'قدیمی'], status: 'active' },
  { title: 'Soap2Day', url: 'https://soap2day.rs', description: 'محبوب، باپی‌لود سریع، زیرنویس فارسی', category: 'Streaming', tags: ['محبوب', 'زیرنویس فارسی', 'سریال'], status: 'maintenance' },
  { title: 'Cineb', url: 'https://cineb.rs', description: 'کیفیت ۴ک، IMDb ratings، تریلر', category: 'Streaming', tags: ['۴ک', 'IMDb', 'تریلر'], status: 'active' },
  { title: 'Tubi TV', url: 'https://tubitv.com', description: 'قانونی، رایگان، تبلیغ‌دار، اپلیکیشن همه پلتفرم', category: 'Legal', tags: ['قانونی', 'رایگان', 'App', 'US Only'], pricing: 'رایگان', status: 'active' },
  { title: 'Pluto TV', url: 'https://pluto.tv', description: 'کانال‌های زنده + On-demand، قانونی، رایگان', category: 'Legal', tags: ['قانونی', 'Live TV', 'رایگان', 'US'], pricing: 'رایگان', status: 'active' },
  { title: 'Crackle', url: 'https://crackle.com', description: 'سونی، فیلم/سریال اصلی، قانونی، تبلیغ‌دار', category: 'Legal', tags: ['قانونی', 'Sony', 'اصلی', 'US'], pricing: 'رایگان', status: 'active' }
]
</script>

---

## 🎌 انیمه و مانگا

| سایت | نوع | زیرنویس فارسی | کیفیت | اپلیکیشن |
|------|-----|--------------|-------|-----------|
| **AniWatch** | Streaming | بله | ۱۰۸۰p | وب |
| **Zoro.to / AniWatch** | Streaming | بله | ۱۰۸۰p | وب/APK |
| **Gogoanime** | Streaming | محدود | ۷۲۰p/۱۰۸۰p | وب |
| **9Anime** | Streaming | بله | ۱۰۸۰p | وب |
| **AniList** | Tracker/Discovery | - | - | وب/App |
| **MyAnimeList** | Tracker/Community | - | - | وب/App |
| **MangaDex** | Manga Reader | بله (فصل‌ها) | - | وب |
| **MangaPlus (Shueisha)** | Manga Official | انگلیسی/اسپانیایی | - | وب/App |

---

## 🎵 موزیک و پادکست

<LinkGrid :links="musicSites" />

<script setup>
const musicSites = [
  { title: 'Spotify', url: 'https://spotify.com', description: 'استریم موزیک/پادکست، Discover Weekly، Lyrics', category: 'Streaming', tags: ['پادکست', 'Lyrics', 'Algorithm', 'فریمیوم'], pricing: 'فریمیوم', status: 'active' },
  { title: 'SoundCloud', url: 'https://soundcloud.com', description: 'هنرمندان مستقل، ریمیکس، کامنت روی زمان', category: 'Discovery', tags: ['Indie', 'Remix', 'Comments', 'فریمیوم'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Bandcamp', url: 'https://bandcamp.com', description: 'خرید مستقیم از هنرمند، FLAC، حمایت'artiste', category: 'Purchase', tags: ['FLAC', 'Artist-first', 'DRM-free'], pricing: 'خرید', status: 'active' },
  { title: 'YouTube Music', url: 'https://music.youtube.com', description: 'ویدیو+صوت، ریمیکس، کاور، لیست‌های پخش', category: 'Streaming', tags: ['Video', 'Remix', 'Cover', 'فریمیوم'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Deezer', url: 'https://deezer.com', description: 'Flow، Lyrics، HiFi FLAC، Podcasts', category: 'Streaming', tags: ['HiFi', 'FLAC', 'Lyrics', 'فریمیوم'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Soulseek', url: 'https://slsknet.org', description: 'P2P، فایل‌های نادیدنی، جامعه اختصاصی', category: 'P2P', tags: ['P2P', 'Rare', 'Community', 'رایگان'], pricing: 'رایگان', status: 'active' },
  { title: 'Last.fm', url: 'https://last.fm', description: 'Scrobbling، آمار شنیدن، توصیه شخصی', category: 'Stats', tags: ['Scrobble', 'Stats', 'Recommendations', 'رایگان'], pricing: 'رایگان', status: 'active' }
]
</script>

---

## 📚 کتاب و کتاب‌صوتی

| سایت | نوع | فرمت | زبان | هزینه |
|------|-----|------|------|-------|
| **Z-Library / Anna's Archive** | E-book | PDF, EPUB, MOBI | چندزبانه | رایگان |
| **Library Genesis (LibGen)** | Scientific/Books | PDF, EPUB | چندزبانه | رایگان |
| **Project Gutenberg** | Classic/Public Domain | EPUB, Kindle, HTML | انگلیسی (بخش فارسی) | رایگان |
| **ManyBooks** | Free Ebooks | EPUB, Kindle, PDF | ۵۰+ زبان | رایگان |
| **Open Library** | Borrow/Read | EPUB, PDF | چندزبانه | رایگان |
| **Standard Ebooks** | Curated/Typography | EPUB, AZW3 | انگلیسی | رایگان |
| **LibriVox** | Audiobook (Volunteer) | MP3, M4B | انگلیسی (بخش فارسی) | رایگان |
| **Audible** | Audiobook (Pro) | AAX, M4B | چندزبانه | اشتراک |
| **Storytel** | Audiobook/E-book | Streaming | فارسی/سvenska/... | اشتراک |
| **فیدیبو (Fidibo)** | E-book/Audiobook | EPUB, Streaming | فارسی | خرید/اشتراک |
| **تاکتاب (Taketab)** | Audiobook | Streaming | فارسی | اشتراک |

---

## 🎮 بازی

<LinkGrid :links="gameSites" />

<script setup>
const gameSites = [
  { title: 'Steam', url: 'https://store.steampowered.com', description: 'بزرگترین پلتفرم PC، Workshop، Cloud، Family Sharing', category: 'Store', tags: ['PC', 'Workshop', 'Achievements', 'فریمیوم'], pricing: 'فریمیوم', status: 'active' },
  { title: 'GOG', url: 'https://gog.com', description: 'DRM-free، کلاسیک‌ها، Galaxy Client', category: 'Store', tags: ['DRM-free', 'Classic', 'Offline'], pricing: 'خرید', status: 'active' },
  { title: 'Epic Games Store', url: 'https://epicgames.com/store', description: 'رایگان هفتگی، Exclusive، Unreal Engine', category: 'Store', tags: ['Free Weekly', 'Exclusive', 'UE'], pricing: 'فریمیوم', status: 'active' },
  { title: 'itch.io', url: 'https://itch.io', description: 'Indie، Game Jam، Pay-what-you-want', category: 'Indie', tags: ['Indie', 'Jam', 'PWYW', 'Open'], pricing: 'فریمیوم', status: 'active' },
  { title: 'FitGirl Repacks', url: 'https://fitgirl-repacks.site', description: 'Repack فشرده، Lossless، انتخاب محتوا', category: 'Repack', tags: ['Compressed', 'Selective', 'Lossless'], status: 'active' },
  { title: 'DODI Repacks', url: 'https://dodi-repacks.site', description: 'Repack با پیش‌فرض‌های بهینه', category: 'Repack', tags: ['Compressed', 'Optimized'], status: 'active' },
  { title: 'SteamUnlocked', url: 'https://steamunlocked.net', description: 'پیش‌نصب، Portable، لینک مستقیم', category: 'Pre-installed', tags: ['Portable', 'Pre-installed', 'Direct'], status: 'active' },
  { title: 'ProtonDB', url: 'https://protondb.com', description: 'سازگاری بازی ویندوز روی لینوکس/Steam Deck', category: 'Compatibility', tags: ['Linux', 'Steam Deck', 'Proton'], status: 'active' },
  { title: 'PCGamingWiki', url: 'https://pcgamingwiki.com', description: 'فیکس‌ها، تنظیمات، Ultrawide، HDR، Mod', category: 'Wiki/Fixes', tags: ['Fixes', 'Tweaks', 'Mods', 'Wiki'], status: 'active' }
]
</script>

---

## 💬 زیرنویس

| سایت | زبان | API | ویژگی |
|------|------|-----|--------|
| **OpenSubtitles** | ۶۰+ | بله | بزرگترین، VIP برای بدون تبلیغ |
| **Subscene** | چندزبانه | خیر | جامعه، امتیازدهی |
| **YIFY Subtitles** | انگلیسی/فارسی | خیر | برای فیلم‌های YTS |
| **Podnapisi** | اروپایی | بله | фільتر پیشرفته |
| **Addic7ed** | سریال/TV | خیر | آپدیت سریع سریال‌ها |
| **Zimuku** | چینی/انگلیسی | خیر | انیمه، سریال چینی |

<style module>
table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.9rem; }
th, td { padding: 0.75rem 1rem; text-align: right; border-bottom: 1px solid var(--vp-c-divider-light); }
th { background: var(--vp-c-bg-soft); font-weight: 600; color: var(--vp-c-text-1); }
td { color: var(--vp-c-text-2); }
tr:hover td { background: var(--vp-c-brand-soft); }
code { background: var(--vp-c-bg); padding: 0.125rem 0.375rem; border-radius: 4px; }
</style>