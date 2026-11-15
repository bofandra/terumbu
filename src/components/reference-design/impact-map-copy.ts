import { T, type L } from './bilingual';

export const seo: L<{ title: string; description: string }> = {
  id: {
    title: 'Peta Dampak Konservasi Pesisir Indonesia | Terumbu.eco',
    description: 'Lihat lokasi konservasi pesisir Indonesia, baca catatan dari lapangan, dan cek status verifikasi restorasi mangrove, terumbu karang, serta bersih pantai bersama Terumbu.eco.',
  },
  en: {
    title: 'Coastal Conservation Impact Map in Indonesia | Terumbu.eco',
    description: 'Explore coastal conservation sites in Indonesia, read field notes, and check the verification status of mangrove, coral, and beach cleanup work with Terumbu.eco.',
  },
};

export const hero = {
  title: T('Lihat langsung dampak konservasi di pesisir Indonesia', 'Trace conservation impact along Indonesia’s coast'),
  copy: T(
    'Dari bersih pantai di Komodo sampai persemaian mangrove di Bali Utara. Lihat di mana kegiatannya, baca catatan dari lapangan, dan cek sendiri mana yang sudah terverifikasi.',
    'From beach cleanups in Komodo to mangrove nurseries in North Bali: see where the work happens, read the field notes, and check the verification status yourself.',
  ),
  cta1: T('Jelajahi peta', 'Explore the map'),
  cta2: T('Dukung kampanye', 'Support a campaign'),
  trust: [
    T('Posisi di peta sengaja diperkirakan', 'Public locations are approximate'),
    T('Setiap catatan bisa dilacak sumbernya', 'Field notes can be traced back'),
    T('Data dari catatan proyek yang sudah dipublikasikan', 'Data comes from published project records'),
  ],
  photo: '/terumbu/reference/impact/mangrove-conservation-2026.jpg',
  photoAlt: T('Peserta berjalan di area konservasi mangrove bersama pemandu lokal', 'Participants walking through a mangrove conservation area with a local guide'),
  capTitle: T('Dari lapangan, langsung ke layarmu', 'From the field to your screen'),
  capBody: T('Tiap pin di peta terhubung ke catatan kegiatan yang bisa kamu buka kapan saja.', 'Every pin on the map links to an activity record you can open again.'),
};

/** Statistik rail. Hanya angka yang sudah ada di halaman live; jangan tambah angka tanpa sumber terverifikasi. */
export const stats = {
  aria: T('Ringkasan peta dampak', 'Impact map summary'),
  items: [
    { label: T('lokasi konservasi di peta', 'public conservation sites') },
    { label: T('lokasi yang buktinya sudah terverifikasi', 'sites with verified evidence') },
    { label: T('lokasi yang catatannya masih ditinjau', 'site with a record in review') },
      ],
  note: T(
    'Angka diambil dari catatan proyek yang sudah dipublikasikan. Yang masih ditinjau tidak kami hitung sebagai terverifikasi.',
    'Figures follow published project records. Anything still awaiting review is not counted as verified.',
  ),
};

export const explorer = {
  title: T('Cari proyek sesuai jenis kegiatan dan status buktinya', 'Find projects by activity type and evidence status'),
  copy: T(
    'Klik pin atau pilih dari daftar untuk melihat detailnya. Posisi di peta sengaja kami perkirakan supaya kawasan yang sensitif tetap aman.',
    'Pick a pin or a site in the list to open its details. Map positions are intentionally approximate to protect sensitive areas.',
  ),
  filters: T('Filter peta', 'Map filters'),
  filtersSub: T('Pilih yang mau ditampilkan', 'Narrow down the sites shown'),
  type: T('Jenis kegiatan', 'Activity type'),
  status: T('Status bukti', 'Evidence status'),
  list: T('Daftar lokasi', 'Site list'),
  empty: T('Belum ada lokasi yang cocok. Coba ganti filternya.', 'No sites match these filters yet. Try changing them.'),
  noMap: T('Petanya belum bisa dimuat. Kamu tetap bisa melihat detail proyek lewat daftar lokasi.', 'The map could not load. Use the site list to see each project’s details.'),
  mapLabel: T('Peta lokasi konservasi pesisir Indonesia', 'Map of coastal conservation sites in Indonesia'),
  legendOk: T('Catatan terverifikasi', 'Verified record'),
  legendReview: T('Catatan masih ditinjau', 'Record in review'),
  all: T('Semua', 'All'),
  types: { cleanup: T('Bersih pantai', 'Beach cleanup'), mangrove: T('Mangrove', 'Mangrove'), coral: T('Terumbu karang', 'Coral') },
  statuses: { verified: T('Terverifikasi', 'Verified'), review: T('Masih ditinjau', 'Needs review') },
  sitesCount: (n: number): L => ({ id: `${n} lokasi`, en: `${n} ${n === 1 ? 'site' : 'sites'}` }),
  milestone: T('Progres milestone', 'Milestone progress'),
  level: T('Level verifikasi proyek', 'Project verification level'),
  records: T('Catatan aktivitas', 'Activity records'),
  recVerified: T('1 terverifikasi', '1 verified'),
  recReview: T('1 masih ditinjau', '1 in review'),
  latest: T('Aktivitas terbaru', 'Latest activity'),
  survey: T('Survei terakhir', 'Latest survey'),
  openSource: T('Buka catatan sumber', 'Open source record'),
  viewProject: T('Lihat proyek', 'View project'),
  support: T('Dukung proyek ini', 'Support this project'),
  progress: T('progres', 'progress'),
};

