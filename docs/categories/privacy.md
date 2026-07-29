# حریم خصوصی و امنیت

ابزارها و راهنماهای حفظ حریم خصوصی، ناشناس ماندن و امنیت دیجیتال.

<CategoryGrid :categories="subcategories" />

<script setup>
import CategoryGrid from '.vitepress/theme/components/CategoryGrid.vue'

const subcategories = [
  { slug: 'vpn', name: 'VPN و پراکسی', emoji: '🔒', description: 'VPNهای مطمئن، WireGuard، OpenVPN، Shadowsocks، V2Ray، Amnezia', count: 10, updated: '2024-12-01', color: '#3b82f6' },
  { slug: 'password-managers', name: 'مدیریت رمز عبور', emoji: '🔑', description: 'Bitwarden، KeePass، 1Password، Pass، Vaultwarden، Proton Pass', count: 7, updated: '2024-11-28', color: '#10b981' },
  { slug: 'encrypted-comms', name: 'ارتباطات رمزنگاری', emoji: '💬', description: 'Signal، Session، SimpleX، Threema، Matrix/Element، Briar', count: 6, updated: '2024-12-05', color: '#8b5cf6' },
  { slug: 'browsers-privacy', name: 'مرورگرهای پرایوت', emoji: '🌐', description: 'Tor، Mullvad، Brave، LibreWolf، Floorp، Hardened Firefox، Arkenfox', count: 8, updated: '2024-12-03', color: '#ef4444' },
  { slug: 'dns-privacy', name: 'DNS و احراز هویت', emoji: '🔍', description: 'DNS over HTTPS/TLS، NextDNS، AdGuard، Pi-hole، Control D', count: 6, updated: '2024-11-30', color: '#06b6d4' },
  { slug: 'os-security', name: 'امنیت سیستم عامل', emoji: '🛡', description: 'Qubes، Whonix، Tails، GrapheneOS، CalyxOS، Hardened Linux', count: 7, updated: '2024-12-02', color: '#ec4899' }
]
</script>

---

## 🔒 VPNهای پیشنهادی (بدون لاگ، Audited)

<LinkGrid :links="vpns" />

<script setup>
import LinkGrid from '.vitepress/theme/components/LinkGrid.vue'

