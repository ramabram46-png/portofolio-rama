# DESIGN.md — Portofolio Rama (Next.js rebuild)

## Phase 0: Brief

- **Subject:** Rama Aufadha Risqullah, Fullstack Engineer at PT Astra Graphia Information Technology (AGIT) since Apr 2026. 5+ years engineering, enterprise banking + e-commerce.
- **Audience:** recruiters and hiring managers (Jakarta enterprise IT), plus potential clients.
- **Job of the site:** get noticed and get hired. Prove enterprise-scale delivery fast: 30,000 users, apps used by directors, automation that cut manual regression 40%.
- **Assets provided:** CV (docx + PDF), one profile photo (150x150, low-res — see Assumptions).
- **Language:** ID/EN toggle (default ID).
- **Constraints (hard):** content only from the CV. Display name "Risqullah". NO salary, NO grade/Junior 2, NO GitHub link or section anywhere. NO Ciwillatos ERP project or link. No copy, photos, names or logos from ghufronainun.tech or alfin.codes — design patterns and components only.
- **Stack:** Next.js 16 (App Router, TypeScript), Tailwind v4, GSAP + Lenis. No OGL/Three (concept does not need GL; the signature is drawn lines, not shaders).

## Phase 1: Concept

Three concepts from different territories:

### A. Blueprint (material / place of work) — CHOSEN
- **Idea:** The portfolio is an engineering blueprint being drafted live: grid paper, dimension lines, spec plates, sheet numbers.
- **Layout rule:** every section is a sheet on grid paper; a signal-yellow dimension line draws itself down the page as you scroll, measuring each chapter.
- **Motion verb:** "draft" — lines draw, plates settle, measurements tick in.
- **Type voice:** Plus Jakarta Sans display + JetBrains Mono for dimensions, labels and coordinates (blueprint annotations).
- **Palette source:** blueprint paper (deep navy), ink, signal yellow (the highlighter on a drawing).
- **Signature moment:** the scroll-driven dimension line — a single yellow line with tick marks and mono labels (SHEET 01, 2026, 30.000 USERS) that fills as you scroll and connects hero → chapters → projects → contact. The ID card hangs from it like a spec plate.
- **Screenshot frame:** hero — giant name over a faint blueprint grid, ID card hanging from a lanyard, yellow dimension line running down the right edge.
- **Anchor:** Rama is an engineer whose work is literally drawings turned into running systems; the blueprint navy + signal yellow identity was already approved by him for this portfolio.
- **Scores (Originality / Fit / Feasibility / Portability, lower portability is better):** 4 / 5 / 4 / 2. Total 15.

### B. Control room (process metaphor)
- **Idea:** The site is a production control room: status lights, live clock, incident log, uptime.
- **Layout rule:** status board grid; every section carries a status dot (OPERATIONAL) and a mono timestamp.
- **Motion verb:** "tick" — lights blink, counters roll, the clock never stops.
- **Signature moment:** the Finder window as a live console with a blinking cursor and a scrolling test log from Automation Hub.
- **Screenshot frame:** widget strip — live Jakarta clock, memo, status board.
- **Anchor:** Rama does L2 production support and built Automation Hub; monitoring and incident handling are his daily work.
- **Scores:** 3 / 4 / 4 / 3. Total 14. Runner-up: steal the live clock + status dots for the widget strip.

### C. Pipeline (material: CI/CD)
- **Idea:** The site is a CI/CD pipeline: Build → Test → Deploy. Each chapter is a stage with a progress line.
- **Layout rule:** one horizontal pipeline runs across the top; sections check in as stages pass.
- **Motion verb:** "ship" — stages light up in sequence, a build number ticks.
- **Signature moment:** scrolling runs the pipeline; the contact section is the green "DEPLOYED" stamp.
- **Screenshot frame:** chapters as pipeline stages with a filling progress line.
- **Anchor:** Rama ships via CI/CD (IIS, Azure Kubernetes) and tests with Playwright/Selenium/Appium.
- **Scores:** 3 / 4 / 5 / 3. Total 15. Runner-up: steal the filling progress line idea — merged into concept A as the dimension line.

**Pick: A. Reason in one line:** it is the only concept that is both already-approved identity (blueprint navy + yellow) and a complete rule system that survives to the footer, case pages and 404.

### Concept Card
```
Idea:        A portfolio drafted live on blueprint paper: grid, dimension lines, spec plates.
Metaphor:    Engineering drawing (gambar teknik).
Signature:   One signal-yellow dimension line draws itself down the page as you scroll,
             measuring every chapter; the ID card hangs from it like a spec plate.
Emotion:     Precise, engineered, quietly confident. First 3 seconds: "this person ships."
Motion verb: draft — lines draw, plates settle, measurements tick in.
Screenshot:  Hero: giant name over blueprint grid, lanyard ID card, yellow dimension line.
```

### Genericness test
A generic model given "portfolio for a fullstack engineer" would land on: dark hero, gradient blob, three feature cards, purple-blue accent, generic skill bars. This design changes: the dimension line as the single driver, chapters as numbered sheets, Finder window as project browser, counted skills, mono annotation type. What changed after the test: removed the generic "services" cards entirely; skills became counted evidence; the accent is signal yellow on deep navy, not a gradient.

## Phase 2: Art direction system

### Palette (6 named values)
| Role | Name | Hex |
|---|---|---|
| Ground | Blueprint | #0A1930 |
| Ground 2 (panels) | Blueprint Deep | #0D2242 |
| Ink | Paper Ink | #EAF0F7 |
| Muted | Pencil | #93A5BB |
| Line | Grid Line | #22395A |
| Accent | Signal Yellow | #FFD60A |

Blueprint blue for dimension lines and links: #4C8DFF (sparingly, for the lanyard strap and small links). No gradients, no purple-blue AI gradient, no cream/terracotta.

