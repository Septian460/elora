/* ==========================================================================
   ELORA — Dwi-Bahasa (ID / EN)
   i18n.js — Terjemahan sisi klien untuk index.html, unduh.html, & privasi.html
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'elora_lang';

  function norm(str) {
    return String(str || '').replace(/\s+/g, ' ').trim();
  }

  /* Kamus teks polos (pencocokan dinormalisasi spasi) */
  var TEXT_EN = {
    /* Header & Navigasi */
    'Lewati ke konten utama': 'Skip to main content',
    'AIoT Gizi & Antropometri': 'AIoT Nutrition & Anthropometry',
    'Masalah': 'Problem',
    'Cara Kerja': 'How It Works',
    'Perangkat': 'Hardware',
    'Aplikasi': 'App',
    'Dampak': 'Impact',
    'Tim': 'Team',
    'FAQ': 'FAQ',
    'Unduh Aplikasi': 'Download App',
    'Kembali ke beranda': 'Back to home',

    /* Hero */
    'AIoT · Gizi · Pencegahan Stunting': 'AIoT · Nutrition · Stunting Prevention',
    'Pantau gizi secara presisi dalam hitungan detik.': 'Monitor nutrition accurately in seconds.',
    'Timbangan pintar berbiaya terjangkau dengan kecerdasan buatan terintegrasi, untuk membantu deteksi dini malnutrisi di Posyandu dan keluarga Indonesia.':
      'An affordable smart scale with integrated artificial intelligence to support early malnutrition detection across Posyandu clinics and Indonesian families.',
    'Lihat Cara Kerja': 'See How It Works',
    'Purwarupa teruji di SMA Negeri 1 Sukoharjo — akurasi berat 95%, deteksi CNN 92%, SUS 88,5.':
      'Tested prototype at SMA Negeri 1 Sukoharjo — 95% weight accuracy, 92% CNN detection, SUS 88.5.',
    'Contoh tampilan': 'Sample view',
    'Geser untuk memutar': 'Drag to rotate',
    'Geser untuk memutar 3D': 'Drag to rotate 3D',
    'Depan': 'Front',
    'Kanan': 'Right',
    'Belakang': 'Back',
    'Kiri': 'Left',
    'Atas': 'Top',
    'Putar otomatis': 'Auto spin',
    'Hentikan putaran': 'Pause spin',
    'Reset': 'Reset',
    'Nasi Tim Bayam Ikan': 'Spinach & Fish Porridge',
    'Porsi 165 g · 182 kkal': '165 g serving · 182 kcal',
    'Protein': 'Protein',
    'Karbo': 'Carbs',
    'Lemak': 'Fat',
    'Ilustrasi tampilan aplikasi, bukan hasil pengukuran sebenarnya.':
      'Application UI illustration, not an actual measurement result.',

    /* Stat-bar Hero */
    'Stunting balita': 'Toddler stunting',
    'SKI 2023 · Kemenkes RI': 'SKI 2023 · Ministry of Health RI',
    'Akurasi timbangan': 'Scale accuracy',
    'Akurasi deteksi AI': 'AI detection accuracy',
    'Skor SUS (Excellent)': 'SUS Score (Excellent)',
    'TAM rata-rata 4,6–4,9': 'TAM average 4.6–4.9',

    /* Pita Kolaborasi */
    'Jejaring Riset & Kolaborasi Daerah · Kabupaten Sukoharjo':
      'Regional Research & Collaboration Network · Sukoharjo Regency',
    'Inisiator & Riset': 'Initiator & Research',
    'Dinas Mitra 1 (Sukoharjo)': 'Partner Agency 1 (Sukoharjo)',
    'Dinas Mitra 2 (Sukoharjo)': 'Partner Agency 2 (Sukoharjo)',
    'Dinas Mitra 3 (Sukoharjo)': 'Partner Agency 3 (Sukoharjo)',
    'Lengkapi nama dinas': 'Add agency name',
    'Keselarasan Program': 'Program Alignment',

    /* Masalah */
    '01 · Tinjauan lapangan': '01 · Field overview',
    'Tantangan pemantauan gizi saat ini': 'Current nutrition monitoring challenges',
    'Keterbatasan alat, proses manual bertingkat, dan mahalnya teknologi diagnostik memperlambat intervensi bagi balita berisiko.':
      'Device limitations, multi-tier manual logging, and costly diagnostic equipment delay early intervention for at-risk children.',
    'Beban gizi tiga lapis': 'Triple burden of malnutrition',
    'Masalah gizi anak bukan hanya stunting. Data SKI 2023 menunjukkan Indonesia menghadapi tiga masalah sekaligus pada kelompok balita.':
      'Childhood malnutrition goes beyond stunting. SKI 2023 data shows Indonesia faces three simultaneous nutritional challenges.',
    'Stunting (pendek)': 'Stunting',
    'Wasting (kurus akut)': 'Wasting',
    'Overweight (gizi lebih)': 'Overweight',
    'Pencatatan manual di Posyandu': 'Manual logging at Posyandu',
    'Sebagian besar Posyandu masih mengandalkan pencatatan kertas. Risikonya adalah salah tulis angka, antrean padat, dan lambatnya rekap bulanan.':
      'Most Posyandu centers still rely on paper records, risking transcription errors, long queues, and delayed monthly reporting.',
    'Salah baca timbangan dan alat ukur tinggi': 'Misreading scales and height boards',
    'Buku catatan fisik rusak atau hilang': 'Physical logbooks damaged or lost',
    'Kader kewalahan memasukkan ulang data': 'Health cadres overwhelmed by manual re-entry',
    'Biaya dan bobot alat': 'Device cost and portability',
    'Alat analisis gizi dan antropometri komersial umumnya mahal dan berat, sehingga sulit dibawa kader ke lokasi Posyandu.':
      'Commercial nutrition analyzers are often expensive and bulky, making them impractical for mobile Posyandu visits.',
    'Harga tinggi & butuh Wi-Fi stabil': 'High retail cost & requires stable Wi-Fi',
    'Perangkat besar & B2B rumah sakit': 'Bulky hardware & hospital B2B focus',
    'Pendekatan ELORA': 'ELORA approach',
    'Portabel, lokal & terjangkau': 'Portable, local & affordable',

    /* Cara Kerja */
    '02 · Alur sistem AIoT': '02 · AIoT workflow',
    'Mekanisme kerja Sense – Think – Act': 'Sense – Think – Act operating mechanism',
    'Letakkan makanan': 'Place the meal',
    'Pengguna atau kader meletakkan seporsi makanan di atas permukaan timbangan portabel ELORA.':
      'Users or health cadres place a meal portion onto ELORA’s portable scale tray.',
    'Pengguna atau kader meletakkan porsi hidangan lokal di atas permukaan timbangan portabel ELORA.':
      'Users or health cadres place a local meal portion onto ELORA’s portable scale tray.',
    'Desain portabel untuk lapangan': 'Portable design for field use',
    'Sense · Berat & citra': 'Sense · Weight & image',
    'Akurasi ukur berat 95%': '95% weight measurement accuracy',
    'Think · Klasifikasi CNN': 'Think · CNN classification',
    'Akurasi pengenalan visual 92%': '92% visual recognition accuracy',
    'Act · Sinkron ke aplikasi': 'Act · Cloud & app sync',
    'Pemantauan asupan real-time': 'Real-time intake monitoring',

    /* Perangkat */
    '03 · Purwarupa perangkat keras': '03 · Hardware prototype',
    'Dirancang untuk dibawa kader ke lapangan': 'Built for mobile field use by cadres',
    'Tidak semua Posyandu punya meja tetap dan colokan listrik. ELORA dirancang ringan, hemat daya, dan mudah dibersihkan agar praktis dipakai berpindah-pindah.':
      'Not every Posyandu has fixed tables or wall power. ELORA is compact, portable, and easy to wipe clean between field visits.',
    'Sensor berat': 'Weight sensor',
    'Load cell + HX711 (akurasi 95%)': 'Load cell + HX711 (95% accuracy)',
    'Kamera & AI': 'Camera & AI',
    'ESP32-CAM + CNN (akurasi 92%)': 'ESP32-CAM + CNN (92% accuracy)',
    'Sinkronisasi': 'Synchronization',
    'Cloud database real-time': 'Real-time cloud database',
    'Validasi lapangan': 'Field validation',
    'Uji kantin SMA N 1 Sukoharjo': 'Tested at SMA N 1 Sukoharjo canteen',
    'Permukaan penimbangan memakai bahan yang aman untuk pangan dan mudah dilap bersih.':
      'The weighing tray uses food-safe materials that are easy to wipe clean.',
    'Modul kamera & sensor': 'Camera & sensor module',
    'Purwarupa': 'Prototype',
    'Sensor': 'Sensor',
    'Kamera AI': 'AI Camera',
    'Baki Pangan': 'Food Tray',
    'Akurasi kalibrasi': 'Calibration accuracy',
    '95% (beban standar lab)': '95% (lab standard weights)',
    'Mikrokontroler': 'Microcontroller',
    'Akurasi visual': 'Visual accuracy',
    '92% (bentuk, warna, tekstur)': '92% (shape, color, texture)',
    'Penyimpanan': 'Storage',
    'Desain bodi': 'Enclosure design',
    'Portabel & mudah dibersihkan': 'Portable & easy to clean',

    /* Aplikasi */
    '04 · ELORA Companion App': '04 · ELORA Companion App',
    'Pemantauan gizi & manajemen diet dalam satu aplikasi':
      'Nutrition monitoring & dietary management in one app',
    'Real-Time Tracker': 'Real-Time Tracker',
    'Stunting & Gizi': 'Stunting & WHO',
    'Histori & AI': 'History & AI',
    'Pantau progres kalori & makronutrien harian': 'Track daily calories & macronutrient progress',
    'Evaluasi kebergunaan (SUS)': 'Usability evaluation (SUS)',
    'Target harian': 'Daily target',
    'Kalori': 'Calories',
    'Karbohidrat': 'Carbohydrates',
    'Lemak & Serat': 'Fat & Fiber',
    'Pantau status gizi & pertumbuhan standar WHO': 'Monitor WHO growth & nutritional status',
    'Grafik pertumbuhan anak': 'Child growth chart',
    'Ilustrasi rujukan WHO': 'WHO reference illustration',
    'TB/U & BB/U': 'HAZ & WAZ',
    'Dalam rentang normal': 'Within normal range',
    'Kalender asupan, konsultasi & rekomendasi menu AI': 'Intake calendar, AI consultation & meal tips',
    'Layar 01 · Antropometri': 'Screen 01 · Anthropometry',
    'Standar WHO': 'WHO Standard',
    'Kurva pertumbuhan Z-score': 'Z-score growth curve',
    'Grafik tinggi dan berat badan anak dibandingkan standar pertumbuhan WHO.':
      'Child height and weight plotted against WHO growth reference curves.',
    'Contoh data anak': 'Sample child data',
    'Ilustrasi antarmuka. Ganti dengan tangkapan layar aplikasi sebenarnya.':
      'UI illustration. Replace with actual app screenshots.',
    'Layar 02 · Pindai porsi': 'Screen 02 · Meal scan',
    'Hasil deteksi': 'Detection result',
    'Rincian kandungan satu piring': 'Single-plate nutritional breakdown',
    'Rincian makronutrien dari porsi yang baru ditimbang, dengan opsi mengoreksi label secara manual.':
      'Macronutrient breakdown from the weighed portion, with manual label correction.',
    'Nasi, bayam & telur': 'Rice, spinach & egg',
    '210 kkal': '210 kcal',
    'Layar 03 · Histori & AI': 'Screen 03 · History & AI',
    'Tersedia di aplikasi': 'Available in app',
    'Histori nutrisi & konsultasi AI': 'Nutrition history & AI consultation',
    'Kalender histori bulanan, ringkasan harian, serta tanya-jawab dan rekomendasi menu berbasis AI sesuai kebutuhan gizi.':
      'Monthly history calendar, daily summaries, and AI-assisted nutrition Q&A and meal recommendations.',
    'Navigasi aplikasi': 'App navigation',
    'Skor kebergunaan SUS': 'SUS usability score',
    'Berdasarkan hasil uji perangkat lunak & antarmuka ELORA (2026).':
      'Based on ELORA software & usability evaluation results (2026).',

    /* Dampak & Kolaborasi */
    '05 · Dampak & kolaborasi': '05 · Impact & collaboration',
    'Keselarasan SDG & kemitraan daerah': 'SDG alignment & regional partnerships',
    'ELORA diarahkan untuk mendukung tiga tujuan SDG yang berkaitan langsung dengan gizi anak dan kemandirian teknologi, serta bersinergi dengan pemangku kepentingan di Kabupaten Sukoharjo.':
      'ELORA supports three SDGs directly tied to child nutrition and accessible technology, while collaborating with stakeholders across Sukoharjo Regency.',
    'SDG 2 — Tanpa kelaparan': 'SDG 2 — Zero Hunger',
    'Mendukung upaya mengakhiri malnutrisi balita melalui pencatatan asupan yang lebih akurat dan edukasi menu pangan lokal.':
      'Supports ending childhood malnutrition through accurate intake tracking and local food nutrition education.',
    'SDG 3 — Kehidupan sehat': 'SDG 3 — Good Health & Well-Being',
    'Membantu skrining pertumbuhan anak usia dini agar tanda masalah gizi terlihat lebih awal oleh kader dan orang tua.':
      'Assists early childhood growth screening so nutritional risks are caught sooner by cadres and parents.',
    'SDG 9 — Inovasi & infrastruktur': 'SDG 9 — Industry, Innovation & Infrastructure',
    'Mengembangkan perangkat kesehatan primer dengan komponen yang dapat dirakit di dalam negeri.':
      'Builds primary health hardware with accessible components that can be assembled locally.',
    'Sinergi kelembagaan · Kabupaten Sukoharjo': 'Institutional synergy · Sukoharjo Regency',
    'Kolaborasi bersama dinas & instansi daerah': 'Collaborating with regional government agencies',
    'Menjembatani inovasi riset sekolah dengan kebutuhan pemantauan gizi di tingkat daerah.':
      'Bridging school-led AIoT research with regional community nutrition needs.',
    'Ajukan kolaborasi': 'Propose collaboration',
    'Dinas Mitra 1 · Sukoharjo': 'Partner Agency 1 · Sukoharjo',
    'Dinas Mitra 2 · Sukoharjo': 'Partner Agency 2 · Sukoharjo',
    'Dinas Mitra 3 · Sukoharjo': 'Partner Agency 3 · Sukoharjo',
    'Lengkapi status': 'Add status',
    'Isi dengan nama dinas dan bentuk kerja sama nyatanya (misal: audiensi, dukungan validasi, atau uji coba lapangan).':
      'Fill in the agency name and actual collaboration scope (e.g., audience, validation support, or field pilot).',
    'Isi dengan nama dinas dan ruang lingkup kolaborasi yang telah dijalankan bersama tim ELORA.':
      'Fill in the agency name and collaboration activities conducted with the ELORA team.',
    'Isi dengan nama dinas/instansi pendukung serta peranannya dalam pengembangan atau sosialisasi.':
      'Fill in the supporting agency name and its role in development or community outreach.',

    /* Tim */
    '06 · Tim pengembang': '06 · Research & dev team',
    'Tim peneliti di balik ELORA': 'The researchers behind ELORA',
    'Dikembangkan melalui riset 5 bulan (Juni–Oktober 2026) di SMA Negeri 1 Sukoharjo, Jawa Tengah.':
      'Developed over a 5-month research program (June–October 2026) at SMA Negeri 1 Sukoharjo, Central Java.',
    'Tim Peneliti & Pengembang': 'Research & Development Team',

    /* FAQ */
    '07 · Tanya jawab': '07 · FAQ',
    'Pertanyaan yang sering diajukan': 'Frequently asked questions',
    'Apakah ELORA alat medis?': 'Is ELORA a medical device?',
    'Penetapan diagnosis gizi buruk maupun tindakan medis tetap menjadi wewenang dokter atau tenaga kesehatan di Puskesmas.':
      'Clinical diagnosis and medical treatment remain strictly under the authority of doctors and Puskesmas healthcare staff.',
    'Apakah aplikasinya gratis?': 'Is the app free?',
    'Ya. Aplikasi ELORA dapat diunduh gratis untuk kader Posyandu maupun orang tua yang mengikuti uji coba komunitas.':
      'Yes. The ELORA Companion App is free to download for Posyandu cadres and parents participating in community pilots.',
    'Apakah aplikasi bisa dipakai tanpa timbangan ELORA?': 'Can the app be used without the ELORA scale?',
    'Jawaban ini wajib dipastikan sebelum tayang, karena menentukan siapa yang pantas diajak mengunduh. Bila aplikasi hanya berfungsi bersama perangkat, hal itu harus dinyatakan terus terang di sini dan di halaman unduh.':
      'To be confirmed prior to public release: clarify whether companion features work standalone or require the ELORA scale.',
    'Perangkat apa saja yang didukung?': 'Which devices are supported?',
    'Aplikasi ELORA mendukung ponsel dengan sistem operasi Android 8.0 (Oreo) atau lebih baru. Versi iOS saat ini belum tersedia.':
      'The ELORA app supports smartphones running Android 8.0 (Oreo) or newer. An iOS version is not yet available.',
    'Bagaimana data anak disimpan dan dilindungi?': 'How is child data stored and protected?',
    'Pengumpulan dan pemrosesan data mengikuti UU Pelindungan Data Pribadi No. 27 Tahun 2022, dengan persetujuan orang tua atau wali sebagai dasar pemrosesan.':
      'Data collection and processing comply with Indonesia’s Personal Data Protection Law (UU PDP No. 27/2022), based on parental or guardian consent.',
    'Lengkapi penjelasan teknis penyimpanan hanya dengan mekanisme yang benar-benar sudah diterapkan.':
      'Technical storage details will reflect only security mechanisms verified in the production release.',
    'Bagaimana institusi dapat bekerja sama?': 'How can institutions collaborate?',
    'Puskesmas, Dinas Kesehatan, sekolah, dan program CSR dapat menghubungi tim melalui formulir kemitraan di bagian bawah halaman ini.':
      'Puskesmas clinics, Health Offices, schools, and CSR programs can reach us via the partnership form below.',

    /* Unduh & Form Kemitraan */
    'Versi v1.0.0': 'Version v1.0.0',
    'Versi — lengkapi': 'Version — pending',
    'Unduh aplikasi ELORA': 'Download ELORA App',
    'Berkas pemasang untuk ponsel Android. Karena aplikasi belum tersedia di Play Store, Anda perlu mengizinkan pemasangan dari sumber lain. Panduan lengkapnya tersedia di halaman unduh.':
      'Android installer package (APK). Since the app is not yet on Google Play Store, you will need to allow installation from external sources. A complete guide is available on the download page.',
    'Lihat panduan pemasangan & detail rilis': 'View installation guide & release details',
    'Ukuran berkas: 203 MB': 'File size: 203 MB',
    'Ukuran berkas — lengkapi': 'File size — pending',
    'Android minimum: Android 8.0+': 'Minimum Android: Android 8.0+',
    'Android minimum — lengkapi': 'Minimum Android — pending',
    'Tanpa iklan dan tanpa pelacak komersial': 'No ads and no commercial trackers',
    'Unduh paket APK (203 MB)': 'Download APK package (203 MB)',
    'Unduh paket APK': 'Download APK package',
    'Salin': 'Copy',
    'Tersalin': 'Copied',
    'Kolaborasi': 'Collaboration',
    'Formulir kemitraan institusi': 'Institutional partnership form',
    'Tertarik mencoba purwarupa ELORA di wilayah kerja Anda? Isi formulir berikut dan tim kami akan menghubungi.':
      'Interested in piloting ELORA in your area? Fill out this brief form and our team will get back to you.',
    'Nama lengkap': 'Full name',
    'Instansi': 'Institution',
    'Surel': 'Email',
    'Rencana kerja sama': 'Collaboration plan',
    'Jangan isi kolom ini': 'Leave this field empty',
    'Kirim permohonan': 'Submit inquiry',

    /* Footer */
    'Ekosistem AIoT untuk pemantauan gizi dan pertumbuhan balita, serta digitalisasi pencatatan Posyandu.':
      'An AIoT ecosystem for nutrition intake monitoring, child growth tracking, and digital Posyandu logging.',
    'Status: purwarupa, tahap validasi lapangan': 'Status: tested prototype, field validation phase',
    'Navigasi': 'Navigation',
    'Kemitraan & kebijakan': 'Partnerships & policy',
    'Kerja sama institusi': 'Institutional partnership',
    'Kebijakan privasi': 'Privacy policy',
    'Halaman unduh': 'Download page',
    'Kontak': 'Contact',
    'Terbuka untuk kolaborasi riset dan uji coba lapangan bersama fasilitas kesehatan primer.':
      'Open for research collaboration and field trials with primary healthcare facilities.',
    'Penafian kesehatan': 'Health disclaimer',
    'ELORA adalah purwarupa alat bantu skrining pertumbuhan dan edukasi gizi, bukan alat medis diagnostik. Klasifikasi status pertumbuhan mengacu pada standar antropometri WHO dan Kementerian Kesehatan RI. Seluruh penetapan diagnosis, terapi gizi klinis, dan rujukan balita gizi buruk wajib ditangani oleh tenaga kesehatan berwenang.':
      'ELORA is a research prototype for nutrition education and growth screening support, not a diagnostic medical device. Growth classifications follow WHO and Indonesian Ministry of Health standards. All clinical diagnoses and medical interventions must be handled by authorized healthcare professionals.',
    '© 2026 ELORA · SMA Negeri 1 Sukoharjo. Seluruh hak cipta dilindungi.':
      '© 2026 ELORA · SMA Negeri 1 Sukoharjo. All rights reserved.',
    'Kebijakan Privasi': 'Privacy Policy',

    /* Halaman /unduh */
    'Unduh': 'Download',
    'Unduh aplikasi ELORA untuk Android': 'Download ELORA App for Android',
    'Berkas pemasang disediakan langsung oleh tim ELORA. Baca keterangan di bawah sebelum memasang.':
      'The installer package is provided directly by the ELORA team. Please review the notes below before installing.',
    'Versi': 'Version',
    'Ukuran berkas': 'File size',
    'Android minimum': 'Minimum Android',
    'Tanggal rilis': 'Release date',
    'lengkapi': 'pending',
    'lengkapi dengan SHA-256 penuh dari GitHub Release': 'paste full SHA-256 from GitHub Release',
    'lengkapi setelah berkas final dibuat': 'to be added after final build',
    'Salin SHA-256': 'Copy SHA-256',
    'Unduh berkas APK (203 MB)': 'Download APK file (203 MB)',
    'Unduh berkas APK': 'Download APK file',
    'Berkas ini belum tersedia di Google Play Store, sehingga Android akan meminta izin sebelum memasangnya. Ini normal untuk aplikasi yang dibagikan langsung oleh pengembang, dan izin tersebut dapat dimatikan lagi setelah pemasangan selesai.':
      'This app is not yet on the Google Play Store, so Android will ask permission to install from an external source. This is normal for direct developer releases and can be turned off afterward.',
    'Cara memasang': 'How to install',
    'Tandai langkah yang sudah Anda selesaikan': 'Check off each step as you complete it',
    '1. Unduh berkasnya': '1. Download the file',
    '2. Buka berkas yang terunduh': '2. Open the downloaded file',
    'Buka notifikasi unduhan atau aplikasi Files, lalu ketuk berkas tersebut.':
      'Open your download notification or Files app, then tap the APK file.',
    '3. Izinkan pemasangan': '3. Allow installation',
    '4. Buka aplikasi': '4. Launch the app',
    'Setelah terpasang, ikon ELORA akan muncul di layar utama ponsel Anda.':
      'Once installed, the ELORA icon will appear on your home screen.',
    'Jika gagal memasang': 'Troubleshooting',
    'Muncul pesan “aplikasi tidak terpasang”': 'Seeing “App not installed”',
    'Biasanya karena versi lama masih terpasang. Hapus dulu versi lama, lalu pasang ulang.':
      'Usually caused by an older version still installed. Uninstall the previous build and try again.',
    'Berkas tidak bisa dibuka': 'Unable to open the file',
    'Unduhan mungkin terputus. Hapus berkas lalu unduh ulang dengan koneksi yang stabil.':
      'The download may have been interrupted. Delete the file and re-download on a stable connection.',
    'Saya memakai iPhone': 'I use an iPhone',
    'Riwayat versi': 'Version history',
    '13 September 2026': 'September 13, 2026',
    'ELORA v1.0.0 · 13 September 2026': 'ELORA v1.0.0 · September 13, 2026',
    'Rilis perdana aplikasi pendamping ELORA untuk Android, mencakup sinkronisasi timbangan AIoT, pelacakan makronutrien harian, histori nutrisi, dan fitur konsultasi AI.':
      'Initial release of the ELORA companion Android app featuring AIoT scale sync, daily macronutrient tracking, nutrition history, and AI consultation.',
    'Versi purwarupa — lengkapi nomor versi': 'Prototype build — add version number',
    'Rilis awal': 'Initial release',
    'Lengkapi daftar versi beserta tanggal rilis dan perubahannya di sini setiap kali merilis berkas APK baru.':
      'Add version numbers, release dates, and changelogs here whenever a new APK build is published.',

    /* Halaman /privasi */
    'Kebijakan': 'Policy',
    '1. Data yang dikumpulkan situs ini': '1. Data collected by this website',
    'Situs mengumpulkan data yang Anda isi sendiri pada formulir kemitraan: nama, instansi, surel, dan isi pesan. Selain itu, situs mencatat data kunjungan secara agregat tanpa pengenal pribadi.':
      'This site collects only what you enter in the partnership form: name, institution, email, and message, along with aggregate visit metrics without personal identifiers.',
    '2. Dasar pemrosesan': '2. Legal basis for processing',
    'Pemrosesan dilakukan atas dasar persetujuan Anda, yang diberikan melalui kotak centang pada formulir, sesuai Undang-Undang Pelindungan Data Pribadi No. 27 Tahun 2022.':
      'Processing is based on your explicit consent via the form checkbox, in accordance with Indonesia’s Personal Data Protection Law (UU PDP No. 27/2022).',
    '3. Tujuan penggunaan': '3. Purpose of use',
    'Data pada formulir hanya dipakai untuk membalas permohonan kerja sama Anda. Data tersebut tidak dijual maupun dibagikan untuk keperluan pemasaran pihak ketiga.':
      'Form data is used solely to respond to your partnership inquiry and is never sold or shared for third-party marketing.',
    '4. Lama penyimpanan': '4. Retention period',
    'Lengkapi masa retensi pesan kontak dan data analitik.':
      'Specify retention duration for contact messages and aggregate analytics.',
    '5. Data pada aplikasi ELORA': '5. Data in the ELORA app',
    'Lengkapi penjelasan data yang dikumpulkan aplikasi, tempat penyimpanannya, dan perlindungan yang benar-benar diterapkan. Bagian ini terpisah dari data situs dan paling sering ditanyakan mitra institusi.':
      'Document what data the companion app collects, where it is stored, and which technical safeguards are active.',
    '6. Data anak': '6. Children’s data',
    'Situs ini tidak mengumpulkan data anak. Untuk data pertumbuhan anak di dalam aplikasi, persetujuan diberikan oleh orang tua atau wali.':
      'This website does not collect children’s data. Within the companion app, child growth records require parental or guardian consent.',
    '7. Hak Anda': '7. Your rights',
    'Anda berhak mengakses, memperbaiki, dan meminta penghapusan data Anda, serta menarik persetujuan kapan saja. Ajukan melalui surel di bawah.':
      'You have the right to access, correct, or request deletion of your data, and to withdraw consent at any time via the email below.',
    '8. Kontak': '8. Contact',
    'Beranda': 'Home'
  };

  /* Kamus elemen dengan markup inline (<em>, <strong>, <a>, <span>) */
  var HTML_EN = {
    'Integrasi mikrokontroler ESP32-CAM, sensor berat HX711, dan algoritma CNN yang hasilnya langsung tersinkron ke <em>cloud database</em> dan aplikasi pendamping.':
      'Integrates ESP32-CAM, an HX711 load cell sensor, and a CNN model synced directly to a <em>cloud database</em> and companion app.',
    'Sensor <em>load cell</em> dengan modul HX711 membaca berat fisik sementara kamera ESP32-CAM memotret makanan.':
      'The <em>load cell</em> sensor with an HX711 module reads physical weight while the ESP32-CAM captures the food image.',
    'Model <em>Convolutional Neural Network</em> (CNN) mengenali jenis pangan dari bentuk, warna, dan tekstur.':
      'A <em>Convolutional Neural Network</em> (CNN) identifies food types by shape, color, and texture.',
    'Data dikirim ke <em>cloud database</em> dan tampil di ELORA Companion App sebagai kalori, makronutrien, dan serat.':
      'Data syncs to the <em>cloud database</em> and appears in the ELORA Companion App as calories, macronutrients, and fiber.',
    'Teruji dengan skor <strong>System Usability Scale (SUS) 88,5</strong> (kategori <em>Excellent</em>) dan nilai <strong>TAM 4,6–4,9</strong> (<em>Very High</em>).':
      'Validated with a <strong>System Usability Scale (SUS) score of 88.5</strong> (<em>Excellent</em>) and <strong>TAM score of 4.6–4.9</strong> (<em>Very High</em>).',
    'Menampilkan <em>Last Scale Weight</em> dari timbangan serta progres harian Kalori, Protein, Karbohidrat, Lemak, dan Serat secara langsung.':
      'Displays <em>Last Scale Weight</em> from the device alongside daily progress for Calories, Protein, Carbohydrates, Fat, and Fiber.',
    'Menggabungkan <em>Food Nutritional Composition</em> dengan klasifikasi antropometri WHO (stunting, wasting, overweight) untuk deteksi dini risiko malnutrisi.':
      'Combines <em>Food Nutritional Composition</em> with WHO anthropometric classifications (stunting, wasting, overweight) for early risk detection.',
    'Dilengkapi kalender <em>Histori Nutrisi</em> beserta fitur tanya-jawab gizi dan rekomendasi menu berbasis AI untuk membantu pemenuhan gizi harian.':
      'Includes a <em>Nutrition History</em> calendar along with AI-powered nutrition Q&amp;A and meal recommendations.',
    '<strong>Bukan.</strong> ELORA adalah alat bantu pemantauan dan edukasi gizi, bukan alat diagnostik, dan tidak menggantikan pemeriksaan tenaga kesehatan.':
      '<strong>No.</strong> ELORA is a nutrition monitoring and education aid, not a medical diagnostic tool, and does not replace professional healthcare.',
    'Tekan tombol unduh di atas. Berkas tersimpan di folder <em>Download</em> ponsel Anda.':
      'Tap the download button above. The file will be saved in your phone’s <em>Download</em> folder.',
    'Bila muncul peringatan, pilih <em>Setelan</em> lalu aktifkan izin memasang aplikasi dari sumber ini. Kembali, dan lanjutkan pemasangan.':
      'If prompted, open <em>Settings</em> and allow installation from this source, then return and complete the installation.',
    'Versi iOS belum tersedia. Hubungi kami lewat <a href="index.html#kontak" style="color:var(--brand-wisteria-700);text-decoration:underline;">formulir kontak</a> agar kami kabari saat tersedia.':
      'An iOS version is not available yet. Reach out via our <a href="index.html#kontak" style="color:var(--brand-wisteria-700);text-decoration:underline;">contact form</a> to be notified.',
    '<strong>Kerangka awal.</strong> Dokumen ini wajib ditinjau dan dilengkapi sesuai praktik yang benar-benar dijalankan sebelum situs dipublikasikan. Jangan menyatakan perlindungan teknis yang belum diterapkan.':
      '<strong>Initial draft.</strong> Review and complete this policy to reflect actual practices before public launch. Never claim technical safeguards not yet implemented.'
  };

  var PLACEHOLDER_EN = {
    'Nama Anda': 'Your name',
    'Puskesmas / sekolah / dinas': 'Clinic / school / agency',
    'nama@instansi.go.id': 'name@institution.org',
    'Ceritakan singkat rencana penerapan di wilayah Anda.': 'Briefly describe your planned pilot or collaboration.'
  };

  var TITLE_EN = {
    'ELORA — Timbangan Gizi Cerdas AIoT untuk Pencegahan Stunting':
      'ELORA — AIoT Smart Nutritional Scale for Stunting Prevention',
    'Unduh Aplikasi ELORA': 'Download ELORA App',
    'Kebijakan Privasi — ELORA': 'Privacy Policy — ELORA'
  };

  /* Simpan isi asli Bahasa Indonesia per elemen agar bolak-balik ID <-> EN 100% lossless */
  var origHtml = new WeakMap();
  var origText = new WeakMap();
  var origPlaceholder = new WeakMap();
  var origTitle = document.title;

  function snapshotOriginals() {
    var htmlTargets = document.querySelectorAll('p, div.t-body-sm, span.t-body-sm');
    htmlTargets.forEach(function (el) {
      if (origHtml.has(el)) return;
      var key = norm(el.innerHTML);
      if (HTML_EN[key]) origHtml.set(el, el.innerHTML);
    });

    var textTargets = document.querySelectorAll(
      'a, button, span, h1, h2, h3, p, label, summary, code'
    );
    textTargets.forEach(function (el) {
      if (origText.has(el) || origHtml.has(el)) return;
      /* Hanya elemen tanpa child elemen (atau teks langsung) kecuali tombol/link ikon */
      if (el.children.length === 0) {
        var key = norm(el.textContent);
        if (TEXT_EN[key]) origText.set(el, el.textContent);
      } else {
        Array.prototype.forEach.call(el.childNodes, function (node) {
          if (node.nodeType === 3) {
            var key = norm(node.nodeValue);
            if (TEXT_EN[key] && !origText.has(node)) {
              origText.set(node, node.nodeValue);
            }
          }
        });
      }
    });

    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(function (el) {
      if (!origPlaceholder.has(el)) origPlaceholder.set(el, el.getAttribute('placeholder'));
    });
  }

  function applyLanguage(lang, silent) {
    snapshotOriginals();
    window.eloraLang = lang;
    document.documentElement.lang = lang === 'en' ? 'en' : 'id';

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}

    /* Perbarui title */
    document.title = lang === 'en' && TITLE_EN[origTitle] ? TITLE_EN[origTitle] : origTitle;

    /* Perbarui tombol switch ID / EN */
    document.querySelectorAll('.lang-switch__btn').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.setAttribute('aria-pressed', String(active));
    });

    /* Terapkan HTML_MAP */
    document.querySelectorAll('p, div.t-body-sm, span.t-body-sm').forEach(function (el) {
      if (!origHtml.has(el)) return;
      var raw = origHtml.get(el);
      if (lang === 'en') {
        var translated = HTML_EN[norm(raw)];
        if (translated) el.innerHTML = translated;
      } else {
        el.innerHTML = raw;
      }
    });

    /* Terapkan TEXT_MAP */
    document.querySelectorAll('a, button, span, h1, h2, h3, p, label, summary, code').forEach(function (el) {
      if (origText.has(el)) {
        var raw = origText.get(el);
        el.textContent = lang === 'en' ? (TEXT_EN[norm(raw)] || raw) : raw;
      }
      Array.prototype.forEach.call(el.childNodes, function (node) {
        if (node.nodeType === 3 && origText.has(node)) {
          var rawNode = origText.get(node);
          if (lang === 'en') {
            var tr = TEXT_EN[norm(rawNode)];
            node.nodeValue = tr ? rawNode.replace(rawNode.trim(), tr) : rawNode;
          } else {
            node.nodeValue = rawNode;
          }
        }
      });
    });

    /* Terapkan placeholder */
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(function (el) {
      if (!origPlaceholder.has(el)) return;
      var raw = origPlaceholder.get(el);
      el.setAttribute('placeholder', lang === 'en' ? (PLACEHOLDER_EN[raw] || raw) : raw);
    });

    /* Terjemahkan consent & footer contact khusus yang berisi tag campuran */
    var consentLabel = document.querySelector('.consent label');
    if (consentLabel) {
      if (!consentLabel.dataset.origHtml) consentLabel.dataset.origHtml = consentLabel.innerHTML;
      consentLabel.innerHTML = lang === 'en'
        ? 'I consent to the processing of this form data in accordance with the <a href="privasi.html" style="color:var(--brand-wisteria-700);text-decoration:underline;">Privacy Policy</a>.'
        : consentLabel.dataset.origHtml;
    }

    var contactMailP = document.querySelector('.footer-col p a[href^="mailto:"]');
    if (contactMailP && contactMailP.parentElement) {
      var pMail = contactMailP.parentElement;
      if (!pMail.dataset.origHtml) pMail.dataset.origHtml = pMail.innerHTML;
      pMail.innerHTML = lang === 'en'
        ? 'Email: <a href="mailto:halo@elora.id" style="color:var(--brand-wisteria-700);text-decoration:underline;">halo@elora.id</a>'
        : pMail.dataset.origHtml;
    }

    var privacyMail = document.querySelector('main p a[href^="mailto:"]');
    if (privacyMail && privacyMail.parentElement) {
      var pPriv = privacyMail.parentElement;
      if (!pPriv.dataset.origHtml) pPriv.dataset.origHtml = pPriv.innerHTML;
      pPriv.innerHTML = lang === 'en'
        ? 'Questions about this policy can be sent to <a href="mailto:halo@elora.id" style="color:var(--brand-wisteria-700);text-decoration:underline;">halo@elora.id</a>.'
        : pPriv.dataset.origHtml;
    }

    var lastUpd = document.querySelector('header.section-head p.t-body.text-muted');
    if (lastUpd && lastUpd.querySelector('[data-needs-verification]')) {
      if (!lastUpd.dataset.origHtml) lastUpd.dataset.origHtml = lastUpd.innerHTML;
      lastUpd.innerHTML = lang === 'en'
        ? 'Last updated: <span data-needs-verification>add date</span>'
        : lastUpd.dataset.origHtml;
    }

    document.dispatchEvent(new CustomEvent('elora:langchange', { detail: { lang: lang } }));

    if (!silent && typeof window.eloraToast === 'function') {
      window.eloraToast(
        lang === 'en' ? 'Language switched to English.' : 'Bahasa diubah ke Bahasa Indonesia.',
        'ok'
      );
    }
  }

  function initLangSwitch() {
    var saved = 'id';
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'en' || stored === 'id') saved = stored;
    } catch (e) {}

    document.querySelectorAll('.lang-switch__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-lang');
        if (target && target !== window.eloraLang) {
          applyLanguage(target, false);
        }
      });
    });

    applyLanguage(saved, true);
  }

  window.eloraSetLang = applyLanguage;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLangSwitch);
  } else {
    initLangSwitch();
  }
})();