const vpns = [
  { title: 'Mullvad VPN', url: 'https://mullvad.net', description: 'بدون ثبت‌نام، ۵ یورو/ماه، WireGuard، OpenVPN، Audited، Port Forwarding', category: 'VPN', tags: ['بدون لاگ', 'Anonymous', 'WireGuard', 'Audit'], pricing: 'پرداخت', status: 'active' },
  { title: 'IVPN', url: 'https://ivpn.net', description: 'Multi-hop، WireGuard، AntiTracker، Audited، Open Source Client', category: 'VPN', tags: ['Multi-hop', 'No logs', 'Audit', 'Open Source Client'], pricing: 'پرداخت', status: 'active' },
  { title: 'Proton VPN', url: 'https://protonvpn.com', description: 'Secure Core، Tor over VPN، Free tier، Swiss، Open Source', category: 'VPN', tags: ['Free tier', 'Secure Core', 'Swiss', 'Open Source'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Windscribe', url: 'https://windscribe.com', description: '۱۰GB رایگان/ماه، Double hop، R.O.B.E.R.T، Config Generators', category: 'VPN', tags: ['Free tier', 'Double hop', 'Adblock', 'Config generators'], pricing: 'فریمیوم', status: 'active' },
  { title: 'AzireVPN', url: 'https://azirevpn.com', description: 'WireGuard فقط، Blind Operator، Swedish، No Logs', category: 'VPN', tags: ['WireGuard only', 'Blind Operator', 'No logs'], pricing: 'پرداخت', status: 'active' },
  { title: 'RiseupVPN', url: 'https://riseup.net/vpn', description: 'رایگان، Bitmask Client، Activist-focused، No Logs', category: 'VPN', tags: ['رایگان', 'Activist', 'Bitmask', 'No logs'], pricing: 'رایگان', status: 'active' },
  { title: 'CalyxVPN', url: 'https://calyxinstitute.org/projects/calyxvpn', description: 'رایگان، CalyxOS، Non-profit', category: 'VPN', tags: ['رایگان', 'Non-profit', 'CalyxOS'], pricing: 'رایگان', status: 'active' }
]
</script>

---

## 🔑 مدیرهای رمز عبور

| ابزار | نوع | Sync | 2FA | Import | لایسنس |
|-------|-----|------|-----|--------|--------|
| **Bitwarden** | Cloud/Self-host | بله | بله | بله | AGPL (Client) |
| **Vaultwarden** | Self-host (Rust) | بله | بله | بله | AGPL |
| **KeePassXC** | Local/File | دستی | بله (Plugin) | بله | GPL |
| **KeePassDX** | Android | Syncthing | بله | بله | GPL |
| **Pass (Unix)** | Local/GPG | Git | - | - | GPL |
| **1Password** | Cloud | بله | بله | بله | Proprietary |
| **Proton Pass** | Cloud | بله | بله | بله | GPL (Client) |
| **Ente Auth** | Authenticator | E2EE Sync | بله | بله | AGPL |

---

## 💬 پیام‌رسان‌های امن (E2EE پیش‌فرض)

<LinkGrid :links="secureMessengers" />

<script setup>
const secureMessengers = [
  { title: 'Signal', url: 'https://signal.org', description: 'استاندارد طلایی E2EE، Open Source، Non-profit، SMS پیش‌فرض', category: 'Messenger', tags: ['E2EE', 'Open Source', 'Non-profit', 'SMS'], status: 'active' },
  { title: 'Session', url: 'https://getsession.org', description: 'بدون شماره، Oxen Network، Onion Routing، Anonymous', category: 'Messenger', tags: ['Anonymous', 'Onion', 'No Phone', 'Open Source'], status: 'active' },
  { title: 'SimpleX Chat', url: 'https://simplex.chat', description: 'بدون شناسه، P2P، Queue-based، Double Ratchet، No Metadata', category: 'Messenger', tags: ['No ID', 'P2P', 'Double Ratchet', 'Open Source'], status: 'active' },
  { title: 'Threema', url: 'https://threema.ch', description: 'Swiss، بدون شماره، Polling، Audited، Paid', category: 'Messenger', tags: ['Swiss', 'No Phone', 'Audit', 'Paid'], pricing: 'خرید', status: 'active' },
  { title: 'Element (Matrix)', url: 'https://element.io', description: 'فدرسیو، Bridges، Self-host، E2EE، Spaces', category: 'Messenger', tags: ['Federated', 'Self-host', 'Bridges', 'Open Source'], status: 'active' },
  { title: 'Berty', url: 'https://berty.tech', description: 'P2P، Bluetooth، Offline-first، IPFS، No Internet Needed', category: 'Messenger', tags: ['P2P', 'Offline', 'Bluetooth', 'Open Source'], status: 'beta' }
]
</script>

---

## 🌐 مرورگرهای سخت‌شده (Hardened Browsers)

| مرورگر | پایه | ویژگی‌ها | پلتفرم |
|--------|------|----------|---------|
| **Tor Browser** | Firefox ESR | Onion Routing، NoScript، Anti-fingerprinting | همه |
| **Mullvad Browser** | Firefox | Tor بدون Tor، Mullvad VPN، Fingerprint Resistance | همه |
| **Brave** | Chromium | Shields (Ad/Tracker Block)، Tor، IPFS، Crypto | همه |
| **LibreWolf** | Firefox | Hardened، No Telemetry، uBlock، Privacy Settings | Linux/Win/Mac |
| **Floorp** | Firefox | Privacy-focused، Flexible، Vertical Tabs، Tree Style | همه |
| **Hardened Firefox (Arkenfox)** | Firefox | user.js، Maximum Privacy، Manual Config | همه |
| **Ungoogled Chromium** | Chromium | No Google، No Tracking، Binaries | همه |
| **Vanadium** | Chromium | GrapheneOS، Hardened، System WebView | Android |

---

## 🔍 DNS‌های پرایوت (DoH/DoT)

| DNS | IPv4 | DoH Endpoint | ویژگی | Log Policy |
|-----|------|--------------|-------|------------|
| **NextDNS** | 45.90.28.0 / 45.90.30.0 | `dns.nextdns.io/ID` | Configurable، Analytics، Blocklists | No logs (configurable) |
| **AdGuard DNS** | 94.140.14.14 / 94.140.15.15 | `dns.adguard-dns.com` | Ad/Tracker Block، Family | No logs |
| **Quad9** | 9.9.9.9 / 149.112.112.112 | `dns.quad9.net` | Threat Intelligence، Swiss | No logs |
| **Cloudflare 1.1.1.1** | 1.1.1.1 / 1.0.0.1 | `cloudflare-dns.com/dns-query` | Fast، Malware Block (1.1.1.2) | 24h aggregated |
| **Google DNS** | 8.8.8.8 / 8.8.4.4 | `dns.google/dns-query` | Fast، DoH/DoT | Retained |
| **Mullvad DNS** | 194.242.2.2 / 2001:1b18:100::2 | `doh.mullvad.net/dns-query` | No logs، Ad/Tracker Block | No logs |
| **Control D** | Varies | `doh.controld.com/ID` | Custom Rules، Geo-unblock | Configurable |

---

## 🛡 سیستم‌عامل‌های سخت‌شده (Hardened OS)

| OS | پایه | Threat Model | Hardware Support |
|----|------|--------------|------------------|
| **Qubes OS** | Xen/VM隔離 | High (Compartmentalization) | x86_64، VT-x/d |
| **Whonix** | Debian/KVM | Anonymity (Tor Gateway) | VM، KVM، VirtualBox |
| **Tails** | Debian | Amnesic، Tor only | Live USB، x86_64 |
| **GrapheneOS** | AOSP | Mobile Hardening | Pixel فقط |
| **CalyxOS** | AOSP | Privacy + Usability | Pixel، Fairphone |
| **DivestOS** | LineageOS | Security، DeGoogled، Automated | Many |
| **Hardened Fedora** | Fedora | Compiler Hardening، SELinux | x86_64، ARM |
| **Arch Hardened** | Arch | linux-hardened، Toolchain | x86_64 |

---

## 🔧 ابزارهای امنیتی (Security Tools)

| ابزار | کارکرد | پلتفرم | لایسنس |
|------|--------|--------|--------|
| **VeraCrypt** | Disk Encryption، Hidden Volume | All | IDRIX |
| **Cryptomator** | Cloud File Encryption (Client-side) | All | GPL |
| **Age** | Simple File Encryption (Modern PGP) | CLI | BSD |
| **Rage** | Age Implementation in Rust | CLI | MIT |
| **SOPS** | Secrets Management (YAML/JSON/ENV) | CLI | MPL |
| **Bitwarden CLI** | Password Manager CLI | All | GPL |
| **GnuPG (GPG)** | PGP Encryption/Signing | All | GPL |
| **OpenSSH** | SSH Keys، Agent، Certificates | All | BSD |
| **YubiKey** | Hardware 2FA، FIDO2، PIV، OpenPGP | Hardware | Proprietary |
| **Nitrokey** | Open Hardware Security Key | Hardware | GPL |

<style module>
table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.9rem; }
th, td { padding: 0.75rem 1rem; text-align: right; border-bottom: 1px solid var(--vp-c-divider-light); }
th { background: var(--vp-c-bg-soft); font-weight: 600; color: var(--vp-c-text-1); }
td { color: var(--vp-c-text-2); }
tr:hover td { background: var(--vp-c-brand-soft); }
code { background: var(--vp-c-bg); padding: 0.125rem 0.375rem; border-radius: 4px; }
</style>