### Type
- **Display + body:** Plus Jakarta Sans (400–800), via `next/font/google`. Display tracking −0.01em, leading 0.9–1.05. Body 16–18px, leading 1.5–1.6.
- **Annotations / mono:** JetBrains Mono (400/500) for labels, dimensions, coordinates, counts. Uppercase micro-labels, letter-spacing 0.08em.
- **Fluid scale:** `--t-mega: clamp(3.5rem, 1.2rem + 11vw, 9rem)` hero name; `--t-xl: clamp(2.5rem, 1.4rem + 4.8vw, 6rem)`; `--t-l`, `--t-m`, `--t-body` per engine tokens.

### Grid & rhythm
- 12 columns, gutter `clamp(1rem, 0.6rem + 1.6vw, 2.5rem)`, max width 1440px, centered.
- Section rhythm varies: hero 100svh, chapters generous (18vh padding), Finder window breaks the grid (floating), skills dense index, contact full-bleed navy panel.
- Alignment rule: all section labels align to the left grid edge; the dimension line runs at the right gutter.

### Shape
- One radius rule: 12px for cards/windows, 999px for pills/chips, 0 for the dimension line and hairlines.

### Motion language
- Easing family: `expo.out` (entrances), `expo.inOut` (curtain), `power3.out` (small UI). REA tokens: durations stagger 40ms, micro 80ms, quick .15s, fast .25s, medium .35s, slow .4s, very-slow .5s; smooth-out `cubic-bezier(.22,1,.36,1)`; press scale .97.
- Motion verb "draft": lines draw via clip-path/scaleX, plates settle (fade + rise 12px), counters tick. Stagger 40–80ms.
- One driver module: scroll progress drives the dimension line fill + chapter year numerals + dock progress. Idle: the lanyard card sways ~1deg slowly; the clock ticks. Paused off-screen and under reduced motion.
- Reduced motion: no Lenis, no GL (none), no scrub, no loader theatrics, all content visible.

### Composition plan (ASCII wireframes, one layout family per section)
```
HEADER (sticky): [R. RISQULLAH ———— Perjalanan | Proyek | Keahlian | Kontak] [ID|EN] [Unduh CV]
                 thin signal progress line under header
HERO:  [status line: ● Available — Jakarta, ID]        [ID CARD on lanyard]
       RAMA                                           [photo | name | role]
       AUFA DHA                                       [AGIT · sejak 2026]
       RISQULLAH (giant, 2 lines)
       Fullstack Engineer — intro paragraph
       [Unduh CV (PDF)] [Baca perjalanan saya]
       fact row: Sekarang AGIT | Fokus React .NET Flutter | 5+ thn
       >>> dimension line (yellow) starts at right edge, draws down
WIDGETS: [jam live WIB — analog, klik digital] [memo kuning] [status: ● Semua sistem operasional]
BAB 01 (AGIT 2026): giant "2026" + statement + role line + 4 proyek (Finder trigger)
FINDER WINDOW (project browser, floating): traffic lights | search | grid/list
       sidebar: Favorites + Tags | grid: folder proyek | detail panel: STACK chips
BAB 02 (Otoparts 2023): giant "2023" + statement + role line
BAB 03 (Ebworx 2021): giant "2021" + statement + role line
BAB 04 (Pendidikan 2016): giant "2016" + Satya Wacana CS, GPA 3.41
SKILLS: intro col | 3 cols (Frontend / Backend & data / Alat & platform) — name + "N proyek" counted
KONTAK: navy panel — Email | Telepon | LinkedIn | Unduh CV (PDF)
FOOTER: name, year, colophon (Plus Jakarta Sans + JetBrains Mono, Next.js), "Dibuat dengan Next.js"
DOCK (desktop ≥1024px, bottom centre): glass slab, magnify on hover, section dots, progress line above
OVERLAY "Semua proyek": numbered list of all projects, Esc/Tutup, focus-trapped
```

### Sections and their layout families
1. Hero: 2-column asymmetric (text left, ID card right).
2. Widgets: 3-card strip.
3. Chapters: numbered narrative, giant year left, statement right.
4. Finder: floating window (breaks the grid on purpose).
5. Skills: counted index, 3 columns.
6. Contact: full-bleed panel.
7. Footer: minimal, mono.

### Loader
Short (max 2.6s, real progress on fonts + hero image). Navy curtain, mono counter "000–100", name in display type. Exit: curtain lifts, hero name reveals. Only because the brief (portfolio) earns it.

### Page transition
Curtain wipe in signal yellow over navy (clip-path iris from click point is overkill here; a clean vertical wipe with the dimension line motif). Back/forward skips the curtain.

### 404
Blueprint sheet: "SHEET NOT FOUND", dimension lines, mono "404 — halaman ini tidak ada di gambar", button "Kembali ke beranda". Carries the concept.

## Assumptions (must be listed in the final message)
- Profile photo is 150x150 (2.7 KB) — low resolution for the ID card. Owner should supply a higher-res portrait; the card is designed to still look intentional at small size.
- Site URL for canonical/OG/sitemap is the live Vercel URL: https://portofolio-rama-mocha.vercel.app/ (Rama imported it himself; the project got the "-mocha" suffix).
- Project case-study copy is written from CV bullet points only; no invented metrics. "30.000 pengguna" (Shop and Drive) and "40%" (Appium regression reduction) are real CV facts.
- No GitHub data is shown anywhere by design (owner rule), so the widget strip uses clock + memo + status only, no contributions heatmap.
- Onboarding tour card (REA comp 9) DIBANGUN 17 Des 2026 (Phase 5): hint kecil sekali per browser via localStorage, tanpa cookie/banner — lihat Phase 5 di bawah.

## Phase 4: Fusion A redesign (17 Des 2026, pilihan Rama)

