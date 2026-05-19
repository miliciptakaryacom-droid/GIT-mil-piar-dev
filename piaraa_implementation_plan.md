# 🐄 Piaraa.id — Rencana Implementasi Redesign

> **Sumber:** [piaraa_redesign.html](file:///d:/MILI/2026/CV%20Yumeda%20Pangan%20Sejahtera/PIARAA.ID/piaraa_redesign.html)
> **Tanggal:** 19 Mei 2026 · **Entitas:** PT Pahlawan Pangan Indonesia · **Lokasi:** Sleman, DIY

---

## Gambaran Besar

Dokumen ini merangkum **9 bagian** perencanaan redesign Piaraa.id — dari audit kondisi website saat ini hingga roadmap implementasi bertahap.

```mermaid
flowchart LR
    A["① Audit\nWebsite"] --> B["②③ Analisis\n10 Kompetitor"]
    B --> C["④ Gap\nAnalysis"]
    C --> D["⑤ 7 USP\nBaru"]
    D --> E["⑥ Tech\nStack"]
    E --> F["⑦ UX\nArchitecture"]
    F --> G["⑧ Prototype\nVisual"]
    G --> H["⑨ Roadmap\n4 Fase"]
```

---

## ① Audit Website Saat Ini

> [!CAUTION]
> Website piaraa.id saat ini dibangun di **Wix template** — bukan platform custom.

| # | Temuan | Severity |
|---|--------|----------|
| 1 | Platform Wix template generik — tidak ada custom codebase | 🔴 Critical |
| 2 | Konten minimalis ekstrem (hanya 3 bagian: hero, 2 paragraf, kontak) | 🔴 Critical |
| 3 | Bahasa Inggris — padahal target pasar Indonesia | 🔴 Critical |
| 4 | Tidak ada Dashboard Investor | 🔴 Critical |
| 5 | Social media links mengarah ke akun Wix default | 🔴 Critical |
| 6 | Tidak ada transparansi syariah (akad, DPS, sertifikasi) | 🔴 Critical |
| 7 | CTA "Try Our Application" mengarah ke Wix template | 🟡 High |
| 8 | Tidak ada trust indicators (testimoni, angka portofolio) | 🟡 High |
| 9 | SEO sangat lemah (title: "Mysitesapiperah") | 🟡 High |

---

## ②③ Analisis 10 Kompetitor

### Kompetitor Lokal (5)

| Kompetitor | Fokus | Keunggulan Utama | Kelemahan vs Piaraa |
|------------|-------|------------------|---------------------|
| **Greenfields** | Integrated dairy farm | Website profesional bilingual, sustainability content | Tidak ada investor portal, tidak syariah |
| **Global Dairi (Djarum)** | Mega-farm 36.000 ekor | Skala besar, backing konglomerat | Belum ada website publik, B2B only |
| **Goopo.id** | Titip ternak digital | App mobile, dashboard real-time, asuransi | Sapi potong (bukan perah), tidak syariah |
| **nusaQu.id** | Investasi ternak online | Laporan timbangan bulanan, kunjungi kandang | Tidak real-time, sapi potong, tidak syariah |
| **COWIN.id** | Patungan pertanian | Entry barrier rendah, transparan | Tidak dairy, UI sederhana, tidak syariah |

### Kompetitor Internasional (5)

| Kompetitor | Negara | Fokus | Relevansi |
|------------|--------|-------|-----------|
| **Afimilk** | Israel | IoT + AI dairy management | Benchmark: real-time monitoring, health score |
| **VAS/DairyComp 305** | USA | Herd management software | Benchmark: laporan produksi, tracking kesehatan |
| **Lely Horizon** | Netherlands | Robotic milking + farm mgmt | Benchmark: otomasi, cow welfare 24/7 |
| **DeLaval DelPro** | Sweden | Parlor automation + analytics | Benchmark: efisiensi operasional, alert system |
| **GEA DairyPlan C21** | Germany | Modular dairy management | Benchmark: modular platform, decision support |

---

## ④ Gap Analysis

> [!IMPORTANT]
> Piaraa.id memiliki **0 dari 13 fitur kritis** yang ada di kompetitor.

### 3 "White Space" (Tidak Dimiliki Siapapun)

| Fitur | Status |
|-------|--------|
| 🥛 Milk-to-Investment Tracking (susu → yield investasi) | **Peluang #1** |
| 📊 ROI Calculator interaktif berbasis yield susu harian | **Peluang #2** |
| 🕌 Syariah compliance + transparansi penuh akad + DPS | **Peluang #3** |

---

## ⑤ 7 USP Baru (Inovasi Orisinal)

| # | USP | Deskripsi | Status |
|---|-----|-----------|--------|
| 1 | 🥛 **Milk-to-Yield Dashboard** | Investor melihat real-time: "Sapi FH-0312 hari ini → 18,4L susu → Rp 92K" | Eksklusif |
| 2 | 🕌 **Syariah Transparency Layer** | Halaman akad (Mudharabah), DPS, nisbah, jadwal distribusi | Eksklusif |
| 3 | 📊 **ROI Calculator Interaktif** | Simulasi: 3 ekor × 12 bulan × 16L/hari → estimasi bagi hasil | Eksklusif |
| 4 | 🐄 **Cow Identity Card** | Kartu identitas digital sapi: nama, foto, genealogi, health history | Inovasi |
| 5 | 🌱 **Sustainability Impact Score** | Laporan ESG: susu lokal vs impor, biogas, carbon footprint | Inovasi |
| 6 | 👨‍🌾 **Farmer Story Connect** | Profil peternak mitra: video, cerita keluarga, progres ekonomi | Inovasi |
| 7 | 🎓 **Piaraa Academy** | Hub edukasi dairy: nutrisi, laktasi, breeding, tren harga susu | Inovasi |

---

## ⑥ Tech Stack (9 Layer)

```mermaid
graph TB
    subgraph Frontend
        A["Next.js 15 App Router"]
        B["Tailwind CSS + shadcn/ui"]
    end
    subgraph Backend
        C["Node.js + NestJS"]
        D["PostgreSQL + Prisma ORM"]
    end
    subgraph Services
        E["Supabase Realtime / Pusher"]
        F["NextAuth.js + Supabase Auth"]
        G["Recharts + D3.js"]
        H["Sanity.io / Contentlayer"]
        I["Midtrans / Xendit"]
    end
    A --> C
    B --> A
    C --> D
    C --> E
    A --> F
    A --> G
    A --> H
    C --> I
```

| Layer | Teknologi | Justifikasi |
|-------|-----------|-------------|
| Frontend | Next.js 15 (App Router) | SSR + SSG untuk SEO, React Server Components |
| Styling | Tailwind CSS + shadcn/ui | Design system konsisten, komponen dashboard |
| Backend | Node.js + NestJS | REST + WebSocket, arsitektur enterprise |
| Database | PostgreSQL + Prisma | Data sapi per individu, type-safe query |
| Real-Time | Supabase Realtime | WebSocket dashboard, notifikasi kesehatan |
| Auth | NextAuth.js | Role-based (investor, admin, dokter hewan) |
| Visualisasi | Recharts + D3.js | Grafik produksi, ROI calculator |
| CMS | Sanity.io | Piaraa Academy, tim non-teknis bisa update |
| Payment | Midtrans / Xendit | Transfer bank, QRIS, compliance OJK |

### Target KPI Teknis

| Metrik | Target |
|--------|--------|
| LCP (Core Web Vitals) | < 1.5 detik |
| Lighthouse Score | 95+ |
| Bahasa | Bilingual (ID + EN) |
| Pendekatan | Mobile-First |
| Dashboard | Real-Time WebSocket |

---

## ⑦ Arsitektur UX (26+ Halaman, 3 Persona)

### Persona A — Halaman Publik (Marketing)
| Route | Fungsi |
|-------|--------|
| `/` | Landing Page + Value Prop |
| `/tentang-kami` | Profil PT PPI + Tim + Syariah |
| `/cara-kerja` | Step-by-step investasi |
| `/kalkulator-roi` | ROI Calculator interaktif |
| `/portofolio` | Showcase farm + sapi FH |
| `/akademi` | Piaraa Academy (blog edukasi) |
| `/keberlanjutan` | Sustainability impact |
| `/faq` | Pertanyaan umum |
| `/hubungi-kami` | Kontak + WhatsApp CTA |

### Persona B — Portal Investor (Login)
| Route | Fungsi |
|-------|--------|
| `/dashboard` | Overview portofolio sapi |
| `/sapi-saya` | Daftar sapi + Cow ID Card |
| `/sapi-saya/[id]` | Detail sapi: produksi, kesehatan |
| `/laporan` | Laporan bagi hasil bulanan |
| `/transaksi` | Riwayat investasi + pembayaran |
| `/impact` | Sustainability Impact Score |
| `/peternak` | Profil peternak mitra |
| `/notifikasi` | Alert kesehatan sapi |
| `/profil` | Pengaturan akun |

### Persona C — Panel Admin/Peternak
| Route | Fungsi |
|-------|--------|
| `/admin` | Dashboard operasional |
| `/admin/sapi` | Manajemen data sapi |
| `/admin/produksi` | Input harian produksi susu |
| `/admin/kesehatan` | Catatan veteriner |
| `/admin/pakan` | Manajemen pakan |
| `/admin/investor` | Daftar investor & laporan |
| `/admin/bagi-hasil` | Kalkulasi & distribusi |
| `/admin/konten` | CMS Piaraa Academy |

### Investor Journey (7 Langkah)

```mermaid
flowchart TB
    S1["01 Discovery\nSEO / Social / WhatsApp"] --> S2["02 Eksplorasi\nROI Calculator + Cara Kerja"]
    S2 --> S3["03 Trust Building\nPortofolio + Syariah + Akademi"]
    S3 --> S4["04 Registrasi\nEmail + KYC (KTP)"]
    S4 --> S5["05 First Investment\nPilih Sapi + Akad Digital"]
    S5 --> S6["06 Onboarding\nCow ID Card + Tutorial"]
    S6 --> S7["07 Ongoing\nLaporan Bulanan + Bagi Hasil"]
```

---

## ⑧ Prototype Visual

Dokumen menyertakan prototype visual website baru yang mencakup:
- **Navbar** dengan menu: Cara Kerja, Portofolio, Kalkulator ROI, Akademi, Syariah
- **Hero Section** dengan tagline + dashboard preview (produksi susu, health score, bagi hasil)
- **Trust Strip** (6 indikator: Syariah, Akad Digital, Farm Sleman, FH Murni, Real-Time, Asuransi)
- **Value Props** (3 kartu: Pantau Susu, Transparan Syariah, Dampak Peternak)
- **Cara Kerja** (4 langkah: Daftar → Pilih Sapi → Pantau → Terima Bagi Hasil)
- **Dashboard Live Preview** (4 metrik + chart 7 hari + health status 3 sapi)
- **Syariah Strip** (nisbah 62/38, akad digital, DPS)

---

## ⑨ Roadmap Implementasi (4 Fase, 9–12 Bulan)

### Fase 1 — Foundation (6–8 Minggu) 🔴
**Output: Website Marketing Baru**
- Migrasi Wix → Next.js
- Design system baru (forest green + gold + Playfair Display)
- Halaman: Home, Cara Kerja, Tentang, Syariah, FAQ
- Bahasa Indonesia + SEO on-page
- Fix broken social media links
- ROI Calculator statis
- WhatsApp CTA + Google Analytics

### Fase 2 — Dashboard Alpha (8–10 Minggu) 🟡
**Output: Portal Investor Beta**
- Sistem autentikasi investor
- Database sapi (PostgreSQL)
- Dashboard produksi susu (input manual)
- Cow ID Card per investor
- Laporan bagi hasil PDF otomatis
- Akad digital (e-signature)
- Notifikasi email bulanan + panel admin

### Fase 3 — Real-Time (10–12 Minggu) 🔵
**Output: Dashboard Real-Time + App**
- Integrasi sistem pemerahan / IoT
- WebSocket real-time dashboard
- Health Score AI per sapi
- Notifikasi push (web + mobile)
- Mobile app (React Native / PWA)
- Sustainability Impact Score
- Asuransi ternak terintegrasi

### Fase 4 — Ekosistem (8–10 Minggu) 🟢
**Output: Platform Lengkap**
- Piaraa Academy CMS (Sanity.io)
- Farmer Story Connect
- ROI Calculator dinamis (data aktual)
- Multi-farm support
- Referral program investor
- API publik untuk mitra
- OJK compliance review

### Timeline Visual

| Milestone | Target |
|-----------|--------|
| Marketing Site Go-Live | Minggu ke-8 |
| Investor Portal Beta | Minggu ke-18 |
| Real-Time App Launch | Minggu ke-28 |
| Ekosistem Penuh | ~12 Bulan |

---

## Quick Wins (2 Minggu Pertama)

> [!TIP]
> 4 hal ini bisa dikerjakan **sekarang juga** sambil membangun website baru:

1. ✅ Perbaiki semua broken social media links (Facebook, Twitter, LinkedIn → akun Piaraa, bukan Wix)
2. ✅ Ubah konten ke Bahasa Indonesia
3. ✅ Ganti CTA "Try Our Application" → nomor WhatsApp langsung
4. ✅ Tambahkan 3 trust indicator: jumlah sapi aktif, jumlah investor, total produksi susu
