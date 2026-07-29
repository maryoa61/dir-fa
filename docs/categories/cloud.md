# ابری و ذخیره‌سازی

درایوهای رایگان، بک‌آپ، اشتراک فایل، سینک، استوریج S3 و خودمیزبانی.

<CategoryGrid :categories="subcategories" />

<script setup>
import CategoryGrid from '.vitepress/theme/components/CategoryGrid.vue'

const subcategories = [
  { slug: 'free-drives', name: 'درایوهای رایگان', emoji: '☁️', description: 'Google Drive، Mega، Proton، pCloud، IceDrive، TeraBox، Internxt', count: 10, updated: '2024-12-01', color: '#3b82f6' },
  { slug: 'backup-tools', name: 'ابزارهای بک‌آپ', emoji: '💾', description: 'Rclone، Restic، BorgBackup، Duplicacy، Kopia، Veeam، UrBackup', count: 8, updated: '2024-11-28', color: '#10b981' },
  { slug: 'file-sharing', name: 'اشتراک فایل', emoji: '📤', description: 'Wormhole، OnionShare، Transfer.sh، File.pizza، Uguu، 0x0.st', count: 7, updated: '2024-12-05', color: '#f59e0b' },
  { slug: 'sync-tools', name: 'سینک و همگام‌سازی', emoji: '🔄', description: 'Syncthing، Resilio، Seafile، Nextcloud، OwnCloud، Pydio', count: 6, updated: '2024-12-03', color: '#ef4444' },
  { slug: 's3-storage', name: 'استوریج S3-Compatible', emoji: '🪣', description: 'Cloudflare R2، Backblaze B2، Wasabi، Scaleway، MinIO، SeaweedFS', count: 8, updated: '2024-11-30', color: '#8b5cf6' },
  { slug: 'self-hosted', name: 'خودمیزبانی', emoji: '🏠', description: 'Nextcloud، Seafile، FileBrowser، Alist، Cloudreve، Immich، PhotoPrism', count: 8, updated: '2024-12-02', color: '#06b6d4' }
]
</script>

---

## ☁️ درایوهای رایگان و پرمیوم

<LinkGrid :links="drives" />

<script setup>
import LinkGrid from '.vitepress/theme/components/LinkGrid.vue'