- **Brief:** gabungkan mockup "Lanyard Playful" (kartu Terminal) dengan "Retro Navy Pop" (nama chunky oranye + stiker) — sedekat mungkin 1:1 dengan mockup Fusion A, pakai data CV asli.
- **Yang berubah:** background dotted grid (bukan garis penuh); nama hero chunky oranye Baloo 2 ExtraBold dengan outline navy; stiker kertas krem "Hello, I'm" (Caveat) + badge starburst kuning "FULLSTACK DEV" di kartu; pill cokelat "Fullstack Engineer @ AGIT"; tombol pill chunky oranye + outline; sosial LinkedIn/Instagram/Email (tanpa GitHub); tiga kartu intro chunky di bawah hero (Journey oranye, Work kuning, Tools navy) — hanya link ke section; header logo chunky "rama.dev" + tombol "Hubungi saya" (mailto); judul section chunky; tahun Journey oranye chunky; kartu-kartu membulat (radius 20–22).
- **Yang TIDAK berubah:** kartu Terminal + fisikanya (drag/pull/rotate/flick-flip/pendulum/idle sway) sama persis; Finder MacBook tetap (struktur + interaksi + semua perbaikan bbbd6d7) — hanya radius jendela 14→20 dan judul chunky; semua section + data + jumlah proyek tetap; foto rama.jpg 1440×1799.
- **Font (semua OFL, dibundle lokal via next/font/google):** Baloo 2 600/700/800 (Ek Type, SIL OFL 1.1, github.com/EkType/Baloo2) untuk display chunky; Caveat 500/600/700 (Impallari Type, SIL OFL 1.1, github.com/googlefonts/caveat) untuk handwriting; JetBrains Mono dipertahankan untuk terminal; Plus Jakarta Sans tetap untuk body.
- **Stiker/doodle:** inline SVG buatan tangan di `src/components/Doodles.tsx` (sparkle, plus, starburst, panah coretan, ikon sosial) — tanpa gambar AI.
- **Yang sengaja TIDAK disalin dari mockup:** barcode/QR/nomor ID palsu/JSON palsu/"JS · TS · Go" di kartu (kartu tetap restrained); timeline "2024 Started coding", proyek "AGIT Platform / E-Commerce App", chip PostgreSQL (bukan stack Rama); catatan "that's me!" di hero dicoba lalu dihapus — di lebar ini selalu bertabrakan dengan kartu/kapsion.
- **Bug lama yang ikut terperbaiki saat verifikasi:** bar filter mobile Finder (`sm:hidden` + inline `display:flex`) ternyata tampil juga di desktop — inline display dihapus, pakai class `flex sm:hidden`. Header "Hubungi saya" sempat bocor ke mobile karena `.btn-chunky` (display:inline-flex, unlayered) mengalahkan Tailwind `hidden` — tombol kini dibungkus span `hidden sm:inline-flex`.
- **Verifikasi:** build bersih; Playwright 25/25 (desktop 1280 + mobile 390): nama Baloo 2 oranye, font termuat lokal, stiker + 3 kartu intro, tanpa konten terlarang, tanpa overflow, drag kartu + settle, flick flip ke kontak asli, tombol + toggle ID/EN, Finder (buka, filter tag Flutter, search, double-click → case study, back), touch drag mobile tanpa scroll halaman, 0 console error, 0 failed request.

## Phase 5: Onboarding tour hint (17 Des 2026, pilihan Rama #3)

- **Brief:** kartu hint kecil untuk pengunjung baru yang mengarahkan ke kartu ID Terminal yang bisa dimainkan — panah coretan tangan + "Coba tarik kartunya!" + "Sentil cepat buat ngebalik — kontakku ada di belakang" (wording konsisten dengan hint kartu di `site.ts`).
- **Perilaku:** muncul sekali per browser (localStorage `portfolio-tour-hint` = 'seen'); hilang saat × diklik, saat kartu pertama kali di-drag, atau setelah timer 12 detik; tidak muncul lagi di kunjungan berikutnya; tanpa cookie/banner; scroll BUKAN pemicu hilang.
- **Penempatan:** di bawah kolom kartu (absolute, tidak menggeser layout hero); panah coretan kuning menunjuk ke atas ke kartu; desktop bubble lengkap (judul Caveat + sub), mobile ringkas (judul saja, tanpa panah) agar muat di padding grid 40px.
- **Bug yang ditemukan saat verifikasi:** reveal `scale` di `src/engine/reveal.ts` meninggalkan `clip-path: inset(0%)` inline di kolom — hint di bawah kolom jadi terpotong (tidak ter-paint, tidak bisa diklik). Perbaikan: `clearProps: 'clipPath'` saat tween scale/clip selesai (hasil visual identik, clip hanya mask selama animasi).
- **Verifikasi:** build bersih; Playwright 26/26 (desktop 1280 + mobile 390): hint terlihat, ×/drag/timer menutup + localStorage, kunjungan kedua tanpa hint, toggle ID/EN, 0 console error, 0 overflow.
- **Catatan:** di viewport 800px, sub-line bubble sedikit di bawah fold (judul + × terlihat); di viewport ≥870px seluruh bubble terlihat.

## Phase 6: Journey timeline — Fusion 1 (17 Des 2026, pilihan Rama "Fusion 1 gas")

