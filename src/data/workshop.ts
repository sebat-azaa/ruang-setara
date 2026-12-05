export interface NavItem {
  label: string;
  href: string;
}

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface ServiceItem {
  code: string;
  title: string;
  summary: string;
  scope: string[];
  materials: string;
  leadTime: string;
}

export type ProjectCategory =
  | "Semua"
  | "Struktural & Kanopi"
  | "Interior & Railing"
  | "Custom Metal";

export interface ProjectItem {
  id: string;
  code: string;
  category: Exclude<ProjectCategory, "Semua">;
  title: string;
  location: string;
  materialSpec: string;
  finishSpec: string;
  outcome: string;
  diagramType: "canopy" | "railing" | "gate" | "stair" | "facade" | "furniture";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface QualityCheckpoint {
  code: string;
  title: string;
  standard: string;
  method: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Layanan", href: "#layanan" },
  { label: "Proyek", href: "#proyek" },
  { label: "Proses & Kualitas", href: "#proses" },
  { label: "Kontak", href: "#kontak" },
];

export const SITE_INFO = {
  brand: "Ruang Setara",
  tagline: "Bengkel Las & Fabrikasi Logam Presisi",
  region: "Gunungkidul & Daerah Istimewa Yogyakarta",
  address: "Jl. Koripan 1, RT.01/RW.07, Pelataran, Sumbergiri, Kec. Ponjong, Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta 55892",
  hours: "Senin – Sabtu, 08.00 – 17.00 WIB",
  phoneDisplay: "+62 838-5179-6859",
  phoneRaw: "6283851796859",
  email: "halo@ruangsetara.id",
  coverageNote:
    "Layanan survei lokasi dan pemasangan mencakup seluruh Kabupaten Gunungkidul (Wonosari, Playen, Semanu, Paliyan, Patuk) hingga Sleman, Bantul, dan Kota Yogyakarta.",
};

export const ABOUT_METRICS: MetricItem[] = [
  {
    value: "±1.0 mm",
    label: "Toleransi Potong & Siku",
    detail: "Kalibrasi sudut dan dimensi sebelum pengelasan penuh pada jig kerja.",
  },
  {
    value: "100% Custom",
    label: "Gambar Kerja Sesuai Lahan",
    detail: "Setiap rangka disesuaikan dengan kontur bangunan dan kebutuhan beban.",
  },
  {
    value: "DIY Coverage",
    label: "Gunungkidul – Yogyakarta",
    detail: "Survei lapangan, fabrikasi di workshop Ponjong, hingga instalasi akhir.",
  },
  {
    value: "SUS 304 / SNI",
    label: "Material Terverifikasi",
    detail: "Ketebalan plat, hollow, dan pipa besi diukur aktual dengan sigmat.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    code: "SVC-01",
    title: "Las Besi & Stainless Steel",
    summary:
      "Pengelasan struktural dan arsitektural untuk kebutuhan residensial maupun ruang komersial dengan sambungan bersih.",
    scope: [
      "Sambungan pipa dan hollow presisi tanpa celah",
      "Gerinda halus hingga rata permukaan (flush finish)",
      "Pelapisan anti-karat dasar epoxy sebelum cat akhir",
    ],
    materials: "Besi hollow galvanis 1.4–2.0 mm, besi hitam, Stainless Steel SUS 201 & SUS 304",
    leadTime: "Estimasi pengerjaan 5–14 hari kerja",
  },
  {
    code: "SVC-02",
    title: "Las TIG Presisi",
    summary:
      "Teknik pengelasan GTAW/TIG dengan gas argon untuk hasil manik las rapat, minim percikan, dan rapi pada elemen visual.",
    scope: [
      "Pengelasan stainless steel tipis hingga ketebalan sedang",
      "Sambungan sudut terbuka tanpa deformasi panas berlebih",
      "Finishing hairline, satin brushed, atau mirror polish",
    ],
    materials: "Stainless Steel SUS 304/316, plat strip presisi, profil tipis arsitektural",
    leadTime: "Estimasi pengerjaan 4–10 hari kerja",
  },
  {
    code: "SVC-03",
    title: "Kanopi & Railing / Pagar Custom",
    summary:
      "Perancangan dan pemasangan elemen eksterior-interior yang menyatu dengan proporsi fasad dan bukaan bangunan.",
    scope: [
      "Kanopi carport, teras, dan skylight kaca tempered / alderon",
      "Railing tangga minimalis, balkon, dan pegangan stainless",
      "Pagar dorong, pagar lipat, dan gerbang perforated metal",
    ],
    materials: "Hollow 40×80 / 50×100, plat laser cut, tempered glass, atap uPVC double-layer",
    leadTime: "Estimasi pengerjaan 7–18 hari kerja",
  },
  {
    code: "SVC-04",
    title: "Fabrikasi Rangka & Struktur",
    summary:
      "Pengerjaan struktur baja ringan-menengah untuk mezzanine, tangga layang, rangka atap bentang, dan partisi ruang usaha.",
    scope: [
      "Struktur lantai mezzanine dengan perhitungan beban guna",
      "Rangka tangga stringer tunggal atau ganda (plate & WF)",
      "Kuda-kuda baja, dudukan tandon, dan rangka fasad komersial",
    ],
    materials: "Baja WF 150–200, kanal C (CNP), siku L, plat bordes & baseplate 8–12 mm",
    leadTime: "Estimasi pengerjaan 10–25 hari kerja",
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Semua",
  "Struktural & Kanopi",
  "Interior & Railing",
  "Custom Metal",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "prj-01",
    code: "RS-26/01",
    category: "Struktural & Kanopi",
    title: "Kanopi Bentang 6 Meter Tanpa Tiang Tengah",
    location: "Ponjong, Gunungkidul",
    materialSpec: "Hollow 50×100×2.0 mm + Baseplate Angkur 10 mm",
    finishSpec: "Epoxy Zinc Chromate + Duco Matte Hitam",
    outcome:
      "Parkir dua mobil bebas halangan kolom depan dengan kemiringan talang tersembunyi 3°.",
    diagramType: "canopy",
  },
  {
    id: "prj-02",
    code: "RS-26/02",
    category: "Interior & Railing",
    title: "Railing Tangga & Void Minimalis SUS 304",
    location: "Sleman, Yogyakarta",
    materialSpec: "Pipa & Hollow Stainless SUS 304 (1.5 mm) + Las TIG",
    finishSpec: "Hairline Brushed Satin",
    outcome:
      "Sambungan sudut menyatu tanpa bekas gerinda kasar, jarak kisi vertikal konsisten 10 cm.",
    diagramType: "railing",
  },
  {
    id: "prj-03",
    code: "RS-26/03",
    category: "Custom Metal",
    title: "Pagar Geser Plat Strip & Kisi Vertikal",
    location: "Playen, Gunungkidul",
    materialSpec: "Frame 40×60×1.8 mm + Kisi Hollow 20×40 + Rel AS 22 mm",
    finishSpec: "Primer Anti-Karat + Polyurethane Dark Charcoal",
    outcome:
      "Daun pagar sepanjang 4,8 m bergerak ringan dengan roda bearing ganda dan stopper presisi.",
    diagramType: "gate",
  },
  {
    id: "prj-04",
    code: "RS-26/04",
    category: "Struktural & Kanopi",
    title: "Struktur Mezzanine & Tangga Stringer Studio",
    location: "Kotagede, Yogyakarta",
    materialSpec: "WF 150 + CNP 125 + Plat Bordes & Kayu Jati Lokal",
    finishSpec: "Industrial Oxide Grey",
    outcome:
      "Menambah luas kerja 28 m² tanpa membebani dinding bata lama melalui kolom baja terpisah.",
    diagramType: "stair",
  },
  {
    id: "prj-05",
    code: "RS-26/05",
    category: "Custom Metal",
    title: "Fasad Kisi Penahan Matahari (Secondary Skin)",
    location: "Bantul, Yogyakarta",
    materialSpec: "Plat Strip 5×50 mm & Hollow Galvanis 30×60 mm",
    finishSpec: "Powder-feel Polyurethane Hitam Doff",
    outcome:
      "Mengurangi paparan panas sore langsung sekaligus menjaga sirkulasi udara alami ruang kerja.",
    diagramType: "facade",
  },
  {
    id: "prj-06",
    code: "RS-26/06",
    category: "Interior & Railing",
    title: "Meja Kerja & Rak Display Rangka Baja Presisi",
    location: "Patuk, Gunungkidul",
    materialSpec: "Hollow 30×30×1.6 mm + Plat Tekuk 2 mm (TIG Weld)",
    finishSpec: "Clear Matte Metal / Brushed Raw",
    outcome:
      "Rangka knockdown dengan baut tanam L presisi untuk memudahkan bongkar-pasang di ruang usaha.",
    diagramType: "furniture",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Konsultasi & Survei",
    description:
      "Diskusi kebutuhan fungsi, referensi visual, dan kondisi lapangan. Tim datang mengukur langsung area proyek di Gunungkidul maupun Yogyakarta.",
    deliverable: "Data ukuran lokasi & rekomendasi material",
  },
  {
    step: "02",
    title: "Pengukuran & Estimasi",
    description:
      "Penyusunan sketsa kerja proporsional beserta rincian spesifikasi ketebalan besi/stainless, jenis cat, dan Rencana Anggaran Biaya transparan.",
    deliverable: "Gambar sketsa kerja & penawaran harga tetap",
  },
  {
    step: "03",
    title: "Fabrikasi & Welding",
    description:
      "Pemotongan di workshop menggunakan meja jig agar siku akurat. Pengelasan SMAW/MIG/TIG dilakukan sesuai karakter material dan beban.",
    deliverable: "Unit terfabrikasi lolos cek dimensi & pengelasan",
  },
  {
    step: "04",
    title: "Finishing & Pemasangan",
    description:
      "Pembersihan kerak las, pengaplikasian primer anti-karat, pengecatan berlapis, lalu instalasi rapi di lokasi dengan uji fungsi penuh.",
    deliverable: "Serah terima proyek & garansi sambungan las",
  },
];

export const QUALITY_CONTROLS: QualityCheckpoint[] = [
  {
    code: "QC-01",
    title: "Konsistensi Manik Las (Weld Bead)",
    standard: "Penetrasi penuh tanpa porositas atau retak mikro",
    method:
      "Pengaturan arus stabil dan uji visual seluruh sambungan struktural sebelum penggerindaan.",
  },
  {
    code: "QC-02",
    title: "Persiapan Permukaan (Surface Prep)",
    standard: "Bebas kerak las, minyak, dan karat awal sebelum primer",
    method:
      "Pembersihan mekanis + thinner degreasing sebelum epoxy zinc chromate atau finishing satin stainless.",
  },
  {
    code: "QC-03",
    title: "Kalibrasi Siku & Kelurusan",
    standard: "Deviasi diagonal < 1.5 mm dan waterpass rata",
    method:
      "Verifikasi diagonal bidang, kelurusan rel/engsel, serta kekencangan angkur di lapangan.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Apakah survei lokasi ke Gunungkidul dan Yogyakarta dikenakan biaya?",
    answer:
      "Survei dan pengukuran awal untuk wilayah Ponjong, Gunungkidul, serta area Yogyakarta (Sleman, Bantul, Kota) tidak dikenakan biaya apabila jadwal disesuaikan dengan rute tim kami.",
  },
  {
    id: "faq-2",
    question: "Bagaimana memastikan ketebalan material besi atau stainless sesuai kesepakatan?",
    answer:
      "Setiap penawaran kami mencantumkan ukuran profil dan ketebalan aktual dalam milimeter (misal: hollow 40×80×1.8 mm). Klien dipersilakan mengecek langsung material menggunakan sigmat sebelum proses fabrikasi dimulai.",
  },
  {
    id: "faq-3",
    question: "Apakah desain atau ukuran bisa direvisi sebelum proses las berjalan?",
    answer:
      "Bisa. Revisi proporsi, arah bukaan pagar, atau pilihan penutup atap dapat disesuaikan pada tahap 02 (Pengukuran & Estimasi) sebelum material dipotong dan masuk tahap pengelasan.",
  },
  {
    id: "faq-4",
    question: "Berapa lama estimasi pengerjaan dan bagaimana sistem pembayarannya?",
    answer:
      "Rata-rata 5–18 hari kerja tergantung volume dan kerumitan finishing (TIG atau cat duco). Pembayaran dibagi bertahap: DP 50% untuk pengadaan material, 30% saat rangka selesai difabrikasi siap pasang, dan 20% pelunasan setelah serah terima.",
  },
  {
    id: "faq-5",
    question: "Apakah menerima pengerjaan custom dari gambar arsitek atau sketsa sendiri?",
    answer:
      "Ya. Kami terbiasa membaca gambar kerja arsitek (CAD/PDF) maupun menerjemahkan sketsa tangan menjadi struktur yang layak secara teknis tanpa mengubah karakter desain.",
  },
];
