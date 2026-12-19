// Content file — single source of truth for every visible string.
// All facts come from the owner's CV only. No salary, no grade, no GitHub anywhere.
// Assumptions (mirrored in DESIGN.md):
// - Profile photo is Rama's own Instagram portrait (1440x1799, 26 Feb 2022,
//   black shirt, round glasses, dark background) — sharp at card size.
// - site.url is provisional until the Vercel deployment URL is confirmed.

export type Lang = 'id' | 'en';

export type Localized = { id: string; en: string };

export type Project = {
  slug: string;
  title: Localized;
  employer: Localized;
  year: number;
  yearLabel: string;
  role: Localized;
  summary: Localized;
  stack: string[];
  coverSeed: number;
  body: { heading: Localized; text: Localized }[];
};

export const site = {
  name: 'Rama Aufadha Risqullah',
  displayName: 'Risqullah',
  firstName: 'Rama',
  role: 'Fullstack Engineer',
  url: 'https://portofolio-rama-mocha.vercel.app', // live Vercel URL (Rama imported it himself; project got the "-mocha" suffix)
  description:
    'Portfolio of Rama Aufadha Risqullah, Fullstack Engineer at Astra Graphia Information Technology. Enterprise apps, mobile, and automated testing.',
  email: 'aufadhar@gmail.com',
  phone: '+62 857-0024-9949',
  phoneHref: 'tel:+6285700249949',
  linkedin: 'https://linkedin.com/in/rama-aufadha-b42592195',
  linkedinLabel: 'linkedin.com/in/rama-aufadha-b42592195',
  location: 'Jakarta, Indonesia',
  cvPdf: '/CV-Rama-Aufadha-Risqullah.pdf',
  photo: '/rama.jpg',
  glPalette: ['#0A1930', '#22395A', '#FFD60A'] as [string, string, string],
};

export const hero = {
  status: {
    id: 'Fullstack Engineer di AGIT — Jakarta',
    en: 'Fullstack Engineer at AGIT — Jakarta',
  },
  nameLines: ['Rama Aufadha', 'Risqullah'],
  role: { id: 'Fullstack Engineer', en: 'Fullstack Engineer' },
  intro: {
    id: 'Membangun dan menjaga aplikasi enterprise: dari aplikasi mobile 30.000 pengguna sampai platform pengujian otomatis.',
    en: 'Building and maintaining enterprise apps: from a mobile app with 30,000 users to an automated testing platform.',
  },
  facts: [
    {
      label: { id: 'Sekarang', en: 'Now' },
      value: { id: 'AGIT · Sejak Apr 2026', en: 'AGIT · Since Apr 2026' },
    },
    {
      label: { id: 'Fokus', en: 'Focus' },
      value: { id: 'React · .NET · Flutter', en: 'React · .NET · Flutter' },
    },
    {
      label: { id: 'Pengalaman', en: 'Experience' },
      value: { id: '5+ tahun', en: '5+ years' },
    },
  ],
  idCard: {
    role: { id: 'Fullstack Engineer', en: 'Fullstack Engineer' },
    footer: { id: 'AGIT · sejak 2026', en: 'AGIT · since 2026' },
    hint: { id: 'Seret kartunya untuk memainkan · sentil cepat untuk membalik', en: 'Drag the card to play · flick fast to flip it' },
  },
  // Onboarding tour hint (17 Des 2026) — shown once per browser to new
  // visitors, pointing at the playable Terminal card. Wording stays
  // consistent with idCard.hint above; nothing invented.
  tourHint: {
    title: { id: 'Coba tarik kartunya!', en: 'Try pulling the card!' },
    sub: { id: 'Sentil cepat buat ngebalik — kontakku ada di belakang', en: 'Flick fast to flip it — my contacts are on the back' },
    close: { id: 'Tutup petunjuk', en: 'Dismiss hint' },
  },
  memo: {
    id: 'Menjaga aplikasi enterprise tetap stabil, dari insiden sampai rilis.',
    en: 'Keeping enterprise apps stable, from incidents to releases.',
  },
};