const drives = [
  { title: 'Google Drive', url: 'https://drive.google.com', description: '۱۵ گیگ رایگان، ادغام Workspace، اشتراک آسان، Office Online', category: 'Big Tech', tags: ['۱۵GB', 'Workspace', 'Collab', 'Office'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Mega', url: 'https://mega.io', description: '۲۰ گیگ رایگان، E2EE پیش‌فرض، کلاینت همه پلتفرم، Import از Drive', category: 'Privacy', tags: ['۲۰GB', 'E2EE', 'Client', 'Import'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Proton Drive', url: 'https://proton.me/drive', description: '۵ گیگ رایگان، E2EE، سوئیسی، Open Source Client، Proton Suite', category: 'Privacy', tags: ['۵GB', 'E2EE', 'Swiss', 'Open Source'], pricing: 'فریمیوم', status: 'active' },
  { title: 'pCloud', url: 'https://pcloud.com', description: '۱۰ گیگ رایگان، Crypto (E2EE) اضافه، Lifetime Plan، Media Player', category: 'General', tags: ['۱۰GB', 'Crypto', 'Lifetime', 'Player'], pricing: 'فریمیوم', status: 'active' },
  { title: 'IceDrive', url: 'https://icedrive.net', description: '۱۰ گیگ رایگان، Twofish، Lifetime، Media Player، WebDAV', category: 'General', tags: ['۱۰GB', 'Twofish', 'Lifetime', 'WebDAV'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Koofr', url: 'https://koofr.eu', description: '۱۰ گیگ رایگان، UE، Mount، WebDAV، No Tracking، Multiple Clouds', category: 'Privacy', tags: ['۱۰GB', 'EU', 'WebDAV', 'Multi-cloud'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Internxt', url: 'https://internxt.com', description: '۲ گیگ رایگان، E2EE، Decentralized، Open Source، Privacy', category: 'Privacy', tags: ['۲GB', 'E2EE', 'Decentralized', 'OS'], pricing: 'فریمیوم', status: 'active' },
  { title: 'TeraBox', url: 'https://terabox.com', description: '۱ ترابایت رایگان، تبلیغ، محدودیت سرعت، خرید برای پرسرعت', category: 'High Storage', tags: ['۱TB', 'Ads', 'Speed Limit'], pricing: 'رایگان', status: 'active' },
  { title: 'Degoo', url: 'https://degoo.com', description: '۱۰۰ گیگ رایگان، تبلیغ، Zero-Knowledge (پریمیوم)، Auto Backup', category: 'High Storage', tags: ['۱۰۰GB', 'Ads', 'ZK', 'Auto'], pricing: 'فریمیوم', status: 'active' },
  { title: 'KDrive (Infomaniak)', url: 'https://www.infomaniak.com/en/kdrive', description: '۱۵ گیگ رایگان، سوئیسی، Shared، OnlyOffice، GDPR', category: 'Privacy', tags: ['۱۵GB', 'Swiss', 'OnlyOffice', 'GDPR'], pricing: 'فریمیوم', status: 'active' }
]
</script>

---

## 💾 ابزارهای بک‌آپ (Backup Tools)

| ابزار | نوع | E2EE | Deduplication | Cloud Targets | لایسنس |
|------|-----|------|---------------|---------------|--------|
| **Rclone** | Sync/Copy/Mount | Via Backend | خیر | ۴۰+ (S3، Drive، Dropbox، B2، SFTP، ...) | MIT |
| **Restic** | Snapshot/Backup | بله (AES-256) | بله (Content-addressable) | S3، B2، GCS، Azure، SFTP، REST Server | BSD-2 |
| **BorgBackup** | Deduplicated Backup | بله (AES-256) | بله (Chunk-based) | SSH، S3 (via rclone)، Rsync.net | BSD-3 |
| **Duplicacy** | Lock-free، Chunked | بله (AES-256) | بله (Variable chunk) | S3، B2، Wasabi، GCS، Azure، Dropbox، OneDrive | Proprietary (Free Personal) |
| **Kopia** | Policy-based، UI | بله (AES-256/ChaCha20) | بله | S3، Azure، GCS، B2، WebDAV، SFTP، Local | Apache-2 |
| **Veeam Agent** | Image/File Backup | خیر | خیر | Veeam Cloud، S3، Azure، Tape | Proprietary (Free) |
| **UrBackup** | Client/Server، Image | خیر | خیر | Server-local، FTP، Network | AGPL-3 |
| **Timeshift** | System Snapshots | خیر | بله (Rsync/Btrfs) | Local فقط | GPL-2 |
| **Snapper** | Btrfs/LVM Snapshots | خیر | بله | Local | GPL-2 |

---

## 📤 اشتراک فایل (File Transfer / Sharing)

<LinkGrid :links="transferTools" />

<script setup>
const transferTools = [
  { title: 'Wormhole', url: 'https://wormhole.app', description: 'E2EE، ۱۰ گیگ، P2P (WebRTC)، CLI، Tor Support، Go', category: 'Transfer', tags: ['E2EE', 'P2P', '10GB', 'CLI', 'Tor'], status: 'active' },
  { title: 'OnionShare', url: 'https://onionshare.org', description: 'Share عبر Tor Onion Service، Anonymous، Receive Mode، CLI', category: 'Anonymous', tags: ['Tor', 'Anonymous', 'E2EE', 'Receive'], status: 'active' },
  { title: 'Transfer.sh', url: 'https://transfer.sh', description: 'CLI Upload، ۱۰ گیگ، ۱۴ روز، curl/wget، No JS', category: 'CLI', tags: ['curl', '10GB', '14d', 'No JS'], status: 'active' },
  { title: 'File.pizza', url: 'https://file.pizza', description: 'P2P WebRTC، بدون سرور، در مرورگر، E2EE', category: 'P2P', tags: ['P2P', 'WebRTC', 'Browser', 'E2EE'], status: 'active' },
  { title: 'Uguu.se / Litterbox / Catbox', url: 'https://uguu.se', description: 'Image/File Host ساده، API، Expiry Configurable', category: 'Host', tags: ['API', 'Expiry', 'Simple', 'No Account'], status: 'active' },
  { title: '0x0.st', url: 'https://0x0.st', description: 'File/URL Shortener، CLI، No JS، Tor Friendly، No Logs', category: 'Host', tags: ['CLI', 'Tor', 'No JS', 'No Logs'], status: 'active' },
  { title: 'Tmpfiles.org', url: 'https://tmpfiles.org', description: '۱۰ گیگ، ۱ ساعت تا همیشگی، API، Direct Links', category: 'Host', tags: ['10GB', 'API', 'Variable TTL'], status: 'active' },
  { title: 'Pixeldrain', url: 'https://pixeldrain.com', description: 'File Host، ۱۰ گیگ/فایل، No Account، API، Direct', category: 'Host', tags: ['10GB', 'API', 'Direct', 'No Account'], status: 'active' },
  { title: 'GoFile.io', url: 'https://gofile.io', description: 'Unlimited (Fair Use)، Password، Expiry، Folder، API', category: 'Host', tags: ['Unlimited', 'Password', 'Folder', 'API'], status: 'active' }
]
</script>

---

## 🔄 سینک و همگام‌سازی (Sync)

| ابزار | معماری | E2EE | P2P | موبایل | لایسنس | متمایز |
|------|---------|------|-----|--------|--------|--------|
| **Syncthing** | P2P Device-to-Device | بله (TLS 1.3) | بله | بله (Android/iOS) | MPL-2 | No Central Server |
| **Resilio Sync** | P2P (BitTorrent-based) | بله | بله | بله | Proprietary (Free Personal) | Fast، LAN Sync |
| **Seafile** | Client/Server | بله (Library-level) | خیر | بله | GPLv3 / Pro | High Performance |
| **Nextcloud** | Client/Server | بله (E2EE App) | خیر | بله | AGPL-3 | Full Suite (Office، Cal، Contacts) |
| **OwnCloud** | Client/Server | بله (E2EE) | خیر | بله | GPL / Pro | Enterprise Focus |
| **Pydio Cells** | Client/Server | بله | خیر | بله | AGPL / Enterprise | Microservices |
| **FileBrowser** | Single Binary Server | خیر | خیر | Web UI | MIT | Lightweight، S3 Backend |

---

## 🪣 استوریج S3-Compatible (Object Storage)

| سرویس | Free Tier | قیمت (TB/ماه) | Egress | Regions | S3 API | ویژگی |
|--------|-----------|----------------|--------|---------|--------|-------|
| **Cloudflare R2** | ۱۰ GB/ماه | $0.015/GB | **Free** | Global | بله | Zero Egress Fee |
| **Backblaze B2** | ۱۰ GB | $6/TB | Free (بازگشت) | US/EU | بله | Simple، Reliable |
| **Wasabi** | ۱ TB / ۳۰ روز Trial | $6.99/TB (Flat) | Free | US/EU/APAC | بله | No Tiers، No Egress |
| **Scaleway** | ۷۵ GB | $0.01/GB | Free (inbound) | EU (فرانسه/لهستان) | بله | EU-Focused |
| **DigitalOcean Spaces** | ۲۵۰ GB / ۲ ماه | $5/TB (includes 1TB out) | Included | US/SG/FRA | بله | CDN Included |
| **Linode Object Storage** | Trial | $5/TB (includes 1TB out) | Included | US/EU/APAC | بله | Simple |
| **Vultr Object Storage** | Trial | $5/TB | Included | Global | بله | Simple |
| **MinIO (Self-hosted)** | N/A | Hardware | N/A | On-prem | بله | Full Control، AGPL |
| **SeaweedFS** | N/A | Hardware | N/A | On-prem | بله | Distributed، Filer، Tiering |
| **Garage** | N/A | Hardware | N/A | On-prem | بله | Lightweight، Rust، CRDT |

---

## 🏠 خودمیزبانی (Self-Hosted Cloud Storage)

<LinkGrid :links="selfHosted" />

<script setup>
const selfHosted = [
  { title: 'Nextcloud', url: 'https://nextcloud.com', description: 'Complete Suite: Files، Talk، Office (Collabora/OnlyOffice)، Calendar، Contacts، Mail، Apps، Flow، Deck، Whiteboard', category: 'Suite', tags: ['Files', 'Office', 'Calendar', 'Apps', 'AGPL'], status: 'active' },
  { title: 'Seafile', url: 'https://seafile.com', description: 'High-performance Sync، Libraries، Encrypted Libraries، Wiki، File Lock، WebDAV، Office Preview', category: 'Sync', tags: ['Performance', 'Encryption', 'Wiki', 'GPL'], status: 'active' },
  { title: 'FileBrowser', url: 'https://filebrowser.org', description: 'Single Binary، Web UI، Multiple Users، S3 Backend، Recycle Bin، Share Links، Docker', category: 'Lightweight', tags: ['Single Binary', 'S3', 'Docker', 'Go', 'MIT'], status: 'active' },
  { title: 'Alist', url: 'https://alist.nn.ci', description: 'Multi-Storage Mount (Drive، S3، WebDAV، FTP، SFTP، IPFS، ...)، WebDAV/HTTP/FS، Open API', category: 'Aggregator', tags: ['Multi-cloud', 'WebDAV', 'Go', 'AGPL', 'API'], status: 'active' },
  { title: 'Cloudreve', url: 'https://cloudreve.org', description: 'Multi-storage، Offline Download (Aria2/qBittorrent)، WebDAV، Policy Engine، Users/Groups، Share', category: 'Full-featured', tags: ['Offline DL', 'Policy', 'WebDAV', 'AGPL'], status: 'active' },
  { title: 'Immich', url: 'https://immich.app', description: 'Google Photos Alternative، AI Face/Person Detection، Mobile Apps، Auto Backup، Maps، Albums، Smart Search', category: 'Photos', tags: ['Photos', 'AI', 'Mobile', 'AGPL', 'Backup'], status: 'active' },
  { title: 'PhotoPrism', url: 'https://photoprism.app', description: 'AI-powered، Maps، Albums، RAW، Docker، GO، Face Detection، Classification، Search، WebDAV', category: 'Photos', tags: ['AI', 'Maps', 'RAW', 'AGPL', 'WebDAV'], status: 'active' },
  { title: 'Paperless-ngx', url: 'https://paperless-ngx.com', description: 'Document Management، OCR (Tesseract/PaddleOCR)، Tags، Correspondents، Types، Search، Email Consumption، Webhooks', category: 'Documents', tags: ['OCR', 'Tags', 'Search', 'AGPL', 'Email'], status: 'active' },
  { title: 'MinIO', url: 'https://min.io', description: 'High-performance S3-Compatible، Erasure Coding، Bitrot Protection، Replication، Lambda، Prometheus، Console', category: 'S3 Server', tags: ['S3', 'Erasure', 'Replication', 'AGPL', 'Console'], status: 'active' }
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