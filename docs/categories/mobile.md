# موبایل و اپلیکیشن

اپلیکیشن‌های اندروید/iOS، APK، ماژول Magisk، Termux، F-Droid و ابزارهای موبایل.

<CategoryGrid :categories="subcategories" />

<script setup>
import CategoryGrid from '.vitepress/theme/components/CategoryGrid.vue'

const subcategories = [
  { slug: 'android-apps', name: 'اپلیکیشن‌های اندروید', emoji: '📱', description: 'اپلیکیشن‌های کاربردی، سیستمی، توسعه، حریم خصوصی', count: 15, updated: '2024-12-01', color: '#3b82f6' },
  { slug: 'f-droid', name: 'F-Droid و مخازن آزاد', emoji: '🦊', description: 'F-Droid، IzzyOnDroid، Bromite، Accrescent، Obtainium', count: 8, updated: '2024-11-28', color: '#10b981' },
  { slug: 'magisk', name: 'Magisk، Root و ماژول', emoji: '🔧', description: 'Magisk، KernelSU، APatch، ماژول‌ها، Zygisk، Play Integrity', count: 10, updated: '2024-12-05', color: '#f59e0b' },
  { slug: 'termux', name: 'Termux و لینوکس روی اندروید', emoji: '🐧', description: 'Termux، Proot-Distro، UserLAnd، Linux Deploy، Andronix', count: 6, updated: '2024-12-03', color: '#ef4444' },
  { slug: 'ios-apps', name: 'iOS و اپلیکیشن‌ها', emoji: '🍎', description: 'AltStore، TrollStore، Sideloadly، IPA، Shortcuts', count: 5, updated: '2024-11-30', color: '#8b5cf6' },
  { slug: 'mobile-tools', name: 'ابزارهای موبایل', emoji: '🛠', description: 'ADB، Scrcpy، Fastboot، EdXposed، LSPosed، App Ops', count: 7, updated: '2024-12-02', color: '#06b6d4' }
]
</script>

---

## 📱 اپلیکیشن‌های اندروید پیشنهادی

<LinkGrid :links="androidApps" />

<script setup>
import LinkGrid from '.vitepress/theme/components/LinkGrid.vue'