export const chapters = [
  {
    no: '01',
    year: '2016',
    range: { id: '2016 — 2020', en: '2016 — 2020' },
    employer: { id: 'Universitas Kristen Satya Wacana, Salatiga', en: 'Satya Wacana Christian University, Salatiga' },
    title: { id: 'Teknik Informatika — S1', en: 'Informatics Engineering — Bachelor’s Degree' },
    statement: {
      id: 'Teknik Informatika di Salatiga. IPK 3.41.',
      en: 'Informatics Engineering in Salatiga. GPA 3.41.',
    },
    role: { id: 'S1 Teknik Informatika — IPK 3.41', en: 'BSc Informatics Engineering — GPA 3.41' },
    // Grounded: the degree, the field, the city.
    chips: ['B.Sc.', 'Informatics Engineering', 'Salatiga'],
    badge: null,
  },
  {
    no: '02',
    year: '2021',
    range: { id: 'Sep 2021 — Feb 2023', en: 'Sep 2021 — Feb 2023' },
    employer: { id: 'PT Hitachi Ebworx Indonesia', en: 'PT Hitachi Ebworx Indonesia' },
    title: { id: 'Application Engineer', en: 'Application Engineer' },
    statement: {
      id: 'Sistem perbankan enterprise untuk bank-bank besar, dari modul baru sampai pengujian.',
      en: 'Enterprise banking systems for major banks, from new modules to testing.',
    },
    role: { id: 'Application Engineer — Hitachi Ebworx', en: 'Application Engineer — Hitachi Ebworx' },
    // Grounded: enterprise banking systems, Java stack (site.ts body).
    chips: ['Banking', 'Enterprise', 'Java'],
    badge: null,
  },
  {
    no: '03',
    year: '2023',
    range: { id: 'Feb 2023 — Jan 2026', en: 'Feb 2023 — Jan 2026' },
    employer: { id: 'PT Astra Otoparts Tbk', en: 'PT Astra Otoparts Tbk' },
    title: { id: 'Application Support & Software Engineer', en: 'Application Support & Software Engineer' },
    statement: {
      id: 'Menjaga toko online tetap jalan, dan mengotomasi pengujian yang tadinya manual.',
      en: 'Keeping the online store running, and automating tests that used to be manual.',
    },
    role: { id: 'Application Support & Software Engineer — Astra Otoparts', en: 'Application Support & Software Engineer — Astra Otoparts' },
    // Grounded in this chapter's real work: astraotoshop e-commerce
    // support, Appium test automation, CI/CD via IIS.
    chips: ['E-Commerce', 'QA Automation', 'CI/CD'],
    badge: null,
  },
  {
    no: '04',
    year: '2026',
    range: { id: 'Apr 2026 — sekarang', en: 'Apr 2026 — present' },
    employer: { id: 'PT Astra Graphia Information Technology', en: 'PT Astra Graphia Information Technology' },
    title: { id: 'Fullstack Engineer', en: 'Fullstack Engineer' },
    statement: {
      id: 'Aplikasi yang dipakai puluhan ribu orang dan direksi, dibangun ulang dari nol.',
      en: 'Apps used by tens of thousands of people and by directors, rebuilt from scratch.',
    },
    role: { id: 'Fullstack Engineer — AGIT', en: 'Fullstack Engineer — AGIT' },
    // Chips are the real stack focus (hero facts), not mockup inventions.
    chips: ['React', '.NET', 'Flutter'],
    badge: { id: '★ Sekarang', en: '★ Now · Present' },
  },
];