export const notes = {
  title: T('Catatan dari lapangan', 'Field notes you can trace'),
  copy: T('Setiap catatan memuat satu angka atau temuan dari lapangan, lengkap dengan status verifikasinya.', 'Each note links field activity to one number or finding, together with its verification status.'),
  open: T('Buka catatan sumber ↗', 'Open source record ↗'),

};

export const read = {
  title: T('Baca dampaknya lewat konteks, bukan cuma angka', 'How to read impact calmly, beyond the numbers'),
  copy: T('Angka besar itu gampang dibuat. Makanya di tiap lokasi kami tunjukkan juga status bukti, waktu survei, dan catatan kegiatannya.', 'Big numbers are easy to produce. So each site also shows its evidence status, survey timing, and activity notes.'),
  items: [
    { icon: 'pin', title: T('Mulai dari tempatnya', 'Start with the place'), body: T('Pilih lokasi sesuai jenis kegiatannya: bersih pantai, mangrove, atau terumbu karang.', 'Find sites by activity: beach cleanup, mangrove, or coral.') },
    { icon: 'shield', title: T('Cek status buktinya', 'Check the evidence status'), body: T('Lihat mana catatan yang sudah terverifikasi dan mana yang masih ditinjau.', 'Tell verified records apart from those still awaiting review.') },
    { icon: 'book', title: T('Buka catatan sumbernya', 'Open the source record'), body: T('Setiap catatan terhubung ke halaman proyeknya, jadi kamu bisa cek sendiri asalnya.', 'Each record links to its project page, so you can trace where it came from.') },
    { icon: 'heart', title: T('Pilih langkah berikutnya', 'Choose your next step'), body: T('Dukung kampanye, ikut ekspedisi, atau belajar dulu lewat Terumbu Academy.', 'Support a campaign, join an expedition, or start with Terumbu Academy.') },
  ],
};

export const levels = {
  title: T('Dua istilah yang sering tertukar', 'Two things people often mix up'),
  levelTitle: T('Level verifikasi proyek', 'Project verification level'),
  levelBody: T('Menunjukkan jenis pemeriksaan yang sudah dilewati sebuah proyek. Di peta ini ada tiga level:', 'Shows the type of check a project has passed. On this map you will see three levels:'),
  levelList: ['Basic verified', 'Document verified', 'Field verified'],
  recordTitle: T('Status catatan aktivitas', 'Activity record status'),
  recordBody: T(
    'Menunjukkan apakah satu catatan kegiatan di lapangan sudah terverifikasi atau masih ditinjau. Proyek bisa saja berlevel tinggi, tapi catatan terbarunya masih menunggu peninjauan.',
    'Shows whether one field activity record is verified or still in review. A project can have a high verification level while its latest record still awaits review.',
  ),
};

export const faq = {
  title: T('Pertanyaan yang sering muncul soal peta dampak', 'Common questions about the impact map'),
  copy: T('Belum nemu jawabannya? Tanya saja ke tim Terumbu, kami bantu jelaskan.', 'Can’t find your answer? Ask the Terumbu team and we will help.'),
  items: [
    { q: T('Seberapa akurat lokasi di peta?', 'How accurate are the locations on the map?'), a: T('Posisi di peta sengaja kami perkirakan. Koordinat persisnya tidak dibuka supaya kawasan ekologis yang sensitif tetap terlindungi.', 'Public locations are intentionally approximate. We do not share precise coordinates for sensitive ecological areas.') },
    { q: T('Apa bedanya level verifikasi proyek dengan status catatan aktivitas?', 'What is the difference between project verification level and activity record status?'), a: T('Level verifikasi proyek menunjukkan jenis pemeriksaan yang sudah dilewati proyek. Status catatan aktivitas menunjukkan apakah satu catatan lapangan sudah terverifikasi atau masih ditinjau.', 'The project verification level shows the type of check a project has passed. The activity record status shows whether a single field record is verified or still in review.') },
    { q: T('Kenapa ada lokasi yang statusnya masih ditinjau?', 'Why is a site still marked as in review?'), a: T('Kegiatannya sudah tercatat, tapi bukti lapangannya belum selesai kami tinjau. Tetap kami tampilkan supaya kamu tahu mana yang sudah terverifikasi dan mana yang belum.', 'The activity there is recorded, but its field evidence has not finished review. We still show it so you can see what is verified and what is not.') },
    { q: T('Seberapa sering data diperbarui?', 'How often is the data updated?'), a: T('Peta mengikuti catatan proyek yang sudah dipublikasikan. Kalau ada, tanggal survei atau kegiatan terbaru tampil di detail lokasi.', 'The map follows published project records. The latest survey or activity date appears in each site’s details when available.') },
    { q: T('Bagaimana cara ikut membantu?', 'How can I take part?'), a: T('Kamu bisa mendukung kampanye, ikut ekspedisi konservasi, atau mulai belajar lewat Terumbu Academy.', 'You can support a campaign, join a conservation expedition, or learn through Terumbu Academy.') },
  ],
};

export const cta = {
  title: T('Mulai dari satu lokasi, lanjut jadi kontribusi yang lebih panjang', 'One site can be the start of a longer contribution'),
  copy: T('Pilih proyek yang paling dekat dengan minatmu, lalu ikuti kabar lapangannya.', 'Pick the project closest to your interests, then follow its field updates.'),
  b1: T('Lihat proyek yang bisa didukung', 'See projects to support'),
  b2: T('Cari ekspedisi', 'Find an expedition'),
};
