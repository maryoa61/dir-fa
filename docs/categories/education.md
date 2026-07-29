# آموزش و یادگیری

پلتفرم‌های آموزشی، دوره‌ها، مستندات، مراجع و چالش‌های کدنویسی.

<CategoryGrid :categories="subcategories" />

<script setup>
import CategoryGrid from '.vitepress/theme/components/CategoryGrid.vue'

const subcategories = [
  { slug: 'programming-courses', name: 'برنامه‌نویسی و توسعه', emoji: '💻', description: 'دوره‌های کامل، پروژه‌محور، رایگان و پریمیوم', count: 15, updated: '2024-12-01', color: '#3b82f6' },
  { slug: 'cs-fundamentals', name: 'مبانی علوم کامپیوتر', emoji: '🏛', description: 'الگوریتم، ساختمان داده، سیستم‌عامل، شبکه، کامپایلر', count: 8, updated: '2024-11-28', color: '#10b981' },
  { slug: 'languages', name: 'یادگیری زبان', emoji: '🌍', description: 'انگلیسی، اسپانیایی، فرانسوی، ژاپنی، چینی، آلمانی', count: 7, updated: '2024-12-05', color: '#f59e0b' },
  { slug: 'university', name: 'دوره‌های دانشگاهی باز', emoji: '🎓', description: 'MIT، Harvard، Stanford، CMU، Berkeley، Yale، OCW', count: 10, updated: '2024-12-03', color: '#ef4444' },
  { slug: 'certifications', name: 'گواهینامه‌ها', emoji: '📜', description: 'AWS، Google، Microsoft، Linux، Security، Kubernetes، PMP', count: 8, updated: '2024-11-30', color: '#8b5cf6' },
  { slug: 'documentation', name: 'مستندات رسمی', emoji: '📖', description: 'MDN، Rust Book، Go Tour، Python Docs، React، Vue، Svelte', count: 12, updated: '2024-12-02', color: '#06b6d4' },
  { slug: 'practice', name: 'تمرین و چالش', emoji: '🏋️', description: 'LeetCode، Codewars، Exercism، Advent of Code، Project Euler', count: 9, updated: '2024-12-04', color: '#ec4899' }
]
</script>

---

## 💻 دوره‌های برنامه‌نویسی و توسعه

<LinkGrid :links="programmingCourses" />

<script setup>
import LinkGrid from '.vitepress/theme/components/LinkGrid.vue'