export const projects: Project[] = [
  {
    slug: 'single-approval',
    title: { id: 'Single Approval', en: 'Single Approval' },
    employer: { id: 'AGIT · Otoparts', en: 'AGIT · Otoparts' },
    year: 2026,
    yearLabel: '2026',
    role: { id: 'Fullstack Engineer', en: 'Fullstack Engineer' },
    summary: {
      id: 'Aplikasi persetujuan untuk kepala departemen sampai direksi, dibangun ulang UI/UX-nya dan dipercepat kinerjanya.',
      en: 'An approval app for department heads up to directors, with rebuilt UI/UX and improved performance.',
    },
    stack: ['.NET MAUI', 'C#', '.NET'],
    coverSeed: 11,
    body: [
      {
        heading: { id: 'Konteks', en: 'Context' },
        text: {
          id: 'Aplikasi Single Approval dipakai oleh kepala departemen sampai direksi untuk menyetujui pengajuan. Aplikasi yang sudah berjalan ini perlu dirombak tampilan dan kecepatannya.',
          en: 'The Single Approval app is used by department heads up to directors to approve requests. The running app needed its interface and speed rebuilt.',
        },
      },
      {
        heading: { id: 'Ide', en: 'Idea' },
        text: {
          id: 'Bangun ulang UI/UX dari nol dan perbaiki kinerja, tanpa mengubah alur persetujuan yang sudah dipahami pengguna.',
          en: 'Rebuild the UI/UX from scratch and improve performance, without changing the approval flow users already knew.',
        },
      },
      {
        heading: { id: 'Hasil', en: 'Outcome' },
        text: {
          id: 'Aplikasi tayang di Play Store dan App Store, dibangun dengan .NET MAUI.',
          en: 'The app is live on the Play Store and App Store, built with .NET MAUI.',
        },
      },
    ],
  },
  {
    slug: 'shop-and-drive',
    title: { id: 'Shop and Drive', en: 'Shop and Drive' },
    employer: { id: 'AGIT · Otoparts', en: 'AGIT · Otoparts' },
    year: 2026,
    yearLabel: '2026',
    role: { id: 'Fullstack Engineer', en: 'Fullstack Engineer' },
    summary: {
      id: 'Aplikasi otomotif 30.000 pengguna, dimigrasi dari Java/Kotlin dan Swift ke Flutter dengan total UI overhaul.',
      en: 'An automotive app with 30,000 users, migrated from Java/Kotlin and Swift to Flutter with a total UI overhaul.',
    },
    stack: ['Flutter', 'Dart', 'Kotlin', 'Swift'],
    coverSeed: 23,
    body: [
      {
        heading: { id: 'Konteks', en: 'Context' },
        text: {
          id: 'Shop and Drive berjalan sebagai dua aplikasi native: Android dengan Java/Kotlin dan iOS dengan Swift. Dua basis kode berarti perbaikan ganda di setiap rilis.',
          en: 'Shop and Drive ran as two native apps: Android in Java/Kotlin and iOS in Swift. Two codebases meant every fix shipped twice.',
        },
      },
      {
        heading: { id: 'Ide', en: 'Idea' },
        text: {
          id: 'Migrasi ke satu basis kode Flutter dan rombak total tampilan, supaya satu tim bisa merawat satu aplikasi untuk 30.000 pengguna.',
          en: 'Migrate to a single Flutter codebase and overhaul the whole interface, so one team maintains one app for 30,000 users.',
        },
      },
      {
        heading: { id: 'Hasil', en: 'Outcome' },
        text: {
          id: 'Aplikasi melayani 30.000 pengguna dengan kinerja yang lebih baik dan tampilan yang sepenuhnya baru.',
          en: 'The app serves 30,000 users with improved performance and a completely new interface.',
        },
      },
    ],
  },
  {
    slug: 'web-maintenance',
    title: { id: 'Website Shop and Drive, Shop and Bike, AstraOtoService', en: 'Shop and Drive, Shop and Bike, AstraOtoService websites' },
    employer: { id: 'AGIT · Otoparts', en: 'AGIT · Otoparts' },
    year: 2026,
    yearLabel: '2026',
    role: { id: 'Fullstack Engineer', en: 'Fullstack Engineer' },
    summary: {
      id: 'Tiga website otomotif dirawat: bug fixing, Change Request, revamp UI/UX, dan CI/CD via IIS.',
      en: 'Three automotive websites maintained: bug fixing, Change Requests, UI/UX revamps, and CI/CD via IIS.',
    },
    stack: ['JavaScript', 'TypeScript', 'React.js', 'IIS', 'CI/CD'],
    coverSeed: 37,
    body: [
      {
        heading: { id: 'Konteks', en: 'Context' },
        text: {
          id: 'Tiga website — Shop and Drive, Shop and Bike, dan AstraOtoService — harus tetap jalan sambil terus berubah mengikuti permintaan bisnis.',
          en: 'Three websites — Shop and Drive, Shop and Bike, and AstraOtoService — have to keep running while changing with business requests.',
        },
      },
      {
        heading: { id: 'Ide', en: 'Idea' },
        text: {
          id: 'Rawat ketiganya dari satu ritme: perbaiki bug, kerjakan Change Request, dan rapikan tampilan, dengan CI/CD via IIS supaya rilis tidak lagi manual.',
          en: 'Maintain all three on one rhythm: fix bugs, deliver Change Requests, and tidy the interface, with CI/CD via IIS so releases are no longer manual.',
        },
      },
      {
        heading: { id: 'Hasil', en: 'Outcome' },
        text: {
          id: 'Ketiga website tetap stabil, dengan rilis yang berjalan lewat pipeline CI/CD.',
          en: 'All three websites stay stable, with releases running through the CI/CD pipeline.',
        },
      },
    ],
  },
  {
    slug: 'automation-hub',
    title: { id: 'Automation Hub', en: 'Automation Hub' },
    employer: { id: 'AGIT', en: 'AGIT' },
    year: 2026,
    yearLabel: '2026',
    role: { id: 'Fullstack Engineer', en: 'Fullstack Engineer' },
    summary: {
      id: 'Satu platform pengujian otomatis untuk portal PDV dan tiga website, lengkap dengan log, laporan, smoke test, dan skrip UAT.',
      en: 'One automated-testing platform for the PDV portal and three websites, with logs, reports, smoke tests, and UAT scripts.',
    },
    stack: ['Playwright', 'Selenium', 'Appium', 'Node.js', 'Python'],
    coverSeed: 41,
    body: [
      {
        heading: { id: 'Konteks', en: 'Context' },
        text: {
          id: 'Pengujian portal PDV dan tiga website tersebar di banyak tempat. Setiap rilis butuh kepastian yang sama, tapi tidak ada satu tempat untuk melihatnya.',
          en: 'Testing for the PDV portal and three websites lived in many places. Every release needed the same assurance, but there was no single place to see it.',
        },
      },
      {
        heading: { id: 'Ide', en: 'Idea' },
        text: {
          id: 'Kumpulkan semuanya ke satu platform: log pengujian, laporan, smoke test, dan skrip UAT untuk PDV, Shop and Drive, Shop and Bike, dan AstraOtoService.',
          en: 'Bring it all into one platform: test logs, reports, smoke tests, and UAT scripts for PDV, Shop and Drive, Shop and Bike, and AstraOtoService.',
        },
      },
      {
        heading: { id: 'Hasil', en: 'Outcome' },
        text: {
          id: 'Eksekusi pengujian bisa ditonton langsung lewat noVNC: browser berjalan di server sementara penguji menyaksikan prosesnya secara real-time.',
          en: 'Test execution can be watched live via noVNC: browsers run on the server while the tester watches the process in real time.',
        },
      },
    ],
  },
  {
    slug: 'astraotoshop-support',
    title: { id: 'astraotoshop.com — Dukungan Produksi L2', en: 'astraotoshop.com — L2 Production Support' },
    employer: { id: 'Astra Otoparts', en: 'Astra Otoparts' },
    year: 2023,
    yearLabel: '2023 — 2026',
    role: { id: 'Application Support & Software Engineer', en: 'Application Support & Software Engineer' },
    summary: {
      id: 'Dukungan produksi L2 untuk platform e-commerce B2C: insiden, log, SQL, dan SLA.',
      en: 'L2 production support for a B2C e-commerce platform: incidents, logs, SQL, and SLAs.',
    },
    stack: ['JavaScript', 'TypeScript', 'React.js', 'Node.js', 'SQL Server', 'Azure', 'Docker', 'Kubernetes'],
    coverSeed: 53,
    body: [
      {
        heading: { id: 'Konteks', en: 'Context' },
        text: {
          id: 'Platform e-commerce B2C astraotoshop.com harus memproses transaksi dengan andal. Kalau ada insiden, penyebabnya harus ketemu cepat.',
          en: 'The B2C e-commerce platform astraotoshop.com has to process transactions reliably. When an incident hits, the root cause has to be found fast.',
        },
      },
      {
        heading: { id: 'Ide', en: 'Idea' },
        text: {
          id: 'Tangani insiden dari bukti: analisis log, investigasi SQL, dan pemantauan kinerja dengan Azure monitoring, lalu perbaiki atau sediakan workaround.',
          en: 'Handle incidents from evidence: log analysis, SQL investigation, and performance monitoring with Azure tools, then fix or work around.',
        },
      },
      {
        heading: { id: 'Hasil', en: 'Outcome' },
        text: {
          id: 'Stabilitas dan waktu respons platform meningkat. Layanan backend diamankan dengan JWT/OAuth2, pesan berjalan lewat Kafka/RabbitMQ, dan layanan di-container dengan Docker di Azure Kubernetes.',
          en: 'Platform stability and response time improved. Backend services were secured with JWT/OAuth2, messaging ran on Kafka/RabbitMQ, and services were containerized with Docker on Azure Kubernetes.',
        },
      },
    ],
  },
  {
    slug: 'appium-automation',
    title: { id: 'Otomasi Pengujian Mobile', en: 'Mobile Test Automation' },
    employer: { id: 'Astra Otoparts', en: 'Astra Otoparts' },
    year: 2023,
    yearLabel: '2023 — 2026',
    role: { id: 'Application Support & Software Engineer', en: 'Application Support & Software Engineer' },
    summary: {
      id: 'Skrip otomasi Appium yang memangkas regression testing manual sebesar 40%.',
      en: 'Appium automation scripts that cut manual regression testing by 40%.',
    },
    stack: ['Appium', 'Java'],
    coverSeed: 67,
    body: [
      {
        heading: { id: 'Konteks', en: 'Context' },
        text: {
          id: 'Regression testing manual memakan waktu di setiap rilis. Pengujian yang sama diulang dengan tangan, rilis demi rilis.',
          en: 'Manual regression testing ate time on every release. The same checks were repeated by hand, release after release.',
        },
      },
      {
        heading: { id: 'Ide', en: 'Idea' },
        text: {
          id: 'Tulis skrip otomasi mobile dengan Appium untuk skenario regresi yang paling sering diulang.',
          en: 'Write mobile automation scripts with Appium for the regression scenarios repeated most often.',
        },
      },
      {
        heading: { id: 'Hasil', en: 'Outcome' },
        text: {
          id: 'Upaya regression testing manual berkurang 40%.',
          en: 'Manual regression testing effort dropped by 40%.',
        },
      },
    ],
  },
  {
    slug: 'banking-systems',
    title: { id: 'Sistem Perbankan Enterprise', en: 'Enterprise Banking Systems' },
    employer: { id: 'Hitachi Ebworx', en: 'Hitachi Ebworx' },
    year: 2021,
    yearLabel: '2021 — 2023',
    role: { id: 'Application Engineer', en: 'Application Engineer' },
    summary: {
      id: 'Modul dan peningkatan sistem digital banking dan manajemen kredit untuk Maybank, CIMB Niaga, dan AmBank.',
      en: 'New modules and enhancements for digital banking and credit management systems for Maybank, CIMB Niaga, and AmBank.',
    },
    stack: ['Java', 'Selenium', 'SQL Server', 'Oracle'],
    coverSeed: 71,
    body: [
      {
        heading: { id: 'Konteks', en: 'Context' },
        text: {
          id: 'Bank-bank besar menjalankan sistem digital banking dan manajemen kredit yang harus ditingkatkan mengikuti Functional Specification Document.',
          en: 'Major banks run digital banking and credit management systems that need enhancements following Functional Specification Documents.',
        },
      },
      {
        heading: { id: 'Ide', en: 'Idea' },
        text: {
          id: 'Implementasikan modul baru dan peningkatan sistem dari FSD, lalu uji lewat System Integration Testing dan selesaikan temuan di JIRA sebelum rilis.',
          en: 'Implement new modules and system enhancements from the FSD, then verify through System Integration Testing and clear JIRA findings before release.',
        },
      },
      {
        heading: { id: 'Hasil', en: 'Outcome' },
        text: {
          id: 'Modul baru dan peningkatan sistem rilis stabil. Stored procedure yang lambat dioptimasi bersama tim DBA, dan pengujian regresi didukung skrip Selenium untuk sistem CFO dan back-office perbankan.',
          en: 'New modules and enhancements shipped stably. Slow stored procedures were optimized with the DBA team, and regression testing was supported by Selenium scripts for CFO and banking back-office systems.',
        },
      },
    ],
  },
];