const androidApps = [
  { title: 'F-Droid', url: 'https://f-droid.org', description: 'مخزن اپلیکیشن‌های FOSS، Client رسمی، بدون Google Play', category: 'Store', tags: ['FOSS', 'Store', 'No Play'], status: 'active' },
  { title: 'Aurora Store', url: 'https://auroraoss.com', description: 'Google Play Client ناشناس، بدون GSF، Spoof Device، Download APK', category: 'Store', tags: ['Anonymous', 'No GSF', 'Spoof'], status: 'active' },
  { title: 'Neo Store', url: 'https://neostore.dev', description: 'F-Droid Client مدرن، UI زیبا، Categories، Updates', category: 'Store', tags: ['F-Droid', 'Modern UI', 'Material 3'], status: 'active' },
  { title: 'Obtainium', url: 'https://github.com/ImranR98/Obtainium', description: 'دانلود مستقیم از GitHub/GitLab/F-Droid، Updates، No Account', category: 'Updater', tags: ['GitHub', 'Direct', 'No Account'], status: 'active' },
  { title: 'Accrescent', url: 'https://accrescent.app', description: 'Security-focused Store، Attestation، Hardened Apps', category: 'Store', tags: ['Security', 'Attestation', 'Hardened'], status: 'beta' },
  { title: 'Bromite', url: 'https://bromite.org', description: 'Chromium Hardened، Adblock، Privacy، No Google', category: 'Browser', tags: ['Hardened', 'Adblock', 'Privacy'], status: 'active' },
  { title: 'Vanadium', url: 'https://github.com/GrapheneOS/vanadium', description: 'GrapheneOS Browser، Hardened، WebView', category: 'Browser', tags: ['GrapheneOS', 'Hardened', 'WebView'], status: 'active' },
  { title: 'Firefox (Fenix)', url: 'https://mozilla.org/firefox', description: 'Extensions، uBlock، Containers، Sync، Custom Add-on Collection', category: 'Browser', tags: ['Extensions', 'uBlock', 'Sync'], status: 'active' },
  { title: 'VLC', url: 'https://videolan.org/vlc', description: 'Media Player، همه فرمت‌ها، Network Stream، Equalizer', category: 'Media', tags: ['All Formats', 'Network', 'Equalizer'], status: 'active' },
  { title: 'MPV Android', url: 'https://github.com/mpv-android/mpv-android', description: 'MPV Player، HW Dec، Scripts، High Quality', category: 'Media', tags: ['HW Dec', 'Scripts', 'Quality'], status: 'active' },
  { title: 'NewPipe', url: 'https://newpipe.net', description: 'YouTube Client، Background، Download، No Ads، No Google', category: 'YouTube', tags: ['Background', 'Download', 'No Ads'], status: 'active' },
  { title: 'LibreTube', url: 'https://libretube.com', description: 'YouTube (Piped)، Material You، SponsorBlock، No Account', category: 'YouTube', tags: ['Piped', 'SponsorBlock', 'Material You'], status: 'active' },
  { title: 'Signal', url: 'https://signal.org', description: 'E2EE Messenger، SMS/MMS، Calls، No Metadata', category: 'Messaging', tags: ['E2EE', 'SMS', 'Calls'], status: 'active' },
  { title: 'Session', url: 'https://getsession.org', description: 'Anonymous، Onion Routing، No Phone، Decentralized', category: 'Messaging', tags: ['Anonymous', 'Onion', 'No Phone'], status: 'active' },
  { title: 'Element', url: 'https://element.io', description: 'Matrix Client، E2EE، Spaces، Bridges، Self-host', category: 'Messaging', tags: ['Matrix', 'E2EE', 'Federated'], status: 'active' },
  { title: 'K-9 Mail / Thunderbird', url: 'https://k9mail.app', description: 'Email Client، PGP، Multiple Accounts، Open Source', category: 'Email', tags: ['PGP', 'Multi-Account', 'OS'], status: 'active' },
  { title: 'FairEmail', url: 'https://fair-email.com', description: 'Email، Privacy-focused، OpenPGP، No Tracking', category: 'Email', tags: ['Privacy', 'PGP', 'No Tracking'], status: 'active' },
  { title: 'Aegis', url: 'https://getaegis.app', description: '2FA Authenticator، Encrypted، Backup، Import/Export', category: '2FA', tags: ['Encrypted', 'Backup', 'Import'], status: 'active' },
  { title: 'Bitwarden', url: 'https://bitwarden.com', description: 'Password Manager، Sync، Passkeys، TOTP، Send', category: 'Password Manager', tags: ['Sync', 'Passkeys', 'TOTP'], status: 'active' },
  { title: 'KeePassDX', url: 'https://keepassdx.com', description: 'KeePass Client، Offline، Biometric، Autofill، Sync (Syncthing)', category: 'Password Manager', tags: ['Offline', 'KeePass', 'Biometric'], status: 'active' },
  { title: 'Termux', url: 'https://termux.dev', description: 'Linux Terminal، APT، SSH، Python، Node، Git، Proot', category: 'Terminal', tags: ['Linux', 'APT', 'SSH', 'Proot'], status: 'active' },
  { title: 'Termux:API', url: 'https://github.com/termux/termux-api', description: 'Android APIs برای Termux (Camera، GPS، SMS، ...)', category: 'Terminal', tags: ['API', 'Camera', 'GPS', 'SMS'], status: 'active' },
  { title: 'Scrcpy', url: 'https://github.com/Genymobile/scrcpy', description: 'Display/Control Android از PC، USB/TCP، No Root', category: 'Tool', tags: ['Display', 'Control', 'No Root'], status: 'active' },
  { title: 'Shizuku', url: 'https://shizuku.rikka.app', description: 'System API Access بدون Root (ADB/Root)، App Ops', category: 'System', tags: ['System API', 'ADB', 'App Ops'], status: 'active' },
  { title: 'App Ops', url: 'https://github.com/zzz40500/AndroidAppOps', description: 'Permission Manager، System-level، Shizuku/Root', category: 'Privacy', tags: ['Permissions', 'System', 'Shizuku'], status: 'active' },
  { title: 'Canta', url: 'https://github.com/CantaApp/Canta', description: 'Debloat، Disable/Enable Apps، Backup، No Root (Shizuku)', category: 'Debloat', tags: ['Debloat', 'Backup', 'Shizuku'], status: 'active' }
]
</script>

---

## 🦊 مخازن آزاد (F-Droid Repos)

| مخزن | آدرس | توضیح |
|-------|------|-------|
| **F-Droid Main** | `https://f-droid.org/repo` | اصلی، FOSS فقط |
| **IzzyOnDroid** | `https://apt.izzysoft.de/fdroid/repo` | بسیاری آپدیت، Non-FOSS هم |
| **Bromite** | `https://bromite.org/fdroid` | Bromite، System WebView |
| **Accrescent** | `https://accrescent.app/repo` | Security-focused |
| **Guardian Project** | `https://guardianproject.info/fdroid/repo` | Tor، Orbot، ChatSecure |
| **MicroG** | `https://microg.org/fdroid/repo` | MicroG، GmsCore، FakeStore |
| **NewPipe** | `https://newpipe.net/fdroid/repo` | NewPipe، NewPipe Legacy |
| **DivestOS** | `https://divestos.org/fdroid` | Hardened Apps، Kernel |