- **Brief:** section Journey jadi timeline jalur berliku mengikuti mockup Fusion 1 — garis kuning putus-putus meliuk menghubungkan 4 kartu milestone dengan node bernomor 01–04.
- **Yang berubah:** judul chunky oranye + pill dashed "✦ Linimasa Karier" + subtitle tetap; kartu chunky 2026 oranye (badge "★ Sekarang", chip React/.NET/Flutter), 2023 kuning (chip E-Commerce/QA Automation/CI/CD), 2021 navy ber-border kuning (chip Banking/Enterprise/Java), 2016 krem (chip B.Sc./Computer Science/Salatiga); monogram lingkaran AG/AO/HE/SWCU (inisial nama perusahaan asli); garis SVG dashed kuning (desktop) melewati pusat node terukur (01 (99.8, 10.2), 02 (41.8, 34.3), 03 (58.2, 62.9), 04 (41.8, 87.1)); mobile jadi rail vertikal dashed di kiri dengan node di atasnya; flag "✦ Perjalanan Berlanjut →" di bawah; garis dimensi lama (`.dim-line`) dihapus.
- **Data:** semua teks dari `site.ts` (chapters + field `chips`/`badge` baru); TIDAK dipakai dari mockup: chip "REST APIs", "PostgreSQL", GitHub, proyek/timeline karangan.
- **Yang TIDAK berubah:** hero, kartu Terminal + fisika, kartu tur (Phase 5), Finder MacBook, loader, dock, font, section lain; reveal-animation tetap ada dan menghormati reduced-motion.
- **Verifikasi:** build bersih; Playwright 25/25 (desktop 1280 + mobile 390): path melewati node (jarak 0,2–2,9%), data 4 chapter benar, warna kartu sesuai, toggle ID/EN, 0 console error, 0 overflow.

## Phase 7: Journey — tutup jarak ke mockup Fusion 1 (18 Des 2026, permintaan Rama "masih jauh dari mockupnya")

- **Brief:** bandingkan langsung build Phase 6 dengan mockup Fusion 1, lalu tutup gap terbesar sampai benar-benar lebih dekat, bukan sekadar lolos cek.
- **Gap yang ditemukan (dari screenshot berdampingan):** (1) garis tipis (3px, dash 10/8) dan meliuk lemah — mockup ~7px dengan dash besar dan busur lebar; (2) judul di atas timeline, kolom kiri kosong — mockup menaruh judul di kiri sejajar kartu 2026; (3) tahun 78px kurang dominan; (4) tanpa ilustrasi per kartu; (5) doodle hanya 2; (6) node 44px vs mockup ~56px; (7) kartu tidak staggered — grid rapi berurutan, mockup kartu kiri/kanan tumpang tindih vertikal.
- **Yang berubah:** kartu 5 dari 12 kolom (kiri 1/6, kanan 8/13) sehingga kanal tengah bebas untuk garis; garis tebal 6px dash 16/12 dengan busur lebar melewati kanal tengah dan tepat melalui pusat node terukur (01 (99.8, 12.2), 02 (58.5, 38.6), 03 (41.5, 60.3), 04 (58.5, 83.4) — jarak 0–0,1%); intro (pill + judul + subtitle) pindah ke dalam grid, kolom kiri baris 1 sejajar kartu 2026; tahun membesar ke ~93px (clamp 4rem–6rem) dengan underline 72px; node 56px; ilustrasi inline SVG per kartu (`src/components/JourneyArt.tsx`: orang+grafik 2026, keranjang 2023, gedung bank 2021, topi wisuda 2016) di samping statement; doodle tambah: jendela kode `grow(); ship();`, pesawat kertas, bendera, sparkle/plus ekstra, snippet `<div>` dan `const ship = () => true;`; flag "✦ Perjalanan Berlanjut →" tetap di bawah (juga desktop).
- **Bug nyata yang ditemukan & diperbaiki saat verifikasi:** (a) tanpa `grid-row` eksplisit, auto-placement grid memasukkan kartu 2021 dan 2016 ke DALAM baris yang sama (berdampingan seperti dua kolom) — diperbaiki dengan `grid-row` eksplisit 1–5; (b) head `flex-wrap: nowrap` membuat kolom employer menyempit sampai ~54px di mobile sehingga kata panjang ("Information") meluber dan document scrollWidth jadi 398 — diperbaiki dengan head wrap di bawah 1200px (employer turun ke bawah tahun, lebar penuh); (c) head `nowrap` juga membuat art ter-wrap ke baris kedua — diperbaiki dengan art pindah ke samping statement (seperti mockup) dan head nowrap hanya di ≥1200px; (d) urutan mobile: intro jatuh ke bawah semua kartu karena grid-row eksplisit — diperbaiki dengan reset grid-row di media query mobile (DOM order: intro, kartu, flag).
- **Data:** semua teks tetap dari `site.ts`; TIDAK dipakai dari mockup: chip "REST APIs", "PostgreSQL", GitHub.
- **Yang TIDAK berubah:** hero, kartu Terminal + fisika, kartu tur (Phase 5), Finder MacBook, loader, dock, font, section lain; reveal-animation tetap ada dan menghormati reduced-motion.
- **Verifikasi:** build bersih; Playwright (prod build lokal, desktop 1280 + tablet 1024 + mobile 390): path melewati keempat node (jarak 0–0,1%), tahun 92.8px, kartu 5 kolom dengan ilustrasi, toggle ID/EN ("Journey"), intro mobile di atas kartu pertama, kartu 2016 mobile ter-render saat di-scroll (visible, opacity 1 — ketiadaan di screenshot elemen penuh hanya artefak reveal), 0 console error, 0 overflow horizontal di semua lebar (mobile scrollWidth 390, tablet 1024).
- **Sisa gap (jujur):** judul default "Perjalanan" vs mockup "Journey" — perbedaan bahasa default (ID), bukan desain; toggle EN menampilkan "Journey". Mockup adalah gambar statis 1600px: komposisi overlap-nya tidak bisa 1:1 di layout responsif (kartu build 5 kolom vs ~37% di mockup; section build lebih tinggi karena kartu ~360–380px agar teks CV asli muat).

## Phase 8: Work — Finder inline + 3 kartu proyek (17 Des 2026)