const programmingCourses = [
  { title: 'freeCodeCamp', url: 'https://freecodecamp.org', description: 'کاملاً رایگان، ۳۰۰۰+ ساعت، پروژه‌محور، گواهی‌نامه، Non-profit', category: 'Full Stack', tags: ['رایگان', 'گواهی', 'پروژه‌محور', 'Non-profit'], pricing: 'رایگان', status: 'active' },
  { title: 'The Odin Project', url: 'https://theodinproject.com', description: 'Full Stack JS/Ruby، متن‌باز، جامعه فعال، پروژه‌های واقعی', category: 'Full Stack', tags: ['رایگان', 'Open Source', 'Community', 'Project-based'], pricing: 'رایگان', status: 'active' },
  { title: 'CS50 (Harvard)', url: 'https://cs50.harvard.edu', description: 'مقدمه علوم کامپیوتر، C، Python، SQL، Web، AI، Scratch', category: 'CS Fundamentals', tags: ['Harvard', 'رایگان', 'گواهی', 'سختی بالا'], pricing: 'رایگان', status: 'active' },
  { title: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu', description: 'کلاس‌های واقعی MIT، ویدیو، تمرین، آزمون، تمام رشته‌ها', category: 'University', tags: ['MIT', 'رایگان', 'ویدیو', 'Academic'], pricing: 'رایگان', status: 'active' },
  { title: 'Frontend Masters', url: 'https://frontendmasters.com', description: 'عمیق، پیشرفته، React، Vue، Node، TypeScript، Go، Workshop', category: 'Advanced', tags: ['پریمیوم', 'عمیق', 'Workshop', 'Experts'], pricing: 'پریمیوم', status: 'active' },
  { title: 'Scrimba', url: 'https://scrimba.com', description: 'کد قابل ویرایش در ویدیو، React، Vue، CSS، JS، Interactive', category: 'Interactive', tags: ['Interactive', 'فریمیوم', 'React', 'Vue'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Codecademy', url: 'https://codecademy.com', description: 'تعاملی، مسیرهای شغلی، Python، JS، SQL، Data، AI', category: 'Interactive', tags: ['Interactive', 'Career Path', 'فریمیوم'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Exercism', url: 'https://exercism.org', description: '۶۰+ زبان، منتورینگ رایگان، تمرین‌های پیش‌رونده، Open Source', category: 'Practice', tags: ['رایگان', 'Mentoring', '۶۰+ زبان', 'Open Source'], pricing: 'رایگان', status: 'active' },
  { title: 'Roadmap.sh', url: 'https://roadmap.sh', description: 'مسیرهای یادگیری بصری، نقشه راه توسعه‌دهنده، جامعه', category: 'Roadmap', tags: ['رایگان', 'Visual', 'Community', 'Open Source'], pricing: 'رایگان', status: 'active' },
  { title: 'Developer Roadmaps (Kamran)', url: 'https://github.com/kamranahmedse/developer-roadmap', description: 'نقشه راه سالانه، Frontend، Backend، DevOps، AI، QA', category: 'Roadmap', tags: ['GitHub', 'Visual', 'Yearly', 'Open Source'], pricing: 'رایگان', status: 'active' }
]
</script>

---

## 🏛 دوره‌های دانشگاهی باز (OpenCourseWare)

| پلتفرم | دانشگاه‌های شریک | تمرکز | گواهی | هزینه |
|---------|------------------|-------|--------|-------|
| **Coursera** | Stanford، Yale، Google، IBM | همه رشته‌ها | بله (پریمیوم) | فریمیوم |
| **edX** | Harvard، MIT، Berkeley | CS، Data، Business | بله (پریمیوم) | فریمیوم |
| **Khan Academy** | - | ریاضی، علوم، برنامه‌نویسی | خیر | رایگان |
| **Stanford Online** | Stanford | CS، AI، ML، Crypto | بخشی | رایگان/پریمیوم |
| **NPTEL** | IITهای هند | Engineering، CS | بله | رایگان |
| **Open Yale Courses** | Yale | Liberal Arts، Sciences | خیر | رایگان |
| **Carnegie Mellon OLI** | CMU | CS، Statistics، Logic | خیر | رایگان |
| **Tufts OCW** | Tufts | Health، Sciences، Engineering | خیر | رایگان |

---

## 🌍 یادگیری زبان

<LinkGrid :links="languageLearning" />

<script setup>
const languageLearning = [
  { title: 'Duolingo', url: 'https://duolingo.com', description: 'Gamified، ۴۰+ زبان، Free، Super (No Ads)، Math/Music', category: 'App', tags: ['Gamified', '۴۰+ زبان', 'Free', 'Super'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Anki', url: 'https://apps.ankiweb.net', description: 'Spaced Repetition، Shared Decks، Customizable، Cross-platform', category: 'SRS', tags: ['SRS', 'Decks', 'Custom', 'Open Source'], pricing: 'رایگان (iOS پرید)', status: 'active' },
  { title: 'Memrise', url: 'https://memrise.com', description: 'Real-life Videos، Native Speakers، Spaced Repetition', category: 'App', tags: ['Videos', 'Natives', 'SRS'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Language Reactor', url: 'https://languagereactor.com', description: 'Netflix/YouTube Dual Subtitles، Popup Dictionary، Export', category: 'Immersion', tags: ['Netflix', 'YouTube', 'Subtitles', 'Extension'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Migaku', url: 'https://migaku.com', description: 'Immersion Toolkit، Anki Integration، Dictionary، Tracking', category: 'Immersion', tags: ['Anki', 'Immersion', 'Tracking', 'Browser Ext'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Refold', url: 'https://refold.la', description: 'Language Acquisition Roadmap، Community، Guides، Free', category: 'Method', tags: ['Roadmap', 'Community', 'Free', 'Input-based'], pricing: 'رایگان', status: 'active' },
  { title: 'Clozemaster', url: 'https://clozemaster.com', description: 'Cloze Deletion، Context، ۵۰+ زبان، Gamified، Free', category: 'Practice', tags: ['Cloze', 'Context', '۵۰+ زبان', 'Free'], pricing: 'فریمیوم', status: 'active' }
]
</script>

---

## 📜 گواهینامه‌های محبوب (Certifications)

<LinkGrid :links="certifications" />

<script setup>
const certifications = [
  { title: 'AWS Solutions Architect', url: 'https://aws.amazon.com/certification/', description: 'Associate/Professional/Specialty، Cloud Architecture، Industry Standard', category: 'Cloud', tags: ['AWS', 'Cloud', 'Industry Standard'], pricing: 'پرداخت', status: 'active' },
  { title: 'Google Cloud Certifications', url: 'https://cloud.google.com/certification', description: 'Associate، Professional، Specialty، Kubernetes، Data، AI', category: 'Cloud', tags: ['GCP', 'Cloud', 'Kubernetes', 'AI'], pricing: 'پرداخت', status: 'active' },
  { title: 'Microsoft Azure Certifications', url: 'https://learn.microsoft.com/certifications', description: 'AZ-900، AZ-104، AZ-305، AI، Security، Data، Power Platform', category: 'Cloud', tags: ['Azure', 'Enterprise', 'Hybrid', 'AI'], pricing: 'پرداخت', status: 'active' },
  { title: 'CKA / CKAD / CKS', url: 'https://training.linuxfoundation.org/certification', description: 'Kubernetes Administrator/Developer/Security، Performance-based، CNCF', category: 'DevOps', tags: ['Kubernetes', 'CNCF', 'Performance-based'], pricing: 'پرداخت', status: 'active' },
  { title: 'CompTIA Security+', url: 'https://comptia.org/certifications/security', description: 'Baseline Cybersecurity، Global Recognition، DoD Approved، Entry-level', category: 'Security', tags: ['Security', 'Entry-level', 'DoD', 'Global'], pricing: 'پرداخت', status: 'active' },
  { title: 'OSCP (OffSec)', url: 'https://offsec.com/courses/pen-200', description: 'Advanced Penetration Testing، Hands-on، 24h Exam، Prestigious', category: 'Security', tags: ['Pentest', 'Hands-on', '24h', 'Prestigious'], pricing: 'پرداخت', status: 'active' },
  { title: 'Linux Foundation (LFCA, LFCT)', url: 'https://training.linuxfoundation.org/certification', description: 'Linux، Cloud، DevOps، GitOps، Vendor-neutral', category: 'Linux', tags: ['Linux', 'Open Source', 'Vendor-neutral'], pricing: 'پرداخت', status: 'active' }
]
</script>

---

## 📖 مستندات رسمی مرجع (Reference Documentation)

| زبان/فریم‌ورک | مستندات | ویژگی |
|---------------|---------|-------|
| **JavaScript/Node** | [MDN Web Docs](https://developer.mozilla.org) | کامل، Examples، Browser Compat، Spec Links |
| **TypeScript** | [typescriptlang.org/docs](https://typescriptlang.org/docs) | Handbook، Utility Types، Config، Release Notes |
| **React** | [react.dev](https://react.dev) | Hooks، Concurrent، Server Components، Learn، API |
| **Vue.js** | [vuejs.org/guide](https://vuejs.org/guide) | Composition API، SFC، Pinia، Router، Nuxt |
| **Svelte** | [svelte.dev/docs](https://svelte.dev/docs) | Runes، Actions، Transitions، Stores، Kit |
| **Rust** | [doc.rust-lang.org/book](https://doc.rust-lang.org/book) | Ownership، Borrowing، Async، Macros، Cargo |
| **Go** | [go.dev/doc](https://go.dev/doc) | Tour، Effective Go، Generics، Modules، Testing |
| **Python** | [docs.python.org](https://docs.python.org) | Tutorial، Library، C-API، HOWTOs، What's New |
| **Zig** | [ziglang.org/learn](https://ziglang.org/learn) | Comptime، Allocators، C-Interop، Build System |
| **Elixir** | [elixir-lang.org/docs](https://elixir-lang.org/docs) | Pattern Matching، OTP، Phoenix، Hex، Mix |
| **Tailwind CSS** | [tailwindcss.com/docs](https://tailwindcss.com/docs) | Utilities، Config، Plugins، Dark Mode، JIT |
| **Astro** | [docs.astro.build](https://docs.astro.build) | Islands، Content Collections، View Transitions، API |

---

## 🏋️ تمرین و چالش (Practice & Challenges)

<LinkGrid :links="practicePlatforms" />

<script setup>
const practicePlatforms = [
  { title: 'LeetCode', url: 'https://leetcode.com', description: 'Algorithm، Data Structure، Contest، Interview Prep، Premium', category: 'Algorithms', tags: ['Algorithm', 'Interview', 'Contest', 'Premium'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Codewars', url: 'https://codewars.com', description: 'Kata، ۸ Kyu → 1 Kyu، Multi-language، Community Solutions', category: 'Kata', tags: ['Kata', 'Multi-lang', 'Community', 'Rank'], pricing: 'رایگان', status: 'active' },
  { title: 'Exercism', url: 'https://exercism.org', description: '۶۰+ Language، Mentoring Free، Concepts، Practice، Syllabus', category: 'Mentored', tags: ['۶۰+ Lang', 'Mentoring', 'Free', 'Open Source'], pricing: 'رایگان', status: 'active' },
  { title: 'Advent of Code', url: 'https://adventofcode.com', description: 'Annual Dec 1-25، Puzzle، Leaderboard، Any Language، Story', category: 'Annual', tags: ['Annual', 'Puzzle', 'Story', 'Community'], pricing: 'رایگان', status: 'active' },
  { title: 'Project Euler', url: 'https://projecteuler.net', description: 'Math + Programming، ۸۰۰+ Problems، Progressive Difficulty', category: 'Math', tags: ['Math', 'Programming', 'Progressive'], pricing: 'رایگان', status: 'active' },
  { title: 'Codeforces', url: 'https://codeforces.com', description: 'Competitive Programming، Contests، Rating، Gym، Edu', category: 'Competitive', tags: ['CP', 'Contests', 'Rating', 'Edu'], pricing: 'رایگان', status: 'active' },
  { title: 'AtCoder', url: 'https://atcoder.jp', description: 'Japanese CP، Regular Contests، ABC/ARC/AGC، Library Checker', category: 'Competitive', tags: ['Japanese', 'Regular', 'Library', 'English UI'], pricing: 'رایگان', status: 'active' },
  { title: 'HackerRank', url: 'https://hackerrank.com', description: 'Algorithms، Data Structures، Interview Prep، Certifications', category: 'Interview', tags: ['Interview', 'Certification', 'Domains'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Edabit', url: 'https://edabit.com', description: 'Bite-sized Challenges، XP، Streak، Multi-language، Gamified', category: 'Gamified', tags: ['Gamified', 'XP', 'Streak', 'Bite-sized'], pricing: 'فریمیوم', status: 'active' }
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