---

## 🔧 Magisk، Root و ماژول‌ها

| ابزار | نوع | توضیح |
|------|-----|-------|
| **Magisk** | Root | Systemless Root، Modules، Zygisk، DenyList |
| **KernelSU** | Root | Kernel-level Root، GKI Support، Hidden |
| **APatch** | Root | Kernel Patch، No Ramdisk، A/B Partition |
| **Magisk Manager** | App | Manage Root، Modules، Install، Update |
| **Play Integrity Fix** | Module | Pass Play Integrity (STRONG)، Spoof Device |
| **Safetynet Fix** | Module | Pass SafetyNet (Deprecated، Play Integrity) |
| **Zygisk / DenyList** | Feature | Hide Root از Apps، Per-app |
| **Shamiko** | Module | Hide Root (Zygisk)، Advanced Hiding |
| **LSPosed** | Framework | Xposed بدون System Modify، Zygisk |
| **Xposed (Legacy)** | Framework | System Modify، Deprecated |

---

## 🐧 Termux و لینوکس روی اندروید

| ابزار | توضیح | نصب |
|------|--------|------|
| **Termux** | Terminal + APT، Bash/Zsh/Fish، Python/Node/Go/Rust، Git، SSH | F-Droid / GitHub |
| **Termux:API** | Android APIs (Camera، GPS، SMS، Contact، Notification، Clipboard) | F-Droid |
| **Termux:Boot** | Run scripts at boot | F-Droid |
| **Termux:Widget** | Home screen shortcuts برای scripts | F-Droid |
| **Proot-Distro** | Linux Distros در Termux (Ubuntu، Arch، Debian، Fedora، Alpine، ...) | `pkg install proot-distro` |
| **UserLAnd** | Linux Apps/FS بدون Root، VNC/SSH، Ubuntu/Kali/Arch/Alpine | Play Store / F-Droid |
| **Linux Deploy** | Install Linux (chroot)، VNC/SSH، Multi-distro | F-Droid / GitHub |
| **Andronix** | Linux + Desktop (XFCE/KDE/GNOME) via PRoot/Termux، Scripts | Play Store |
| **DroidVM** | VM-based (QEMU)، Full Linux، GPU، Graphical | GitHub |

---

## 🍎 iOS (Sideloading، AltStore، TrollStore)

| ابزار | توضیح | نیاز |
|------|--------|------|
| **AltStore** | Sideload IPA (Self-sign)، ۳ اپ همزمان، ۷ روز (Free) / ۱ سال (Dev) | PC/Mac + Apple ID |
| **TrollStore** | Permanent Install (No Revoke)، iOS 14-16.6.1، Perma-sign | Exploit (Supported versions) |
| **Sideloadly** | Windows/macOS/Linux، IPA Install، AltServer Alternative | PC + Apple ID |
| **Esign** | On-device Signing، No PC، Certificate-based | iOS 15+، Certificate |
| **GBox / Giant** | Virtual Environment، Run Apps بدون Jailbreak، Multiple Accounts | iOS 15+ |
| **IPA Library** | `ipaea.com`، `altstore.io/apps`، `trollstore.dev/apps` | - |

---

## 🛠 ابزارهای موبایل (ADB، Fastboot، Scrcpy)

| ابزار | کارکرد | پلتفرم |
|------|--------|--------|
| **ADB (Android Debug Bridge)** | Shell، Install، Logcat، Backup، Port Forward | All |
| **Fastboot** | Flash، Unlock Bootloader، Boot.img، Recovery | All |
| **Scrcpy** | Display + Control (USB/TCP)، Recording، OTG | All |
| **Platform Tools** | ADB + Fastboot Official (Google) | All |
| **Android USB Drivers** | Windows Drivers برای ADB/Fastboot | Windows |
| **LSPosed / EdXposed** | Xposed Framework (Root) برای Hooking | Root + Magisk |
| **App Manager** | App Info، Backup APK، Split APK، Sign، Analyze | Android |
| **ClassyShark3xodus** | Tracker/Permission Analysis برای APK | Android |
| **Exodus Privacy** | Tracker Analysis، Permissions، Reports | Web/Android |
| **Aurora Droid** | F-Droid Client با UI مدرن، Tor، Repo Mgmt | Android |

<style module>
table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.9rem; }
th, td { padding: 0.75rem 1rem; text-align: right; border-bottom: 1px solid var(--vp-c-divider-light); }
th { background: var(--vp-c-bg-soft); font-weight: 600; color: var(--vp-c-text-1); }
td { color: var(--vp-c-text-2); }
tr:hover td { background: var(--vp-c-brand-soft); }
code { background: var(--vp-c-bg); padding: 0.125rem 0.375rem; border-radius: 4px; }
</style>