- **Akar masalah (investigasi):** di HP Rama, section Work tampak kosong — hanya judul + 2 tombol + area gelap besar. BUKAN bug mobile dan BUKAN reveal gagal (heading opacity 1, 0 console error): jendela Finder memang modal-only sejak commit pertama (3f04eb4) — hanya ada di DOM setelah tombol diklik. Section hanya berisi judul + tombol; area kosong = padding 9vh + 9vh.
- **Perbaikan investigasi:** Finder kini dirender INLINE di section (selalu terlihat, `renderFinderWindow('inline')`, tinggi min(620px, 78dvh)) sekaligus tetap sebagai modal fullscreen (tombol / lampu hijau). State search/filter/tag/seleksi dipakai bersama. Mode inline: tanpa drag/resize, lampu merah/kuning dekoratif, hijau membuka modal fullscreen. ID input/search dibuat unik per instance (`finder-search-inline/modal`).
- **Bug nyata yang ditemukan saat verifikasi inline:** panel detail desktop (`hidden md:flex`) ternyata tampil di HP — inline `display: 'flex'` di style prop mengalahkan class `hidden`. Akibatnya konten Finder terjepit ke 96px dan grid folder jadi 1 kolom. Perbaikan: hapus `display: 'flex'` dari inline style aside (class `md:flex` yang mengatur). Setelah perbaikan, konten mobile penuh (~324px), grid 2 kolom, detail mobile di bawah.
- **Redesign Gaya 3 (pilihan Rama "No 3 mantep"):** di bawah Finder, 3 kartu proyek chunky (`src/components/ProjectCards.tsx`, grid 3 kolom → 1 kolom mobile): thumbnail ProceduralCover (ilustrasi generatif jujur, bukan screenshot palsu), judul, ringkasan 2 baris, chip stack (maks 4), footer "Buka studi kasus →" ke `/work/[slug]`.
- **Data:** 3 kartu = 3 proyek pertama daftar Finder (Single Approval, Shop and Drive, Website Shop and Drive/Shop and Bike/AstraOtoService). Badge Live HANYA di 2 kartu yang outcome case-study-nya di site.ts menyebutkannya eksplisit (Single Approval: "tayang di Play Store dan App Store"; Shop and Drive: "melayani 30.000 pengguna"). Kartu web-maintenance TANPA badge — status live-nya bagian dari pertanyaan terbuka "Tayang 4 vs Live 3" dengan Rama. TIDAK dipakai dari mockup: DevKit CLI, ChatWave, TaskFlow, Weatherly, AlgoViz, "08 Projects / 06 Live / 03 Case Studies", "more on GitHub", chip Next.js/Stripe/Supabase/Mapbox, screenshot palsu berisi data karangan.
- **Yang TIDAK berubah:** hero, kartu Terminal + fisika, kartu tur, Journey, loader, dock, Tools, font; reveal-animation tetap ada dan menghormati reduced-motion.

## Phase 9: Tools — strip spotlight sweep + drag (Fusion 8+12 B, 17 Des 2026, pilihan Rama "Fusion 8 + 12 b gas")

- **Brief:** section Tools yang tadinya daftar statis 3 kolom jadi strip interaktif mengikuti mockup Fusion 8+12 B: sorotan (beam) menyapu otomatis + strip bisa diseret.
- **Yang berubah (`src/components/Skills.tsx`, `src/data/site.ts`, `src/app/globals.css`):** 23 kartu chunky krem (logo asli + nama + jumlah proyek) dalam strip horizontal yang bisa di-scroll; beam cahaya vertikal tetap di tengah strip; kartu yang sedang di bawah beam membesar (scale 1,07), menyala oranye, dan menampilkan badge "★ Sorotan" + jumlah proyek "— N proyek —". Sweep otomatis tiap 2,4 detik menggeser sorotan ke kartu berikutnya (scroll halus agar kartu terpusat di bawah beam), hanya saat section terlihat (IntersectionObserver). Drag mouse/pen dengan momentum (inersia) + scroll sentuhan native; saat diseret, sweep pause dan lanjut lagi 3 detik setelah idle. Tombol pause/play ("⏸ Menyapu…" / "▶ Lanjutkan sapuan"), tombol panah ‹ ›, progress bar + label "★ {tool} sedang disorot" dan posisi "N / 23"; klik/fokus kartu memusatkannya. Hint tulisan tangan "Seret strip-nya!" (Caveat) + legend 3 kategori (Frontend · 3 alat, Backend & data · 7 alat, Alat & platform · 13 alat). Reduced motion: sweep mati, strip tetap bisa di-scroll/diseret dan dinavigasi panah. Jumlah proyek EN kini singular yang benar ("1 project", bukan "1 projects").
- **Data:** semua nama, jumlah proyek (dihitung dari `projects`, tidak diketik manual), dan kategori dari `site.ts`; logo dari `public/icons/` (21 logo Simple Icons + 2 glyph generik CI/CD & IIS — CI/CD dan IIS kini memakai stroke gelap di kartu krem agar kontras). TIDAK dipakai dari mockup: nama "rizky.dev", ikon/link GitHub, "4 categories" (kategori tetap 3), deskripsi proyek karangan, jumlah proyek karangan.
- **Yang TIDAK berubah:** hero, kartu Terminal + fisikanya, kartu tur, Journey, Work (Finder + 3 kartu proyek), loader, dock, Contact, font; reveal-animation tetap ada dan menghormati reduced-motion (strip sendiri tanpa `data-reveal` agar clip-path reveal tidak mengganggu pengukuran posisi kartu).
- **Verifikasi:** build bersih; Playwright 23/23 (prod build lokal, desktop 1280 + mobile 390 + reduced-motion): 23 kartu dengan nama/urutan/jumlah proyek sesuai site.ts, beam ada, sweep berpindah sorotan, tombol pause menahan lalu melanjutkan sapuan, drag mouse menggeser strip (scrollLeft 313→519) + sweep hold lalu resume, drag sentuhan mobile (0→252), panah maju +1, klik kartu memusatkan (Python 10/23), toggle ID/EN, reduced-motion tanpa sweep tapi panah tetap jalan, 0 console error, 0 overflow horizontal di semua lebar. Screenshot desktop + mobile dibaca: kartu krem + logo asli, kartu aktif oranye dengan badge, progress bar dan label posisi jalan.
- **Catatan:** `npx playwright install chromium` gagal mengunduh (Chrome for Testing 160) — verifikasi memakai build chromium-1187 yang sudah terpasang via `executablePath`.