// Skills index: counts are computed from `projects` in code (never hand-typed).
export const skillGroups: { id: string; title: Localized; techs: string[] }[] = [
  {
    id: 'frontend',
    title: { id: 'Frontend', en: 'Frontend' },
    techs: ['JavaScript', 'TypeScript', 'React.js'],
  },
  {
    id: 'backend',
    title: { id: 'Backend & data', en: 'Backend & data' },
    techs: ['Node.js', 'Java', 'SQL Server', 'C#', '.NET', 'Oracle', 'Python'],
  },
  {
    id: 'tools',
    title: { id: 'Alat & platform', en: 'Tools & platforms' },
    techs: ['Playwright', 'Selenium', 'Appium', 'Flutter', '.NET MAUI', 'CI/CD', 'IIS', 'Azure', 'Docker', 'Kubernetes', 'Kotlin', 'Swift', 'Dart'],
  },
];

export function countProjects(tech: string): number {
  return projects.filter((p) => p.stack.includes(tech)).length;
}

// UI strings
export const ui = {
  nav: {
    journey: { id: 'Perjalanan', en: 'Journey' },
    projects: { id: 'Proyek', en: 'Work' },
    skills: { id: 'Keahlian', en: 'Skills' },
    contact: { id: 'Kontak', en: 'Contact' },
    allProjects: { id: 'Semua proyek', en: 'All projects' },
    downloadCv: { id: 'Unduh CV', en: 'Download CV' },
    downloadCvPdf: { id: 'Unduh CV (PDF)', en: 'Download CV (PDF)' },
    readJourney: { id: 'Baca perjalanan saya', en: 'Read my journey' },
    viewWork: { id: 'Lihat proyek saya', en: 'View My Work' },
    letsTalk: { id: 'Hubungi saya', en: 'Let’s Talk' },
  },
  // Fusion A (17 Des 2026) — chunky intro cards under the hero. Copy is real
  // (paths to the existing sections), no invented projects or timelines.
  heroCards: {
    journey: {
      title: { id: 'Perjalanan', en: 'Journey' },
      text: { id: 'Jalur, pelajaran, dan milestone sejauh ini.', en: 'My path, lessons, and milestones so far.' },
      cta: { id: 'Jelajahi', en: 'Explore' },
    },
    work: {
      title: { id: 'Proyek', en: 'Work' },
      text: { id: 'Proyek pilihan dan hal yang sudah saya kirim.', en: 'Selected projects and things I’ve shipped.' },
      cta: { id: 'Lihat proyek', en: 'See Projects' },
    },
    tools: {
      title: { id: 'Alat yang saya pakai', en: 'Tools I use' },
      text: { id: 'Stack harian untuk membangun, mengirim, dan scaling.', en: 'My everyday stack to build, ship, and scale.' },
      cta: { id: 'Lihat semua alat', en: 'View all tools' },
    },
  },
  sections: {
    journey: { id: 'Perjalanan', en: 'Journey' },
    journeyNote: {
      id: 'Empat bab, lima tahun: dari sistem perbankan sampai aplikasi 30.000 pengguna.',
      en: 'Four chapters, five years: from banking systems to an app with 30,000 users.',
    },
    // Fusion 1 (17 Des 2026) — Journey timeline labels, from the mockup.
    timelinePill: { id: '✦ Linimasa Karier', en: '✦ My Career Timeline' },
    journeyContinues: { id: 'Perjalanan Berlanjut', en: 'The Journey Continues' },
    projects: { id: 'Proyek', en: 'Work' },
    projectsNote: {
      id: 'Klik dua kali pada folder untuk membuka studi kasus.',
      en: 'Double-click a folder to open its case study.',
    },
    skills: { id: 'Alat yang saya pakai', en: 'Tools I use' },
    skillsNote: {
      id: 'Sorotan menyapu stack — seret strip-nya! Angka di kartu adalah jumlah proyek di halaman ini yang memakai teknologi itu.',
      en: 'The spotlight sweeps the stack — drag the strip! The number on a card is how many projects on this page use that technology.',
    },
    contact: { id: 'Kontak', en: 'Contact' },
    contactNote: {
      id: 'Paling cepat dibalas lewat email.',
      en: 'Email gets the fastest reply.',
    },
    // Contact Gaya 2 (18 Des 2026) — compose window + contact rows. The
    // subject/body placeholders are greeting starters, not claims; the
    // Send button builds a real mailto: link from what the visitor types.
    // No availability claim anywhere (no "open to work", no freelance pill).
    contactCompose: {
      windowTitle: { id: 'new_message — compose', en: 'new_message — compose' },
      to: { id: 'Kepada:', en: 'To:' },
      subject: { id: 'Subjek:', en: 'Subject:' },
      subjectPlaceholder: { id: 'Hello, Rama!', en: 'Hello, Rama!' },
      bodyPlaceholder: { id: 'Tulis pesanmu di sini…', en: 'Write your message here…' },
      sendEmail: { id: 'Kirim email', en: 'Send email' },
      opensInEmailApp: { id: 'Dibuka lewat aplikasi email kamu', en: 'Opens in your email app' },
      emailMeAt: { id: 'Kirim email ke', en: 'Email me at' },
      callWhatsapp: { id: 'Telepon / WhatsApp', en: 'Call / WhatsApp' },
      connectOn: { id: 'Terhubung di', en: 'Connect on' },
      copy: { id: 'Salin', en: 'Copy' },
      copied: { id: 'Disalin ✓', en: 'Copied ✓' },
      note: { id: 'kirim langsung dari sini →', en: 'send it straight from here →' },
    },
  },
  // Fusion 8+12 B (17 Des 2026) — Tools strip: spotlight sweep + drag.
  // Phase 10: closer to the mockup — big beam, huge active card, starburst.
  skillsStrip: {
    dragHint: { id: 'Seret strip-nya!', en: 'Drag the strip!' },
    stackPill: { id: '★ Stack saya — terus bertumbuh', en: '★ My stack — always growing' },
    beamNote: { id: 'Sorotan jalan sendiri — kamu yang pegang kendali.', en: 'The beam moves on its own — you take the wheel.' },
    toolsCounting: { id: 'alat — dan terus bertambah!', en: 'tools — and counting!' },
    dragMe: { id: 'seret aku', en: 'drag me' },
    sweepLabel: { id: 'Sapuan sorotan', en: 'Spotlight sweep' },
    spotlight: { id: 'sedang disorot', en: 'is in the spotlight' },
    sweeping: { id: 'Menyapu…', en: 'Sweeping…' },
    pauseSweep: { id: 'Jeda sapuan', en: 'Pause sweep' },
    resumeSweep: { id: 'Lanjutkan sapuan', en: 'Resume sweep' },
    spotlightBadge: { id: '★ Sorotan', en: '★ Spotlight' },
    toolCount: { id: 'alat', en: 'tools' },
    prevTool: { id: 'Alat sebelumnya', en: 'Previous tool' },
    nextTool: { id: 'Alat berikutnya', en: 'Next tool' },
  },
  finder: {
    title: { id: 'Semua Proyek', en: 'All Projects' },
    search: { id: 'Cari proyek…', en: 'Search projects…' },
    favorites: { id: 'Favorit', en: 'Favorites' },
    recents: { id: 'Terbaru', en: 'Recents' },
    all: { id: 'Semua Proyek', en: 'All Projects' },
    live: { id: 'Tayang', en: 'Live' },
    tags: { id: 'Tag', en: 'Tags' },
    items: { id: 'item', en: 'items' },
    hint: { id: 'Klik dua kali pada folder untuk membuka studi kasus', en: 'Double-click a folder to open its case study' },
    stack: { id: 'STACK', en: 'STACK' },
    openCase: { id: 'Buka studi kasus', en: 'Open case study' },
    caseStudy: { id: 'Studi Kasus', en: 'Case Study' },
    close: { id: 'Tutup', en: 'Close' },
  },
  widgets: {
    clock: { id: 'Jakarta', en: 'Jakarta' },
    memo: { id: 'Catatan', en: 'Memo' },
    memoSync: { id: 'Tersinkron', en: 'Synced' },
    now: { id: 'Sekarang', en: 'Now' },
  },
  misc: {
    nextProject: { id: 'Proyek berikutnya', en: 'Next project' },
    selectedProjects: { id: 'Proyek pilihan', en: 'Selected projects' },
    backToWork: { id: 'Kembali ke proyek', en: 'Back to work' },
    viewAll: { id: 'Lihat semua proyek', en: 'See all projects' },
    sheet: { id: 'Lembar', en: 'Sheet' },
    notFoundTitle: { id: 'Lembar tidak ditemukan', en: 'Sheet not found' },
    notFoundText: {
      id: 'Halaman ini tidak ada di gambar. Mungkin alamatnya salah ketik, atau lembarnya sudah dipindah.',
      en: 'This page is not on the drawing. The address may be mistyped, or the sheet was moved.',
    },
    backHome: { id: 'Kembali ke beranda', en: 'Back to home' },
    colophon: {
      id: 'Baloo 2 + Caveat + JetBrains Mono · Dibangun dengan Next.js',
      en: 'Baloo 2 + Caveat + JetBrains Mono · Built with Next.js',
    },
  },
};

export const t = (loc: Localized, lang: Lang): string => (lang === 'id' ? loc.id : loc.en);