## Phase 10: Tools — tutup jarak ke mockup Fusion 8+12 B (17 Des 2026, permintaan Rama "Kok beda dengan mockup?")

- **Brief:** bandingkan langsung build Phase 9 dengan mockup Fusion 8+12 B, lalu tutup gap terbesar sampai benar-benar lebih dekat, bukan sekadar lolos cek.
- **Gap yang ditemukan (dari screenshot berdampingan):** (1) kartu aktif terlalu kecil (203×180, scale 1,07) — mockup membesar hampir 2× tetangganya; (2) beam nyaris tak terlihat (gradien vertikal tipis) — mockup kerucut cahaya diagonal BESAR dari atas section; (3) strip datar horizontal — mockup miring seperti conveyor 3D; (4) kartu terlalu kecil (190×168, ikon 40px) — mockup ubin krem besar dengan logo ~90px; (5) badge pill kecil "★ Sorotan" — mockup starburst kuning "HOVERED"; (6) tanpa tangan kartun/doodle "drag me"; (7) judul putih + catatan polos — mockup pill dashed "★ MY STACK — ALWAYS GROWING" + judul oranye chunky + subtitle punchy; (8) progress bar tipis 8px tanpa label — mockup track chunky + knob besar berlabel nama tool + START/END; (9) tanpa catatan samping ("The beam moves on its own. You take the wheel.", "23 tools — and counting!", "SPOTLIGHT SWEEP").
- **Yang berubah (`src/components/Skills.tsx`, `src/components/Doodles.tsx`, `src/data/site.ts`, `src/app/globals.css`):** kartu 208×196, ikon 56px, nama 1,35rem; kartu aktif scale 1,38 (mobile 1,28) + bayangan oranye lebih kuat, badge starburst kuning 92px "★ Sorotan"/"★ Spotlight" (counter-scale 0,725 agar ukurannya natural di atas kartu yang membesar); beam jadi kerucut cahaya diagonal: top -130px di atas strip, lebar min(420px, 80%), rotate 9°, clip-path trapesium, `mix-blend-mode: screen`, blur 4px agar tepi lembut seperti cahaya; 2 sparkle berkelip + label "★ {tool} sedang disorot" dua baris (label kecil "SAPUAN SOROTAN"/"SPOTLIGHT SWEEP" + nama oranye); strip `rotate(-1deg)`; header baru: pill dashed `journey__pill` ("★ Stack saya — terus bertumbuh"/"★ My stack — always growing"), judul `.chunky-name` oranye, subtitle punchy + baris catatan beam ("Sorotan jalan sendiri — kamu yang pegang kendali."/"The beam moves on its own — you take the wheel.") dan "23 alat — dan terus bertambah!"/"23 tools — and counting!"; tangan kartun `GrabHand` baru di `Doodles.tsx` (glove krem + cuff kuning, jari telunjuk panjang menunjuk ke bawah-kiri, ukuran 80px, animasi bob, teks Caveat "seret aku"/"drag me" di samping atas tangan agar tidak tertutup tepi kartu); progress direstruktur: track 12px, knob 24px bercahaya, label nama tool melayang di atas knob (clamp 8–92%), START/END di ujung, posisi "N / 23"; padding strip membesar (4,25rem atas / 3rem bawah) agar kartu membesar + starburst tidak terpotong `overflow-y: hidden`.
- **Rasional desain (dicatat agar tidak diulang):** scale aktif 1,38 dipilih bukan 1,5–1,8 agar tidak clip/overflow di strip; strip hanya rotate(-1deg) — perspektif rotateX ditolak karena berisiko merusak drag/keterbacaan; badge di-counter-scale karena transform kartu ikut membesarkan anaknya; tangan diposisikan di wrap (bukan anak kartu) agar tidak ikut scale.
- **Bug nyata yang ditemukan & diperbaiki saat verifikasi:** (a) klik panah sesaat setelah drag tidak bekerja — momentum fling masih berjalan dan menimpa `scrollTo` dari `goTo` tiap frame; perbaikan: `goTo` membatalkan `inertiaRef` sebelum scroll (panah/kartu/sweep kini selalu menang atas fling); (b) tangan versi pertama (64px, jari pendek, palm besar) terbaca seperti blob — didesain ulang: jari lebih panjang, palm lebih kecil, cuff kuning, ukuran 80px; (c) teks "drag me" di bawah tangan mendarat tepat di tepi atas kartu aktif sehingga "dr"-nya hilang di atas kartu krem tetangga — teks dipindah ke samping atas tangan (`align-items: flex-start` + margin atas) sehingga seluruhnya di area navy.
- **Data:** semua teks tetap dari `site.ts` (23 tool, jumlah proyek dihitung, 3 kategori); string baru di `skillsStrip` (stackPill, beamNote, toolsCounting, dragMe, sweepLabel). TIDAK dipakai dari mockup: nama "rizky.dev", "4 categories", "HOVERED" (badge tetap "★ Sorotan"/"★ Spotlight" sesuai bahasa situs).
- **Yang TIDAK berubah:** hero, kartu Terminal + fisikanya, kartu tur, Journey, Work (Finder + 3 kartu proyek), loader, dock, Contact, font; reveal-animation tetap ada dan menghormati reduced-motion (strip sendiri tanpa `data-reveal`).
- **Verifikasi:** build bersih; Playwright (prod build lokal, desktop 1280 + mobile 390 + reduced-motion): kartu aktif 292×275 (desktop) vs 203×180 sebelumnya, 23 kartu, sweep 3→4, pause menahan, drag mouse 170→394, panah 5→6 (setelah perbaikan fling), klik kartu memusatkan (Python 10/23), toggle ID/EN ("Tools I use" / "★ Python is in the spotlight"), reduced-motion sweep diam 3→3, mobile scroll 0→297 tanpa overflow (scrollWidth 390), 0 console error, 0 overflow horizontal. Screenshot desktop + mobile dibaca: judul oranye, pill dashed, beam kerucut lembut, kartu aktif oranye besar + starburst, tangan + "seret aku" terbaca penuh, progress ber-knob + label nama tool.
- **Sisa gap (jujur):** mockup adalah gambar statis — beam mockup lebih lebar dan lebih dramatis (kerucut raksasa menutupi sepertiga section) sedangkan build menjaga beam tetap di atas kartu aktif agar teks pill tidak tertutup; kartu aktif mockup ~2× tetangga, build 1,38× karena 1,5×+ terpotong strip; tangan mockup lebih besar/detail (glove penuh dengan 4 jari) sedangkan build adalah doodle garis sederhana; strip mockup punya perspektif 3D kuat (conveyor) sedangkan build hanya miring -1° agar drag tetap nyaman. Semua ini sengaja dikompromikan demi fungsi, bukan karena tidak bisa digambar.

## Phase 11: Tools — strip bisa sampai ujung + swipe vertikal halaman tidak mati (17 Des 2026, laporan Rama "tidak bisa digeser sampai ujung" lalu "masih belum berfungsi semua cek ulang")

- **Akar masalah 1 — kartu terakhir tidak bisa jadi sorotan (laporan 20:02, screenshot sorotan mentok di Kotlin 21/23):** kartu aktif ditentukan dari titik tengah viewport (`scrollLeft + clientWidth/2`, `Skills.tsx:135`) dan pemusatan memakai `scrollLeft = card.offsetLeft + card.offsetWidth/2 - clientWidth/2` (`Skills.tsx:158`), tetapi `.tools-strip__list` hanya punya padding horizontal `0.25rem` — tidak ada ruang di ujung. Akibatnya scrollLeft maksimum (`scrollWidth − clientWidth`) LEBIH KECIL dari scrollLeft yang dibutuhkan untuk memusatkan kartu pertama/terakhir; browser menahan (clamp) scrollLeft, jadi drag, sweep, dan panah sama-sama mentok sebelum Dart sampai ke tengah (tempat beam).
- **Perbaikan 1 (`src/app/globals.css`, `.tools-strip__list`):** padding horizontal ujung `calc(50% - setengah-lebar-kartu)` — desktop `4.25rem calc(50% - 104px) 3rem` (kartu 208px), mobile `3.5rem calc(50% - 88px) 2.75rem` (kartu 176px), plus `width: max-content` (wajib: flex list selebar container menaruh padding akhir di tepi container, bukan setelah kartu terakhir). Matematika terverifikasi persis: desktop maxScroll 4928 = scrollLeft yang dibutuhkan untuk memusatkan Dart; mobile 4224 = dibutuhkan. Kartu aktif scale 1,38 (visual 287px) tidak terpotong saat terpusat (pusat − 143,5px > 0 di 390px maupun 1280px).
- **Bug nyata 2 — drag ke ujung kiri di HP menavigasi halaman ke `about:blank`:** swipe kanan melewati ujung kiri strip (scrollLeft=0) memicu overscroll history navigation Chrome (gestur back); history berisi about:blank + localhost sehingga halaman "pergi". Bukan artefak tes — di HP Rama juga bisa terjadi. Perbaikan: `overscroll-behavior-x: none` di `.tools-strip` (Phase 11b). Terverifikasi: kedua drag ujung selesai, URL tetap localhost.
- **Bug nyata 3 — swipe vertikal di atas strip tidak menggerakkan halaman (m8, satu-satunya FAIL di audit pertama):** swipe naik di atas strip tidak mengubah scrollY — baik saat sweep jalan maupun pause — sementara swipe yang sama di bawah strip jalan, dan swipe turun di atas strip jalan. Penyelidikan (baca `node_modules/lenis/dist/lenis.js` + probe instrumentasi): BUKAN `preventDefault` Lenis (touchmove `defaultPrevented` selalu false; class html tidak pernah `lenis-stopped`/`lenis-locked`; `lock` default false dan tidak ada pemanggil `lock: true`). Dua pemblokir independen, masing-masing cukup untuk mematikan swipe:
  - (a) `touch-action: pan-x` di `.tools-strip` — browser hanya menangani pan horizontal; pan vertikal tidak dijalankan browser. Perbaikan: `touch-action: pan-x pan-y` (arah gestur yang memutuskan, seperti carousel horizontal biasa).
  - (b) `data-lenis-prevent` di strip (sempat ditambahkan mengikuti Finder/AllProjects) — aturan global `.lenis [data-lenis-prevent] { overscroll-behavior: contain; }` membuat gestur vertikal tidak bisa chaining ke halaman, dan strip sendiri tidak bisa scroll vertikal (`overflow-y: hidden`) sehingga gestur mati di tempat. Probe membuktikan: dengan atribut, swipe menghasilkan NOL scroll event (y tetap 7487); tanpa atribut, halaman scroll 7487 → 7864 dengan scroll event kontinu. Perbaikan: atribut DIHAPUS dari strip (dengan komentar penjelasan di `Skills.tsx` agar tidak ditambahkan lagi); Lenis sudah membiarkan strip sendiri lewat jalur native-nya. Catatan: probe awal sempat "membuktikan" atribut itu membantu — itu salah baca, hasil terkontaminasi posisi halaman yang sudah ter-scroll saat probe; audit ulang yang bersih membatalkan kesimpulan itu.
- **Yang TIDAK berubah:** ukuran kartu, beam, strip miring -1°, starburst, progress bar, hint "Seret strip-nya!", data `site.ts`, logo `public/icons/`; hero, kartu Terminal + fisikanya, kartu tur, Journey, Work, loader, dock, Contact, font; tidak ada link GitHub.
- **Verifikasi:** build bersih; Playwright (prod build lokal, desktop 1280 + mobile 390, skrip `/tmp/audit_tools11_v2.js`): **33/33 PASS**. Desktop 18/18: drag mouse ke ujung kanan Dart 23/23 terpusat (centerDiff 0px, scrollLeft 4928/4928) + label "23 / 23" + "★ Dart sedang disorot", drag ke ujung kiri JavaScript 1/23 terpusat (scrollLeft 0), sweep 1→3 dalam 5,5 detik, pause menahan 3→3 lalu play lanjut 3→4, panah 23→22→23 dan 1→2→1, klik kartu Python 10/23 terpusat, beam 486×512 (offset pusat 35px), panah menang atas fling (12→13), sweep tidak menarik strip saat drag ditahan 3,2 detik (scrollLeft 2688→2688), 0 console error, 0 overflow. Mobile 15/15: swipe vertikal di atas strip menggerakkan halaman saat sweep jalan (7487→7878) maupun pause (7487→7895), sweep 1→4 dalam 5,5 detik, drag sentuhan ke ujung kanan Dart 23/23 (scrollLeft 4224/4224) dan ke ujung kiri JavaScript 1/23, tanpa back-navigation di kedua arah (URL tetap localhost), ketuk kartu Kotlin 21/23 terpusat, panah 21→22→23, pause menahan lalu play lanjut (23→10), beam 349×460 (offset 33px), 0 console error, 0 overflow (scrollWidth 390). Screenshot akhir dibaca: Dart oranye besar + starburst "★ Sorotan" terpusat di bawah beam, desktop dan mobile.

## Phase 12: Contact — jendela compose email (Gaya 2, 18 Des 2026, pilihan Rama "gaya 2 pli gas")

- **Brief:** section Contact yang tadinya daftar teks polos (email/telepon/LinkedIn + tombol CV) jadi jendela compose email ala Terminal hero, mengikuti mockup Gaya 2.
- **Yang berubah (`src/components/Contact.tsx`, `src/data/site.ts`, `src/app/globals.css`):** judul `.chunky-name` oranye + subtitle "Paling cepat dibalas lewat email."; grid 2 kolom (1,35fr / 1fr, 1 kolom di ≤900px). Kiri: jendela gelap TERM (`#0B1220`, bar `#111A2E`, garis `#1E2B45`, seperti kartu Terminal hero) dengan 3 dot macOS + judul bar "new_message — compose" di tengah; baris To: chip aufadhar@gmail.com; Subjek: input (placeholder "Hello, Rama!"); isi: textarea 6 baris (placeholder "Tulis pesanmu di sini…"); footer: catatan "Dibuka lewat aplikasi email kamu" + tombol chunky oranye "Kirim email" (ikon pesawat kertas) yang membangun `mailto:` sungguhan dari ketikan pengunjung (subjek default "Hello, Rama!" kalau kosong). Starburst kuning "LET'S TALK!" di sudut kanan atas jendela (rotate 8°, 108px; mobile 88px, right 0) + catatan Caveat kuning "kirim langsung dari sini →" di atas jendela (disembunyikan ≤900px). Kanan: 3 baris kontak (ikon ubin warna — oranye email, hijau telepon, biru LinkedIn "in") dengan label, nilai sebagai link (mailto / tel / LinkedIn tab baru), dan tombol "Salin" (clipboard API + fallback execCommand, berubah jadi "Disalin ✓" 2 detik); tombol kuning "↓ Unduh CV (PDF)" selebar kolom di bawahnya.
- **Data:** semua kontak dari `site.ts` (email, telepon, LinkedIn); string baru di `ui.sections.contactCompose`. TIDAK dipakai dari mockup: pill "Available for freelance & full-time" (karangan — Rama kerja di AGIT), badge "Open to work", isi email contoh ("I saw your portfolio…"), klaim "Usually replies within 24 hours", footer karangan ("Made with ♥ and too much coffee"). Placeholder subjek/isi hanya starter sapaan, bukan klaim.
- **Bug nyata yang ditemukan & diperbaiki saat verifikasi:** (a) starburst menutupi judul bar ("new_message — compose" terpotong) — judul dipindah ke tengah bar (flex: 1, text-align center); (b) overflow horizontal 2px di mobile 390px — starburst (right: -12px + rotate) menjorok 2px melewati viewport; perbaikan: class `.contact-starburst` dengan media query ≤900px (right: 0, svg 88px).
- **Yang TIDAK berubah:** hero, kartu Terminal + fisikanya, kartu tur, Journey, Work (Finder + 3 kartu proyek), loader, dock, Tools, font; reveal-animation tetap ada dan menghormati reduced-motion.
- **Verifikasi:** build bersih (TypeScript + 15 halaman statis); Playwright (prod build lokal, desktop 1440 + mobile 390): ketik subjek+isi → href kirim `mailto:aufadhar@gmail.com?subject=Project%20inquiry&body=Hi%20Rama%2C%20I%20have%20a%20project%20for%20you.`; tombol Salin email → "Disalin ✓"; 0 overflow horizontal desktop maupun mobile (390px, 0 culprit); screenshot desktop + mobile dibaca: jendela gelap + judul bar utuh, starburst tidak menutupi, baris kontak + tombol CV rapi, mobile menumpuk 1 kolom.
