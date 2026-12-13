-- Import the December editorial pack once. Operational records stay authoritative.
CREATE TABLE IF NOT EXISTS "website_content" (
 "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 "page" varchar(80) NOT NULL,
 "revision" integer NOT NULL,
 "published" boolean NOT NULL DEFAULT false,
 "content" jsonb NOT NULL,
 "author_id" uuid REFERENCES "users"("id") ON DELETE SET NULL,
 "created_at" timestamptz NOT NULL DEFAULT now(),
 UNIQUE ("page","revision")
);
--> statement-breakpoint
INSERT INTO website_content (page,revision,published,content) VALUES ('Homepage',1,true,$copy${
 "skip": {
  "id": "Lewati ke konten utama",
  "en": "Skip to main content"
 },
 "nav1": {
  "id": "Ekspedisi Konservasi",
  "en": "Conservation Expeditions"
 },
 "nav2": {
  "id": "Dukung Kampanye",
  "en": "Support a Campaign"
 },
 "nav3": {
  "id": "Jejak Dampak",
  "en": "Impact Map"
 },
 "nav4": {
  "id": "Terumbu Academy",
  "en": "Terumbu Academy"
 },
 "login": {
  "id": "Masuk",
  "en": "Log in"
 },
 "join": {
  "id": "Gabung",
  "en": "Join"
 },
 "h1a": {
  "id": "Jelajahi alamnya.",
  "en": "Explore nature."
 },
 "h1b": {
  "id": "Ikut jaga tempatnya.",
  "en": "Help protect it."
 },
 "sub": {
  "id": "Ikuti perjalanan konservasi bersama masyarakat lokal, belajar dari ekosistem yang kamu kunjungi, dan terlibat dalam aksi nyata.",
  "en": "Join conservation trips with local communities, learn from the ecosystems you visit, and take part in real action."
 },
 "lblDst": {
  "id": "Mau menjelajah ke mana?",
  "en": "Where do you want to go?"
 },
 "optAnyDst": {
  "id": "Semua destinasi",
  "en": "All destinations"
 },
 "lblDep": {
  "id": "Keberangkatan",
  "en": "Departure"
 },
 "lblRet": {
  "id": "Kepulangan",
  "en": "Return"
 },
 "lblPax": {
  "id": "Jumlah peserta",
  "en": "Number of participants"
 },
 "lblAct": {
  "id": "Aktivitas yang ingin kamu coba",
  "en": "Activity you want to try"
 },
 "optAnyAct": {
  "id": "Semua aktivitas",
  "en": "All activities"
 },
 "optCoral": {
  "id": "Restorasi karang",
  "en": "Coral restoration"
 },
 "optMangrove": {
  "id": "Penanaman mangrove",
  "en": "Mangrove planting"
 },
 "optWild": {
  "id": "Pemantauan satwa",
  "en": "Wildlife monitoring"
 },
 "search": {
  "id": "Cari ekspedisi",
  "en": "Search expeditions"
 },
 "more": {
  "id": "Filter lainnya",
  "en": "More filters"
 },
 "notsure": {
  "id": "Belum tahu mau ke mana?",
  "en": "Not sure where to go yet?"
 },
 "seeAll0": {
  "id": "Lihat semua ekspedisi",
  "en": "See all expeditions"
 },
 "s1": {
  "id": "Ocean Heroes",
  "en": "Ocean Heroes"
 },
 "s2": {
  "id": "Terkumpul untuk konservasi",
  "en": "Raised for conservation"
 },
 "s3": {
  "id": "Kampanye aktif",
  "en": "Active campaigns"
 },
 "s4": {
  "id": "Ekspedisi tersedia",
  "en": "Expeditions available"
 },
 "sNote": {
  "id": "Angka karang dan mangrove ditampilkan setelah data lapangan terverifikasi.",
  "en": "Coral and mangrove numbers appear once field data is verified."
 },
 "exH1": {
  "id": "Lebih dari sekadar",
  "en": "More than just"
 },
 "exH2": {
  "id": "menjelajah.",
  "en": "exploring."
 },
 "exP": {
  "id": "Jelajahi keindahan alam sambil ikut upaya konservasi bersama komunitas lokal. Setiap ekspedisi dirancang dengan perencanaan yang jelas dan dampak yang bisa ditelusuri.",
  "en": "Explore beautiful places while taking part in conservation with local communities. Every expedition is planned clearly, with impact you can trace."
 },
 "seeAllEx": {
  "id": "Lihat semua ekspedisi",
  "en": "See all expeditions"
 },
 "ex1chip": {
  "id": "Restorasi karang",
  "en": "Coral restoration"
 },
 "ex1d": {
  "id": "Tanam fragmen karang, ikut pemantauan terumbu, dan belajar langsung dari tim lapangan lokal.",
  "en": "Plant coral fragments, join reef monitoring, and learn directly from local field teams."
 },
 "ex1dur": {
  "id": "4 hari / 3 malam",
  "en": "4 days / 3 nights"
 },
 "incL": {
  "id": "Sudah termasuk:",
  "en": "Included:"
 },
 "seeDet": {
  "id": "Lihat detail",
  "en": "View details"
 },
 "ex2chip": {
  "id": "Pemantauan terumbu",
  "en": "Reef monitoring"
 },
 "ex2d": {
  "id": "Latihan dasar survei terumbu, dokumentasi lokasi restorasi, dan dukung pemandu komunitas.",
  "en": "Practice reef survey basics, document restoration sites, and support community guides."
 },
 "ex2dur": {
  "id": "3 hari / 2 malam",
  "en": "3 days / 2 nights"
 },
 "cH1": {
  "id": "Dukung aksi nyata.",
  "en": "Support real action."
 },
 "cH2": {
  "id": "Ikuti setiap perkembangannya.",
  "en": "Follow every update."
 },
 "cP": {
  "id": "Dukung proyek konservasi hari ini, lalu pantau bukti kemajuannya selama pekerjaan berjalan.",
  "en": "Support a conservation project today, then follow the proof of progress while the work happens."
 },
 "seeAllC": {
  "id": "Lihat semua kampanye",
  "en": "See all campaigns"
 },
 "c1chip": {
  "id": "Restorasi karang",
  "en": "Coral restoration"
 },
 "c1d": {
  "id": "Bantu tim konservasi lokal menanam dan memantau 10.000 fragmen karang di zona terumbu yang rusak.",
  "en": "Help local conservation teams plant and monitor 10,000 coral fragments across damaged reef zones."
 },
 "raised": {
  "id": "terkumpul",
  "en": "raised"
 },
 "support": {
  "id": "Dukung proyek",
  "en": "Support project"
 },
 "c2chip": {
  "id": "Restorasi mangrove",
  "en": "Mangrove restoration"
 },
 "c2d": {
  "id": "Danai pembibitan komunitas, hari tanam di pesisir, dan pemantauan tingkat hidup agar garis pantai lebih kuat.",
  "en": "Fund community nurseries, coastal planting days, and survival monitoring for a stronger shoreline."
 },
 "c3chip": {
  "id": "Bersih pantai",
  "en": "Coastal cleanup"
 },
 "c3d": {
  "id": "Dukung perahu pembersih, pemilahan sampah, dan program edukasi sekolah di sekitar komunitas pulau.",
  "en": "Support cleanup boats, waste sorting, and school education programs around island communities."
 },
 "gcH": {
  "id": "Dokumentasi dari kampanye yang berjalan",
  "en": "Documentation from running campaigns"
 },
 "gcP": {
  "id": "Foto dari lapangan: penanaman, pemantauan, dan aksi bersih pantai yang kamu dukung lewat kampanye Terumbu.",
  "en": "Photos from the field: planting, monitoring, and beach cleanups you support through Terumbu campaigns."
 },
 "gcLink": {
  "id": "Lihat dokumentasi lengkap",
  "en": "See full documentation"
 },
 "fAll": {
  "id": "Semua",
  "en": "All"
 },
 "fCoral": {
  "id": "Karang",
  "en": "Coral"
 },
 "fMangrove": {
  "id": "Mangrove",
  "en": "Mangrove"
 },
 "fClean": {
  "id": "Bersih pantai",
  "en": "Beach cleanup"
 },
 "gi_all": {
  "id": "Semua dokumentasi dari tiga kampanye yang sedang berjalan. Pilih kategori untuk melihat lebih dekat.",
  "en": "All documentation from the three running campaigns. Pick a category to look closer."
 },
 "gi_karang": {
  "id": "Restorasi karang. Tim lokal menanam fragmen karang dan menyelam rutin untuk memantau pertumbuhannya.",
  "en": "Coral restoration. Local teams plant coral fragments and dive regularly to monitor their growth."
 },
 "gi_karangL": {
  "id": "Dukung Restore Raja Ampat Reefs",
  "en": "Support Restore Raja Ampat Reefs"
 },
 "gi_mangrove": {
  "id": "Restorasi mangrove. Dari bibit di pembibitan komunitas sampai ditanam di pesisir saat air surut.",
  "en": "Mangrove restoration. From seedlings in community nurseries to planting on the shore at low tide."
 },
 "gi_mangroveL": {
  "id": "Dukung Mangrove Shield for North Bali",
  "en": "Support Mangrove Shield for North Bali"
 },
 "gi_bersih": {
  "id": "Bersih pantai. Relawan dan warga mengangkut sampah dari garis pantai dan memilahnya bersama.",
  "en": "Beach cleanup. Volunteers and residents haul trash off the shoreline and sort it together."
 },
 "gi_bersihL": {
  "id": "Dukung Cleanup Komodo Coastline",
  "en": "Support Cleanup Komodo Coastline"
 },
 "gc1": {
  "id": "Penanaman mangrove saat air surut",
  "en": "Mangrove planting at low tide"
 },
 "gc2": {
  "id": "Penyelam memantau terumbu",
  "en": "A diver monitoring the reef"
 },
 "gc3": {
  "id": "Pembersihan pesisir",
  "en": "Coastal cleanup"
 },
 "gc4": {
  "id": "Karang yang sudah direstorasi",
  "en": "Restored coral"
 },
 "gc5": {
  "id": "Relawan setelah aksi bersih pantai",
  "en": "Volunteers after a beach cleanup"
 },
 "gc6": {
  "id": "Bibit mangrove muda",
  "en": "A young mangrove seedling"
 },
 "gc7": {
  "id": "Terumbu karang perairan dangkal",
  "en": "Shallow coral reef"
 },
 "hwH": {
  "id": "Dari niat baik menjadi dampak nyata",
  "en": "From good intentions to real impact"
 },
 "st1h": {
  "id": "Dukung proyek terverifikasi",
  "en": "Back a verified project"
 },
 "st1p": {
  "id": "Pilih kampanye dengan mitra yang sudah diperiksa, aktivitas lapangan yang jelas, dan target yang transparan.",
  "en": "Pick campaigns with vetted partners, clear field activities, and transparent targets."
 },
 "st2h": {
  "id": "Ambil bagian di lapangan",
  "en": "Take part in the field"
 },
 "st2p": {
  "id": "Ikuti ekspedisi yang menghubungkan perjalananmu dengan aktivitas restorasi dan kontribusi nyata bagi ekosistem.",
  "en": "Join expeditions that connect your trip with restoration work and real contributions to the ecosystem."
 },
 "st3h": {
  "id": "Belajar dari proyek nyata",
  "en": "Learn from real projects"
 },
 "st3p": {
  "id": "Tambah pengetahuan dan keterampilan konservasi lewat Academy, dengan materi yang terhubung ke praktik di lapangan.",
  "en": "Build conservation knowledge and skills through the Academy, with lessons tied to field practice."
 },
 "st4h": {
  "id": "Lacak kontribusimu",
  "en": "Track your contribution"
 },
 "st4p": {
  "id": "Satukan riwayat dukungan, pembelajaran, aktivitas lapangan, dan sertifikat dalam Impact Passport.",
  "en": "Bring your support history, learning, field activity, and certificates together in your Impact Passport."
 },
 "sbH1": {
  "id": "Setiap perjalanan",
  "en": "Every journey"
 },
 "sbH2": {
  "id": "meninggalkan cerita",
  "en": "leaves a story"
 },
 "sbP": {
  "id": "Dari perahu pagi hari sampai senja di pesisir, ini momen-momen yang dibagikan peserta dan tim Terumbu di lapangan.",
  "en": "From the morning boat ride to sunset on the coast, these are moments shared by participants and the Terumbu team in the field."
 },
 "sbCta": {
  "id": "Ikut ekspedisi berikutnya",
  "en": "Join the next expedition"
 },
 "sb1": {
  "id": "Relawan di pantai",
  "en": "Beach volunteers"
 },
 "sb2": {
  "id": "Desa pesisir",
  "en": "Coastal village"
 },
 "sb3": {
  "id": "Penanaman mangrove",
  "en": "Mangrove planting"
 },
 "sb4": {
  "id": "Siluet tangan menangkap matahari terbenam di pantai",
  "en": "Sunset on the coast"
 },
 "tsH1": {
  "id": "Kata mereka yang",
  "en": "In the words of those who"
 },
 "tsH2": {
  "id": "sudah ikut",
  "en": "have joined"
 },
 "tsP": {
  "id": "Cerita singkat dari peserta dan orang tua yang pernah terlibat langsung di lapangan bersama Terumbu.",
  "en": "Short stories from participants and parents who took part in the field with Terumbu."
 },
 "gkH": {
  "id": "Galeri kegiatan Terumbu",
  "en": "Terumbu activity gallery"
 },
 "gkP": {
  "id": "Belajar, menanam, menyelam, dan berkumpul bersama komunitas pesisir. Pilih foto di bawah atau ketuk gambar untuk memperbesar.",
  "en": "Learning, planting, diving, and gathering with coastal communities. Pick a photo below or tap the image to enlarge it."
 },
 "gk1": {
  "id": "Bibit mangrove",
  "en": "Mangrove seedlings"
 },
 "gk2": {
  "id": "Merawat mangrove",
  "en": "Caring for mangroves"
 },
 "gk3": {
  "id": "Snorkeling mengenal terumbu",
  "en": "Snorkeling to get to know the reef"
 },
 "gk4": {
  "id": "Senja di tepi pantai",
  "en": "Sunset by the beach"
 },
 "gk5": {
  "id": "Mengamati mangrove dari dekat",
  "en": "Looking closely at the mangroves"
 },
 "gk6": {
  "id": "Dokumentasi bawah air",
  "en": "Underwater photography"
 },
 "ctH1": {
  "id": "Ada ide baik yang ingin kamu wujudkan",
  "en": "Have a good idea you want to make happen"
 },
 "ctH2": {
  "id": "bersama?",
  "en": "together?"
 },
 "ctP": {
  "id": "Baik itu proyek konservasi, ekspedisi, maupun bentuk kolaborasi lainnya, ceritakan rencanamu. Tim Terumbu siap membantu.",
  "en": "Whether it is a conservation project, an expedition, or another kind of collaboration, tell us your plan. The Terumbu team is ready to help."
 },
 "ctCta": {
  "id": "Bicara dengan tim Terumbu",
  "en": "Talk to the Terumbu team"
 },
 "fDesc": {
  "id": "Pendanaan konservasi, pengalaman lapangan, pembelajaran, dan hasil dampak yang terverifikasi untuk ekosistem pesisir Indonesia.",
  "en": "Conservation funding, field experience, learning, and verified impact for Indonesia’s coastal ecosystems."
 },
 "fCol1": {
  "id": "Platform",
  "en": "Platform"
 },
 "fCol2": {
  "id": "Tentang Kami",
  "en": "About Us"
 },
 "f1": {
  "id": "Gabung Terumbu",
  "en": "Join Terumbu"
 },
 "f2": {
  "id": "Bisnis & Korporasi",
  "en": "Business & Corporate"
 },
 "f3": {
  "id": "Mitra Kami",
  "en": "Our Partners"
 },
 "f4": {
  "id": "Kebijakan Privasi & Transparansi",
  "en": "Privacy & Transparency Policy"
 },
 "heroalt": {
  "id": "Penyelam mengintip dari balik terumbu karang merah dan ungu di perairan Indonesia",
  "en": "A diver peeks out from behind red and purple coral reefs in Indonesian waters"
 },
 "ex1alt": {
  "id": "Penyelam berenang di atas terumbu karang Raja Ampat",
  "en": "A diver swimming over a coral reef in Raja Ampat"
 },
 "ex2alt": {
  "id": "Peserta snorkeling di terumbu karang dengan ikan sersan mayor",
  "en": "Participants snorkeling over a coral reef with sergeant major fish"
 },
 "c1alt": {
  "id": "Terumbu karang berwarna dengan sinar matahari menembus air",
  "en": "Colorful coral reef with sunlight shining through the water"
 },
 "c2alt": {
  "id": "Dua orang menanam mangrove di pantai saat air surut",
  "en": "Two people planting mangroves on a beach at low tide"
 },
 "c3alt": {
  "id": "Relawan membawa kantong sampah di dermaga pantai",
  "en": "A volunteer carrying a bag of trash along a beach pier"
 },
 "st1a": {
  "id": "Karang yang sudah direstorasi di dasar laut",
  "en": "Restored coral on the seabed"
 },
 "st2a": {
  "id": "Pemantauan terumbu",
  "en": "Reef monitoring"
 },
 "st3a": {
  "id": "Penyelam di terumbu",
  "en": "Diver on a reef"
 },
 "st4a": {
  "id": "Penyelam di dinding terumbu karang",
  "en": "A diver along a coral reef wall"
 },
 "phPax": {
  "id": "1–12",
  "en": "1–12"
 },
 "prevA": {
  "id": "Sebelumnya",
  "en": "Previous"
 },
 "nextA": {
  "id": "Berikutnya",
  "en": "Next"
 },
 "exA": {
  "id": "Ekspedisi",
  "en": "Expeditions"
 },
 "cA": {
  "id": "Kampanye",
  "en": "Campaigns"
 },
 "gcFilter": {
  "id": "Filter galeri campaign",
  "en": "Campaign gallery filter"
 },
 "tsA": {
  "id": "Testimoni",
  "en": "Testimonials"
 },
 "gkA": {
  "id": "Galeri kegiatan",
  "en": "Activity gallery"
 },
 "gkZoom": {
  "id": "Perbesar foto",
  "en": "Enlarge photo"
 },
 "lbClose": {
  "id": "Tutup",
  "en": "Close"
 },
 "seoTitle": {
  "id": "Ekspedisi Konservasi Pesisir Indonesia | Terumbu.world",
  "en": "Conservation Expeditions in Indonesia"
 },
 "seoDescription": {
  "id": "Ikuti ekspedisi konservasi, dukung proyek konservasi pesisir, dan pantau bukti dampak nyata bagi ekosistem Indonesia bersama Terumbu.world.",
  "en": "Join coastal expeditions, support conservation campaigns and follow verified field activities across Indonesia."
 },
 "media_heroalt": {
  "id": "/terumbu/20261207/hero.jpg",
  "en": "/terumbu/20261207/hero.jpg"
 },
 "media_ex1alt": {
  "id": "/terumbu/20261207/exp-rajaampat.jpg",
  "en": "/terumbu/20261207/exp-rajaampat.jpg"
 },
 "media_ex2alt": {
  "id": "/terumbu/20261207/snorkel.jpg",
  "en": "/terumbu/20261207/snorkel.jpg"
 },
 "media_c1alt": {
  "id": "/terumbu/20261207/camp-reef.jpg",
  "en": "/terumbu/20261207/camp-reef.jpg"
 },
 "media_c2alt": {
  "id": "/terumbu/20261207/camp-mangrove.jpg",
  "en": "/terumbu/20261207/camp-mangrove.jpg"
 },
 "media_c3alt": {
  "id": "/terumbu/20261207/camp-cleanup.jpg",
  "en": "/terumbu/20261207/camp-cleanup.jpg"
 },
 "media_gc1": {
  "id": "/terumbu/20261207/gal-planting.jpg",
  "en": "/terumbu/20261207/gal-planting.jpg"
 },
 "media_gc2": {
  "id": "/terumbu/20261207/gal-diver.jpg",
  "en": "/terumbu/20261207/gal-diver.jpg"
 },
 "media_gc3": {
  "id": "/terumbu/20261207/gal-cleanup.jpg",
  "en": "/terumbu/20261207/gal-cleanup.jpg"
 },
 "media_gc4": {
  "id": "/terumbu/20261207/gal-staghorn.jpg",
  "en": "/terumbu/20261207/gal-staghorn.jpg"
 },
 "media_gc5": {
  "id": "/terumbu/20261207/gal-volunteers.jpg",
  "en": "/terumbu/20261207/gal-volunteers.jpg"
 },
 "media_gc6": {
  "id": "/terumbu/20261207/gal-sprout.jpg",
  "en": "/terumbu/20261207/gal-sprout.jpg"
 },
 "media_gc7": {
  "id": "/terumbu/20261207/gal-reef.jpg",
  "en": "/terumbu/20261207/gal-reef.jpg"
 },
 "media_st1a": {
  "id": "/terumbu/20261207/step-1.jpg",
  "en": "/terumbu/20261207/step-1.jpg"
 },
 "media_st2a": {
  "id": "/terumbu/20261207/act-monitor.jpg",
  "en": "/terumbu/20261207/act-monitor.jpg"
 },
 "media_st3a": {
  "id": "/terumbu/20261207/gal-diver.jpg",
  "en": "/terumbu/20261207/gal-diver.jpg"
 },
 "media_st4a": {
  "id": "/terumbu/20261207/step-4.jpg",
  "en": "/terumbu/20261207/step-4.jpg"
 },
 "media_sb1": {
  "id": "/terumbu/20261207/gal-volunteers.jpg",
  "en": "/terumbu/20261207/gal-volunteers.jpg"
 },
 "media_sb2": {
  "id": "/terumbu/20261207/act-local.jpg",
  "en": "/terumbu/20261207/act-local.jpg"
 },
 "media_sb3": {
  "id": "/terumbu/20261207/mangrove.jpg",
  "en": "/terumbu/20261207/mangrove.jpg"
 },
 "media_sb4": {
  "id": "/terumbu/20261207/story-sunset-hands.jpg",
  "en": "/terumbu/20261207/story-sunset-hands.jpg"
 },
 "media_gk1": {
  "id": "/terumbu/20261207/gal-sprout.jpg",
  "en": "/terumbu/20261207/gal-sprout.jpg"
 },
 "media_gk2": {
  "id": "/terumbu/20261207/act-mangrove.jpg",
  "en": "/terumbu/20261207/act-mangrove.jpg"
 },
 "media_gk3": {
  "id": "/terumbu/20261207/act-snorkel.jpg",
  "en": "/terumbu/20261207/act-snorkel.jpg"
 },
 "media_gk4": {
  "id": "/terumbu/20261207/act-sunset.jpg",
  "en": "/terumbu/20261207/act-sunset.jpg"
 },
 "media_gk5": {
  "id": "/terumbu/20261207/act-mangrove.jpg",
  "en": "/terumbu/20261207/act-mangrove.jpg"
 },
 "media_gk6": {
  "id": "/terumbu/20261207/act-doc.jpg",
  "en": "/terumbu/20261207/act-doc.jpg"
 }
}$copy$::jsonb) ON CONFLICT (page,revision) DO NOTHING;
--> statement-breakpoint
INSERT INTO website_content (page,revision,published,content) VALUES ('Homepage',2,false,$copy${
 "skip": {
  "id": "Lewati ke konten utama",
  "en": "Skip to main content"
 },
 "nav1": {
  "id": "Ekspedisi Konservasi",
  "en": "Conservation Expeditions"
 },
 "nav2": {
  "id": "Dukung Kampanye",
  "en": "Support a Campaign"
 },
 "nav3": {
  "id": "Jejak Dampak",
  "en": "Impact Map"
 },
 "nav4": {
  "id": "Terumbu Academy",
  "en": "Terumbu Academy"
 },
 "login": {
  "id": "Masuk",
  "en": "Log in"
 },
 "join": {
  "id": "Gabung",
  "en": "Join"
 },
 "h1a": {
  "id": "Jelajahi alamnya.",
  "en": "Explore nature."
 },
 "h1b": {
  "id": "Ikut jaga tempatnya.",
  "en": "Help protect it."
 },
 "sub": {
  "id": "Ikuti perjalanan konservasi bersama masyarakat lokal, belajar dari ekosistem yang kamu kunjungi, dan terlibat dalam aksi nyata.",
  "en": "Join conservation trips with local communities, learn from the ecosystems you visit, and take part in real action."
 },
 "lblDst": {
  "id": "Mau menjelajah ke mana?",
  "en": "Where do you want to go?"
 },
 "optAnyDst": {
  "id": "Semua destinasi",
  "en": "All destinations"
 },
 "lblDep": {
  "id": "Keberangkatan",
  "en": "Departure"
 },
 "lblRet": {
  "id": "Kepulangan",
  "en": "Return"
 },
 "lblPax": {
  "id": "Jumlah peserta",
  "en": "Number of participants"
 },
 "lblAct": {
  "id": "Aktivitas yang ingin kamu coba",
  "en": "Activity you want to try"
 },
 "optAnyAct": {
  "id": "Semua aktivitas",
  "en": "All activities"
 },
 "optCoral": {
  "id": "Restorasi karang",
  "en": "Coral restoration"
 },
 "optMangrove": {
  "id": "Penanaman mangrove",
  "en": "Mangrove planting"
 },
 "optWild": {
  "id": "Pemantauan satwa",
  "en": "Wildlife monitoring"
 },
 "search": {
  "id": "Cari ekspedisi",
  "en": "Search expeditions"
 },
 "more": {
  "id": "Filter lainnya",
  "en": "More filters"
 },
 "notsure": {
  "id": "Belum tahu mau ke mana?",
  "en": "Not sure where to go yet?"
 },
 "seeAll0": {
  "id": "Lihat semua ekspedisi",
  "en": "See all expeditions"
 },
 "s1": {
  "id": "Ocean Heroes",
  "en": "Ocean Heroes"
 },
 "s2": {
  "id": "Terkumpul untuk konservasi",
  "en": "Raised for conservation"
 },
 "s3": {
  "id": "Kampanye aktif",
  "en": "Active campaigns"
 },
 "s4": {
  "id": "Ekspedisi tersedia",
  "en": "Expeditions available"
 },
 "sNote": {
  "id": "Angka karang dan mangrove ditampilkan setelah data lapangan terverifikasi.",
  "en": "Coral and mangrove numbers appear once field data is verified."
 },
 "exH1": {
  "id": "Lebih dari sekadar",
  "en": "More than just"
 },
 "exH2": {
  "id": "menjelajah.",
  "en": "exploring."
 },
 "exP": {
  "id": "Jelajahi keindahan alam sambil ikut upaya konservasi bersama komunitas lokal. Setiap ekspedisi dirancang dengan perencanaan yang jelas dan dampak yang bisa ditelusuri.",
  "en": "Explore beautiful places while taking part in conservation with local communities. Every expedition is planned clearly, with impact you can trace."
 },
 "seeAllEx": {
  "id": "Lihat semua ekspedisi",
  "en": "See all expeditions"
 },
 "ex1chip": {
  "id": "Restorasi karang",
  "en": "Coral restoration"
 },
 "ex1d": {
  "id": "Tanam fragmen karang, ikut pemantauan terumbu, dan belajar langsung dari tim lapangan lokal.",
  "en": "Plant coral fragments, join reef monitoring, and learn directly from local field teams."
 },
 "pax12": {
  "id": "Maks. 12 peserta",
  "en": "Up to 12 participants"
 },
 "ex1dur": {
  "id": "4 hari / 3 malam",
  "en": "4 days / 3 nights"
 },
 "incL": {
  "id": "Sudah termasuk:",
  "en": "Included:"
 },
 "inc1": {
  "id": "penginapan, makan, pemandu lokal, alat restorasi",
  "en": "accommodation, meals, local guide, restoration gear"
 },
 "seeDet": {
  "id": "Lihat detail",
  "en": "View details"
 },
 "ex2chip": {
  "id": "Pemantauan terumbu",
  "en": "Reef monitoring"
 },
 "ex2d": {
  "id": "Latihan dasar survei terumbu, dokumentasi lokasi restorasi, dan dukung pemandu komunitas.",
  "en": "Practice reef survey basics, document restoration sites, and support community guides."
 },
 "ex2dur": {
  "id": "3 hari / 2 malam",
  "en": "3 days / 2 nights"
 },
 "inc2": {
  "id": "penginapan, makan, pemandu komunitas, alat snorkel",
  "en": "accommodation, meals, community guide, snorkel gear"
 },
 "ex3chip": {
  "id": "Pulau dan terumbu",
  "en": "Islands and reefs"
 },
 "ex3loc": {
  "id": "Pulau Pramuka · Kepulauan Seribu",
  "en": "Pramuka Island · Thousand Islands"
 },
 "ex3t": {
  "id": "Ekspedisi belajar laut",
  "en": "Ocean learning expedition"
 },
 "ex3d": {
  "id": "Jalan di kampung, melihat mangrove, lalu mengenal terumbu di perairan dangkal bersama pemandu dan warga.",
  "en": "Walk through the village, see the mangroves, then get to know the reef in shallow water with guides and locals."
 },
 "ex3dur": {
  "id": "2 hari / 1 malam",
  "en": "2 days / 1 night"
 },
 "inc3": {
  "id": "penginapan, makan, pemandu, perahu antar-jemput",
  "en": "accommodation, meals, guide, boat transfers"
 },
 "ex4chip": {
  "id": "Mangrove dan pesisir",
  "en": "Mangroves and coast"
 },
 "ex4loc": {
  "id": "Lokasi pesisir · Indonesia",
  "en": "Coastal location · Indonesia"
 },
 "ex4t": {
  "id": "Sehari bersama penjaga mangrove",
  "en": "A day with the mangrove keepers"
 },
 "ex4d": {
  "id": "Masuk ke area mangrove, dengar cerita orang yang merawatnya, lalu ikut kegiatan yang sedang berjalan hari itu.",
  "en": "Step into the mangroves, hear from the people who look after them, then join the work happening that day."
 },
 "pax10": {
  "id": "Maks. 10 peserta",
  "en": "Up to 10 participants"
 },
 "ex4dur": {
  "id": "1 hari",
  "en": "1 day"
 },
 "inc4": {
  "id": "makan siang, pemandu, bibit mangrove, asuransi",
  "en": "lunch, guide, mangrove seedlings, insurance"
 },
 "cH1": {
  "id": "Dukung aksi nyata.",
  "en": "Support real action."
 },
 "cH2": {
  "id": "Ikuti setiap perkembangannya.",
  "en": "Follow every update."
 },
 "cP": {
  "id": "Dukung proyek konservasi hari ini, lalu pantau bukti kemajuannya selama pekerjaan berjalan.",
  "en": "Support a conservation project today, then follow the proof of progress while the work happens."
 },
 "seeAllC": {
  "id": "Lihat semua kampanye",
  "en": "See all campaigns"
 },
 "c1chip": {
  "id": "Restorasi karang",
  "en": "Coral restoration"
 },
 "c1d": {
  "id": "Bantu tim konservasi lokal menanam dan memantau 10.000 fragmen karang di zona terumbu yang rusak.",
  "en": "Help local conservation teams plant and monitor 10,000 coral fragments across damaged reef zones."
 },
 "c1prog": {
  "id": "3% dari target",
  "en": "3% of the  goal"
 },
 "raised": {
  "id": "terkumpul",
  "en": "raised"
 },
 "support": {
  "id": "Dukung proyek",
  "en": "Support project"
 },
 "c2chip": {
  "id": "Restorasi mangrove",
  "en": "Mangrove restoration"
 },
 "c2d": {
  "id": "Danai pembibitan komunitas, hari tanam di pesisir, dan pemantauan tingkat hidup agar garis pantai lebih kuat.",
  "en": "Fund community nurseries, coastal planting days, and survival monitoring for a stronger shoreline."
 },
 "c2prog": {
  "id": "1% dari target",
  "en": "1% of goal"
 },
 "c3chip": {
  "id": "Bersih pantai",
  "en": "Coastal cleanup"
 },
 "c3d": {
  "id": "Dukung perahu pembersih, pemilahan sampah, dan program edukasi sekolah di sekitar komunitas pulau.",
  "en": "Support cleanup boats, waste sorting, and school education programs around island communities."
 },
 "c3prog": {
  "id": "1% dari target",
  "en": "1% of goal"
 },
 "gcH": {
  "id": "Dokumentasi dari kampanye yang berjalan",
  "en": "Documentation from running campaigns"
 },
 "gcP": {
  "id": "Foto dari lapangan: penanaman, pemantauan, dan aksi bersih pantai yang kamu dukung lewat kampanye Terumbu.",
  "en": "Photos from the field: planting, monitoring, and beach cleanups you support through Terumbu campaigns."
 },
 "gcLink": {
  "id": "Lihat dokumentasi lengkap",
  "en": "See full documentation"
 },
 "fAll": {
  "id": "Semua",
  "en": "All"
 },
 "fCoral": {
  "id": "Karang",
  "en": "Coral"
 },
 "fMangrove": {
  "id": "Mangrove",
  "en": "Mangrove"
 },
 "fClean": {
  "id": "Bersih pantai",
  "en": "Beach cleanup"
 },
 "gi_all": {
  "id": "Semua dokumentasi dari tiga kampanye yang sedang berjalan. Pilih kategori untuk melihat lebih dekat.",
  "en": "All documentation from the three running campaigns. Pick a category to look closer."
 },
 "gi_karang": {
  "id": "Restorasi karang. Tim lokal menanam fragmen karang dan menyelam rutin untuk memantau pertumbuhannya.",
  "en": "Coral restoration. Local teams plant coral fragments and dive regularly to monitor their growth."
 },
 "gi_karangL": {
  "id": "Dukung Restore Raja Ampat Reefs",
  "en": "Support Restore Raja Ampat Reefs"
 },
 "gi_mangrove": {
  "id": "Restorasi mangrove. Dari bibit di pembibitan komunitas sampai ditanam di pesisir saat air surut.",
  "en": "Mangrove restoration. From seedlings in community nurseries to planting on the shore at low tide."
 },
 "gi_mangroveL": {
  "id": "Dukung Mangrove Shield for North Bali",
  "en": "Support Mangrove Shield for North Bali"
 },
 "gi_bersih": {
  "id": "Bersih pantai. Relawan dan warga mengangkut sampah dari garis pantai dan memilahnya bersama.",
  "en": "Beach cleanup. Volunteers and residents haul trash off the shoreline and sort it together."
 },
 "gi_bersihL": {
  "id": "Dukung Cleanup Komodo Coastline",
  "en": "Support Cleanup Komodo Coastline"
 },
 "gc1": {
  "id": "Penanaman mangrove saat air surut",
  "en": "Mangrove planting at low tide"
 },
 "gc2": {
  "id": "Penyelam memantau terumbu",
  "en": "A diver monitoring the reef"
 },
 "gc3": {
  "id": "Pembersihan pesisir",
  "en": "Coastal cleanup"
 },
 "gc4": {
  "id": "Karang yang sudah direstorasi",
  "en": "Restored coral"
 },
 "gc5": {
  "id": "Relawan setelah aksi bersih pantai",
  "en": "Volunteers after a beach cleanup"
 },
 "gc6": {
  "id": "Bibit mangrove muda",
  "en": "A young mangrove seedling"
 },
 "gc7": {
  "id": "Terumbu karang perairan dangkal",
  "en": "Shallow coral reef"
 },
 "hwH": {
  "id": "Dari niat baik menjadi dampak nyata",
  "en": "From good intentions to real impact"
 },
 "st1h": {
  "id": "Dukung proyek terverifikasi",
  "en": "Back a verified project"
 },
 "st1p": {
  "id": "Pilih kampanye dengan mitra yang sudah diperiksa, aktivitas lapangan yang jelas, dan target yang transparan.",
  "en": "Pick campaigns with vetted partners, clear field activities, and transparent targets."
 },
 "st2h": {
  "id": "Ambil bagian di lapangan",
  "en": "Take part in the field"
 },
 "st2p": {
  "id": "Ikuti ekspedisi yang menghubungkan perjalananmu dengan aktivitas restorasi dan kontribusi nyata bagi ekosistem.",
  "en": "Join expeditions that connect your trip with restoration work and real contributions to the ecosystem."
 },
 "st3h": {
  "id": "Belajar dari proyek nyata",
  "en": "Learn from real projects"
 },
 "st3p": {
  "id": "Tambah pengetahuan dan keterampilan konservasi lewat Academy, dengan materi yang terhubung ke praktik di lapangan.",
  "en": "Build conservation knowledge and skills through the Academy, with lessons tied to field practice."
 },
 "st4h": {
  "id": "Lacak kontribusimu",
  "en": "Track your contribution"
 },
 "st4p": {
  "id": "Satukan riwayat dukungan, pembelajaran, aktivitas lapangan, dan sertifikat dalam Impact Passport.",
  "en": "Bring your support history, learning, field activity, and certificates together in your Impact Passport."
 },
 "sbH1": {
  "id": "Setiap perjalanan",
  "en": "Every journey"
 },
 "sbH2": {
  "id": "meninggalkan cerita",
  "en": "leaves a story"
 },
 "sbP": {
  "id": "Dari perahu pagi hari sampai senja di pesisir, ini momen-momen yang dibagikan peserta dan tim Terumbu di lapangan.",
  "en": "From the morning boat ride to sunset on the coast, these are moments shared by participants and the Terumbu team in the field."
 },
 "sbCta": {
  "id": "Ikut ekspedisi berikutnya",
  "en": "Join the next expedition"
 },
 "sb1": {
  "id": "Tim dan peserta berfoto bersama di atas perahu",
  "en": "The team and participants posing together on a boat"
 },
 "sb2": {
  "id": "Peserta bersiap berangkat dengan perahu",
  "en": "Getting ready to set off by boat"
 },
 "sb3": {
  "id": "Kelompok peserta di hutan mangrove",
  "en": "Walking through the mangroves together"
 },
 "sb4": {
  "id": "Siluet tangan menangkap matahari terbenam di pantai",
  "en": "Sunset on the coast"
 },
 "tsH1": {
  "id": "Kata mereka yang",
  "en": "In the words of those who"
 },
 "tsH2": {
  "id": "sudah ikut",
  "en": "have joined"
 },
 "tsP": {
  "id": "Cerita singkat dari peserta dan orang tua yang pernah terlibat langsung di lapangan bersama Terumbu.",
  "en": "Short stories from participants and parents who took part in the field with Terumbu."
 },
 "ts1q": {
  "id": "Anak saya pulang dengan cerita yang lebih dari sekadar jalan-jalan. Ia jadi lebih berani bertanya tentang laut dan mulai memperhatikan hal-hal kecil yang sebelumnya sering dilewatkan.",
  "en": "My child came home with more than holiday stories. They became braver about asking questions about the sea and started noticing small things that used to go unseen."
 },
 "ts1n": {
  "id": "Orang tua peserta",
  "en": "Parent of a participant"
 },
 "ts1r": {
  "id": "Terumbu Youth",
  "en": "Terumbu Youth"
 },
 "ts2q": {
  "id": "Aku suka karena kami tidak cuma mendengar penjelasan. Kami melihat langsung, bekerja bersama teman, lalu memikirkan apa yang bisa dilakukan setelah pulang.",
  "en": "I liked that we did not just listen to explanations. We saw things first-hand, worked together with friends, and thought about what we could do after going home."
 },
 "ts2n": {
  "id": "Peserta program sekolah",
  "en": "School program participant"
 },
 "ts2r": {
  "id": "Terumbu Youth",
  "en": "Terumbu Youth"
 },
 "ts3q": {
  "id": "Awalnya aku ikut karena penasaran. Pulangnya malah kepikiran terus soal mangrove. Merawat satu bibit saja butuh sabar, dan warga di sana sudah melakukannya bertahun-tahun.",
  "en": "I joined out of curiosity. I came home still thinking about mangroves. Looking after a single seedling takes patience, and the people there have been doing it for years."
 },
 "ts3n": {
  "id": "Peserta ekspedisi",
  "en": "Expedition participant"
 },
 "ts3r": {
  "id": "Ekspedisi konservasi mangrove",
  "en": "Mangrove conservation expedition"
 },
 "gkH": {
  "id": "Galeri kegiatan Terumbu",
  "en": "Terumbu activity gallery"
 },
 "gkP": {
  "id": "Belajar, menanam, menyelam, dan berkumpul bersama komunitas pesisir. Pilih foto di bawah atau ketuk gambar untuk memperbesar.",
  "en": "Learning, planting, diving, and gathering with coastal communities. Pick a photo below or tap the image to enlarge it."
 },
 "gk1": {
  "id": "Belajar pembibitan mangrove bersama pemandu lokal",
  "en": "Learning mangrove nursery work with a local guide"
 },
 "gk2": {
  "id": "Menelusuri hutan mangrove",
  "en": "Walking through the mangrove forest"
 },
 "gk3": {
  "id": "Snorkeling mengenal terumbu",
  "en": "Snorkeling to get to know the reef"
 },
 "gk4": {
  "id": "Senja di tepi pantai",
  "en": "Sunset by the beach"
 },
 "gk5": {
  "id": "Mengamati mangrove dari dekat",
  "en": "Looking closely at the mangroves"
 },
 "gk6": {
  "id": "Sesi malam bersama pemandu",
  "en": "An evening session with the guide"
 },
 "ctH1": {
  "id": "Ada ide baik yang ingin kamu wujudkan",
  "en": "Have a good idea you want to make happen"
 },
 "ctH2": {
  "id": "bersama?",
  "en": "together?"
 },
 "ctP": {
  "id": "Baik itu proyek konservasi, ekspedisi, maupun bentuk kolaborasi lainnya, ceritakan rencanamu. Tim Terumbu siap membantu.",
  "en": "Whether it is a conservation project, an expedition, or another kind of collaboration, tell us your plan. The Terumbu team is ready to help."
 },
 "ctCta": {
  "id": "Bicara dengan tim Terumbu",
  "en": "Talk to the Terumbu team"
 },
 "fDesc": {
  "id": "Pendanaan konservasi, pengalaman lapangan, pembelajaran, dan hasil dampak yang terverifikasi untuk ekosistem pesisir Indonesia.",
  "en": "Conservation funding, field experience, learning, and verified impact for Indonesia’s coastal ecosystems."
 },
 "fCol1": {
  "id": "Platform",
  "en": "Platform"
 },
 "fCol2": {
  "id": "Tentang Kami",
  "en": "About Us"
 },
 "f1": {
  "id": "Gabung Terumbu",
  "en": "Join Terumbu"
 },
 "f2": {
  "id": "Bisnis & Korporasi",
  "en": "Business & Corporate"
 },
 "f3": {
  "id": "Mitra Kami",
  "en": "Our Partners"
 },
 "f4": {
  "id": "Kebijakan Privasi & Transparansi",
  "en": "Privacy & Transparency Policy"
 },
 "heroalt": {
  "id": "Penyelam mengintip dari balik terumbu karang merah dan ungu di perairan Indonesia",
  "en": "A diver peeks out from behind red and purple coral reefs in Indonesian waters"
 },
 "ex1alt": {
  "id": "Penyelam berenang di atas terumbu karang Raja Ampat",
  "en": "A diver swimming over a coral reef in Raja Ampat"
 },
 "ex2alt": {
  "id": "Peserta snorkeling di terumbu karang dengan ikan sersan mayor",
  "en": "Participants snorkeling over a coral reef with sergeant major fish"
 },
 "ex3alt": {
  "id": "Peserta duduk di perahu menuju Pulau Pramuka",
  "en": "Participants sitting on a boat heading to Pramuka Island"
 },
 "ex4alt": {
  "id": "Peserta berjalan di area konservasi mangrove",
  "en": "Participants walking through a mangrove conservation area"
 },
 "c1alt": {
  "id": "Terumbu karang berwarna dengan sinar matahari menembus air",
  "en": "Colorful coral reef with sunlight shining through the water"
 },
 "c2alt": {
  "id": "Dua orang menanam mangrove di pantai saat air surut",
  "en": "Two people planting mangroves on a beach at low tide"
 },
 "c3alt": {
  "id": "Relawan membawa kantong sampah di dermaga pantai",
  "en": "A volunteer carrying a bag of trash along a beach pier"
 },
 "st1a": {
  "id": "Karang yang sudah direstorasi di dasar laut",
  "en": "Restored coral on the seabed"
 },
 "st2a": {
  "id": "Peserta di atas perahu menuju lokasi kegiatan",
  "en": "Participants on a boat heading to the activity site"
 },
 "st3a": {
  "id": "Peserta belajar di pembibitan mangrove bersama pemandu",
  "en": "Participants learning at a mangrove nursery with a guide"
 },
 "st4a": {
  "id": "Penyelam di dinding terumbu karang",
  "en": "A diver along a coral reef wall"
 },
 "ts1a": {
  "id": "Potret orang tua peserta Terumbu Youth",
  "en": "Portrait of a Terumbu Youth participant’s parent"
 },
 "ts2a": {
  "id": "Potret peserta program sekolah Terumbu Youth",
  "en": "Portrait of a Terumbu Youth school program participant"
 },
 "ts3a": {
  "id": "Potret peserta ekspedisi konservasi mangrove",
  "en": "Portrait of a mangrove conservation expedition participant"
 },
 "phPax": {
  "id": "1–12",
  "en": "1–12"
 },
 "prevA": {
  "id": "Sebelumnya",
  "en": "Previous"
 },
 "nextA": {
  "id": "Berikutnya",
  "en": "Next"
 },
 "exA": {
  "id": "Ekspedisi",
  "en": "Expeditions"
 },
 "cA": {
  "id": "Kampanye",
  "en": "Campaigns"
 },
 "gcFilter": {
  "id": "Filter galeri campaign",
  "en": "Campaign gallery filter"
 },
 "tsA": {
  "id": "Testimoni",
  "en": "Testimonials"
 },
 "gkA": {
  "id": "Galeri kegiatan",
  "en": "Activity gallery"
 },
 "gkZoom": {
  "id": "Perbesar foto",
  "en": "Enlarge photo"
 },
 "lbClose": {
  "id": "Tutup",
  "en": "Close"
 },
 "seoTitle": {
  "id": "Ekspedisi Konservasi Pesisir Indonesia | Terumbu.world",
  "en": "Conservation Expeditions in Indonesia"
 },
 "seoDescription": {
  "id": "Ikuti ekspedisi konservasi, dukung proyek konservasi pesisir, dan pantau bukti dampak nyata bagi ekosistem Indonesia bersama Terumbu.world.",
  "en": "Join coastal expeditions, support conservation campaigns and follow verified field activities across Indonesia."
 },
 "media_heroalt": {
  "id": "/terumbu/20261207/hero.jpg",
  "en": "/terumbu/20261207/hero.jpg"
 },
 "media_ex1alt": {
  "id": "/terumbu/20261207/exp-rajaampat.jpg",
  "en": "/terumbu/20261207/exp-rajaampat.jpg"
 },
 "media_ex2alt": {
  "id": "/terumbu/20261207/snorkel.jpg",
  "en": "/terumbu/20261207/snorkel.jpg"
 },
 "media_ex3alt": {
  "id": "/terumbu/20261207/exp-pramuka.jpg",
  "en": "/terumbu/20261207/exp-pramuka.jpg"
 },
 "media_ex4alt": {
  "id": "/terumbu/20261207/mangrove.jpg",
  "en": "/terumbu/20261207/mangrove.jpg"
 },
 "media_c1alt": {
  "id": "/terumbu/20261207/camp-reef.jpg",
  "en": "/terumbu/20261207/camp-reef.jpg"
 },
 "media_c2alt": {
  "id": "/terumbu/20261207/camp-mangrove.jpg",
  "en": "/terumbu/20261207/camp-mangrove.jpg"
 },
 "media_c3alt": {
  "id": "/terumbu/20261207/camp-cleanup.jpg",
  "en": "/terumbu/20261207/camp-cleanup.jpg"
 },
 "media_gc1": {
  "id": "/terumbu/20261207/gal-planting.jpg",
  "en": "/terumbu/20261207/gal-planting.jpg"
 },
 "media_gc2": {
  "id": "/terumbu/20261207/gal-diver.jpg",
  "en": "/terumbu/20261207/gal-diver.jpg"
 },
 "media_gc3": {
  "id": "/terumbu/20261207/gal-cleanup.jpg",
  "en": "/terumbu/20261207/gal-cleanup.jpg"
 },
 "media_gc4": {
  "id": "/terumbu/20261207/gal-staghorn.jpg",
  "en": "/terumbu/20261207/gal-staghorn.jpg"
 },
 "media_gc5": {
  "id": "/terumbu/20261207/gal-volunteers.jpg",
  "en": "/terumbu/20261207/gal-volunteers.jpg"
 },
 "media_gc6": {
  "id": "/terumbu/20261207/gal-sprout.jpg",
  "en": "/terumbu/20261207/gal-sprout.jpg"
 },
 "media_gc7": {
  "id": "/terumbu/20261207/gal-reef.jpg",
  "en": "/terumbu/20261207/gal-reef.jpg"
 },
 "media_st1a": {
  "id": "/terumbu/20261207/step-1.jpg",
  "en": "/terumbu/20261207/step-1.jpg"
 },
 "media_st2a": {
  "id": "/terumbu/20261207/step-2.jpg",
  "en": "/terumbu/20261207/step-2.jpg"
 },
 "media_st3a": {
  "id": "/terumbu/20261207/step-3.jpg",
  "en": "/terumbu/20261207/step-3.jpg"
 },
 "media_st4a": {
  "id": "/terumbu/20261207/step-4.jpg",
  "en": "/terumbu/20261207/step-4.jpg"
 },
 "media_sb1": {
  "id": "/terumbu/20261207/story-team.jpg",
  "en": "/terumbu/20261207/story-team.jpg"
 },
 "media_sb2": {
  "id": "/terumbu/20261207/story-boat.jpg",
  "en": "/terumbu/20261207/story-boat.jpg"
 },
 "media_sb3": {
  "id": "/terumbu/20261207/story-mangrove.jpg",
  "en": "/terumbu/20261207/story-mangrove.jpg"
 },
 "media_sb4": {
  "id": "/terumbu/20261207/story-sunset-hands.jpg",
  "en": "/terumbu/20261207/story-sunset-hands.jpg"
 },
 "media_ts1a": {
  "id": "",
  "en": ""
 },
 "media_ts2a": {
  "id": "",
  "en": ""
 },
 "media_ts3a": {
  "id": "",
  "en": ""
 },
 "media_gk1": {
  "id": "/terumbu/20261207/act-nursery.jpg",
  "en": "/terumbu/20261207/act-nursery.jpg"
 },
 "media_gk2": {
  "id": "/terumbu/20261207/act-rangers.jpg",
  "en": "/terumbu/20261207/act-rangers.jpg"
 },
 "media_gk3": {
  "id": "/terumbu/20261207/act-snorkel.jpg",
  "en": "/terumbu/20261207/act-snorkel.jpg"
 },
 "media_gk4": {
  "id": "/terumbu/20261207/act-sunset.jpg",
  "en": "/terumbu/20261207/act-sunset.jpg"
 },
 "media_gk5": {
  "id": "/terumbu/20261207/act-mangrove.jpg",
  "en": "/terumbu/20261207/act-mangrove.jpg"
 },
 "media_gk6": {
  "id": "/terumbu/20261207/act-night.jpg",
  "en": "/terumbu/20261207/act-night.jpg"
 }
}$copy$::jsonb) ON CONFLICT (page,revision) DO NOTHING;
--> statement-breakpoint
INSERT INTO website_content (page,revision,published,content) VALUES ('ImpactMap',1,true,$copy${
 "skip": {
  "id": "Lewati ke konten utama",
  "en": "Skip to main content"
 },
 "nav1": {
  "id": "Ekspedisi Konservasi",
  "en": "Conservation Expeditions"
 },
 "nav2": {
  "id": "Dukung Kampanye",
  "en": "Support a Campaign"
 },
 "nav3": {
  "id": "Jejak Dampak",
  "en": "Impact Map"
 },
 "nav4": {
  "id": "Terumbu Academy",
  "en": "Terumbu Academy"
 },
 "login": {
  "id": "Masuk",
  "en": "Log in"
 },
 "join": {
  "id": "Gabung",
  "en": "Join"
 },
 "h1": {
  "id": "Peta kerja Terumbu di Indonesia",
  "en": "Where Terumbu works in Indonesia"
 },
 "sub": {
  "id": "Bersih pantai, mangrove, dan terumbu karang di tiga provinsi.",
  "en": "Beach cleanup, mangrove, and coral reef projects across three provinces."
 },
 "explore": {
  "id": "Jelajahi peta",
  "en": "Explore the map"
 },
 "exH": {
  "id": "Lokasi proyek konservasi Terumbu",
  "en": "Terumbu conservation project sites"
 },
 "exP": {
  "id": "Klik pin di peta atau pilih lokasi dari daftar. Posisi pin sengaja diperkirakan supaya kawasan yang sensitif tetap aman.",
  "en": "Click a pin on the map or pick a site from the list. Pin positions are intentionally approximate to keep sensitive areas safe."
 },
 "cAll": {
  "id": "Semua",
  "en": "All"
 },
 "cClean": {
  "id": "Bersih pantai",
  "en": "Beach cleanup"
 },
 "cMang": {
  "id": "Mangrove",
  "en": "Mangrove"
 },
 "cReef": {
  "id": "Terumbu karang",
  "en": "Coral reef"
 },
 "lr": {
  "id": "Wilayah",
  "en": "Region"
 },
 "oAnyR": {
  "id": "Semua wilayah",
  "en": "All regions"
 },
 "rBali": {
  "id": "Bali",
  "en": "Bali"
 },
 "rNtt": {
  "id": "Nusa Tenggara Timur",
  "en": "East Nusa Tenggara"
 },
 "rPapua": {
  "id": "Papua Barat Daya",
  "en": "Southwest Papua"
 },
 "reset": {
  "id": "Reset filter",
  "en": "Reset filters"
 },
 "fitAll": {
  "id": "Lihat seluruh Indonesia",
  "en": "Show all of Indonesia"
 },
 "noMap": {
  "id": "Petanya belum bisa dimuat. Kamu tetap bisa melihat detail proyek lewat daftar lokasi.",
  "en": "The map could not load. You can still see each project’s details in the site list."
 },
 "emH": {
  "id": "Belum ada lokasi yang cocok",
  "en": "No matching sites yet"
 },
 "emP": {
  "id": "Coba ganti filternya untuk melihat lokasi lain.",
  "en": "Try changing the filters to see other sites."
 },
 "ntH": {
  "id": "Capaian tiap proyek",
  "en": "Project achievements"
 },
 "ntP": {
  "id": "Angka capaian dari masing-masing proyek Terumbu.",
  "en": "Achievement figures from each Terumbu project."
 },
 "seeM": {
  "id": "Lihat foto & video",
  "en": "See photos & video"
 },
 "ctH": {
  "id": "Ada lokasi yang menarik perhatianmu?",
  "en": "Is there a site that caught your eye?"
 },
 "ctP": {
  "id": "Dukung proyeknya lewat donasi, atau datang langsung lewat ekspedisi konservasi.",
  "en": "Support the project with a donation, or go there yourself on a conservation expedition."
 },
 "ctA": {
  "id": "Lihat kampanye",
  "en": "See campaigns"
 },
 "ctB": {
  "id": "Cari ekspedisi",
  "en": "Find expeditions"
 },
 "fqH": {
  "id": "Pertanyaan seputar peta dampak",
  "en": "Questions about the impact map"
 },
 "fqP": {
  "id": "Belum menemukan jawabannya? Tim Terumbu siap membantu.",
  "en": "Can’t find the answer? The Terumbu team is happy to help."
 },
 "fqCta": {
  "id": "Tanya tim Terumbu",
  "en": "Ask the Terumbu team"
 },
 "fq1q": {
  "id": "Seberapa akurat lokasi di peta?",
  "en": "How accurate are the locations on the map?"
 },
 "fq1a": {
  "id": "Posisi di peta sengaja diperkirakan. Koordinat persisnya tidak dibuka supaya kawasan ekologis yang sensitif tetap terlindungi.",
  "en": "Positions on the map are intentionally approximate. Exact coordinates are not shown, so sensitive ecological areas stay protected."
 },
 "fq2q": {
  "id": "Dari mana angka di halaman ini berasal?",
  "en": "Where do the figures on this page come from?"
 },
 "fq2a": {
  "id": "Angka diambil dari halaman kampanye tiap proyek. Setiap kartu punya tautan ke halaman itu, jadi kamu bisa membaca detailnya.",
  "en": "Figures come from each project's campaign page. Every card links to that page, so you can read the details."
 },
 "fq3q": {
  "id": "Seberapa sering peta diperbarui?",
  "en": "How often is the map updated?"
 },
 "fq3a": {
  "id": "Peta mengikuti data di halaman kampanye. Kalau ada survei terbaru, tanggalnya tampil di kartu lokasi.",
  "en": "The map follows the data on the campaign pages. When there is a newer survey, its date shows on the site card."
 },
 "fq4q": {
  "id": "Bagaimana cara ikut membantu?",
  "en": "How can I help?"
 },
 "fq4a": {
  "id": "Kamu bisa mendukung kampanye, ikut ekspedisi konservasi, atau mulai belajar lewat Terumbu Academy.",
  "en": "You can support a campaign, join a conservation expedition, or start learning through Terumbu Academy."
 },
 "mSmall": {
  "id": "Foto & video kegiatan",
  "en": "Activity photos & video"
 },
 "dSupport": {
  "id": "Dukung proyek ini",
  "en": "Support this project"
 },
 "fDesc": {
  "id": "Pendanaan konservasi, pengalaman lapangan, pembelajaran, dan hasil dampak nyata untuk ekosistem pesisir Indonesia.",
  "en": "Conservation funding, field experience, learning, and measurable impact for Indonesia’s coastal ecosystems."
 },
 "fCol1": {
  "id": "Platform",
  "en": "Platform"
 },
 "fCol2": {
  "id": "Tentang Kami",
  "en": "About Us"
 },
 "f1": {
  "id": "Gabung Terumbu",
  "en": "Join Terumbu"
 },
 "f2": {
  "id": "Bisnis & Korporasi",
  "en": "Business & Corporate"
 },
 "f3": {
  "id": "Mitra Kami",
  "en": "Our Partners"
 },
 "f4": {
  "id": "Kebijakan Privasi & Transparansi",
  "en": "Privacy & Transparency Policy"
 },
 "heroalt": {
  "id": "Peserta berjalan di area konservasi mangrove bersama pemandu lokal",
  "en": "Participants walking through a mangrove conservation area with a local guide"
 },
 "typA": {
  "id": "Jenis kegiatan",
  "en": "Activity type"
 },
 "listA": {
  "id": "Daftar lokasi",
  "en": "Site list"
 },
 "prevA": {
  "id": "Sebelumnya",
  "en": "Previous"
 },
 "nextA": {
  "id": "Berikutnya",
  "en": "Next"
 },
 "mapA": {
  "id": "Peta lokasi konservasi pesisir Indonesia",
  "en": "Map of coastal conservation sites in Indonesia"
 },
 "mClose": {
  "id": "Tutup",
  "en": "Close"
 },
 "seoTitle": {
  "id": "Peta Dampak Konservasi Pesisir Indonesia | Terumbu.world",
  "en": "Indonesia Conservation Impact Map"
 },
 "seoDescription": {
  "id": "Lihat lokasi proyek konservasi Terumbu di pesisir Indonesia: bersih pantai, mangrove, dan terumbu karang, lengkap dengan angka dan progres dananya.",
  "en": "Explore coastal restoration, cleanup and mangrove projects across Indonesia."
 },
 "media_heroalt": {
  "id": "/terumbu/20261207/hero-mangrove.jpg",
  "en": "/terumbu/20261207/hero-mangrove.jpg"
 },
 "media_video1": {
  "id": "/terumbu/20261207/boat-arrival.mp4",
  "en": "/terumbu/20261207/boat-arrival.mp4"
 },
 "media_video2": {
  "id": "/terumbu/20261207/snorkel-group.mp4",
  "en": "/terumbu/20261207/snorkel-group.mp4"
 }
}$copy$::jsonb) ON CONFLICT (page,revision) DO NOTHING;
--> statement-breakpoint
INSERT INTO website_content (page,revision,published,content) VALUES ('ImpactMap',2,false,$copy${
 "skip": {
  "id": "Lewati ke konten utama",
  "en": "Skip to main content"
 },
 "nav1": {
  "id": "Ekspedisi Konservasi",
  "en": "Conservation Expeditions"
 },
 "nav2": {
  "id": "Dukung Kampanye",
  "en": "Support a Campaign"
 },
 "nav3": {
  "id": "Jejak Dampak",
  "en": "Impact Map"
 },
 "nav4": {
  "id": "Terumbu Academy",
  "en": "Terumbu Academy"
 },
 "login": {
  "id": "Masuk",
  "en": "Log in"
 },
 "join": {
  "id": "Gabung",
  "en": "Join"
 },
 "h1": {
  "id": "Peta kerja Terumbu di Indonesia",
  "en": "Where Terumbu works in Indonesia"
 },
 "sub": {
  "id": "Bersih pantai, mangrove, dan terumbu karang di tiga provinsi.",
  "en": "Beach cleanup, mangrove, and coral reef projects across three provinces."
 },
 "explore": {
  "id": "Jelajahi peta",
  "en": "Explore the map"
 },
 "exH": {
  "id": "Lokasi proyek konservasi Terumbu",
  "en": "Terumbu conservation project sites"
 },
 "exP": {
  "id": "Klik pin di peta atau pilih lokasi dari daftar. Posisi pin sengaja diperkirakan supaya kawasan yang sensitif tetap aman.",
  "en": "Click a pin on the map or pick a site from the list. Pin positions are intentionally approximate to keep sensitive areas safe."
 },
 "cAll": {
  "id": "Semua",
  "en": "All"
 },
 "cClean": {
  "id": "Bersih pantai",
  "en": "Beach cleanup"
 },
 "cMang": {
  "id": "Mangrove",
  "en": "Mangrove"
 },
 "cReef": {
  "id": "Terumbu karang",
  "en": "Coral reef"
 },
 "lr": {
  "id": "Wilayah",
  "en": "Region"
 },
 "oAnyR": {
  "id": "Semua wilayah",
  "en": "All regions"
 },
 "rBali": {
  "id": "Bali",
  "en": "Bali"
 },
 "rNtt": {
  "id": "Nusa Tenggara Timur",
  "en": "East Nusa Tenggara"
 },
 "rPapua": {
  "id": "Papua Barat Daya",
  "en": "Southwest Papua"
 },
 "reset": {
  "id": "Reset filter",
  "en": "Reset filters"
 },
 "fitAll": {
  "id": "Lihat seluruh Indonesia",
  "en": "Show all of Indonesia"
 },
 "noMap": {
  "id": "Petanya belum bisa dimuat. Kamu tetap bisa melihat detail proyek lewat daftar lokasi.",
  "en": "The map could not load. You can still see each project’s details in the site list."
 },
 "emH": {
  "id": "Belum ada lokasi yang cocok",
  "en": "No matching sites yet"
 },
 "emP": {
  "id": "Coba ganti filternya untuk melihat lokasi lain.",
  "en": "Try changing the filters to see other sites."
 },
 "ntH": {
  "id": "Capaian tiap proyek",
  "en": "Project achievements"
 },
 "ntP": {
  "id": "Angka capaian dari masing-masing proyek Terumbu.",
  "en": "Achievement figures from each Terumbu project."
 },
 "n1s": {
  "id": "sampah terpilah",
  "en": "of waste sorted"
 },
 "n1loc": {
  "id": "Rute Bersih Pantai Komodo",
  "en": "Komodo Cleanup Route"
 },
 "n1p": {
  "id": "Kampanye bersih pantai bersama sekolah di pesisir Komodo untuk mengurangi sampah yang masuk ke laut.",
  "en": "A school-based beach cleanup campaign on the Komodo coast to cut the waste that ends up in the sea."
 },
 "seeM": {
  "id": "Lihat foto & video",
  "en": "See photos & video"
 },
 "n2s": {
  "id": "bibit mangrove masih hidup",
  "en": "of mangrove seedlings still alive"
 },
 "n2loc": {
  "id": "Sabuk Mangrove Bali Utara",
  "en": "North Bali Mangrove Belt"
 },
 "n2p": {
  "id": "Kampanye penyemaian dan penanaman mangrove untuk melindungi pesisir Bali Utara.",
  "en": "A mangrove nursery and planting campaign to protect the North Bali coast."
 },
 "n3s": {
  "id": "dana terkumpul",
  "en": "raised"
 },
 "n3loc": {
  "id": "Taman Terumbu Raja Ampat",
  "en": "Raja Ampat Reef Garden"
 },
 "n3p": {
  "id": "Kampanye pemulihan terumbu karang di Raja Ampat lewat penanaman dan pemantauan fragmen karang.",
  "en": "A reef restoration campaign in Raja Ampat through planting and monitoring coral fragments."
 },
 "ctH": {
  "id": "Ada lokasi yang menarik perhatianmu?",
  "en": "Is there a site that caught your eye?"
 },
 "ctP": {
  "id": "Dukung proyeknya lewat donasi, atau datang langsung lewat ekspedisi konservasi.",
  "en": "Support the project with a donation, or go there yourself on a conservation expedition."
 },
 "ctA": {
  "id": "Lihat kampanye",
  "en": "See campaigns"
 },
 "ctB": {
  "id": "Cari ekspedisi",
  "en": "Find expeditions"
 },
 "fqH": {
  "id": "Pertanyaan seputar peta dampak",
  "en": "Questions about the impact map"
 },
 "fqP": {
  "id": "Belum menemukan jawabannya? Tim Terumbu siap membantu.",
  "en": "Can’t find the answer? The Terumbu team is happy to help."
 },
 "fqCta": {
  "id": "Tanya tim Terumbu",
  "en": "Ask the Terumbu team"
 },
 "fq1q": {
  "id": "Seberapa akurat lokasi di peta?",
  "en": "How accurate are the locations on the map?"
 },
 "fq1a": {
  "id": "Posisi di peta sengaja diperkirakan. Koordinat persisnya tidak dibuka supaya kawasan ekologis yang sensitif tetap terlindungi.",
  "en": "Positions on the map are intentionally approximate. Exact coordinates are not shown, so sensitive ecological areas stay protected."
 },
 "fq2q": {
  "id": "Dari mana angka di halaman ini berasal?",
  "en": "Where do the figures on this page come from?"
 },
 "fq2a": {
  "id": "Angka diambil dari halaman kampanye tiap proyek. Setiap kartu punya tautan ke halaman itu, jadi kamu bisa membaca detailnya.",
  "en": "Figures come from each project's campaign page. Every card links to that page, so you can read the details."
 },
 "fq3q": {
  "id": "Seberapa sering peta diperbarui?",
  "en": "How often is the map updated?"
 },
 "fq3a": {
  "id": "Peta mengikuti data di halaman kampanye. Kalau ada survei terbaru, tanggalnya tampil di kartu lokasi.",
  "en": "The map follows the data on the campaign pages. When there is a newer survey, its date shows on the site card."
 },
 "fq4q": {
  "id": "Bagaimana cara ikut membantu?",
  "en": "How can I help?"
 },
 "fq4a": {
  "id": "Kamu bisa mendukung kampanye, ikut ekspedisi konservasi, atau mulai belajar lewat Terumbu Academy.",
  "en": "You can support a campaign, join a conservation expedition, or start learning through Terumbu Academy."
 },
 "mSmall": {
  "id": "Foto & video kegiatan",
  "en": "Activity photos & video"
 },
 "dSupport": {
  "id": "Dukung proyek ini",
  "en": "Support this project"
 },
 "fDesc": {
  "id": "Pendanaan konservasi, pengalaman lapangan, pembelajaran, dan hasil dampak nyata untuk ekosistem pesisir Indonesia.",
  "en": "Conservation funding, field experience, learning, and measurable impact for Indonesia’s coastal ecosystems."
 },
 "fCol1": {
  "id": "Platform",
  "en": "Platform"
 },
 "fCol2": {
  "id": "Tentang Kami",
  "en": "About Us"
 },
 "f1": {
  "id": "Gabung Terumbu",
  "en": "Join Terumbu"
 },
 "f2": {
  "id": "Bisnis & Korporasi",
  "en": "Business & Corporate"
 },
 "f3": {
  "id": "Mitra Kami",
  "en": "Our Partners"
 },
 "f4": {
  "id": "Kebijakan Privasi & Transparansi",
  "en": "Privacy & Transparency Policy"
 },
 "heroalt": {
  "id": "Peserta berjalan di area konservasi mangrove bersama pemandu lokal",
  "en": "Participants walking through a mangrove conservation area with a local guide"
 },
 "n1alt": {
  "id": "Relawan memilah sampah di pantai",
  "en": "Volunteers sorting waste on the beach"
 },
 "n2alt": {
  "id": "Bibit mangrove muda di persemaian",
  "en": "Young mangrove seedling in a nursery"
 },
 "n3alt": {
  "id": "Karang hasil restorasi di dasar laut",
  "en": "Restored coral on the seabed"
 },
 "typA": {
  "id": "Jenis kegiatan",
  "en": "Activity type"
 },
 "listA": {
  "id": "Daftar lokasi",
  "en": "Site list"
 },
 "prevA": {
  "id": "Sebelumnya",
  "en": "Previous"
 },
 "nextA": {
  "id": "Berikutnya",
  "en": "Next"
 },
 "mapA": {
  "id": "Peta lokasi konservasi pesisir Indonesia",
  "en": "Map of coastal conservation sites in Indonesia"
 },
 "mClose": {
  "id": "Tutup",
  "en": "Close"
 },
 "seoTitle": {
  "id": "Peta Dampak Konservasi Pesisir Indonesia | Terumbu.world",
  "en": "Indonesia Conservation Impact Map"
 },
 "seoDescription": {
  "id": "Lihat lokasi proyek konservasi Terumbu di pesisir Indonesia: bersih pantai, mangrove, dan terumbu karang, lengkap dengan angka dan progres dananya.",
  "en": "Explore coastal restoration, cleanup and mangrove projects across Indonesia."
 },
 "media_heroalt": {
  "id": "/terumbu/20261207/hero-mangrove.jpg",
  "en": "/terumbu/20261207/hero-mangrove.jpg"
 },
 "media_n1alt": {
  "id": "/terumbu/20261207/gal-volunteers.jpg",
  "en": "/terumbu/20261207/gal-volunteers.jpg"
 },
 "media_n2alt": {
  "id": "/terumbu/20261207/gal-sprout.jpg",
  "en": "/terumbu/20261207/gal-sprout.jpg"
 },
 "media_n3alt": {
  "id": "/terumbu/20261207/gal-staghorn.jpg",
  "en": "/terumbu/20261207/gal-staghorn.jpg"
 },
 "media_video1": {
  "id": "/terumbu/20261207/boat-arrival.mp4",
  "en": "/terumbu/20261207/boat-arrival.mp4"
 },
 "media_video2": {
  "id": "/terumbu/20261207/snorkel-group.mp4",
  "en": "/terumbu/20261207/snorkel-group.mp4"
 }
}$copy$::jsonb) ON CONFLICT (page,revision) DO NOTHING;
--> statement-breakpoint
INSERT INTO website_content (page,revision,published,content) VALUES ('campaign-detail',1,true,$copy${
 "skip": {
  "id": "Lewati ke konten utama",
  "en": "Skip to main content"
 },
 "nav1": {
  "id": "Ekspedisi Konservasi",
  "en": "Conservation Expeditions"
 },
 "nav2": {
  "id": "Dukung Kampanye",
  "en": "Support a Campaign"
 },
 "nav3": {
  "id": "Jejak Dampak",
  "en": "Impact Map"
 },
 "nav4": {
  "id": "Terumbu Academy",
  "en": "Terumbu Academy"
 },
 "login": {
  "id": "Masuk",
  "en": "Log in"
 },
 "join": {
  "id": "Gabung",
  "en": "Join"
 },
 "crumb1": {
  "id": "Kampanye",
  "en": "Campaigns"
 },
 "title": {
  "id": "Pulihkan Terumbu Raja Ampat",
  "en": "Restore Raja Ampat Reefs"
 },
 "chip": {
  "id": "Restorasi karang",
  "en": "Coral restoration"
 },
 "sub": {
  "id": "Bantu tim konservasi lokal menanam dan memantau 10.000 fragmen karang di zona terumbu yang rusak.",
  "en": "Help local conservation teams plant and monitor 10,000 coral fragments across damaged reef zones."
 },
 "loc": {
  "id": "Raja Ampat, Papua Barat Daya",
  "en": "Raja Ampat, Southwest Papua"
 },
 "raisedOf": {
  "id": "terkumpul dari target",
  "en": "raised of"
 },
 "funded": {
  "id": "terdanai",
  "en": "funded"
 },
 "donors": {
  "id": "pendukung",
  "en": "supporters"
 },
 "left": {
  "id": "tersisa",
  "en": "remaining"
 },
 "dnT": {
  "id": "Dukung kampanye ini",
  "en": "Support this campaign"
 },
 "other": {
  "id": "Nominal lain",
  "en": "Other amount"
 },
 "estPre": {
  "id": "Sekitar",
  "en": "About"
 },
 "estPost": {
  "id": "fragmen karang dapat didukung.",
  "en": "coral fragments can be supported."
 },
 "donate": {
  "id": "Donasi sekarang",
  "en": "Donate now"
 },
 "dnote": {
  "id": "Perkiraan dihitung dari target pendanaan. Dampak akhir bergantung pada kondisi lapangan dan laporan yang sudah ditinjau.",
  "en": "The estimate is based on the funding target. The final impact depends on field conditions and reviewed reports."
 },
 "nSum": {
  "id": "Ringkasan",
  "en": "Overview"
 },
 "nImp": {
  "id": "Dampak",
  "en": "Impact"
 },
 "nEvd": {
  "id": "Bukti",
  "en": "Evidence"
 },
 "nTrn": {
  "id": "Transparansi",
  "en": "Transparency"
 },
 "sumH": {
  "id": "Tentang kampanye ini",
  "en": "About this campaign"
 },
 "st1": {
  "id": "Terumbu karang Raja Ampat termasuk yang paling kaya di dunia, tetapi beberapa zonanya rusak dan butuh waktu panjang untuk pulih. Kampanye ini mendukung tim konservasi lokal yang menanam fragmen karang dan memantau pertumbuhannya dari bulan ke bulan.",
  "en": "Raja Ampat’s reefs are among the richest in the world, yet some zones are damaged and take a long time to recover. This campaign supports local conservation teams who plant coral fragments and monitor their growth month after month."
 },
 "usesH": {
  "id": "Dana kampanye mendukung",
  "en": "Campaign funds support"
 },
 "u1": {
  "id": "Meja karang tempat fragmen ditanam dan tumbuh",
  "en": "Coral tables where fragments are planted and grow"
 },
 "u2": {
  "id": "Pemantauan terumbu oleh penyelam",
  "en": "Reef monitoring by divers"
 },
 "u3": {
  "id": "Koordinasi dengan desa dan warga setempat",
  "en": "Coordination with villages and local residents"
 },
 "u4": {
  "id": "Bukti visual bulanan dari lokasi restorasi",
  "en": "Monthly visual evidence from the restoration site"
 },
 "impH": {
  "id": "Dampak yang dituju",
  "en": "The impact we aim for"
 },
 "tg1": {
  "id": "fragmen karang menjadi target kampanye",
  "en": "coral fragments are the campaign target"
 },
 "tg2": {
  "id": "lokasi dampak terhubung",
  "en": "linked impact site"
 },
 "tierH": {
  "id": "Apa arti kontribusimu",
  "en": "What your contribution means"
 },
 "t1": {
  "id": "sekitar {n} fragmen karang",
  "en": "about {n} coral fragments"
 },
 "t2": {
  "id": "sekitar {n} fragmen karang",
  "en": "about {n} coral fragments"
 },
 "t3": {
  "id": "sekitar {n} fragmen karang",
  "en": "about {n} coral fragments"
 },
 "tierN": {
  "id": "Perkiraan dihitung dari target pendanaan USD 35.000 untuk 10.000 fragmen. Dampak akhir bergantung pada kondisi lapangan dan laporan yang sudah ditinjau.",
  "en": "The estimate is based on the USD 35,000 funding target for 10,000 fragments. The final impact depends on field conditions and reviewed reports."
 },
 "evH": {
  "id": "Bukti dari lapangan",
  "en": "Evidence from the field"
 },
 "evP": {
  "id": "Catatan aktivitas dipublikasikan seiring pekerjaan berjalan. Bukti yang sudah ditinjau akan ditandai terverifikasi.",
  "en": "Activity records are published as the work moves forward. Evidence that has been reviewed will be marked as verified."
 },
 "rLoc": {
  "id": "Lokasi",
  "en": "Location"
 },
 "rFr": {
  "id": "Fragmen",
  "en": "Fragments"
 },
 "rPl": {
  "id": "Ditanam",
  "en": "Planted"
 },
 "rUp": {
  "id": "Pembaruan terakhir",
  "en": "Last updated"
 },
 "galH": {
  "id": "Galeri penanaman dan kegiatan",
  "en": "Planting and activity gallery"
 },
 "gtag": {
  "id": "Dokumentasi",
  "en": "Documentation"
 },
 "g1": {
  "id": "Fragmen karang siap ditanam di meja restorasi",
  "en": "Coral fragments ready to be planted on restoration tables"
 },
 "g2": {
  "id": "Karang yang sudah ditanam kembali di terumbu",
  "en": "Coral that has been replanted on the reef"
 },
 "g3": {
  "id": "Penyelam mengamati kondisi terumbu",
  "en": "A diver observing the condition of the reef"
 },
 "g4": {
  "id": "Penyelam memotret terumbu untuk dokumentasi",
  "en": "A diver photographing the reef for documentation"
 },
 "g5": {
  "id": "Penyelam di atas terumbu karang",
  "en": "A diver over the coral reef"
 },
 "g6": {
  "id": "Perahu dan rumah panggung di desa pesisir",
  "en": "A boat and stilt houses in a coastal village"
 },
 "mapL": {
  "id": "Lihat lokasi di Jejak Dampak",
  "en": "See the site on the Impact Map"
 },
 "trH": {
  "id": "Transparansi",
  "en": "Transparency"
 },
 "ptag": {
  "id": "Mitra pelaksana",
  "en": "Implementing partner"
 },
 "pdesc": {
  "id": "Mitra restorasi lapangan yang mengoordinasikan pembibitan karang dan pemantauan terumbu di Raja Ampat.",
  "en": "Field restoration partner coordinating coral nurseries and reef monitoring in Raja Ampat."
 },
 "fundH": {
  "id": "Catatan pendanaan",
  "en": "Funding record"
 },
 "fTg": {
  "id": "Target kampanye",
  "en": "Campaign target"
 },
 "fRs": {
  "id": "Terkumpul",
  "en": "Raised"
 },
 "fLf": {
  "id": "Tersisa",
  "en": "Remaining"
 },
 "fDn": {
  "id": "Pendukung",
  "en": "Supporters"
 },
 "rlH": {
  "id": "Ekspedisi serupa",
  "en": "Similar expeditions"
 },
 "rlP": {
  "id": "Ingin terjun langsung ke lapangan? Pilih ekspedisi yang paling cocok denganmu.",
  "en": "Want to get hands-on in the field? Pick the expedition that suits you best."
 },
 "exLoc": {
  "id": "Raja Ampat · 4 hari / 3 malam",
  "en": "Raja Ampat · 4 days / 3 nights"
 },
 "exP": {
  "id": "Tanam fragmen karang, ikut pemantauan terumbu, dan belajar langsung dari tim lapangan lokal.",
  "en": "Plant coral fragments, join reef monitoring, and learn directly from local field teams."
 },
 "exFrom": {
  "id": "Mulai dari",
  "en": "From"
 },
 "exGo": {
  "id": "Lihat detail ↗",
  "en": "View details ↗"
 },
 "allExp": {
  "id": "Lihat semua ekspedisi",
  "en": "See all expeditions"
 },
 "ctH": {
  "id": "Bantu pulihkan terumbu Raja Ampat",
  "en": "Help restore Raja Ampat’s reefs"
 },
 "ctP": {
  "id": "Setiap kontribusi mendukung tim restorasi lokal, pemantauan jangka panjang, dan ekosistem laut yang lebih sehat.",
  "en": "Every contribution supports local restoration teams, long-term monitoring, and a healthier marine ecosystem."
 },
 "fqH": {
  "id": "Pertanyaan seputar kampanye ini",
  "en": "Questions about this campaign"
 },
 "fqP": {
  "id": "Belum menemukan jawabannya? Tim Terumbu siap membantu sebelum kamu memutuskan.",
  "en": "Can’t find the answer? The Terumbu team is happy to help before you decide."
 },
 "fqCta": {
  "id": "Tanya tim Terumbu",
  "en": "Ask the Terumbu team"
 },
 "fq1q": {
  "id": "Ke mana dana donasi digunakan?",
  "en": "Where does the donation go?"
 },
 "fq1a": {
  "id": "Dana mendukung meja karang, pemantauan oleh penyelam, koordinasi dengan desa, dan bukti visual bulanan dari lokasi restorasi. Rincian pendanaan kampanye ada di bagian Transparansi.",
  "en": "Funds support coral tables, diver monitoring, village coordination, and monthly visual evidence from the restoration site. Campaign funding details are in the Transparency section."
 },
 "fq2q": {
  "id": "Bagaimana cara berdonasi?",
  "en": "How do I donate?"
 },
 "fq2a": {
  "id": "Pilih nominal di kartu dukungan, lalu lanjutkan donasi. Pembayaran dilakukan di luar situs, dan bukti pembayaran diverifikasi secara manual oleh tim.",
  "en": "Choose an amount on the support card, then continue to donate. Payment is made outside the site, and the team verifies proof of payment manually."
 },
 "fq3q": {
  "id": "Bagaimana saya tahu kegiatannya berjalan?",
  "en": "How do I know the work is happening?"
 },
 "fq3a": {
  "id": "Catatan aktivitas dan bukti dari lapangan dipublikasikan di bagian Bukti seiring pekerjaan berjalan. Bukti yang sudah ditinjau akan ditandai terverifikasi.",
  "en": "Activity records and field evidence are published in the Evidence section as the work moves forward. Evidence that has been reviewed will be marked as verified."
 },
 "fq4q": {
  "id": "Apakah perkiraan dampak itu pasti?",
  "en": "Is the impact estimate guaranteed?"
 },
 "fq4a": {
  "id": "Tidak. Perkiraan dihitung dari target pendanaan dan asumsi dampak kampanye. Dampak akhir bergantung pada kondisi lapangan dan laporan yang sudah ditinjau.",
  "en": "No. The estimate is based on the funding target and the campaign's impact assumptions. The final impact depends on field conditions and reviewed reports."
 },
 "fq5q": {
  "id": "Apakah saya bisa ikut langsung ke lokasi?",
  "en": "Can I visit the site myself?"
 },
 "fq5a": {
  "id": "Bisa. Ekspedisi Raja Ampat Coral Restoration mengajak peserta menanam fragmen karang dan belajar bersama tim lapangan lokal. Lihat bagian Ekspedisi terkait di halaman ini.",
  "en": "Yes. The Raja Ampat Coral Restoration Expedition lets participants plant coral fragments and learn with the local field team. See the Related expedition section on this page."
 },
 "fDesc": {
  "id": "Pendanaan konservasi, pengalaman lapangan, pembelajaran, dan hasil dampak yang terverifikasi untuk ekosistem pesisir Indonesia.",
  "en": "Conservation funding, field experience, learning, and verified impact for Indonesia’s coastal ecosystems."
 },
 "fCol1": {
  "id": "Platform",
  "en": "Platform"
 },
 "fCol2": {
  "id": "Tentang Kami",
  "en": "About Us"
 },
 "f1": {
  "id": "Gabung Terumbu",
  "en": "Join Terumbu"
 },
 "f2": {
  "id": "Bisnis & Korporasi",
  "en": "Business & Corporate"
 },
 "f3": {
  "id": "Mitra Kami",
  "en": "Our Partners"
 },
 "f4": {
  "id": "Kebijakan Privasi & Transparansi",
  "en": "Privacy & Transparency Policy"
 },
 "barFrom": {
  "id": "terdanai",
  "en": "funded"
 },
 "heroalt": {
  "id": "Terumbu karang yang sehat dengan banyak ikan",
  "en": "A healthy coral reef full of fish"
 },
 "u1a": {
  "id": "Fragmen karang pada dasar semen siap ditanam",
  "en": "Coral fragments on cement bases ready to be planted"
 },
 "u2a": {
  "id": "Penyelam mengamati kondisi terumbu karang",
  "en": "A diver observing the condition of the reef"
 },
 "u3a": {
  "id": "Perahu tradisional dan rumah panggung di desa pesisir",
  "en": "A traditional boat and stilt houses in a coastal village"
 },
 "u4a": {
  "id": "Penyelam memotret terumbu karang",
  "en": "A diver photographing the coral reef"
 },
 "exAlt": {
  "id": "Terumbu karang dan pulau karst di Raja Ampat",
  "en": "Coral reef and karst islands in Raja Ampat"
 },
 "phAmt": {
  "id": "0",
  "en": "0"
 },
 "progA": {
  "id": "Progres pendanaan",
  "en": "Funding progress"
 },
 "amtA": {
  "id": "Pilih nominal",
  "en": "Choose an amount"
 },
 "secA": {
  "id": "Bagian halaman",
  "en": "Page sections"
 },
 "prevA": {
  "id": "Sebelumnya",
  "en": "Previous"
 },
 "nextA": {
  "id": "Berikutnya",
  "en": "Next"
 },
 "gkA": {
  "id": "Galeri foto",
  "en": "Photo gallery"
 },
 "gkZoom": {
  "id": "Perbesar foto",
  "en": "Enlarge photo"
 },
 "seoTitle": {
  "id": "Dukung Restorasi Karang Raja Ampat | Terumbu.world",
  "en": "Restore Raja Ampat Reefs | Terumbu"
 },
 "seoDescription": {
  "id": "Bantu tim konservasi lokal menanam dan memantau 10.000 fragmen karang di Raja Ampat. Lihat progres dana, bukti kegiatan, dan mitra pelaksananya.",
  "en": "Support the local reef restoration team and follow funding progress and verified field updates."
 },
 "media_heroalt": {
  "id": "/terumbu/20261207/gal-reef.jpg",
  "en": "/terumbu/20261207/gal-reef.jpg"
 },
 "media_u1a": {
  "id": "/terumbu/20261207/act-plant.jpg",
  "en": "/terumbu/20261207/act-plant.jpg"
 },
 "media_u2a": {
  "id": "/terumbu/20261207/act-monitor.jpg",
  "en": "/terumbu/20261207/act-monitor.jpg"
 },
 "media_u3a": {
  "id": "/terumbu/20261207/act-local.jpg",
  "en": "/terumbu/20261207/act-local.jpg"
 },
 "media_u4a": {
  "id": "/terumbu/20261207/act-doc.jpg",
  "en": "/terumbu/20261207/act-doc.jpg"
 },
 "media_g2": {
  "id": "/terumbu/20261207/gal-staghorn.jpg",
  "en": "/terumbu/20261207/gal-staghorn.jpg"
 },
 "media_exAlt": {
  "id": "/terumbu/20261207/exp-rajaampat.jpg",
  "en": "/terumbu/20261207/exp-rajaampat.jpg"
 },
 "media_g1": {
  "id": "/terumbu/20261207/act-plant.jpg",
  "en": "/terumbu/20261207/act-plant.jpg"
 },
 "media_g3": {
  "id": "/terumbu/20261207/act-monitor.jpg",
  "en": "/terumbu/20261207/act-monitor.jpg"
 },
 "media_g4": {
  "id": "/terumbu/20261207/act-doc.jpg",
  "en": "/terumbu/20261207/act-doc.jpg"
 },
 "media_g5": {
  "id": "/terumbu/20261207/gal-diver.jpg",
  "en": "/terumbu/20261207/gal-diver.jpg"
 },
 "media_g6": {
  "id": "/terumbu/20261207/act-local.jpg",
  "en": "/terumbu/20261207/act-local.jpg"
 }
}$copy$::jsonb) ON CONFLICT (page,revision) DO NOTHING;
--> statement-breakpoint
INSERT INTO website_content (page,revision,published,content) VALUES ('campaign-detail',2,false,$copy${
 "skip": {
  "id": "Lewati ke konten utama",
  "en": "Skip to main content"
 },
 "nav1": {
  "id": "Ekspedisi Konservasi",
  "en": "Conservation Expeditions"
 },
 "nav2": {
  "id": "Dukung Kampanye",
  "en": "Support a Campaign"
 },
 "nav3": {
  "id": "Jejak Dampak",
  "en": "Impact Map"
 },
 "nav4": {
  "id": "Terumbu Academy",
  "en": "Terumbu Academy"
 },
 "login": {
  "id": "Masuk",
  "en": "Log in"
 },
 "join": {
  "id": "Gabung",
  "en": "Join"
 },
 "crumb1": {
  "id": "Kampanye",
  "en": "Campaigns"
 },
 "title": {
  "id": "Pulihkan Terumbu Raja Ampat",
  "en": "Restore Raja Ampat Reefs"
 },
 "chip": {
  "id": "Restorasi karang",
  "en": "Coral restoration"
 },
 "sub": {
  "id": "Bantu tim konservasi lokal menanam dan memantau 10.000 fragmen karang di zona terumbu yang rusak.",
  "en": "Help local conservation teams plant and monitor 10,000 coral fragments across damaged reef zones."
 },
 "loc": {
  "id": "Raja Ampat, Papua Barat Daya",
  "en": "Raja Ampat, Southwest Papua"
 },
 "raisedOf": {
  "id": "terkumpul dari target",
  "en": "raised of"
 },
 "funded": {
  "id": "terdanai",
  "en": "funded"
 },
 "donors": {
  "id": "pendukung",
  "en": "supporters"
 },
 "left": {
  "id": "tersisa",
  "en": "remaining"
 },
 "dnT": {
  "id": "Dukung kampanye ini",
  "en": "Support this campaign"
 },
 "other": {
  "id": "Nominal lain",
  "en": "Other amount"
 },
 "estPre": {
  "id": "Sekitar",
  "en": "About"
 },
 "estPost": {
  "id": "fragmen karang dapat didukung.",
  "en": "coral fragments can be supported."
 },
 "donate": {
  "id": "Donasi sekarang",
  "en": "Donate now"
 },
 "dnote": {
  "id": "Perkiraan dihitung dari target pendanaan. Dampak akhir bergantung pada kondisi lapangan dan laporan yang sudah ditinjau.",
  "en": "The estimate is based on the funding target. The final impact depends on field conditions and reviewed reports."
 },
 "nSum": {
  "id": "Ringkasan",
  "en": "Overview"
 },
 "nImp": {
  "id": "Dampak",
  "en": "Impact"
 },
 "nEvd": {
  "id": "Bukti",
  "en": "Evidence"
 },
 "nTrn": {
  "id": "Transparansi",
  "en": "Transparency"
 },
 "sumH": {
  "id": "Tentang kampanye ini",
  "en": "About this campaign"
 },
 "st1": {
  "id": "Terumbu karang Raja Ampat termasuk yang paling kaya di dunia, tetapi beberapa zonanya rusak dan butuh waktu panjang untuk pulih. Kampanye ini mendukung tim konservasi lokal yang menanam fragmen karang dan memantau pertumbuhannya dari bulan ke bulan.",
  "en": "Raja Ampat’s reefs are among the richest in the world, yet some zones are damaged and take a long time to recover. This campaign supports local conservation teams who plant coral fragments and monitor their growth month after month."
 },
 "usesH": {
  "id": "Dana kampanye mendukung",
  "en": "Campaign funds support"
 },
 "u1": {
  "id": "Meja karang tempat fragmen ditanam dan tumbuh",
  "en": "Coral tables where fragments are planted and grow"
 },
 "u2": {
  "id": "Pemantauan terumbu oleh penyelam",
  "en": "Reef monitoring by divers"
 },
 "u3": {
  "id": "Koordinasi dengan desa dan warga setempat",
  "en": "Coordination with villages and local residents"
 },
 "u4": {
  "id": "Bukti visual bulanan dari lokasi restorasi",
  "en": "Monthly visual evidence from the restoration site"
 },
 "impH": {
  "id": "Dampak yang dituju",
  "en": "The impact we aim for"
 },
 "tg1": {
  "id": "fragmen karang menjadi target kampanye",
  "en": "coral fragments are the campaign target"
 },
 "tg2": {
  "id": "lokasi dampak terhubung",
  "en": "linked impact site"
 },
 "tierH": {
  "id": "Apa arti kontribusimu",
  "en": "What your contribution means"
 },
 "t1": {
  "id": "sekitar {n} fragmen karang",
  "en": "about {n} coral fragments"
 },
 "t2": {
  "id": "sekitar {n} fragmen karang",
  "en": "about {n} coral fragments"
 },
 "t3": {
  "id": "sekitar {n} fragmen karang",
  "en": "about {n} coral fragments"
 },
 "tierN": {
  "id": "Perkiraan dihitung dari target pendanaan USD 35.000 untuk 10.000 fragmen. Dampak akhir bergantung pada kondisi lapangan dan laporan yang sudah ditinjau.",
  "en": "The estimate is based on the USD 35,000 funding target for 10,000 fragments. The final impact depends on field conditions and reviewed reports."
 },
 "evH": {
  "id": "Bukti dari lapangan",
  "en": "Evidence from the field"
 },
 "evP": {
  "id": "Catatan aktivitas dipublikasikan seiring pekerjaan berjalan. Bukti yang sudah ditinjau akan ditandai terverifikasi.",
  "en": "Activity records are published as the work moves forward. Evidence that has been reviewed will be marked as verified."
 },
 "uDate": {
  "id": "11 Jun 2026",
  "en": "11 Jun 2026"
 },
 "uH": {
  "id": "Batch pertama meja karang terpasang",
  "en": "First batch of coral tables installed"
 },
 "uP": {
  "id": "Tim lapangan memasang batch pertama meja restorasi dan menandai kelompok awal karang untuk pemantauan bulanan.",
  "en": "Field teams installed the first batch of restoration tables and tagged an initial group of corals for monthly monitoring."
 },
 "rLoc": {
  "id": "Lokasi",
  "en": "Location"
 },
 "rFr": {
  "id": "Fragmen",
  "en": "Fragments"
 },
 "rPl": {
  "id": "Ditanam",
  "en": "Planted"
 },
 "rPlV": {
  "id": "4 Jun 2026",
  "en": "4 Jun 2026"
 },
 "rUp": {
  "id": "Pembaruan terakhir",
  "en": "Last updated"
 },
 "rUpV": {
  "id": "12 Jun 2026",
  "en": "12 Jun 2026"
 },
 "galH": {
  "id": "Galeri penanaman dan kegiatan",
  "en": "Planting and activity gallery"
 },
 "gtag": {
  "id": "Dokumentasi",
  "en": "Documentation"
 },
 "g1": {
  "id": "Fragmen karang siap ditanam di meja restorasi",
  "en": "Coral fragments ready to be planted on restoration tables"
 },
 "g2": {
  "id": "Karang yang sudah ditanam kembali di terumbu",
  "en": "Coral that has been replanted on the reef"
 },
 "g3": {
  "id": "Penyelam mengamati kondisi terumbu",
  "en": "A diver observing the condition of the reef"
 },
 "g4": {
  "id": "Penyelam memotret terumbu untuk dokumentasi",
  "en": "A diver photographing the reef for documentation"
 },
 "g5": {
  "id": "Penyelam di atas terumbu karang",
  "en": "A diver over the coral reef"
 },
 "g6": {
  "id": "Perahu dan rumah panggung di desa pesisir",
  "en": "A boat and stilt houses in a coastal village"
 },
 "mapL": {
  "id": "Lihat lokasi di Jejak Dampak",
  "en": "See the site on the Impact Map"
 },
 "trH": {
  "id": "Transparansi",
  "en": "Transparency"
 },
 "ptag": {
  "id": "Mitra pelaksana",
  "en": "Implementing partner"
 },
 "pdesc": {
  "id": "Mitra restorasi lapangan yang mengoordinasikan pembibitan karang dan pemantauan terumbu di Raja Ampat.",
  "en": "Field restoration partner coordinating coral nurseries and reef monitoring in Raja Ampat."
 },
 "fundH": {
  "id": "Catatan pendanaan",
  "en": "Funding record"
 },
 "fTg": {
  "id": "Target kampanye",
  "en": "Campaign target"
 },
 "fRs": {
  "id": "Terkumpul",
  "en": "Raised"
 },
 "fLf": {
  "id": "Tersisa",
  "en": "Remaining"
 },
 "fDn": {
  "id": "Pendukung",
  "en": "Supporters"
 },
 "rlH": {
  "id": "Ekspedisi serupa",
  "en": "Similar expeditions"
 },
 "rlP": {
  "id": "Ingin terjun langsung ke lapangan? Pilih ekspedisi yang paling cocok denganmu.",
  "en": "Want to get hands-on in the field? Pick the expedition that suits you best."
 },
 "exLoc": {
  "id": "Raja Ampat · 4 hari / 3 malam",
  "en": "Raja Ampat · 4 days / 3 nights"
 },
 "exP": {
  "id": "Tanam fragmen karang, ikut pemantauan terumbu, dan belajar langsung dari tim lapangan lokal.",
  "en": "Plant coral fragments, join reef monitoring, and learn directly from local field teams."
 },
 "exFrom": {
  "id": "Mulai dari",
  "en": "From"
 },
 "exGo": {
  "id": "Lihat detail ↗",
  "en": "View details ↗"
 },
 "x2loc": {
  "id": "Wakatobi · 3 hari / 2 malam",
  "en": "Wakatobi · 3 days / 2 nights"
 },
 "x2t": {
  "id": "Wakatobi Reef Monitoring Weekend",
  "en": "Wakatobi Reef Monitoring Weekend"
 },
 "x2p": {
  "id": "Snorkeling di terumbu Wakatobi sambil ikut mencatat kondisi karang bersama tim pemantau.",
  "en": "Snorkel Wakatobi reefs and help record coral condition with the monitoring team."
 },
 "x3loc": {
  "id": "Pulau Pramuka · 2 hari / 1 malam",
  "en": "Pramuka Island · 2 days / 1 night"
 },
 "x3t": {
  "id": "Ekspedisi belajar laut",
  "en": "Ocean learning expedition"
 },
 "allExp": {
  "id": "Lihat semua ekspedisi",
  "en": "See all expeditions"
 },
 "ctH": {
  "id": "Bantu pulihkan terumbu Raja Ampat",
  "en": "Help restore Raja Ampat’s reefs"
 },
 "ctP": {
  "id": "Setiap kontribusi mendukung tim restorasi lokal, pemantauan jangka panjang, dan ekosistem laut yang lebih sehat.",
  "en": "Every contribution supports local restoration teams, long-term monitoring, and a healthier marine ecosystem."
 },
 "fqH": {
  "id": "Pertanyaan seputar kampanye ini",
  "en": "Questions about this campaign"
 },
 "fqP": {
  "id": "Belum menemukan jawabannya? Tim Terumbu siap membantu sebelum kamu memutuskan.",
  "en": "Can’t find the answer? The Terumbu team is happy to help before you decide."
 },
 "fqCta": {
  "id": "Tanya tim Terumbu",
  "en": "Ask the Terumbu team"
 },
 "fq1q": {
  "id": "Ke mana dana donasi digunakan?",
  "en": "Where does the donation go?"
 },
 "fq1a": {
  "id": "Dana mendukung meja karang, pemantauan oleh penyelam, koordinasi dengan desa, dan bukti visual bulanan dari lokasi restorasi. Rincian pendanaan kampanye ada di bagian Transparansi.",
  "en": "Funds support coral tables, diver monitoring, village coordination, and monthly visual evidence from the restoration site. Campaign funding details are in the Transparency section."
 },
 "fq2q": {
  "id": "Bagaimana cara berdonasi?",
  "en": "How do I donate?"
 },
 "fq2a": {
  "id": "Pilih nominal di kartu dukungan, lalu lanjutkan donasi. Pembayaran dilakukan di luar situs, dan bukti pembayaran diverifikasi secara manual oleh tim.",
  "en": "Choose an amount on the support card, then continue to donate. Payment is made outside the site, and the team verifies proof of payment manually."
 },
 "fq3q": {
  "id": "Bagaimana saya tahu kegiatannya berjalan?",
  "en": "How do I know the work is happening?"
 },
 "fq3a": {
  "id": "Catatan aktivitas dan bukti dari lapangan dipublikasikan di bagian Bukti seiring pekerjaan berjalan. Bukti yang sudah ditinjau akan ditandai terverifikasi.",
  "en": "Activity records and field evidence are published in the Evidence section as the work moves forward. Evidence that has been reviewed will be marked as verified."
 },
 "fq4q": {
  "id": "Apakah perkiraan dampak itu pasti?",
  "en": "Is the impact estimate guaranteed?"
 },
 "fq4a": {
  "id": "Tidak. Perkiraan dihitung dari target pendanaan dan asumsi dampak kampanye. Dampak akhir bergantung pada kondisi lapangan dan laporan yang sudah ditinjau.",
  "en": "No. The estimate is based on the funding target and the campaign's impact assumptions. The final impact depends on field conditions and reviewed reports."
 },
 "fq5q": {
  "id": "Apakah saya bisa ikut langsung ke lokasi?",
  "en": "Can I visit the site myself?"
 },
 "fq5a": {
  "id": "Bisa. Ekspedisi Raja Ampat Coral Restoration mengajak peserta menanam fragmen karang dan belajar bersama tim lapangan lokal. Lihat bagian Ekspedisi terkait di halaman ini.",
  "en": "Yes. The Raja Ampat Coral Restoration Expedition lets participants plant coral fragments and learn with the local field team. See the Related expedition section on this page."
 },
 "fDesc": {
  "id": "Pendanaan konservasi, pengalaman lapangan, pembelajaran, dan hasil dampak yang terverifikasi untuk ekosistem pesisir Indonesia.",
  "en": "Conservation funding, field experience, learning, and verified impact for Indonesia’s coastal ecosystems."
 },
 "fCol1": {
  "id": "Platform",
  "en": "Platform"
 },
 "fCol2": {
  "id": "Tentang Kami",
  "en": "About Us"
 },
 "f1": {
  "id": "Gabung Terumbu",
  "en": "Join Terumbu"
 },
 "f2": {
  "id": "Bisnis & Korporasi",
  "en": "Business & Corporate"
 },
 "f3": {
  "id": "Mitra Kami",
  "en": "Our Partners"
 },
 "f4": {
  "id": "Kebijakan Privasi & Transparansi",
  "en": "Privacy & Transparency Policy"
 },
 "barFrom": {
  "id": "terdanai",
  "en": "funded"
 },
 "heroalt": {
  "id": "Terumbu karang yang sehat dengan banyak ikan",
  "en": "A healthy coral reef full of fish"
 },
 "u1a": {
  "id": "Fragmen karang pada dasar semen siap ditanam",
  "en": "Coral fragments on cement bases ready to be planted"
 },
 "u2a": {
  "id": "Penyelam mengamati kondisi terumbu karang",
  "en": "A diver observing the condition of the reef"
 },
 "u3a": {
  "id": "Perahu tradisional dan rumah panggung di desa pesisir",
  "en": "A traditional boat and stilt houses in a coastal village"
 },
 "u4a": {
  "id": "Penyelam memotret terumbu karang",
  "en": "A diver photographing the coral reef"
 },
 "exAlt": {
  "id": "Terumbu karang dan pulau karst di Raja Ampat",
  "en": "Coral reef and karst islands in Raja Ampat"
 },
 "x2alt": {
  "id": "Peserta snorkeling di terumbu karang",
  "en": "Participants snorkeling over a coral reef"
 },
 "x3alt": {
  "id": "Peserta naik perahu di sekitar Pulau Pramuka",
  "en": "Participants on a boat around Pramuka Island"
 },
 "phAmt": {
  "id": "0",
  "en": "0"
 },
 "progA": {
  "id": "Progres pendanaan",
  "en": "Funding progress"
 },
 "amtA": {
  "id": "Pilih nominal",
  "en": "Choose an amount"
 },
 "secA": {
  "id": "Bagian halaman",
  "en": "Page sections"
 },
 "prevA": {
  "id": "Sebelumnya",
  "en": "Previous"
 },
 "nextA": {
  "id": "Berikutnya",
  "en": "Next"
 },
 "gkA": {
  "id": "Galeri foto",
  "en": "Photo gallery"
 },
 "gkZoom": {
  "id": "Perbesar foto",
  "en": "Enlarge photo"
 },
 "seoTitle": {
  "id": "Dukung Restorasi Karang Raja Ampat | Terumbu.world",
  "en": "Restore Raja Ampat Reefs | Terumbu"
 },
 "seoDescription": {
  "id": "Bantu tim konservasi lokal menanam dan memantau 10.000 fragmen karang di Raja Ampat. Lihat progres dana, bukti kegiatan, dan mitra pelaksananya.",
  "en": "Support the local reef restoration team and follow funding progress and verified field updates."
 },
 "media_heroalt": {
  "id": "/terumbu/20261207/gal-reef.jpg",
  "en": "/terumbu/20261207/gal-reef.jpg"
 },
 "media_u1a": {
  "id": "/terumbu/20261207/act-plant.jpg",
  "en": "/terumbu/20261207/act-plant.jpg"
 },
 "media_u2a": {
  "id": "/terumbu/20261207/act-monitor.jpg",
  "en": "/terumbu/20261207/act-monitor.jpg"
 },
 "media_u3a": {
  "id": "/terumbu/20261207/act-local.jpg",
  "en": "/terumbu/20261207/act-local.jpg"
 },
 "media_u4a": {
  "id": "/terumbu/20261207/act-doc.jpg",
  "en": "/terumbu/20261207/act-doc.jpg"
 },
 "media_g2": {
  "id": "/terumbu/20261207/gal-staghorn.jpg",
  "en": "/terumbu/20261207/gal-staghorn.jpg"
 },
 "media_exAlt": {
  "id": "/terumbu/20261207/exp-rajaampat.jpg",
  "en": "/terumbu/20261207/exp-rajaampat.jpg"
 },
 "media_g1": {
  "id": "/terumbu/20261207/act-plant.jpg",
  "en": "/terumbu/20261207/act-plant.jpg"
 },
 "media_g3": {
  "id": "/terumbu/20261207/act-monitor.jpg",
  "en": "/terumbu/20261207/act-monitor.jpg"
 },
 "media_g4": {
  "id": "/terumbu/20261207/act-doc.jpg",
  "en": "/terumbu/20261207/act-doc.jpg"
 },
 "media_g5": {
  "id": "/terumbu/20261207/gal-diver.jpg",
  "en": "/terumbu/20261207/gal-diver.jpg"
 },
 "media_g6": {
  "id": "/terumbu/20261207/act-local.jpg",
  "en": "/terumbu/20261207/act-local.jpg"
 },
 "media_x2alt": {
  "id": "/terumbu/20261207/snorkel.jpg",
  "en": "/terumbu/20261207/snorkel.jpg"
 },
 "media_x3alt": {
  "id": "/terumbu/20261207/exp-boat-group.jpg",
  "en": "/terumbu/20261207/exp-boat-group.jpg"
 }
}$copy$::jsonb) ON CONFLICT (page,revision) DO NOTHING;
--> statement-breakpoint
INSERT INTO website_content (page,revision,published,content) VALUES ('campaigns',1,true,$copy${
 "skip": {
  "id": "Lewati ke konten utama",
  "en": "Skip to main content"
 },
 "nav1": {
  "id": "Ekspedisi Konservasi",
  "en": "Conservation Expeditions"
 },
 "nav2": {
  "id": "Dukung Kampanye",
  "en": "Support a Campaign"
 },
 "nav3": {
  "id": "Jejak Dampak",
  "en": "Impact Map"
 },
 "nav4": {
  "id": "Terumbu Academy",
  "en": "Terumbu Academy"
 },
 "login": {
  "id": "Masuk",
  "en": "Log in"
 },
 "join": {
  "id": "Gabung",
  "en": "Join"
 },
 "h1": {
  "id": "Dukung kampanye konservasi <em>terverifikasi</em>",
  "en": "Support <em>verified</em> conservation campaigns"
 },
 "sub": {
  "id": "Pilih proyek yang kamu pedulikan, lihat target dan progres dananya, lalu ikuti bukti kegiatannya seiring pekerjaan di lapangan berjalan.",
  "en": "Pick a project you care about, see its target and funding progress, then follow the evidence as the field work moves forward."
 },
 "seeAll": {
  "id": "Lihat semua kampanye",
  "en": "See all campaigns"
 },
 "catH": {
  "id": "Kampanye yang sedang berjalan",
  "en": "Campaigns underway"
 },
 "catP": {
  "id": "Setiap kampanye punya lokasi dan target sendiri. Bandingkan, lalu pilih yang paling dekat dengan kepedulianmu.",
  "en": "Every campaign has its own location and target. Compare them, then pick the one closest to what you care about."
 },
 "lq": {
  "id": "Cari kampanye",
  "en": "Search campaigns"
 },
 "lr": {
  "id": "Wilayah",
  "en": "Region"
 },
 "oAnyR": {
  "id": "Semua wilayah",
  "en": "All regions"
 },
 "ls": {
  "id": "Urutkan",
  "en": "Sort"
 },
 "sNew": {
  "id": "Terbaru",
  "en": "Newest"
 },
 "sPct": {
  "id": "Progres tertinggi",
  "en": "Highest progress"
 },
 "sRaised": {
  "id": "Dana terkumpul terbanyak",
  "en": "Most raised"
 },
 "cAll": {
  "id": "Semua",
  "en": "All"
 },
 "cKarang": {
  "id": "Restorasi karang",
  "en": "Coral restoration"
 },
 "cMang": {
  "id": "Restorasi mangrove",
  "en": "Mangrove restoration"
 },
 "cClean": {
  "id": "Bersih pesisir",
  "en": "Ocean cleanup"
 },
 "reset": {
  "id": "Reset filter",
  "en": "Reset filters"
 },
 "rajacat": {
  "id": "Restorasi karang",
  "en": "Coral restoration"
 },
 "rajaloc": {
  "id": "Raja Ampat, Papua Barat Daya",
  "en": "Raja Ampat, Southwest Papua"
 },
 "rajat": {
  "id": "Pulihkan Terumbu Raja Ampat",
  "en": "Restore Raja Ampat Reefs"
 },
 "rajad": {
  "id": "Bantu tim konservasi lokal menanam dan memantau 10.000 fragmen karang di zona terumbu yang rusak.",
  "en": "Help local conservation teams plant and monitor 10,000 coral fragments across damaged reef zones."
 },
 "funded": {
  "id": "terdanai",
  "en": "funded"
 },
 "raisedOf": {
  "id": "terkumpul dari",
  "en": "raised of"
 },
 "rajatg": {
  "id": "Target: 10.000 fragmen karang",
  "en": "Target: 10,000 coral fragments"
 },
 "support": {
  "id": "Dukung kampanye",
  "en": "Support this campaign"
 },
 "balicat": {
  "id": "Restorasi mangrove",
  "en": "Mangrove restoration"
 },
 "baliloc": {
  "id": "Buleleng, Bali",
  "en": "Buleleng, Bali"
 },
 "balit": {
  "id": "Perisai Mangrove untuk Bali Utara",
  "en": "Mangrove Shield for North Bali"
 },
 "balid": {
  "id": "Dukung pembibitan komunitas, hari tanam di pesisir, dan pemantauan tingkat hidup agar garis pantai lebih kuat.",
  "en": "Fund community nurseries, coastal planting days, and survival monitoring for a stronger shoreline."
 },
 "balitg": {
  "id": "Target: 25.000 bibit mangrove",
  "en": "Target: 25,000 mangrove seedlings"
 },
 "komodocat": {
  "id": "Bersih pesisir",
  "en": "Ocean cleanup"
 },
 "komodoloc": {
  "id": "Labuan Bajo, Nusa Tenggara Timur",
  "en": "Labuan Bajo, East Nusa Tenggara"
 },
 "komodot": {
  "id": "Bersihkan Pesisir Komodo",
  "en": "Cleanup Komodo Coastline"
 },
 "komodod": {
  "id": "Dukung perahu pembersih, pemilahan sampah, dan program edukasi sekolah di sekitar komunitas pulau.",
  "en": "Support cleanup boats, waste sorting, and school education programs around island communities."
 },
 "komodotg": {
  "id": "Target: 12 ton plastik terangkat",
  "en": "Target: 12 tons of plastic removed"
 },
 "emH": {
  "id": "Belum ada kampanye yang cocok",
  "en": "No matching campaigns yet"
 },
 "emP": {
  "id": "Coba ubah kata kunci atau hapus sebagian filter. Kampanye baru ditambahkan secara berkala.",
  "en": "Try changing the keyword or removing some filters. New campaigns are added regularly."
 },
 "hwH": {
  "id": "Cara kerja dukunganmu",
  "en": "How your support works"
 },
 "hwP": {
  "id": "Tiga langkah singkat dari memilih kampanye sampai melihat hasilnya.",
  "en": "Three short steps from choosing a campaign to seeing the results."
 },
 "s1h": {
  "id": "Pilih kampanye",
  "en": "Choose a campaign"
 },
 "s1p": {
  "id": "Baca target dan lokasinya, lalu pilih yang paling sesuai dengan kepedulianmu.",
  "en": "Read the target and location, then pick the one that matches what you care about."
 },
 "s2h": {
  "id": "Berikan dukunganmu",
  "en": "Give your support"
 },
 "s2p": {
  "id": "Donasi dicatat untuk kampanye yang kamu pilih dan dipakai untuk kegiatan yang tercantum di halamannya.",
  "en": "Your donation is recorded for the campaign you choose and used for the activities listed on its page."
 },
 "s3h": {
  "id": "Ikuti buktinya",
  "en": "Follow the evidence"
 },
 "s3p": {
  "id": "Lihat dokumentasi dan perkembangan kegiatan di halaman kampanye dan Peta Dampak Terumbu.",
  "en": "See documentation and progress on the campaign page and the Terumbu Impact Map."
 },
 "wyH": {
  "id": "Cara lain untuk ikut menjaga pesisir",
  "en": "Other ways to help protect the coast"
 },
 "wyP": {
  "id": "Dukungan dana hanya salah satunya. Kamu juga bisa terjun langsung atau mengajak timmu.",
  "en": "Funding is only one way. You can also join the field work or bring your team."
 },
 "w1h": {
  "id": "Ikut ekspedisi",
  "en": "Join an expedition"
 },
 "w1p": {
  "id": "Terjun langsung ke lapangan bersama pemandu dan tim konservasi lokal.",
  "en": "Get hands-on in the field with guides and local conservation teams."
 },
 "w1g": {
  "id": "Lihat ekspedisi",
  "en": "See expeditions"
 },
 "w2h": {
  "id": "Ajak perusahaanmu",
  "en": "Bring your company"
 },
 "w2p": {
  "id": "Diskusikan program CSR atau kegiatan tim di lokasi kampanye bersama Terumbu.",
  "en": "Discuss a CSR program or a team activity at a campaign site with Terumbu."
 },
 "w2g": {
  "id": "Hubungi tim kami",
  "en": "Contact our team"
 },
 "w3h": {
  "id": "Pantau jejak dampak",
  "en": "Follow the impact"
 },
 "w3p": {
  "id": "Lihat dokumentasi dan perkembangan proyek konservasi di Peta Dampak Terumbu.",
  "en": "See documentation and conservation project progress on the Terumbu Impact Map."
 },
 "w3g": {
  "id": "Buka Jejak Dampak",
  "en": "Open the Impact Map"
 },
 "ctH": {
  "id": "Belum yakin harus mulai dari mana?",
  "en": "Not sure where to start?"
 },
 "ctP": {
  "id": "Ceritakan hal yang kamu pedulikan. Tim Terumbu bantu mencarikan kampanye atau ekspedisi yang paling cocok.",
  "en": "Tell us what you care about. The Terumbu team will help find the campaign or expedition that fits best."
 },
 "ctCta": {
  "id": "Konsultasikan dengan Kami",
  "en": "Talk to Us"
 },
 "fqH": {
  "id": "Pertanyaan seputar dukungan kampanye",
  "en": "Questions about supporting campaigns"
 },
 "fqP": {
  "id": "Belum menemukan jawabannya? Tim Terumbu siap membantu sebelum kamu memutuskan.",
  "en": "Can’t find the answer? The Terumbu team is happy to help before you decide."
 },
 "fqCta": {
  "id": "Tanya tim Terumbu",
  "en": "Ask the Terumbu team"
 },
 "fq1q": {
  "id": "Ke mana dana donasi digunakan?",
  "en": "Where does the donation go?"
 },
 "fq1a": {
  "id": "Dana dicatat per kampanye dan digunakan untuk kegiatan yang tercantum di halaman kampanye tersebut, misalnya pembibitan, penanaman, pemantauan, dan operasional tim lokal. Rinciannya ada di halaman masing-masing kampanye.",
  "en": "Funds are recorded per campaign and used for the activities listed on that campaign's page, such as nurseries, planting, monitoring, and local team operations. Details are on each campaign page."
 },
 "fq2q": {
  "id": "Bagaimana saya tahu kegiatannya benar-benar berjalan?",
  "en": "How do I know the work is really happening?"
 },
 "fq2a": {
  "id": "Dokumentasi dan perkembangan kegiatan dapat diikuti lewat halaman kampanye dan Peta Dampak Terumbu seiring pekerjaan di lapangan berjalan.",
  "en": "Documentation and progress can be followed on the campaign page and the Terumbu Impact Map as the field work moves forward."
 },
 "fq3q": {
  "id": "Berapa nominal donasi yang bisa saya berikan?",
  "en": "How much can I donate?"
 },
 "fq3a": {
  "id": "Pilihan nominal ditampilkan di halaman donasi setiap kampanye. Nominal pada halaman ini bisa kamu lihat dalam rupiah, dolar AS, yen, atau euro lewat pilihan mata uang di menu.",
  "en": "Amount options are shown on each campaign's donation page. Amounts on this page can be viewed in rupiah, US dollars, yen, or euros using the currency selector in the menu."
 },
 "fq4q": {
  "id": "Apa bedanya mendukung kampanye dengan ikut ekspedisi?",
  "en": "What is the difference between supporting a campaign and joining an expedition?"
 },
 "fq4a": {
  "id": "Kampanye adalah dukungan dana untuk proyek konservasi di suatu lokasi. Ekspedisi adalah perjalanan di mana kamu ikut terjun langsung ke lapangan bersama tim lokal. Keduanya bisa kamu lakukan bersamaan.",
  "en": "A campaign is financial support for a conservation project at a location. An expedition is a trip where you join the field work with the local team. You can do both."
 },
 "fq5q": {
  "id": "Apakah perusahaan atau komunitas bisa mendukung kampanye?",
  "en": "Can a company or community support a campaign?"
 },
 "fq5a": {
  "id": "Bisa. Hubungi tim Terumbu lewat WhatsApp untuk membahas dukungan bersama, program CSR, atau kegiatan komunitas di lokasi kampanye.",
  "en": "Yes. Contact the Terumbu team on WhatsApp to discuss joint support, CSR programs, or community activities at a campaign site."
 },
 "fq6q": {
  "id": "Bagaimana jika target dana belum tercapai?",
  "en": "What if the funding target is not reached?"
 },
 "fq6a": {
  "id": "Ketentuan penggunaan dana mengikuti keterangan di halaman kampanye dan Kebijakan Privasi & Transparansi Terumbu. Jika kamu butuh kepastian untuk kampanye tertentu, tanyakan ke tim sebelum berdonasi.",
  "en": "How funds are used follows the campaign page and Terumbu's Privacy & Transparency Policy. If you need clarity for a specific campaign, ask the team before donating."
 },
 "fqMore": {
  "id": "Lihat semua pertanyaan",
  "en": "Show all questions"
 },
 "fDesc": {
  "id": "Pendanaan konservasi, pengalaman lapangan, pembelajaran, dan hasil dampak yang terverifikasi untuk ekosistem pesisir Indonesia.",
  "en": "Conservation funding, field experience, learning, and verified impact for Indonesia’s coastal ecosystems."
 },
 "fCol1": {
  "id": "Platform",
  "en": "Platform"
 },
 "fCol2": {
  "id": "Tentang Kami",
  "en": "About Us"
 },
 "f1": {
  "id": "Gabung Terumbu",
  "en": "Join Terumbu"
 },
 "f2": {
  "id": "Bisnis & Korporasi",
  "en": "Business & Corporate"
 },
 "f3": {
  "id": "Mitra Kami",
  "en": "Our Partners"
 },
 "f4": {
  "id": "Kebijakan Privasi & Transparansi",
  "en": "Privacy & Transparency Policy"
 },
 "heroalt": {
  "id": "Terumbu karang yang sehat dengan banyak ikan",
  "en": "A healthy coral reef full of fish"
 },
 "rajaalt": {
  "id": "Terumbu karang di Raja Ampat",
  "en": "Coral reef in Raja Ampat"
 },
 "balialt": {
  "id": "Bibit mangrove ditanam di pesisir Bali Utara",
  "en": "Mangrove seedlings planted on the coast of North Bali"
 },
 "komodoalt": {
  "id": "Relawan membersihkan sampah di pantai",
  "en": "Volunteers cleaning up waste on the beach"
 },
 "w1alt": {
  "id": "Desa pesisir",
  "en": "Coastal village"
 },
 "w2alt": {
  "id": "Relawan bekerja bersama di pantai",
  "en": "Volunteers working together on the beach"
 },
 "w3alt": {
  "id": "Penyelam di atas terumbu karang",
  "en": "A diver over a coral reef"
 },
 "phq": {
  "id": "Nama proyek atau lokasi",
  "en": "Project name or location"
 },
 "fA": {
  "id": "Filter kampanye",
  "en": "Campaign filters"
 },
 "catA": {
  "id": "Kategori kampanye",
  "en": "Campaign categories"
 },
 "progA": {
  "id": "Progres pendanaan",
  "en": "Funding progress"
 },
 "pgA": {
  "id": "Halaman kampanye",
  "en": "Campaign pages"
 },
 "prevA": {
  "id": "Sebelumnya",
  "en": "Previous"
 },
 "nextA": {
  "id": "Berikutnya",
  "en": "Next"
 },
 "seoTitle": {
  "id": "Kampanye Konservasi Pesisir Terverifikasi | Terumbu.world",
  "en": "Verified Conservation Campaigns"
 },
 "seoDescription": {
  "id": "Dukung kampanye restorasi karang, mangrove, dan bersih pesisir di Indonesia. Lihat target, progres dana, dan ikuti bukti kegiatannya.",
  "en": "Support reef, mangrove and coastal cleanup projects. Explore funding goals and follow field updates."
 },
 "media_heroalt": {
  "id": "/terumbu/20261207/gal-reef.jpg",
  "en": "/terumbu/20261207/gal-reef.jpg"
 },
 "media_rajaalt": {
  "id": "/terumbu/20261207/camp-reef.jpg",
  "en": "/terumbu/20261207/camp-reef.jpg"
 },
 "media_balialt": {
  "id": "/terumbu/20261207/camp-mangrove.jpg",
  "en": "/terumbu/20261207/camp-mangrove.jpg"
 },
 "media_komodoalt": {
  "id": "/terumbu/20261207/camp-cleanup.jpg",
  "en": "/terumbu/20261207/camp-cleanup.jpg"
 },
 "media_w1alt": {
  "id": "/terumbu/20261207/act-local.jpg",
  "en": "/terumbu/20261207/act-local.jpg"
 },
 "media_w2alt": {
  "id": "/terumbu/20261207/gal-volunteers.jpg",
  "en": "/terumbu/20261207/gal-volunteers.jpg"
 },
 "media_w3alt": {
  "id": "/terumbu/20261207/gal-diver.jpg",
  "en": "/terumbu/20261207/gal-diver.jpg"
 }
}$copy$::jsonb) ON CONFLICT (page,revision) DO NOTHING;
--> statement-breakpoint
INSERT INTO website_content (page,revision,published,content) VALUES ('campaigns',2,false,$copy${
 "skip": {
  "id": "Lewati ke konten utama",
  "en": "Skip to main content"
 },
 "nav1": {
  "id": "Ekspedisi Konservasi",
  "en": "Conservation Expeditions"
 },
 "nav2": {
  "id": "Dukung Kampanye",
  "en": "Support a Campaign"
 },
 "nav3": {
  "id": "Jejak Dampak",
  "en": "Impact Map"
 },
 "nav4": {
  "id": "Terumbu Academy",
  "en": "Terumbu Academy"
 },
 "login": {
  "id": "Masuk",
  "en": "Log in"
 },
 "join": {
  "id": "Gabung",
  "en": "Join"
 },
 "h1": {
  "id": "Dukung kampanye konservasi <em>terverifikasi</em>",
  "en": "Support <em>verified</em> conservation campaigns"
 },
 "sub": {
  "id": "Pilih proyek yang kamu pedulikan, lihat target dan progres dananya, lalu ikuti bukti kegiatannya seiring pekerjaan di lapangan berjalan.",
  "en": "Pick a project you care about, see its target and funding progress, then follow the evidence as the field work moves forward."
 },
 "seeAll": {
  "id": "Lihat semua kampanye",
  "en": "See all campaigns"
 },
 "catH": {
  "id": "Kampanye yang sedang berjalan",
  "en": "Campaigns underway"
 },
 "catP": {
  "id": "Setiap kampanye punya lokasi dan target sendiri. Bandingkan, lalu pilih yang paling dekat dengan kepedulianmu.",
  "en": "Every campaign has its own location and target. Compare them, then pick the one closest to what you care about."
 },
 "lq": {
  "id": "Cari kampanye",
  "en": "Search campaigns"
 },
 "lr": {
  "id": "Wilayah",
  "en": "Region"
 },
 "oAnyR": {
  "id": "Semua wilayah",
  "en": "All regions"
 },
 "ls": {
  "id": "Urutkan",
  "en": "Sort"
 },
 "sNew": {
  "id": "Terbaru",
  "en": "Newest"
 },
 "sPct": {
  "id": "Progres tertinggi",
  "en": "Highest progress"
 },
 "sRaised": {
  "id": "Dana terkumpul terbanyak",
  "en": "Most raised"
 },
 "cAll": {
  "id": "Semua",
  "en": "All"
 },
 "cKarang": {
  "id": "Restorasi karang",
  "en": "Coral restoration"
 },
 "cMang": {
  "id": "Restorasi mangrove",
  "en": "Mangrove restoration"
 },
 "cClean": {
  "id": "Bersih pesisir",
  "en": "Ocean cleanup"
 },
 "reset": {
  "id": "Reset filter",
  "en": "Reset filters"
 },
 "rajacat": {
  "id": "Restorasi karang",
  "en": "Coral restoration"
 },
 "rajaloc": {
  "id": "Raja Ampat, Papua Barat Daya",
  "en": "Raja Ampat, Southwest Papua"
 },
 "rajat": {
  "id": "Pulihkan Terumbu Raja Ampat",
  "en": "Restore Raja Ampat Reefs"
 },
 "rajad": {
  "id": "Bantu tim konservasi lokal menanam dan memantau 10.000 fragmen karang di zona terumbu yang rusak.",
  "en": "Help local conservation teams plant and monitor 10,000 coral fragments across damaged reef zones."
 },
 "funded": {
  "id": "terdanai",
  "en": "funded"
 },
 "raisedOf": {
  "id": "terkumpul dari",
  "en": "raised of"
 },
 "rajatg": {
  "id": "Target: 10.000 fragmen karang",
  "en": "Target: 10,000 coral fragments"
 },
 "support": {
  "id": "Dukung kampanye",
  "en": "Support this campaign"
 },
 "balicat": {
  "id": "Restorasi mangrove",
  "en": "Mangrove restoration"
 },
 "baliloc": {
  "id": "Buleleng, Bali",
  "en": "Buleleng, Bali"
 },
 "balit": {
  "id": "Perisai Mangrove untuk Bali Utara",
  "en": "Mangrove Shield for North Bali"
 },
 "balid": {
  "id": "Dukung pembibitan komunitas, hari tanam di pesisir, dan pemantauan tingkat hidup agar garis pantai lebih kuat.",
  "en": "Fund community nurseries, coastal planting days, and survival monitoring for a stronger shoreline."
 },
 "balitg": {
  "id": "Target: 25.000 bibit mangrove",
  "en": "Target: 25,000 mangrove seedlings"
 },
 "komodocat": {
  "id": "Bersih pesisir",
  "en": "Ocean cleanup"
 },
 "komodoloc": {
  "id": "Labuan Bajo, Nusa Tenggara Timur",
  "en": "Labuan Bajo, East Nusa Tenggara"
 },
 "komodot": {
  "id": "Bersihkan Pesisir Komodo",
  "en": "Cleanup Komodo Coastline"
 },
 "komodod": {
  "id": "Dukung perahu pembersih, pemilahan sampah, dan program edukasi sekolah di sekitar komunitas pulau.",
  "en": "Support cleanup boats, waste sorting, and school education programs around island communities."
 },
 "komodotg": {
  "id": "Target: 12 ton plastik terangkat",
  "en": "Target: 12 tons of plastic removed"
 },
 "emH": {
  "id": "Belum ada kampanye yang cocok",
  "en": "No matching campaigns yet"
 },
 "emP": {
  "id": "Coba ubah kata kunci atau hapus sebagian filter. Kampanye baru ditambahkan secara berkala.",
  "en": "Try changing the keyword or removing some filters. New campaigns are added regularly."
 },
 "hwH": {
  "id": "Cara kerja dukunganmu",
  "en": "How your support works"
 },
 "hwP": {
  "id": "Tiga langkah singkat dari memilih kampanye sampai melihat hasilnya.",
  "en": "Three short steps from choosing a campaign to seeing the results."
 },
 "s1h": {
  "id": "Pilih kampanye",
  "en": "Choose a campaign"
 },
 "s1p": {
  "id": "Baca target dan lokasinya, lalu pilih yang paling sesuai dengan kepedulianmu.",
  "en": "Read the target and location, then pick the one that matches what you care about."
 },
 "s2h": {
  "id": "Berikan dukunganmu",
  "en": "Give your support"
 },
 "s2p": {
  "id": "Donasi dicatat untuk kampanye yang kamu pilih dan dipakai untuk kegiatan yang tercantum di halamannya.",
  "en": "Your donation is recorded for the campaign you choose and used for the activities listed on its page."
 },
 "s3h": {
  "id": "Ikuti buktinya",
  "en": "Follow the evidence"
 },
 "s3p": {
  "id": "Lihat dokumentasi dan perkembangan kegiatan di halaman kampanye dan Peta Dampak Terumbu.",
  "en": "See documentation and progress on the campaign page and the Terumbu Impact Map."
 },
 "wyH": {
  "id": "Cara lain untuk ikut menjaga pesisir",
  "en": "Other ways to help protect the coast"
 },
 "wyP": {
  "id": "Dukungan dana hanya salah satunya. Kamu juga bisa terjun langsung atau mengajak timmu.",
  "en": "Funding is only one way. You can also join the field work or bring your team."
 },
 "w1h": {
  "id": "Ikut ekspedisi",
  "en": "Join an expedition"
 },
 "w1p": {
  "id": "Terjun langsung ke lapangan bersama pemandu dan tim konservasi lokal.",
  "en": "Get hands-on in the field with guides and local conservation teams."
 },
 "w1g": {
  "id": "Lihat ekspedisi",
  "en": "See expeditions"
 },
 "w2h": {
  "id": "Ajak perusahaanmu",
  "en": "Bring your company"
 },
 "w2p": {
  "id": "Diskusikan program CSR atau kegiatan tim di lokasi kampanye bersama Terumbu.",
  "en": "Discuss a CSR program or a team activity at a campaign site with Terumbu."
 },
 "w2g": {
  "id": "Hubungi tim kami",
  "en": "Contact our team"
 },
 "w3h": {
  "id": "Pantau jejak dampak",
  "en": "Follow the impact"
 },
 "w3p": {
  "id": "Lihat dokumentasi dan perkembangan proyek konservasi di Peta Dampak Terumbu.",
  "en": "See documentation and conservation project progress on the Terumbu Impact Map."
 },
 "w3g": {
  "id": "Buka Jejak Dampak",
  "en": "Open the Impact Map"
 },
 "ctH": {
  "id": "Belum yakin harus mulai dari mana?",
  "en": "Not sure where to start?"
 },
 "ctP": {
  "id": "Ceritakan hal yang kamu pedulikan. Tim Terumbu bantu mencarikan kampanye atau ekspedisi yang paling cocok.",
  "en": "Tell us what you care about. The Terumbu team will help find the campaign or expedition that fits best."
 },
 "ctCta": {
  "id": "Konsultasikan dengan Kami",
  "en": "Talk to Us"
 },
 "fqH": {
  "id": "Pertanyaan seputar dukungan kampanye",
  "en": "Questions about supporting campaigns"
 },
 "fqP": {
  "id": "Belum menemukan jawabannya? Tim Terumbu siap membantu sebelum kamu memutuskan.",
  "en": "Can’t find the answer? The Terumbu team is happy to help before you decide."
 },
 "fqCta": {
  "id": "Tanya tim Terumbu",
  "en": "Ask the Terumbu team"
 },
 "fq1q": {
  "id": "Ke mana dana donasi digunakan?",
  "en": "Where does the donation go?"
 },
 "fq1a": {
  "id": "Dana dicatat per kampanye dan digunakan untuk kegiatan yang tercantum di halaman kampanye tersebut, misalnya pembibitan, penanaman, pemantauan, dan operasional tim lokal. Rinciannya ada di halaman masing-masing kampanye.",
  "en": "Funds are recorded per campaign and used for the activities listed on that campaign's page, such as nurseries, planting, monitoring, and local team operations. Details are on each campaign page."
 },
 "fq2q": {
  "id": "Bagaimana saya tahu kegiatannya benar-benar berjalan?",
  "en": "How do I know the work is really happening?"
 },
 "fq2a": {
  "id": "Dokumentasi dan perkembangan kegiatan dapat diikuti lewat halaman kampanye dan Peta Dampak Terumbu seiring pekerjaan di lapangan berjalan.",
  "en": "Documentation and progress can be followed on the campaign page and the Terumbu Impact Map as the field work moves forward."
 },
 "fq3q": {
  "id": "Berapa nominal donasi yang bisa saya berikan?",
  "en": "How much can I donate?"
 },
 "fq3a": {
  "id": "Pilihan nominal ditampilkan di halaman donasi setiap kampanye. Nominal pada halaman ini bisa kamu lihat dalam rupiah, dolar AS, yen, atau euro lewat pilihan mata uang di menu.",
  "en": "Amount options are shown on each campaign's donation page. Amounts on this page can be viewed in rupiah, US dollars, yen, or euros using the currency selector in the menu."
 },
 "fq4q": {
  "id": "Apa bedanya mendukung kampanye dengan ikut ekspedisi?",
  "en": "What is the difference between supporting a campaign and joining an expedition?"
 },
 "fq4a": {
  "id": "Kampanye adalah dukungan dana untuk proyek konservasi di suatu lokasi. Ekspedisi adalah perjalanan di mana kamu ikut terjun langsung ke lapangan bersama tim lokal. Keduanya bisa kamu lakukan bersamaan.",
  "en": "A campaign is financial support for a conservation project at a location. An expedition is a trip where you join the field work with the local team. You can do both."
 },
 "fq5q": {
  "id": "Apakah perusahaan atau komunitas bisa mendukung kampanye?",
  "en": "Can a company or community support a campaign?"
 },
 "fq5a": {
  "id": "Bisa. Hubungi tim Terumbu lewat WhatsApp untuk membahas dukungan bersama, program CSR, atau kegiatan komunitas di lokasi kampanye.",
  "en": "Yes. Contact the Terumbu team on WhatsApp to discuss joint support, CSR programs, or community activities at a campaign site."
 },
 "fq6q": {
  "id": "Bagaimana jika target dana belum tercapai?",
  "en": "What if the funding target is not reached?"
 },
 "fq6a": {
  "id": "Ketentuan penggunaan dana mengikuti keterangan di halaman kampanye dan Kebijakan Privasi & Transparansi Terumbu. Jika kamu butuh kepastian untuk kampanye tertentu, tanyakan ke tim sebelum berdonasi.",
  "en": "How funds are used follows the campaign page and Terumbu's Privacy & Transparency Policy. If you need clarity for a specific campaign, ask the team before donating."
 },
 "fqMore": {
  "id": "Lihat semua pertanyaan",
  "en": "Show all questions"
 },
 "fDesc": {
  "id": "Pendanaan konservasi, pengalaman lapangan, pembelajaran, dan hasil dampak yang terverifikasi untuk ekosistem pesisir Indonesia.",
  "en": "Conservation funding, field experience, learning, and verified impact for Indonesia’s coastal ecosystems."
 },
 "fCol1": {
  "id": "Platform",
  "en": "Platform"
 },
 "fCol2": {
  "id": "Tentang Kami",
  "en": "About Us"
 },
 "f1": {
  "id": "Gabung Terumbu",
  "en": "Join Terumbu"
 },
 "f2": {
  "id": "Bisnis & Korporasi",
  "en": "Business & Corporate"
 },
 "f3": {
  "id": "Mitra Kami",
  "en": "Our Partners"
 },
 "f4": {
  "id": "Kebijakan Privasi & Transparansi",
  "en": "Privacy & Transparency Policy"
 },
 "heroalt": {
  "id": "Terumbu karang yang sehat dengan banyak ikan",
  "en": "A healthy coral reef full of fish"
 },
 "rajaalt": {
  "id": "Terumbu karang di Raja Ampat",
  "en": "Coral reef in Raja Ampat"
 },
 "balialt": {
  "id": "Bibit mangrove ditanam di pesisir Bali Utara",
  "en": "Mangrove seedlings planted on the coast of North Bali"
 },
 "komodoalt": {
  "id": "Relawan membersihkan sampah di pantai",
  "en": "Volunteers cleaning up waste on the beach"
 },
 "w1alt": {
  "id": "Peserta bersiap berangkat dengan perahu",
  "en": "Participants getting ready to set off by boat"
 },
 "w2alt": {
  "id": "Relawan bekerja bersama di pantai",
  "en": "Volunteers working together on the beach"
 },
 "w3alt": {
  "id": "Penyelam di atas terumbu karang",
  "en": "A diver over a coral reef"
 },
 "phq": {
  "id": "Nama proyek atau lokasi",
  "en": "Project name or location"
 },
 "fA": {
  "id": "Filter kampanye",
  "en": "Campaign filters"
 },
 "catA": {
  "id": "Kategori kampanye",
  "en": "Campaign categories"
 },
 "progA": {
  "id": "Progres pendanaan",
  "en": "Funding progress"
 },
 "pgA": {
  "id": "Halaman kampanye",
  "en": "Campaign pages"
 },
 "prevA": {
  "id": "Sebelumnya",
  "en": "Previous"
 },
 "nextA": {
  "id": "Berikutnya",
  "en": "Next"
 },
 "seoTitle": {
  "id": "Kampanye Konservasi Pesisir Terverifikasi | Terumbu.world",
  "en": "Verified Conservation Campaigns"
 },
 "seoDescription": {
  "id": "Dukung kampanye restorasi karang, mangrove, dan bersih pesisir di Indonesia. Lihat target, progres dana, dan ikuti bukti kegiatannya.",
  "en": "Support reef, mangrove and coastal cleanup projects. Explore funding goals and follow field updates."
 },
 "media_heroalt": {
  "id": "/terumbu/20261207/gal-reef.jpg",
  "en": "/terumbu/20261207/gal-reef.jpg"
 },
 "media_rajaalt": {
  "id": "/terumbu/20261207/camp-reef.jpg",
  "en": "/terumbu/20261207/camp-reef.jpg"
 },
 "media_balialt": {
  "id": "/terumbu/20261207/camp-mangrove.jpg",
  "en": "/terumbu/20261207/camp-mangrove.jpg"
 },
 "media_komodoalt": {
  "id": "/terumbu/20261207/camp-cleanup.jpg",
  "en": "/terumbu/20261207/camp-cleanup.jpg"
 },
 "media_w1alt": {
  "id": "/terumbu/20261207/story-boat.jpg",
  "en": "/terumbu/20261207/story-boat.jpg"
 },
 "media_w2alt": {
  "id": "/terumbu/20261207/gal-volunteers.jpg",
  "en": "/terumbu/20261207/gal-volunteers.jpg"
 },
 "media_w3alt": {
  "id": "/terumbu/20261207/gal-diver.jpg",
  "en": "/terumbu/20261207/gal-diver.jpg"
 }
}$copy$::jsonb) ON CONFLICT (page,revision) DO NOTHING;
--> statement-breakpoint
INSERT INTO website_content (page,revision,published,content) VALUES ('expedition-detail',1,true,$copy${
 "skip": {
  "id": "Lewati ke konten utama",
  "en": "Skip to main content"
 },
 "nav1": {
  "id": "Ekspedisi Konservasi",
  "en": "Conservation Expeditions"
 },
 "nav2": {
  "id": "Dukung Kampanye",
  "en": "Support a Campaign"
 },
 "nav3": {
  "id": "Jejak Dampak",
  "en": "Impact Map"
 },
 "nav4": {
  "id": "Terumbu Academy",
  "en": "Terumbu Academy"
 },
 "login": {
  "id": "Masuk",
  "en": "Log in"
 },
 "join": {
  "id": "Gabung",
  "en": "Join"
 },
 "crumb1": {
  "id": "Ekspedisi",
  "en": "Expeditions"
 },
 "hchip": {
  "id": "Restorasi karang · Raja Ampat",
  "en": "Coral restoration · Raja Ampat"
 },
 "sub": {
  "id": "Empat hari menanam fragmen karang, ikut memantau terumbu, dan belajar langsung dari tim lapangan lokal di Raja Ampat, Papua Barat Daya.",
  "en": "Four days planting coral fragments, joining reef monitoring, and learning directly from local field teams in Raja Ampat, Southwest Papua."
 },
 "fDur": {
  "id": "4 hari / 3 malam",
  "en": "4 days / 3 nights"
 },
 "hCta": {
  "id": "Cek ketersediaan",
  "en": "Check availability"
 },
 "hCta2": {
  "id": "Lihat ekspedisi lainnya",
  "en": "See other expeditions"
 },
 "from": {
  "id": "Harga mulai dari",
  "en": "Price from"
 },
 "perPax": {
  "id": "/ peserta",
  "en": "/ participant"
 },
 "bkT": {
  "id": "Rencanakan tripmu",
  "en": "Plan your trip"
 },
 "bDate": {
  "id": "Tanggal berangkat yang kamu mau",
  "en": "Preferred departure date"
 },
 "bPaxL": {
  "id": "Jumlah peserta",
  "en": "Participants"
 },
 "est": {
  "id": "Perkiraan biaya",
  "en": "Estimated cost"
 },
 "bGo": {
  "id": "Tanya ketersediaan lewat WhatsApp",
  "en": "Ask about availability on WhatsApp"
 },
 "bNote": {
  "id": "Belum ada pembayaran di langkah ini. Tim Terumbu mengecek tanggal dan mitra lokal dulu, lalu mengirim detail pemesanan.",
  "en": "No payment at this step. The Terumbu team checks dates and local partners first, then sends the booking details."
 },
 "doH": {
  "id": "Yang akan kamu lakukan di sana",
  "en": "What you will do there"
 },
 "doP": {
  "id": "Bukan sekadar menyelam dan berfoto. Kamu ikut mengerjakan pemulihan terumbu bersama orang yang merawatnya setiap hari.",
  "en": "It is more than diving and taking photos. You help restore the reef alongside the people who look after it every day."
 },
 "a1h": {
  "id": "Menanam fragmen karang",
  "en": "Plant coral fragments"
 },
 "a1p": {
  "id": "Belajar teknik transplantasi dari tim lapangan, lalu ikut menanam fragmen di area terumbu yang sedang dipulihkan.",
  "en": "Learn transplanting techniques from the field team, then help plant fragments in a reef area being restored."
 },
 "a2h": {
  "id": "Memantau kondisi terumbu",
  "en": "Monitor reef condition"
 },
 "a2p": {
  "id": "Mencatat pertumbuhan karang dan kondisi lokasi restorasi, supaya perkembangannya bisa diikuti dari waktu ke waktu.",
  "en": "Record coral growth and the condition of restoration sites so progress can be followed over time."
 },
 "a3h": {
  "id": "Belajar dari tim lokal",
  "en": "Learn from the local team"
 },
 "a3p": {
  "id": "Dengar langsung pengalaman orang yang menjaga perairan ini, dari membaca kondisi laut sampai kebiasaan merawat terumbu.",
  "en": "Hear first-hand from the people who protect these waters, from reading sea conditions to everyday reef care."
 },
 "a4h": {
  "id": "Mendokumentasikan perjalanan",
  "en": "Document the journey"
 },
 "a4p": {
  "id": "Dokumentasi kegiatan dan perkembangan proyek dapat kamu ikuti lewat Peta Dampak Terumbu.",
  "en": "You can follow activity documentation and project progress through the Terumbu Impact Map."
 },
 "itH": {
  "id": "Rangkaian 4 hari",
  "en": "The 4-day itinerary"
 },
 "itP": {
  "id": "Contoh alur perjalanan. Urutan dan jam kegiatan menyesuaikan cuaca, pasang surut, dan kondisi laut.",
  "en": "A sample flow. The order and timing of activities follow the weather, tides, and sea conditions."
 },
 "inH": {
  "id": "Apa saja yang termasuk",
  "en": "What is included"
 },
 "inP": {
  "id": "Rincian akhir dikonfirmasi tim Terumbu sebelum pembayaran.",
  "en": "The Terumbu team confirms the final details before payment."
 },
 "yesH": {
  "id": "Sudah termasuk",
  "en": "Included"
 },
 "noH": {
  "id": "Belum termasuk",
  "en": "Not included"
 },
 "glH": {
  "id": "Seperti apa suasananya",
  "en": "What it feels like"
 },
 "glP": {
  "id": "Geser foto atau pilih thumbnail untuk melihat suasana perjalanan.",
  "en": "Swipe or pick a thumbnail to see the atmosphere of the trip."
 },
 "gtag": {
  "id": "Raja Ampat",
  "en": "Raja Ampat"
 },
 "heroalt": {
  "id": "Terumbu karang dan pulau karst di Raja Ampat",
  "en": "Coral reef and karst islands in Raja Ampat"
 },
 "g2": {
  "id": "Karang yang sudah ditanam kembali di terumbu",
  "en": "Coral that has been replanted on the reef"
 },
 "g3": {
  "id": "Terumbu karang yang sehat dengan banyak ikan",
  "en": "A healthy reef full of fish"
 },
 "g4": {
  "id": "Snorkeling mengenal terumbu",
  "en": "Snorkeling to get to know the reef"
 },
 "g5": {
  "id": "Penyelam di atas terumbu karang",
  "en": "A diver over the coral reef"
 },
 "g6": {
  "id": "Desa pesisir",
  "en": "Coastal village"
 },
 "imChip": {
  "id": "Ikut mendukung pemulihan",
  "en": "Support the recovery"
 },
 "imH": {
  "id": "Trip ini terhubung dengan kampanye restorasi",
  "en": "This trip is connected to a restoration campaign"
 },
 "imP": {
  "id": "Kegiatan di lapangan berjalan bersama tim konservasi lokal. Kamu bisa mengikuti perkembangan proyeknya dan ikut mendukung lewat kampanye, bahkan sebelum atau sesudah berangkat.",
  "en": "Field activities run together with local conservation teams. You can follow the project’s progress and support it through the campaign, before or after you travel."
 },
 "imC1": {
  "id": "Lihat kampanye Raja Ampat",
  "en": "See the Raja Ampat campaign"
 },
 "imC2": {
  "id": "Buka Jejak Dampak",
  "en": "Open the Impact Map"
 },
 "ctH": {
  "id": "Siap menanam karang di Raja Ampat?",
  "en": "Ready to plant coral in Raja Ampat?"
 },
 "ctP": {
  "id": "Ceritakan tanggal yang kamu mau dan jumlah peserta. Tim Terumbu bantu mengecek ketersediaan dan menyusun perjalananmu.",
  "en": "Tell us your preferred date and number of participants. The Terumbu team will check availability and help shape your trip."
 },
 "ctCta": {
  "id": "Konsultasikan dengan Kami",
  "en": "Talk to Us"
 },
 "fqH": {
  "id": "Pertanyaan yang sering ditanyakan",
  "en": "Frequently asked questions"
 },
 "fqP": {
  "id": "Belum menemukan jawabannya? Tim Terumbu siap membantu sebelum kamu memutuskan.",
  "en": "Can’t find the answer? The Terumbu team is happy to help before you decide."
 },
 "fqCta": {
  "id": "Tanya tim Terumbu",
  "en": "Ask the Terumbu team"
 },
 "fq1q": {
  "id": "Apakah saya harus bisa menyelam?",
  "en": "Do I need to know how to dive?"
 },
 "fq1a": {
  "id": "Tidak ada syarat kemampuan menyelam yang sudah dipastikan di halaman ini. Kegiatan yang melibatkan air akan dijelaskan di detail perjalanan, dan pemandu memberi pengarahan sebelum kegiatan dimulai. Sampaikan kemampuan berenangmu saat konsultasi supaya tim bisa menyesuaikan.",
  "en": "No diving requirement has been confirmed on this page. Water activities are explained in the trip details, and guides give a briefing before each activity. Tell us how well you swim during the consultation so the team can adjust."
 },
 "fq2q": {
  "id": "Siapa yang cocok ikut ekspedisi ini?",
  "en": "Who is this expedition for?"
 },
 "fq2a": {
  "id": "Wisatawan, komunitas, sekolah, dan tim perusahaan bisa ikut. Setiap kelompok punya kebutuhan berbeda, jadi ceritakan siapa saja pesertanya dan tim akan membantu menyesuaikan kegiatan.",
  "en": "Travelers, communities, schools, and company teams can join. Each group has different needs, so tell us who is coming and the team will help adjust the activities."
 },
 "fq3q": {
  "id": "Bagaimana cara menuju Raja Ampat?",
  "en": "How do I get to Raja Ampat?"
 },
 "fq3a": {
  "id": "Tiket menuju titik keberangkatan belum termasuk dalam biaya ekspedisi. Setelah tanggal terkonfirmasi, tim Terumbu mengirimkan titik temu dan saran rute perjalanan.",
  "en": "Tickets to the departure point are not included in the expedition fee. Once the date is confirmed, the Terumbu team sends the meeting point and suggested travel routes."
 },
 "fq4q": {
  "id": "Kapan saya bisa berangkat?",
  "en": "When can I go?"
 },
 "fq4a": {
  "id": "Jadwal bergantung pada ketersediaan tim lapangan, cuaca, kondisi laut, dan jumlah peserta. Tulis tanggal yang kamu mau lewat formulir di atas, lalu tim akan mengecek dan menyarankan pilihan yang paling cocok.",
  "en": "The schedule depends on field team availability, weather, sea conditions, and the number of participants. Enter your preferred date in the form above and the team will check and suggest the best option."
 },
 "fq5q": {
  "id": "Apa yang perlu saya bawa?",
  "en": "What should I bring?"
 },
 "fq5a": {
  "id": "Umumnya pakaian nyaman, alas kaki sesuai medan, pelindung matahari, obat pribadi, botol minum, dan tas tahan air. Daftar perlengkapan lengkap dikirim sebelum keberangkatan.",
  "en": "Generally comfortable clothes, footwear suited to the terrain, sun protection, personal medication, a water bottle, and a waterproof bag. The full packing list is sent before departure."
 },
 "fq6q": {
  "id": "Bagaimana jika cuaca tidak memungkinkan?",
  "en": "What if the weather doesn't allow the trip?"
 },
 "fq6a": {
  "id": "Rute dan kegiatan bisa berubah mengikuti cuaca, kondisi laut, dan pasang surut. Jika perlu perubahan, tim Terumbu bersama mitra lokal menyiapkan kegiatan pengganti atau penyesuaian jadwal.",
  "en": "Routes and activities can change with the weather, sea conditions, and tides. If a change is needed, the Terumbu team and local partners prepare alternative activities or a schedule adjustment."
 },
 "fq7q": {
  "id": "Bagaimana ekspedisi ini mendukung konservasi?",
  "en": "How does this expedition support conservation?"
 },
 "fq7a": {
  "id": "Kegiatan dirancang bersama mitra lokal dan mengikuti kebutuhan di lokasi. Kontribusi peserta dapat mendukung kegiatan lapangan, pemandu, dan operasional lokal. Perkembangan proyek dapat diikuti lewat Peta Dampak Terumbu.",
  "en": "Activities are designed with local partners and follow the needs of the site. Participant contributions can support field activities, guides, and local operations. Project progress can be followed on the Terumbu Impact Map."
 },
 "fq8q": {
  "id": "Bagaimana cara memesan?",
  "en": "How do I book?"
 },
 "fq8a": {
  "id": "Isi tanggal dan jumlah peserta di formulir, lalu kirim lewat WhatsApp. Tim Terumbu mengecek ketersediaan, lalu mengirimkan detail pemesanan sebelum ada pembayaran.",
  "en": "Fill in the date and number of participants in the form, then send it via WhatsApp. The Terumbu team checks availability and sends the booking details before any payment."
 },
 "fqMore": {
  "id": "Lihat semua pertanyaan",
  "en": "Show all questions"
 },
 "fDesc": {
  "id": "Pendanaan konservasi, pengalaman lapangan, pembelajaran, dan hasil dampak yang terverifikasi untuk ekosistem pesisir Indonesia.",
  "en": "Conservation funding, field experience, learning, and verified impact for Indonesia’s coastal ecosystems."
 },
 "fCol1": {
  "id": "Platform",
  "en": "Platform"
 },
 "fCol2": {
  "id": "Tentang Kami",
  "en": "About Us"
 },
 "f1": {
  "id": "Gabung Terumbu",
  "en": "Join Terumbu"
 },
 "f2": {
  "id": "Bisnis & Korporasi",
  "en": "Business & Corporate"
 },
 "f3": {
  "id": "Mitra Kami",
  "en": "Our Partners"
 },
 "f4": {
  "id": "Kebijakan Privasi & Transparansi",
  "en": "Privacy & Transparency Policy"
 },
 "sFrom": {
  "id": "mulai",
  "en": "from"
 },
 "a1alt": {
  "id": "Fragmen karang pada dasar semen siap ditanam di terumbu",
  "en": "Coral fragments on cement bases ready to be planted on the reef"
 },
 "a2alt": {
  "id": "Penyelam mengamati kondisi terumbu karang",
  "en": "A diver observing the condition of the reef"
 },
 "a3alt": {
  "id": "Perahu tradisional dan rumah panggung di desa pesisir Raja Ampat",
  "en": "A traditional boat and stilt houses in a coastal village in Raja Ampat"
 },
 "a4alt": {
  "id": "Penyelam memotret terumbu karang",
  "en": "A diver photographing the coral reef"
 },
 "minus": {
  "id": "Kurangi peserta",
  "en": "Fewer participants"
 },
 "plus": {
  "id": "Tambah peserta",
  "en": "More participants"
 },
 "prevA": {
  "id": "Sebelumnya",
  "en": "Previous"
 },
 "nextA": {
  "id": "Berikutnya",
  "en": "Next"
 },
 "gkA": {
  "id": "Galeri foto",
  "en": "Photo gallery"
 },
 "gkZoom": {
  "id": "Perbesar foto",
  "en": "Enlarge photo"
 },
 "lbClose": {
  "id": "Tutup",
  "en": "Close"
 },
 "seoTitle": {
  "id": "Ekspedisi Restorasi Karang Raja Ampat | Terumbu.world",
  "en": "Raja Ampat Coral Restoration Expedition"
 },
 "seoDescription": {
  "id": "Tanam fragmen karang, ikut pemantauan terumbu, dan belajar dari tim lapangan lokal selama 4 hari di Raja Ampat. Cek rangkaian, biaya, dan ketersediaan.",
  "en": "Explore the Raja Ampat expedition, field activities, costs and available departures."
 },
 "media_heroalt": {
  "id": "/terumbu/20261207/exp-rajaampat.jpg",
  "en": "/terumbu/20261207/exp-rajaampat.jpg"
 },
 "media_a1alt": {
  "id": "/terumbu/20261207/act-plant.jpg",
  "en": "/terumbu/20261207/act-plant.jpg"
 },
 "media_a2alt": {
  "id": "/terumbu/20261207/act-monitor.jpg",
  "en": "/terumbu/20261207/act-monitor.jpg"
 },
 "media_a3alt": {
  "id": "/terumbu/20261207/act-local.jpg",
  "en": "/terumbu/20261207/act-local.jpg"
 },
 "media_a4alt": {
  "id": "/terumbu/20261207/act-doc.jpg",
  "en": "/terumbu/20261207/act-doc.jpg"
 },
 "media_g2": {
  "id": "/terumbu/20261207/gal-staghorn.jpg",
  "en": "/terumbu/20261207/gal-staghorn.jpg"
 },
 "media_g3": {
  "id": "/terumbu/20261207/gal-reef.jpg",
  "en": "/terumbu/20261207/gal-reef.jpg"
 },
 "media_g4": {
  "id": "/terumbu/20261207/act-snorkel.jpg",
  "en": "/terumbu/20261207/act-snorkel.jpg"
 },
 "media_g5": {
  "id": "/terumbu/20261207/gal-diver.jpg",
  "en": "/terumbu/20261207/gal-diver.jpg"
 },
 "media_g6": {
  "id": "/terumbu/20261207/act-local.jpg",
  "en": "/terumbu/20261207/act-local.jpg"
 }
}$copy$::jsonb) ON CONFLICT (page,revision) DO NOTHING;
--> statement-breakpoint
INSERT INTO website_content (page,revision,published,content) VALUES ('expedition-detail',2,false,$copy${
 "skip": {
  "id": "Lewati ke konten utama",
  "en": "Skip to main content"
 },
 "nav1": {
  "id": "Ekspedisi Konservasi",
  "en": "Conservation Expeditions"
 },
 "nav2": {
  "id": "Dukung Kampanye",
  "en": "Support a Campaign"
 },
 "nav3": {
  "id": "Jejak Dampak",
  "en": "Impact Map"
 },
 "nav4": {
  "id": "Terumbu Academy",
  "en": "Terumbu Academy"
 },
 "login": {
  "id": "Masuk",
  "en": "Log in"
 },
 "join": {
  "id": "Gabung",
  "en": "Join"
 },
 "crumb1": {
  "id": "Ekspedisi",
  "en": "Expeditions"
 },
 "hchip": {
  "id": "Restorasi karang · Raja Ampat",
  "en": "Coral restoration · Raja Ampat"
 },
 "sub": {
  "id": "Empat hari menanam fragmen karang, ikut memantau terumbu, dan belajar langsung dari tim lapangan lokal di Raja Ampat, Papua Barat Daya.",
  "en": "Four days planting coral fragments, joining reef monitoring, and learning directly from local field teams in Raja Ampat, Southwest Papua."
 },
 "fDur": {
  "id": "4 hari / 3 malam",
  "en": "4 days / 3 nights"
 },
 "fPax": {
  "id": "Maks. 12 peserta",
  "en": "Up to 12 participants"
 },
 "hCta": {
  "id": "Cek ketersediaan",
  "en": "Check availability"
 },
 "hCta2": {
  "id": "Lihat ekspedisi lainnya",
  "en": "See other expeditions"
 },
 "from": {
  "id": "Harga mulai dari",
  "en": "Price from"
 },
 "perPax": {
  "id": "/ peserta",
  "en": "/ participant"
 },
 "fInc": {
  "id": "Penginapan, makan, pemandu lokal, alat restorasi",
  "en": "Accommodation, meals, local guide, restoration gear"
 },
 "bkT": {
  "id": "Rencanakan tripmu",
  "en": "Plan your trip"
 },
 "bDate": {
  "id": "Tanggal berangkat yang kamu mau",
  "en": "Preferred departure date"
 },
 "bPaxL": {
  "id": "Jumlah peserta",
  "en": "Participants"
 },
 "est": {
  "id": "Perkiraan biaya",
  "en": "Estimated cost"
 },
 "bGo": {
  "id": "Tanya ketersediaan lewat WhatsApp",
  "en": "Ask about availability on WhatsApp"
 },
 "bNote": {
  "id": "Belum ada pembayaran di langkah ini. Tim Terumbu mengecek tanggal dan mitra lokal dulu, lalu mengirim detail pemesanan.",
  "en": "No payment at this step. The Terumbu team checks dates and local partners first, then sends the booking details."
 },
 "doH": {
  "id": "Yang akan kamu lakukan di sana",
  "en": "What you will do there"
 },
 "doP": {
  "id": "Bukan sekadar menyelam dan berfoto. Kamu ikut mengerjakan pemulihan terumbu bersama orang yang merawatnya setiap hari.",
  "en": "It is more than diving and taking photos. You help restore the reef alongside the people who look after it every day."
 },
 "a1h": {
  "id": "Menanam fragmen karang",
  "en": "Plant coral fragments"
 },
 "a1p": {
  "id": "Belajar teknik transplantasi dari tim lapangan, lalu ikut menanam fragmen di area terumbu yang sedang dipulihkan.",
  "en": "Learn transplanting techniques from the field team, then help plant fragments in a reef area being restored."
 },
 "a2h": {
  "id": "Memantau kondisi terumbu",
  "en": "Monitor reef condition"
 },
 "a2p": {
  "id": "Mencatat pertumbuhan karang dan kondisi lokasi restorasi, supaya perkembangannya bisa diikuti dari waktu ke waktu.",
  "en": "Record coral growth and the condition of restoration sites so progress can be followed over time."
 },
 "a3h": {
  "id": "Belajar dari tim lokal",
  "en": "Learn from the local team"
 },
 "a3p": {
  "id": "Dengar langsung pengalaman orang yang menjaga perairan ini, dari membaca kondisi laut sampai kebiasaan merawat terumbu.",
  "en": "Hear first-hand from the people who protect these waters, from reading sea conditions to everyday reef care."
 },
 "a4h": {
  "id": "Mendokumentasikan perjalanan",
  "en": "Document the journey"
 },
 "a4p": {
  "id": "Dokumentasi kegiatan dan perkembangan proyek dapat kamu ikuti lewat Peta Dampak Terumbu.",
  "en": "You can follow activity documentation and project progress through the Terumbu Impact Map."
 },
 "itH": {
  "id": "Rangkaian 4 hari",
  "en": "The 4-day itinerary"
 },
 "itP": {
  "id": "Contoh alur perjalanan. Urutan dan jam kegiatan menyesuaikan cuaca, pasang surut, dan kondisi laut.",
  "en": "A sample flow. The order and timing of activities follow the weather, tides, and sea conditions."
 },
 "d1n": {
  "id": "Hari 1",
  "en": "Day 1"
 },
 "d1h": {
  "id": "Tiba dan pembekalan",
  "en": "Arrival and briefing"
 },
 "d1p": {
  "id": "Bertemu tim di titik temu, menerima perlengkapan, lalu pembekalan keselamatan dan etika berkunjung di area terumbu. Malamnya kenalan dengan tim lapangan dan peserta lain.",
  "en": "Meet the team at the meeting point, receive your gear, then a safety and reef-etiquette briefing. In the evening, get to know the field team and other participants."
 },
 "d2n": {
  "id": "Hari 2",
  "en": "Day 2"
 },
 "d2h": {
  "id": "Belajar dan menanam karang",
  "en": "Learn and plant coral"
 },
 "d2p": {
  "id": "Mengenal ekosistem terumbu dan teknik transplantasi, mempraktikkan penyiapan fragmen, lalu menanamnya di lokasi restorasi bersama tim lapangan.",
  "en": "Get to know the reef ecosystem and transplanting techniques, practice preparing fragments, then plant them at the restoration site with the field team."
 },
 "d3n": {
  "id": "Hari 3",
  "en": "Day 3"
 },
 "d3h": {
  "id": "Memantau terumbu dan bersama warga",
  "en": "Reef monitoring and time with locals"
 },
 "d3p": {
  "id": "Ikut pemantauan kondisi terumbu dan mendokumentasikan lokasi restorasi. Sisa hari dipakai untuk berbincang dengan warga dan tim lokal.",
  "en": "Join reef condition monitoring and document the restoration site. The rest of the day is for talking with residents and the local team."
 },
 "d4n": {
  "id": "Hari 4",
  "en": "Day 4"
 },
 "d4h": {
  "id": "Refleksi dan perjalanan pulang",
  "en": "Reflection and heading home"
 },
 "d4p": {
  "id": "Merangkum kegiatan, melihat cara mengikuti perkembangan proyek lewat Peta Dampak Terumbu, lalu bersiap pulang.",
  "en": "Wrap up the activities, see how to follow project progress through the Terumbu Impact Map, then get ready to head home."
 },
 "inH": {
  "id": "Apa saja yang termasuk",
  "en": "What is included"
 },
 "inP": {
  "id": "Rincian akhir dikonfirmasi tim Terumbu sebelum pembayaran.",
  "en": "The Terumbu team confirms the final details before payment."
 },
 "yesH": {
  "id": "Sudah termasuk",
  "en": "Included"
 },
 "y1": {
  "id": "Penginapan selama 3 malam",
  "en": "Accommodation for 3 nights"
 },
 "y2": {
  "id": "Makan selama kegiatan",
  "en": "Meals during activities"
 },
 "y3": {
  "id": "Pemandu dan tim lapangan lokal",
  "en": "Local guides and field team"
 },
 "y4": {
  "id": "Alat dan bahan restorasi karang",
  "en": "Coral restoration tools and materials"
 },
 "noH": {
  "id": "Belum termasuk",
  "en": "Not included"
 },
 "n1": {
  "id": "Tiket menuju titik keberangkatan",
  "en": "Tickets to the departure point"
 },
 "n2": {
  "id": "Pengeluaran dan perlengkapan pribadi",
  "en": "Personal expenses and gear"
 },
 "n3": {
  "id": "Asuransi perjalanan",
  "en": "Travel insurance"
 },
 "glH": {
  "id": "Seperti apa suasananya",
  "en": "What it feels like"
 },
 "glP": {
  "id": "Geser foto atau pilih thumbnail untuk melihat suasana perjalanan.",
  "en": "Swipe or pick a thumbnail to see the atmosphere of the trip."
 },
 "gtag": {
  "id": "Raja Ampat",
  "en": "Raja Ampat"
 },
 "heroalt": {
  "id": "Terumbu karang dan pulau karst di Raja Ampat",
  "en": "Coral reef and karst islands in Raja Ampat"
 },
 "g2": {
  "id": "Karang yang sudah ditanam kembali di terumbu",
  "en": "Coral that has been replanted on the reef"
 },
 "g3": {
  "id": "Terumbu karang yang sehat dengan banyak ikan",
  "en": "A healthy reef full of fish"
 },
 "g4": {
  "id": "Snorkeling mengenal terumbu",
  "en": "Snorkeling to get to know the reef"
 },
 "g5": {
  "id": "Penyelam di atas terumbu karang",
  "en": "A diver over the coral reef"
 },
 "g6": {
  "id": "Bersiap berangkat dengan perahu",
  "en": "Getting ready to set off by boat"
 },
 "imChip": {
  "id": "Ikut mendukung pemulihan",
  "en": "Support the recovery"
 },
 "imH": {
  "id": "Trip ini terhubung dengan kampanye restorasi",
  "en": "This trip is connected to a restoration campaign"
 },
 "imP": {
  "id": "Kegiatan di lapangan berjalan bersama tim konservasi lokal. Kamu bisa mengikuti perkembangan proyeknya dan ikut mendukung lewat kampanye, bahkan sebelum atau sesudah berangkat.",
  "en": "Field activities run together with local conservation teams. You can follow the project’s progress and support it through the campaign, before or after you travel."
 },
 "imC1": {
  "id": "Lihat kampanye Raja Ampat",
  "en": "See the Raja Ampat campaign"
 },
 "imC2": {
  "id": "Buka Jejak Dampak",
  "en": "Open the Impact Map"
 },
 "ctH": {
  "id": "Siap menanam karang di Raja Ampat?",
  "en": "Ready to plant coral in Raja Ampat?"
 },
 "ctP": {
  "id": "Ceritakan tanggal yang kamu mau dan jumlah peserta. Tim Terumbu bantu mengecek ketersediaan dan menyusun perjalananmu.",
  "en": "Tell us your preferred date and number of participants. The Terumbu team will check availability and help shape your trip."
 },
 "ctCta": {
  "id": "Konsultasikan dengan Kami",
  "en": "Talk to Us"
 },
 "fqH": {
  "id": "Pertanyaan yang sering ditanyakan",
  "en": "Frequently asked questions"
 },
 "fqP": {
  "id": "Belum menemukan jawabannya? Tim Terumbu siap membantu sebelum kamu memutuskan.",
  "en": "Can’t find the answer? The Terumbu team is happy to help before you decide."
 },
 "fqCta": {
  "id": "Tanya tim Terumbu",
  "en": "Ask the Terumbu team"
 },
 "fq1q": {
  "id": "Apakah saya harus bisa menyelam?",
  "en": "Do I need to know how to dive?"
 },
 "fq1a": {
  "id": "Tidak ada syarat kemampuan menyelam yang sudah dipastikan di halaman ini. Kegiatan yang melibatkan air akan dijelaskan di detail perjalanan, dan pemandu memberi pengarahan sebelum kegiatan dimulai. Sampaikan kemampuan berenangmu saat konsultasi supaya tim bisa menyesuaikan.",
  "en": "No diving requirement has been confirmed on this page. Water activities are explained in the trip details, and guides give a briefing before each activity. Tell us how well you swim during the consultation so the team can adjust."
 },
 "fq2q": {
  "id": "Siapa yang cocok ikut ekspedisi ini?",
  "en": "Who is this expedition for?"
 },
 "fq2a": {
  "id": "Wisatawan, komunitas, sekolah, dan tim perusahaan bisa ikut. Setiap kelompok punya kebutuhan berbeda, jadi ceritakan siapa saja pesertanya dan tim akan membantu menyesuaikan kegiatan.",
  "en": "Travelers, communities, schools, and company teams can join. Each group has different needs, so tell us who is coming and the team will help adjust the activities."
 },
 "fq3q": {
  "id": "Bagaimana cara menuju Raja Ampat?",
  "en": "How do I get to Raja Ampat?"
 },
 "fq3a": {
  "id": "Tiket menuju titik keberangkatan belum termasuk dalam biaya ekspedisi. Setelah tanggal terkonfirmasi, tim Terumbu mengirimkan titik temu dan saran rute perjalanan.",
  "en": "Tickets to the departure point are not included in the expedition fee. Once the date is confirmed, the Terumbu team sends the meeting point and suggested travel routes."
 },
 "fq4q": {
  "id": "Kapan saya bisa berangkat?",
  "en": "When can I go?"
 },
 "fq4a": {
  "id": "Jadwal bergantung pada ketersediaan tim lapangan, cuaca, kondisi laut, dan jumlah peserta. Tulis tanggal yang kamu mau lewat formulir di atas, lalu tim akan mengecek dan menyarankan pilihan yang paling cocok.",
  "en": "The schedule depends on field team availability, weather, sea conditions, and the number of participants. Enter your preferred date in the form above and the team will check and suggest the best option."
 },
 "fq5q": {
  "id": "Apa yang perlu saya bawa?",
  "en": "What should I bring?"
 },
 "fq5a": {
  "id": "Umumnya pakaian nyaman, alas kaki sesuai medan, pelindung matahari, obat pribadi, botol minum, dan tas tahan air. Daftar perlengkapan lengkap dikirim sebelum keberangkatan.",
  "en": "Generally comfortable clothes, footwear suited to the terrain, sun protection, personal medication, a water bottle, and a waterproof bag. The full packing list is sent before departure."
 },
 "fq6q": {
  "id": "Bagaimana jika cuaca tidak memungkinkan?",
  "en": "What if the weather doesn't allow the trip?"
 },
 "fq6a": {
  "id": "Rute dan kegiatan bisa berubah mengikuti cuaca, kondisi laut, dan pasang surut. Jika perlu perubahan, tim Terumbu bersama mitra lokal menyiapkan kegiatan pengganti atau penyesuaian jadwal.",
  "en": "Routes and activities can change with the weather, sea conditions, and tides. If a change is needed, the Terumbu team and local partners prepare alternative activities or a schedule adjustment."
 },
 "fq7q": {
  "id": "Bagaimana ekspedisi ini mendukung konservasi?",
  "en": "How does this expedition support conservation?"
 },
 "fq7a": {
  "id": "Kegiatan dirancang bersama mitra lokal dan mengikuti kebutuhan di lokasi. Kontribusi peserta dapat mendukung kegiatan lapangan, pemandu, dan operasional lokal. Perkembangan proyek dapat diikuti lewat Peta Dampak Terumbu.",
  "en": "Activities are designed with local partners and follow the needs of the site. Participant contributions can support field activities, guides, and local operations. Project progress can be followed on the Terumbu Impact Map."
 },
 "fq8q": {
  "id": "Bagaimana cara memesan?",
  "en": "How do I book?"
 },
 "fq8a": {
  "id": "Isi tanggal dan jumlah peserta di formulir, lalu kirim lewat WhatsApp. Tim Terumbu mengecek ketersediaan, lalu mengirimkan detail pemesanan sebelum ada pembayaran.",
  "en": "Fill in the date and number of participants in the form, then send it via WhatsApp. The Terumbu team checks availability and sends the booking details before any payment."
 },
 "fqMore": {
  "id": "Lihat semua pertanyaan",
  "en": "Show all questions"
 },
 "fDesc": {
  "id": "Pendanaan konservasi, pengalaman lapangan, pembelajaran, dan hasil dampak yang terverifikasi untuk ekosistem pesisir Indonesia.",
  "en": "Conservation funding, field experience, learning, and verified impact for Indonesia’s coastal ecosystems."
 },
 "fCol1": {
  "id": "Platform",
  "en": "Platform"
 },
 "fCol2": {
  "id": "Tentang Kami",
  "en": "About Us"
 },
 "f1": {
  "id": "Gabung Terumbu",
  "en": "Join Terumbu"
 },
 "f2": {
  "id": "Bisnis & Korporasi",
  "en": "Business & Corporate"
 },
 "f3": {
  "id": "Mitra Kami",
  "en": "Our Partners"
 },
 "f4": {
  "id": "Kebijakan Privasi & Transparansi",
  "en": "Privacy & Transparency Policy"
 },
 "sFrom": {
  "id": "mulai",
  "en": "from"
 },
 "a1alt": {
  "id": "Fragmen karang pada dasar semen siap ditanam di terumbu",
  "en": "Coral fragments on cement bases ready to be planted on the reef"
 },
 "a2alt": {
  "id": "Penyelam mengamati kondisi terumbu karang",
  "en": "A diver observing the condition of the reef"
 },
 "a3alt": {
  "id": "Perahu tradisional dan rumah panggung di desa pesisir Raja Ampat",
  "en": "A traditional boat and stilt houses in a coastal village in Raja Ampat"
 },
 "a4alt": {
  "id": "Penyelam memotret terumbu karang",
  "en": "A diver photographing the coral reef"
 },
 "minus": {
  "id": "Kurangi peserta",
  "en": "Fewer participants"
 },
 "plus": {
  "id": "Tambah peserta",
  "en": "More participants"
 },
 "prevA": {
  "id": "Sebelumnya",
  "en": "Previous"
 },
 "nextA": {
  "id": "Berikutnya",
  "en": "Next"
 },
 "gkA": {
  "id": "Galeri foto",
  "en": "Photo gallery"
 },
 "gkZoom": {
  "id": "Perbesar foto",
  "en": "Enlarge photo"
 },
 "lbClose": {
  "id": "Tutup",
  "en": "Close"
 },
 "seoTitle": {
  "id": "Ekspedisi Restorasi Karang Raja Ampat | Terumbu.world",
  "en": "Raja Ampat Coral Restoration Expedition"
 },
 "seoDescription": {
  "id": "Tanam fragmen karang, ikut pemantauan terumbu, dan belajar dari tim lapangan lokal selama 4 hari di Raja Ampat. Cek rangkaian, biaya, dan ketersediaan.",
  "en": "Explore the Raja Ampat expedition, field activities, costs and available departures."
 },
 "media_heroalt": {
  "id": "/terumbu/20261207/exp-rajaampat.jpg",
  "en": "/terumbu/20261207/exp-rajaampat.jpg"
 },
 "media_a1alt": {
  "id": "/terumbu/20261207/act-plant.jpg",
  "en": "/terumbu/20261207/act-plant.jpg"
 },
 "media_a2alt": {
  "id": "/terumbu/20261207/act-monitor.jpg",
  "en": "/terumbu/20261207/act-monitor.jpg"
 },
 "media_a3alt": {
  "id": "/terumbu/20261207/act-local.jpg",
  "en": "/terumbu/20261207/act-local.jpg"
 },
 "media_a4alt": {
  "id": "/terumbu/20261207/act-doc.jpg",
  "en": "/terumbu/20261207/act-doc.jpg"
 },
 "media_g2": {
  "id": "/terumbu/20261207/gal-staghorn.jpg",
  "en": "/terumbu/20261207/gal-staghorn.jpg"
 },
 "media_g3": {
  "id": "/terumbu/20261207/gal-reef.jpg",
  "en": "/terumbu/20261207/gal-reef.jpg"
 },
 "media_g4": {
  "id": "/terumbu/20261207/act-snorkel.jpg",
  "en": "/terumbu/20261207/act-snorkel.jpg"
 },
 "media_g5": {
  "id": "/terumbu/20261207/gal-diver.jpg",
  "en": "/terumbu/20261207/gal-diver.jpg"
 },
 "media_g6": {
  "id": "/terumbu/20261207/story-boat.jpg",
  "en": "/terumbu/20261207/story-boat.jpg"
 }
}$copy$::jsonb) ON CONFLICT (page,revision) DO NOTHING;
--> statement-breakpoint
INSERT INTO website_content (page,revision,published,content) VALUES ('expeditions',1,true,$copy${
 "skip": {
  "id": "Lewati ke konten utama",
  "en": "Skip to main content"
 },
 "nav1": {
  "id": "Ekspedisi Konservasi",
  "en": "Conservation Expeditions"
 },
 "nav2": {
  "id": "Dukung Kampanye",
  "en": "Support a Campaign"
 },
 "nav3": {
  "id": "Jejak Dampak",
  "en": "Impact Map"
 },
 "nav4": {
  "id": "Terumbu Academy",
  "en": "Terumbu Academy"
 },
 "login": {
  "id": "Masuk",
  "en": "Log in"
 },
 "join": {
  "id": "Gabung",
  "en": "Join"
 },
 "h1": {
  "id": "Kenali kehidupan pesisir <em>dari dekat</em>",
  "en": "Get to know coastal life <em>up close</em>"
 },
 "sub": {
  "id": "Mulai perjalananmu dengan mengenal alam, masyarakat, dan kehidupan pesisir secara langsung. Temukan perjalanan dan pengalaman baru di setiap destinasi.",
  "en": "Start your journey by getting to know nature, communities, and coastal life first-hand. Discover new trips and experiences at every destination."
 },
 "seeAll": {
  "id": "Lihat semua ekspedisi",
  "en": "See all expeditions"
 },
 "custom": {
  "id": "Buat trip sesuai keinginanmu",
  "en": "Plan a trip your way"
 },
 "catH": {
  "id": "Perjalanan seperti apa yang kamu cari?",
  "en": "What kind of trip are you looking for?"
 },
 "catP": {
  "id": "Setiap perjalanan menawarkan cara berbeda untuk mengenal pesisir. Temukan detail perjalanan untuk mengetahui lokasi, rangkaian kegiatan, dan informasi keberangkatan.",
  "en": "Every trip offers a different way to get to know the coast. Find the trip details to learn about the location, the activities, and departure information."
 },
 "filter": {
  "id": "Filter",
  "en": "Filter"
 },
 "sRec": {
  "id": "Rekomendasi",
  "en": "Recommended"
 },
 "sPrice": {
  "id": "Harga: rendah ke tinggi",
  "en": "Price: low to high"
 },
 "sDur": {
  "id": "Durasi",
  "en": "Duration"
 },
 "fH": {
  "id": "Filter pencarian",
  "en": "Search filters"
 },
 "lq": {
  "id": "Cari",
  "en": "Search"
 },
 "ld": {
  "id": "Destinasi",
  "en": "Destination"
 },
 "oAnyD": {
  "id": "Semua destinasi",
  "en": "All destinations"
 },
 "ls": {
  "id": "Keberangkatan",
  "en": "Departure"
 },
 "le": {
  "id": "Kepulangan",
  "en": "Return"
 },
 "eDate": {
  "id": "Tanggal kepulangan harus setelah keberangkatan.",
  "en": "The return date must be after the departure date."
 },
 "lp": {
  "id": "Peserta",
  "en": "Participants"
 },
 "fnote": {
  "id": "Hasil langsung diperbarui saat kamu mengubah filter.",
  "en": "Results update as you change the filters."
 },
 "reset": {
  "id": "Reset filter",
  "en": "Reset filter"
 },
 "cAll": {
  "id": "Semua",
  "en": "All"
 },
 "cCoral": {
  "id": "Restorasi karang",
  "en": "Coral restoration"
 },
 "cMang": {
  "id": "Mangrove",
  "en": "Mangroves"
 },
 "cIsl": {
  "id": "Pulau dan terumbu",
  "en": "Islands and reefs"
 },
 "sortL": {
  "id": "Urutkan",
  "en": "Sort"
 },
 "e1chip": {
  "id": "Restorasi karang",
  "en": "Coral restoration"
 },
 "e1d": {
  "id": "Tanam fragmen karang, ikut pemantauan terumbu, dan belajar langsung dari tim lapangan lokal.",
  "en": "Plant coral fragments, join reef monitoring, and learn directly from local field teams."
 },
 "incL": {
  "id": "Sudah termasuk:",
  "en": "Included:"
 },
 "seeDet": {
  "id": "Lihat detail",
  "en": "View details"
 },
 "e2chip": {
  "id": "Pemantauan terumbu",
  "en": "Reef monitoring"
 },
 "e2d": {
  "id": "Latihan dasar survei terumbu, dokumentasi lokasi restorasi, dan dukung pemandu komunitas.",
  "en": "Practice reef survey basics, document restoration sites, and support community guides."
 },
 "emH": {
  "id": "Belum ada ekspedisi yang cocok",
  "en": "No matching expeditions yet"
 },
 "emP": {
  "id": "Coba ubah atau kurangi filter, atau ceritakan perjalanan yang kamu inginkan. Tim Terumbu akan bantu mencarikan opsinya.",
  "en": "Try changing or removing some filters, or tell us the trip you have in mind. The Terumbu team will help find options."
 },
 "cuH": {
  "id": "Tidak menemukan yang pas? Kita susun bersama.",
  "en": "Can’t find the right one? Let’s build it together."
 },
 "cuP": {
  "id": "Ceritakan jumlah peserta, tanggal, dan jenis kegiatan yang kamu mau. Tim Terumbu akan mengecek ketersediaan mitra lokal.",
  "en": "Tell us the number of participants, dates, and the kind of activity you want. The Terumbu team will check local partner availability."
 },
 "pH1": {
  "id": "Lebih dekat dengan",
  "en": "Closer to nature"
 },
 "pH2": {
  "id": "alam dan masyarakatnya.",
  "en": "and its people."
 },
 "pP": {
  "id": "Kami percaya pengalaman yang baik dimulai dengan memahami tempatnya. Karena itu, setiap perjalanan kami disesuaikan selaras dengan lingkungan dan aktivitas masyarakat setempat.",
  "en": "We believe a good experience starts with understanding the place. That is why every trip is shaped to fit the environment and the daily activities of local communities."
 },
 "p1h": {
  "id": "Belajar langsung bersama pemandu lokal",
  "en": "Learn directly with local guides"
 },
 "p1p": {
  "id": "Kenali kawasan pesisir melalui pengetahuan dan pengalaman orang-orang yang hidup di dalamnya.",
  "en": "Get to know the coast through the knowledge and experience of the people who live there."
 },
 "p2h": {
  "id": "Fleksibel mengikuti kondisi alam",
  "en": "Flexible with nature’s conditions"
 },
 "p2p": {
  "id": "Rute dan aktivitas dapat disesuaikan dengan kondisi alam dan situasi di lapangan.",
  "en": "Routes and activities can be adjusted to natural conditions and the situation in the field."
 },
 "p3h": {
  "id": "Berkunjung dengan penuh perhatian",
  "en": "Visit with care"
 },
 "p3p": {
  "id": "Sebelum berkegiatan, kamu mendapat pembekalan agar setiap langkah tetap memperhatikan keselamatan dan kelestarian lingkungan.",
  "en": "Before any activity, you get a briefing so every step keeps safety and the environment in mind."
 },
 "p4h": {
  "id": "Tetap terhubung dengan dampaknya",
  "en": "Stay connected to the impact"
 },
 "p4p": {
  "id": "Lihat dokumentasi perjalanan dan perkembangan proyek konservasi melalui Peta Dampak Terumbu.",
  "en": "See trip documentation and conservation project progress through the Terumbu Impact Map."
 },
 "bkH": {
  "id": "Cara memesan ekspedisi",
  "en": "How to book an expedition"
 },
 "bkP": {
  "id": "Tiga langkah singkat dari memilih sampai berangkat.",
  "en": "Three short steps from choosing to setting off."
 },
 "b1h": {
  "id": "Pilih perjalanan",
  "en": "Choose a trip"
 },
 "b1p": {
  "id": "Pilih ekspedisi yang ingin kamu ikuti, lalu cek lokasi, durasi, dan rincian biayanya di halaman detail.",
  "en": "Pick the expedition you want to join, then check the location, duration, and cost details on its page."
 },
 "b2h": {
  "id": "Konsultasi dengan tim Terumbu",
  "en": "Talk to the Terumbu team"
 },
 "b2p": {
  "id": "Kami mengecek tanggal, jumlah peserta, kebutuhan kelompok, dan ketersediaan mitra lokal.",
  "en": "We check dates, number of participants, group needs, and local partner availability."
 },
 "b3h": {
  "id": "Terima detail pemesanan",
  "en": "Receive the booking details"
 },
 "b3p": {
  "id": "Setelah semuanya cocok, kamu menerima detail pemesanan dan daftar perlengkapan sebelum berangkat.",
  "en": "Once everything fits, you receive the booking details and a packing list before departure."
 },
 "glH": {
  "id": "Seperti apa rasanya di lapangan",
  "en": "What it feels like in the field"
 },
 "glP": {
  "id": "Pilih momen yang bikin kamu penasaran, lalu cari ekspedisi yang serupa.",
  "en": "Pick the moment that makes you curious, then find a similar expedition."
 },
 "g1": {
  "id": "Relawan di pantai",
  "en": "Beach volunteers"
 },
 "g2": {
  "id": "Bibit mangrove",
  "en": "Mangrove seedlings"
 },
 "g3": {
  "id": "Snorkeling mengenal terumbu",
  "en": "Snorkeling to get to know the reef"
 },
 "g4": {
  "id": "Merawat mangrove",
  "en": "Caring for mangroves"
 },
 "g5": {
  "id": "Desa pesisir",
  "en": "Coastal village"
 },
 "g6": {
  "id": "Senja di pesisir setelah seharian di lapangan",
  "en": "Sunset on the coast after a full day in the field"
 },
 "gkCta": {
  "id": "Cari ekspedisi serupa",
  "en": "Find similar expeditions"
 },
 "ctH": {
  "id": "Rencanakan perjalananmu sekarang",
  "en": "Plan your trip now"
 },
 "ctP": {
  "id": "Setiap perjalanan punya persiapan yang berbeda. Kami akan mengajakmu mengenal kondisi lokasi dan hal-hal yang perlu diperhatikan sebelum memulai perjalanan.",
  "en": "Every trip needs different preparation. We will help you get to know the conditions at the location and what to keep in mind before you start."
 },
 "ctCta": {
  "id": "Konsultasikan dengan Kami",
  "en": "Talk to Us"
 },
 "fqH": {
  "id": "Hal yang perlu kamu persiapkan sebelum perjalanan",
  "en": "What to prepare before your trip"
 },
 "fqP": {
  "id": "Setiap perjalanan punya persiapan yang berbeda. Kami akan mengajakmu mengenal kondisi lokasi dan hal-hal yang perlu diperhatikan sebelum memulai perjalanan.",
  "en": "Every trip needs different preparation. We will help you get to know the conditions at the location and what to keep in mind before you start."
 },
 "fqCta": {
  "id": "Tanya tim Terumbu",
  "en": "Ask the Terumbu team"
 },
 "fq1q": {
  "id": "Ekspedisi ini cocok untuk siapa?",
  "en": "Who is this expedition for?"
 },
 "fq1a": {
  "id": "Ekspedisi Terumbu bisa diikuti oleh wisatawan, keluarga, komunitas, sekolah, maupun tim perusahaan. Setiap kegiatan punya tingkat aktivitas dan batas usia yang berbeda, jadi cek detail perjalanan sebelum mendaftar.",
  "en": "Terumbu expeditions are open to travelers, families, communities, schools, and company teams. Each activity has a different activity level and age limit, so check the trip details before you sign up."
 },
 "fq2q": {
  "id": "Berapa lama durasi setiap ekspedisi?",
  "en": "How long does each expedition last?"
 },
 "fq2a": {
  "id": "Durasi bergantung pada tujuan dan rangkaian kegiatannya. Ada perjalanan satu hari, kegiatan akhir pekan, sampai ekspedisi beberapa hari dengan pilihan menginap.",
  "en": "Duration depends on the purpose and the activities. There are one-day trips, weekend activities, and multi-day expeditions with overnight stays."
 },
 "fq3q": {
  "id": "Apakah saya harus bisa berenang atau punya pengalaman tertentu?",
  "en": "Do I need to know how to swim or have any experience?"
 },
 "fq3a": {
  "id": "Tidak semua perjalanan membutuhkan kemampuan berenang. Untuk kegiatan di air, seperti snorkeling atau pemantauan terumbu, informasi kemampuan yang dibutuhkan akan dicantumkan di detail ekspedisi. Pemandu juga akan memberikan arahan sebelum kegiatan dimulai.",
  "en": "Not every trip requires swimming. For water activities such as snorkeling or reef monitoring, the skills you need are listed in the expedition details. Guides also give a briefing before each activity starts."
 },
 "fq4q": {
  "id": "Seberapa berat aktivitas fisiknya?",
  "en": "How physically demanding is it?"
 },
 "fq4a": {
  "id": "Tingkat aktivitas berbeda di setiap lokasi. Beberapa kegiatan cukup ringan, sementara yang lain bisa melibatkan berjalan di pantai, naik perahu, berada di bawah matahari, atau melewati area mangrove. Detail perjalanan akan menjelaskan kondisi medan dan aktivitas yang perlu kamu siapkan.",
  "en": "The activity level differs by location. Some activities are light, while others involve walking on the beach, riding boats, spending time in the sun, or crossing mangrove areas. The trip details explain the terrain and the activities you should prepare for."
 },
 "fq5q": {
  "id": "Apa saja yang termasuk dalam biaya ekspedisi?",
  "en": "What is included in the expedition fee?"
 },
 "fq5a": {
  "id": "Rincian biaya mengikuti perjalanan yang kamu pilih. Biasanya, informasi ini mencakup pemandu lokal, kegiatan lapangan, perlengkapan tertentu, transportasi lokal, konsumsi, atau akomodasi jika tersedia. Semua komponen akan dijelaskan sebelum pembayaran.",
  "en": "The cost breakdown follows the trip you choose. It usually covers local guides, field activities, certain equipment, local transport, meals, or accommodation where available. Every component is explained before payment."
 },
 "fq6q": {
  "id": "Apa yang belum termasuk dalam biaya?",
  "en": "What is not included in the fee?"
 },
 "fq6a": {
  "id": "Tiket menuju titik keberangkatan, pengeluaran pribadi, perlengkapan pribadi, asuransi, dan kebutuhan lain di luar itinerary biasanya belum termasuk. Cek rincian biaya setiap ekspedisi supaya tidak ada yang terlewat.",
  "en": "Tickets to the departure point, personal expenses, personal gear, insurance, and other needs outside the itinerary are usually not included. Check the cost breakdown of each expedition so nothing is missed."
 },
 "fq7q": {
  "id": "Apa yang perlu saya bawa?",
  "en": "What should I bring?"
 },
 "fq7a": {
  "id": "Kebutuhan tiap perjalanan berbeda. Umumnya, kamu perlu membawa pakaian yang nyaman, alas kaki sesuai medan, pelindung matahari, obat pribadi, botol minum, dan tas yang tahan air. Daftar perlengkapan lengkap akan dikirim sebelum keberangkatan.",
  "en": "Needs differ for each trip. In general, bring comfortable clothes, footwear suited to the terrain, sun protection, personal medication, a water bottle, and a waterproof bag. The full packing list is sent before departure."
 },
 "fq8q": {
  "id": "Bagaimana cara memesan ekspedisi?",
  "en": "How do I book an expedition?"
 },
 "fq8a": {
  "id": "Pilih perjalanan yang ingin kamu ikuti, lalu hubungi tim Terumbu melalui tombol konsultasi. Kami akan mengecek tanggal, jumlah peserta, kebutuhan kelompok, dan ketersediaan mitra lokal sebelum mengirimkan detail pemesanan.",
  "en": "Pick the trip you want to join, then contact the Terumbu team through the consultation button. We check dates, number of participants, group needs, and local partner availability before sending the booking details."
 },
 "fq9q": {
  "id": "Apakah saya bisa memilih tanggal keberangkatan sendiri?",
  "en": "Can I choose my own departure date?"
 },
 "fq9a": {
  "id": "Bisa untuk beberapa jenis perjalanan. Jadwal bergantung pada ketersediaan pemandu, kondisi lokasi, pasang surut, cuaca, dan jumlah peserta. Untuk ekspedisi dengan jadwal tetap, tanggal keberangkatan akan dicantumkan di halaman detail.",
  "en": "For some types of trips, yes. The schedule depends on guide availability, site conditions, tides, weather, and the number of participants. For expeditions with a fixed schedule, the departure date is listed on the detail page."
 },
 "fq10q": {
  "id": "Berapa jumlah peserta dalam satu ekspedisi?",
  "en": "How many participants join one expedition?"
 },
 "fq10a": {
  "id": "Jumlah peserta mengikuti kapasitas setiap perjalanan. Informasi seperti jumlah minimum, kapasitas maksimum, dan apakah perjalanan bersifat private atau gabungan akan dicantumkan di detail ekspedisi.",
  "en": "The number of participants follows each trip's capacity. Details such as the minimum, the maximum capacity, and whether the trip is private or shared are listed in the expedition details."
 },
 "fq11q": {
  "id": "Apakah saya bisa ikut seorang diri?",
  "en": "Can I join on my own?"
 },
 "fq11a": {
  "id": "Bisa, tergantung jadwal dan format perjalanannya. Kamu dapat bergabung dengan kelompok yang sudah tersedia atau menunggu sampai jumlah minimum peserta terpenuhi. Tim Terumbu akan membantu mencarikan opsi yang paling sesuai.",
  "en": "Yes, depending on the schedule and the trip format. You can join an existing group or wait until the minimum number of participants is reached. The Terumbu team will help find the best option."
 },
 "fq12q": {
  "id": "Siapa yang akan mendampingi selama perjalanan?",
  "en": "Who will accompany me during the trip?"
 },
 "fq12a": {
  "id": "Kegiatan didampingi pemandu lokal dan, bila diperlukan, tim Terumbu. Pemandu membantu membaca kondisi tempat, menjelaskan aktivitas, serta memberi arahan agar perjalanan tetap aman dan menghormati lingkungan setempat. Bahasa pendampingan akan dicantumkan di detail ekspedisi.",
  "en": "Activities are led by local guides and, when needed, the Terumbu team. Guides help read the conditions of the place, explain the activities, and give directions so the trip stays safe and respects the local environment. The guiding language is listed in the expedition details."
 },
 "fq13q": {
  "id": "Bagaimana dengan transportasi, makanan, dan akomodasi?",
  "en": "What about transport, food, and accommodation?"
 },
 "fq13a": {
  "id": "Fasilitasnya berbeda di setiap lokasi. Detail perjalanan akan menjelaskan titik temu, jenis transportasi, pilihan makanan, serta akomodasi yang tersedia. Kalau kamu punya kebutuhan diet atau preferensi tertentu, sampaikan saat konsultasi.",
  "en": "Facilities differ at each location. The trip details explain the meeting point, type of transport, meal options, and available accommodation. If you have dietary needs or specific preferences, tell us during the consultation."
 },
 "fq14q": {
  "id": "Bagaimana jika cuaca atau kondisi lokasi tidak memungkinkan?",
  "en": "What if the weather or site conditions don't allow the trip?"
 },
 "fq14a": {
  "id": "Rute dan aktivitas bisa berubah mengikuti cuaca, kondisi laut, pasang surut, atau situasi di lapangan. Jika perubahan diperlukan, tim Terumbu bersama mitra lokal akan menyiapkan opsi kegiatan lain, perubahan jadwal, atau langkah berikutnya sesuai kebijakan perjalanan.",
  "en": "Routes and activities can change with the weather, sea conditions, tides, or the situation in the field. If a change is needed, the Terumbu team and local partners will prepare alternative activities, a schedule change, or next steps according to the trip policy."
 },
 "fq15q": {
  "id": "Bagaimana kontribusi dari ekspedisi ini mendukung konservasi?",
  "en": "How does this expedition support conservation?"
 },
 "fq15a": {
  "id": "Setiap ekspedisi dirancang bersama mitra lokal dan mengikuti kebutuhan di lokasi. Kontribusi peserta dapat digunakan untuk mendukung kegiatan lapangan, pemandu, operasional lokal, atau proyek konservasi yang tercantum di detail perjalanan. Dokumentasi dan perkembangan proyek dapat diikuti melalui Peta Dampak Terumbu.",
  "en": "Every expedition is designed with local partners and follows the needs of the site. Participant contributions can support field activities, guides, local operations, or the conservation project listed in the trip details. Documentation and project progress can be followed through the Terumbu Impact Map."
 },
 "fqMore": {
  "id": "Tampilkan semua pertanyaan",
  "en": "Show all questions"
 },
 "fDesc": {
  "id": "Pendanaan konservasi, pengalaman lapangan, pembelajaran, dan hasil dampak yang terverifikasi untuk ekosistem pesisir Indonesia.",
  "en": "Conservation funding, field experience, learning, and verified impact for Indonesia’s coastal ecosystems."
 },
 "fCol1": {
  "id": "Platform",
  "en": "Platform"
 },
 "fCol2": {
  "id": "Tentang Kami",
  "en": "About Us"
 },
 "f1": {
  "id": "Gabung Terumbu",
  "en": "Join Terumbu"
 },
 "f2": {
  "id": "Bisnis & Korporasi",
  "en": "Business & Corporate"
 },
 "f3": {
  "id": "Mitra Kami",
  "en": "Our Partners"
 },
 "f4": {
  "id": "Kebijakan Privasi & Transparansi",
  "en": "Privacy & Transparency Policy"
 },
 "heroalt": {
  "id": "Kepulauan Raja Ampat",
  "en": "Raja Ampat islands"
 },
 "e1alt": {
  "id": "Penyelam berenang di atas terumbu karang Raja Ampat",
  "en": "A diver swimming over a coral reef in Raja Ampat"
 },
 "e2alt": {
  "id": "Peserta snorkeling di terumbu karang dengan ikan sersan mayor",
  "en": "Participants snorkeling over a coral reef with sergeant major fish"
 },
 "pAlt": {
  "id": "Desa pesisir",
  "en": "Coastal village"
 },
 "phq": {
  "id": "Kata kunci, aktivitas, host",
  "en": "Keywords, activity, host"
 },
 "phpax": {
  "id": "Jumlah peserta",
  "en": "Number of participants"
 },
 "sortA": {
  "id": "Urutkan ekspedisi",
  "en": "Sort expeditions"
 },
 "fA": {
  "id": "Filter ekspedisi",
  "en": "Expedition filters"
 },
 "closeA": {
  "id": "Tutup filter",
  "en": "Close filters"
 },
 "catA": {
  "id": "Kategori ekspedisi",
  "en": "Expedition categories"
 },
 "pgA": {
  "id": "Halaman ekspedisi",
  "en": "Expedition pages"
 },
 "plA": {
  "id": "Prinsip perjalanan",
  "en": "Trip principles"
 },
 "prevA": {
  "id": "Sebelumnya",
  "en": "Previous"
 },
 "nextA": {
  "id": "Berikutnya",
  "en": "Next"
 },
 "stA": {
  "id": "Langkah pemesanan",
  "en": "Booking steps"
 },
 "gkA": {
  "id": "Galeri kegiatan",
  "en": "Activity gallery"
 },
 "gkZoom": {
  "id": "Perbesar foto",
  "en": "Enlarge photo"
 },
 "lbClose": {
  "id": "Tutup",
  "en": "Close"
 },
 "seoTitle": {
  "id": "Ekspedisi Konservasi Pesisir Indonesia | Terumbu.world",
  "en": "Conservation Expeditions in Indonesia"
 },
 "seoDescription": {
  "id": "Pilih ekspedisi konservasi pesisir bersama pemandu lokal: restorasi karang, mangrove, dan belajar di pulau. Cek lokasi, durasi, harga, dan keberangkatan.",
  "en": "Find a coastal expedition with local guides and compare activities, duration, prices and departures."
 },
 "media_heroalt": {
  "id": "/terumbu/20261207/exp-rajaampat.jpg",
  "en": "/terumbu/20261207/exp-rajaampat.jpg"
 },
 "media_e1alt": {
  "id": "/terumbu/20261207/exp-rajaampat.jpg",
  "en": "/terumbu/20261207/exp-rajaampat.jpg"
 },
 "media_e2alt": {
  "id": "/terumbu/20261207/snorkel.jpg",
  "en": "/terumbu/20261207/snorkel.jpg"
 },
 "media_pAlt": {
  "id": "/terumbu/20261207/act-local.jpg",
  "en": "/terumbu/20261207/act-local.jpg"
 },
 "media_g1": {
  "id": "/terumbu/20261207/gal-volunteers.jpg",
  "en": "/terumbu/20261207/gal-volunteers.jpg"
 },
 "media_g2": {
  "id": "/terumbu/20261207/gal-sprout.jpg",
  "en": "/terumbu/20261207/gal-sprout.jpg"
 },
 "media_g3": {
  "id": "/terumbu/20261207/act-snorkel.jpg",
  "en": "/terumbu/20261207/act-snorkel.jpg"
 },
 "media_g4": {
  "id": "/terumbu/20261207/act-mangrove.jpg",
  "en": "/terumbu/20261207/act-mangrove.jpg"
 },
 "media_g5": {
  "id": "/terumbu/20261207/act-local.jpg",
  "en": "/terumbu/20261207/act-local.jpg"
 },
 "media_g6": {
  "id": "/terumbu/20261207/story-sunset-hands.jpg",
  "en": "/terumbu/20261207/story-sunset-hands.jpg"
 }
}$copy$::jsonb) ON CONFLICT (page,revision) DO NOTHING;
--> statement-breakpoint
INSERT INTO website_content (page,revision,published,content) VALUES ('expeditions',2,false,$copy${
 "skip": {
  "id": "Lewati ke konten utama",
  "en": "Skip to main content"
 },
 "nav1": {
  "id": "Ekspedisi Konservasi",
  "en": "Conservation Expeditions"
 },
 "nav2": {
  "id": "Dukung Kampanye",
  "en": "Support a Campaign"
 },
 "nav3": {
  "id": "Jejak Dampak",
  "en": "Impact Map"
 },
 "nav4": {
  "id": "Terumbu Academy",
  "en": "Terumbu Academy"
 },
 "login": {
  "id": "Masuk",
  "en": "Log in"
 },
 "join": {
  "id": "Gabung",
  "en": "Join"
 },
 "h1": {
  "id": "Kenali kehidupan pesisir <em>dari dekat</em>",
  "en": "Get to know coastal life <em>up close</em>"
 },
 "sub": {
  "id": "Mulai perjalananmu dengan mengenal alam, masyarakat, dan kehidupan pesisir secara langsung. Temukan perjalanan dan pengalaman baru di setiap destinasi.",
  "en": "Start your journey by getting to know nature, communities, and coastal life first-hand. Discover new trips and experiences at every destination."
 },
 "seeAll": {
  "id": "Lihat semua ekspedisi",
  "en": "See all expeditions"
 },
 "custom": {
  "id": "Buat trip sesuai keinginanmu",
  "en": "Plan a trip your way"
 },
 "catH": {
  "id": "Perjalanan seperti apa yang kamu cari?",
  "en": "What kind of trip are you looking for?"
 },
 "catP": {
  "id": "Setiap perjalanan menawarkan cara berbeda untuk mengenal pesisir. Temukan detail perjalanan untuk mengetahui lokasi, rangkaian kegiatan, dan informasi keberangkatan.",
  "en": "Every trip offers a different way to get to know the coast. Find the trip details to learn about the location, the activities, and departure information."
 },
 "filter": {
  "id": "Filter",
  "en": "Filter"
 },
 "sRec": {
  "id": "Rekomendasi",
  "en": "Recommended"
 },
 "sPrice": {
  "id": "Harga: rendah ke tinggi",
  "en": "Price: low to high"
 },
 "sDur": {
  "id": "Durasi",
  "en": "Duration"
 },
 "fH": {
  "id": "Filter pencarian",
  "en": "Search filters"
 },
 "lq": {
  "id": "Cari",
  "en": "Search"
 },
 "ld": {
  "id": "Destinasi",
  "en": "Destination"
 },
 "oAnyD": {
  "id": "Semua destinasi",
  "en": "All destinations"
 },
 "ls": {
  "id": "Keberangkatan",
  "en": "Departure"
 },
 "le": {
  "id": "Kepulangan",
  "en": "Return"
 },
 "eDate": {
  "id": "Tanggal kepulangan harus setelah keberangkatan.",
  "en": "The return date must be after the departure date."
 },
 "lp": {
  "id": "Peserta",
  "en": "Participants"
 },
 "fnote": {
  "id": "Hasil langsung diperbarui saat kamu mengubah filter.",
  "en": "Results update as you change the filters."
 },
 "reset": {
  "id": "Reset filter",
  "en": "Reset filter"
 },
 "cAll": {
  "id": "Semua",
  "en": "All"
 },
 "cCoral": {
  "id": "Restorasi karang",
  "en": "Coral restoration"
 },
 "cMang": {
  "id": "Mangrove",
  "en": "Mangroves"
 },
 "cIsl": {
  "id": "Pulau dan terumbu",
  "en": "Islands and reefs"
 },
 "sortL": {
  "id": "Urutkan",
  "en": "Sort"
 },
 "e1chip": {
  "id": "Restorasi karang",
  "en": "Coral restoration"
 },
 "e1d": {
  "id": "Tanam fragmen karang, ikut pemantauan terumbu, dan belajar langsung dari tim lapangan lokal.",
  "en": "Plant coral fragments, join reef monitoring, and learn directly from local field teams."
 },
 "e1pax": {
  "id": "Maks. 12 peserta",
  "en": "Up to 12 participants"
 },
 "e1dur": {
  "id": "4 hari / 3 malam",
  "en": "4 days / 3 nights"
 },
 "incL": {
  "id": "Sudah termasuk:",
  "en": "Included:"
 },
 "e1inc": {
  "id": "penginapan, makan, pemandu lokal, alat restorasi",
  "en": "accommodation, meals, local guide, restoration gear"
 },
 "seeDet": {
  "id": "Lihat detail",
  "en": "View details"
 },
 "e2chip": {
  "id": "Pemantauan terumbu",
  "en": "Reef monitoring"
 },
 "e2d": {
  "id": "Latihan dasar survei terumbu, dokumentasi lokasi restorasi, dan dukung pemandu komunitas.",
  "en": "Practice reef survey basics, document restoration sites, and support community guides."
 },
 "e2pax": {
  "id": "Maks. 12 peserta",
  "en": "Up to 12 participants"
 },
 "e2dur": {
  "id": "3 hari / 2 malam",
  "en": "3 days / 2 nights"
 },
 "e2inc": {
  "id": "penginapan, makan, pemandu komunitas, alat snorkel",
  "en": "accommodation, meals, community guide, snorkel gear"
 },
 "e3chip": {
  "id": "Pulau dan terumbu",
  "en": "Islands and reefs"
 },
 "e3loc": {
  "id": "Pulau Pramuka · Kepulauan Seribu",
  "en": "Pramuka Island · Thousand Islands"
 },
 "e3t": {
  "id": "Ekspedisi belajar laut",
  "en": "Ocean learning expedition"
 },
 "e3d": {
  "id": "Jalan di kampung, melihat mangrove, lalu mengenal terumbu di perairan dangkal bersama pemandu dan warga.",
  "en": "Walk through the village, see the mangroves, then get to know the reef in shallow water with guides and locals."
 },
 "e3pax": {
  "id": "Maks. 12 peserta",
  "en": "Up to 12 participants"
 },
 "e3dur": {
  "id": "2 hari / 1 malam",
  "en": "2 days / 1 night"
 },
 "e3inc": {
  "id": "penginapan, makan, pemandu, perahu antar-jemput",
  "en": "accommodation, meals, guide, boat transfers"
 },
 "e4chip": {
  "id": "Mangrove dan pesisir",
  "en": "Mangroves and coast"
 },
 "e4loc": {
  "id": "Lokasi pesisir · Indonesia",
  "en": "Coastal location · Indonesia"
 },
 "e4t": {
  "id": "Sehari bersama penjaga mangrove",
  "en": "A day with the mangrove keepers"
 },
 "e4d": {
  "id": "Masuk ke area mangrove, dengar cerita orang yang merawatnya, lalu ikut kegiatan yang sedang berjalan hari itu.",
  "en": "Step into the mangroves, hear from the people who look after them, then join the work happening that day."
 },
 "e4pax": {
  "id": "Maks. 10 peserta",
  "en": "Up to 10 participants"
 },
 "e4dur": {
  "id": "1 hari",
  "en": "1 day"
 },
 "e4inc": {
  "id": "makan siang, pemandu, bibit mangrove, asuransi",
  "en": "lunch, guide, mangrove seedlings, insurance"
 },
 "e5chip": {
  "id": "Pulau dan terumbu",
  "en": "Islands and reefs"
 },
 "e5loc": {
  "id": "Destinasi laut · Indonesia",
  "en": "Marine destination · Indonesia"
 },
 "e5t": {
  "id": "Kenalan dengan terumbu",
  "en": "Meet the reef"
 },
 "e5d": {
  "id": "Snorkeling pelan-pelan bersama pemandu. Kenali biota lautnya dan pelajari cara berkunjung tanpa menginjak karang.",
  "en": "Snorkel slowly with a guide. Get to know the marine life and learn how to visit without stepping on the coral."
 },
 "e5pax": {
  "id": "Maks. 8 peserta",
  "en": "Up to 8 participants"
 },
 "e5dur": {
  "id": "1 hari",
  "en": "1 day"
 },
 "e5inc": {
  "id": "pemandu, alat snorkel, asuransi",
  "en": "guide, snorkel gear, insurance"
 },
 "emH": {
  "id": "Belum ada ekspedisi yang cocok",
  "en": "No matching expeditions yet"
 },
 "emP": {
  "id": "Coba ubah atau kurangi filter, atau ceritakan perjalanan yang kamu inginkan. Tim Terumbu akan bantu mencarikan opsinya.",
  "en": "Try changing or removing some filters, or tell us the trip you have in mind. The Terumbu team will help find options."
 },
 "cuH": {
  "id": "Tidak menemukan yang pas? Kita susun bersama.",
  "en": "Can’t find the right one? Let’s build it together."
 },
 "cuP": {
  "id": "Ceritakan jumlah peserta, tanggal, dan jenis kegiatan yang kamu mau. Tim Terumbu akan mengecek ketersediaan mitra lokal.",
  "en": "Tell us the number of participants, dates, and the kind of activity you want. The Terumbu team will check local partner availability."
 },
 "pH1": {
  "id": "Lebih dekat dengan",
  "en": "Closer to nature"
 },
 "pH2": {
  "id": "alam dan masyarakatnya.",
  "en": "and its people."
 },
 "pP": {
  "id": "Kami percaya pengalaman yang baik dimulai dengan memahami tempatnya. Karena itu, setiap perjalanan kami disesuaikan selaras dengan lingkungan dan aktivitas masyarakat setempat.",
  "en": "We believe a good experience starts with understanding the place. That is why every trip is shaped to fit the environment and the daily activities of local communities."
 },
 "p1h": {
  "id": "Belajar langsung bersama pemandu lokal",
  "en": "Learn directly with local guides"
 },
 "p1p": {
  "id": "Kenali kawasan pesisir melalui pengetahuan dan pengalaman orang-orang yang hidup di dalamnya.",
  "en": "Get to know the coast through the knowledge and experience of the people who live there."
 },
 "p2h": {
  "id": "Fleksibel mengikuti kondisi alam",
  "en": "Flexible with nature’s conditions"
 },
 "p2p": {
  "id": "Rute dan aktivitas dapat disesuaikan dengan kondisi alam dan situasi di lapangan.",
  "en": "Routes and activities can be adjusted to natural conditions and the situation in the field."
 },
 "p3h": {
  "id": "Berkunjung dengan penuh perhatian",
  "en": "Visit with care"
 },
 "p3p": {
  "id": "Sebelum berkegiatan, kamu mendapat pembekalan agar setiap langkah tetap memperhatikan keselamatan dan kelestarian lingkungan.",
  "en": "Before any activity, you get a briefing so every step keeps safety and the environment in mind."
 },
 "p4h": {
  "id": "Tetap terhubung dengan dampaknya",
  "en": "Stay connected to the impact"
 },
 "p4p": {
  "id": "Lihat dokumentasi perjalanan dan perkembangan proyek konservasi melalui Peta Dampak Terumbu.",
  "en": "See trip documentation and conservation project progress through the Terumbu Impact Map."
 },
 "bkH": {
  "id": "Cara memesan ekspedisi",
  "en": "How to book an expedition"
 },
 "bkP": {
  "id": "Tiga langkah singkat dari memilih sampai berangkat.",
  "en": "Three short steps from choosing to setting off."
 },
 "b1h": {
  "id": "Pilih perjalanan",
  "en": "Choose a trip"
 },
 "b1p": {
  "id": "Pilih ekspedisi yang ingin kamu ikuti, lalu cek lokasi, durasi, dan rincian biayanya di halaman detail.",
  "en": "Pick the expedition you want to join, then check the location, duration, and cost details on its page."
 },
 "b2h": {
  "id": "Konsultasi dengan tim Terumbu",
  "en": "Talk to the Terumbu team"
 },
 "b2p": {
  "id": "Kami mengecek tanggal, jumlah peserta, kebutuhan kelompok, dan ketersediaan mitra lokal.",
  "en": "We check dates, number of participants, group needs, and local partner availability."
 },
 "b3h": {
  "id": "Terima detail pemesanan",
  "en": "Receive the booking details"
 },
 "b3p": {
  "id": "Setelah semuanya cocok, kamu menerima detail pemesanan dan daftar perlengkapan sebelum berangkat.",
  "en": "Once everything fits, you receive the booking details and a packing list before departure."
 },
 "glH": {
  "id": "Seperti apa rasanya di lapangan",
  "en": "What it feels like in the field"
 },
 "glP": {
  "id": "Pilih momen yang bikin kamu penasaran, lalu cari ekspedisi yang serupa.",
  "en": "Pick the moment that makes you curious, then find a similar expedition."
 },
 "g1": {
  "id": "Tim dan peserta berfoto bersama di atas perahu",
  "en": "The team and participants posing together on a boat"
 },
 "g2": {
  "id": "Belajar pembibitan mangrove bersama pemandu lokal",
  "en": "Learning mangrove nursery work with a local guide"
 },
 "g3": {
  "id": "Snorkeling mengenal terumbu",
  "en": "Snorkeling to get to know the reef"
 },
 "g4": {
  "id": "Menelusuri hutan mangrove",
  "en": "Walking through the mangrove forest"
 },
 "g5": {
  "id": "Bersiap berangkat dengan perahu",
  "en": "Getting ready to set off by boat"
 },
 "g6": {
  "id": "Senja di pesisir setelah seharian di lapangan",
  "en": "Sunset on the coast after a full day in the field"
 },
 "gkCta": {
  "id": "Cari ekspedisi serupa",
  "en": "Find similar expeditions"
 },
 "ctH": {
  "id": "Rencanakan perjalananmu sekarang",
  "en": "Plan your trip now"
 },
 "ctP": {
  "id": "Setiap perjalanan punya persiapan yang berbeda. Kami akan mengajakmu mengenal kondisi lokasi dan hal-hal yang perlu diperhatikan sebelum memulai perjalanan.",
  "en": "Every trip needs different preparation. We will help you get to know the conditions at the location and what to keep in mind before you start."
 },
 "ctCta": {
  "id": "Konsultasikan dengan Kami",
  "en": "Talk to Us"
 },
 "fqH": {
  "id": "Hal yang perlu kamu persiapkan sebelum perjalanan",
  "en": "What to prepare before your trip"
 },
 "fqP": {
  "id": "Setiap perjalanan punya persiapan yang berbeda. Kami akan mengajakmu mengenal kondisi lokasi dan hal-hal yang perlu diperhatikan sebelum memulai perjalanan.",
  "en": "Every trip needs different preparation. We will help you get to know the conditions at the location and what to keep in mind before you start."
 },
 "fqCta": {
  "id": "Tanya tim Terumbu",
  "en": "Ask the Terumbu team"
 },
 "fq1q": {
  "id": "Ekspedisi ini cocok untuk siapa?",
  "en": "Who is this expedition for?"
 },
 "fq1a": {
  "id": "Ekspedisi Terumbu bisa diikuti oleh wisatawan, keluarga, komunitas, sekolah, maupun tim perusahaan. Setiap kegiatan punya tingkat aktivitas dan batas usia yang berbeda, jadi cek detail perjalanan sebelum mendaftar.",
  "en": "Terumbu expeditions are open to travelers, families, communities, schools, and company teams. Each activity has a different activity level and age limit, so check the trip details before you sign up."
 },
 "fq2q": {
  "id": "Berapa lama durasi setiap ekspedisi?",
  "en": "How long does each expedition last?"
 },
 "fq2a": {
  "id": "Durasi bergantung pada tujuan dan rangkaian kegiatannya. Ada perjalanan satu hari, kegiatan akhir pekan, sampai ekspedisi beberapa hari dengan pilihan menginap.",
  "en": "Duration depends on the purpose and the activities. There are one-day trips, weekend activities, and multi-day expeditions with overnight stays."
 },
 "fq3q": {
  "id": "Apakah saya harus bisa berenang atau punya pengalaman tertentu?",
  "en": "Do I need to know how to swim or have any experience?"
 },
 "fq3a": {
  "id": "Tidak semua perjalanan membutuhkan kemampuan berenang. Untuk kegiatan di air, seperti snorkeling atau pemantauan terumbu, informasi kemampuan yang dibutuhkan akan dicantumkan di detail ekspedisi. Pemandu juga akan memberikan arahan sebelum kegiatan dimulai.",
  "en": "Not every trip requires swimming. For water activities such as snorkeling or reef monitoring, the skills you need are listed in the expedition details. Guides also give a briefing before each activity starts."
 },
 "fq4q": {
  "id": "Seberapa berat aktivitas fisiknya?",
  "en": "How physically demanding is it?"
 },
 "fq4a": {
  "id": "Tingkat aktivitas berbeda di setiap lokasi. Beberapa kegiatan cukup ringan, sementara yang lain bisa melibatkan berjalan di pantai, naik perahu, berada di bawah matahari, atau melewati area mangrove. Detail perjalanan akan menjelaskan kondisi medan dan aktivitas yang perlu kamu siapkan.",
  "en": "The activity level differs by location. Some activities are light, while others involve walking on the beach, riding boats, spending time in the sun, or crossing mangrove areas. The trip details explain the terrain and the activities you should prepare for."
 },
 "fq5q": {
  "id": "Apa saja yang termasuk dalam biaya ekspedisi?",
  "en": "What is included in the expedition fee?"
 },
 "fq5a": {
  "id": "Rincian biaya mengikuti perjalanan yang kamu pilih. Biasanya, informasi ini mencakup pemandu lokal, kegiatan lapangan, perlengkapan tertentu, transportasi lokal, konsumsi, atau akomodasi jika tersedia. Semua komponen akan dijelaskan sebelum pembayaran.",
  "en": "The cost breakdown follows the trip you choose. It usually covers local guides, field activities, certain equipment, local transport, meals, or accommodation where available. Every component is explained before payment."
 },
 "fq6q": {
  "id": "Apa yang belum termasuk dalam biaya?",
  "en": "What is not included in the fee?"
 },
 "fq6a": {
  "id": "Tiket menuju titik keberangkatan, pengeluaran pribadi, perlengkapan pribadi, asuransi, dan kebutuhan lain di luar itinerary biasanya belum termasuk. Cek rincian biaya setiap ekspedisi supaya tidak ada yang terlewat.",
  "en": "Tickets to the departure point, personal expenses, personal gear, insurance, and other needs outside the itinerary are usually not included. Check the cost breakdown of each expedition so nothing is missed."
 },
 "fq7q": {
  "id": "Apa yang perlu saya bawa?",
  "en": "What should I bring?"
 },
 "fq7a": {
  "id": "Kebutuhan tiap perjalanan berbeda. Umumnya, kamu perlu membawa pakaian yang nyaman, alas kaki sesuai medan, pelindung matahari, obat pribadi, botol minum, dan tas yang tahan air. Daftar perlengkapan lengkap akan dikirim sebelum keberangkatan.",
  "en": "Needs differ for each trip. In general, bring comfortable clothes, footwear suited to the terrain, sun protection, personal medication, a water bottle, and a waterproof bag. The full packing list is sent before departure."
 },
 "fq8q": {
  "id": "Bagaimana cara memesan ekspedisi?",
  "en": "How do I book an expedition?"
 },
 "fq8a": {
  "id": "Pilih perjalanan yang ingin kamu ikuti, lalu hubungi tim Terumbu melalui tombol konsultasi. Kami akan mengecek tanggal, jumlah peserta, kebutuhan kelompok, dan ketersediaan mitra lokal sebelum mengirimkan detail pemesanan.",
  "en": "Pick the trip you want to join, then contact the Terumbu team through the consultation button. We check dates, number of participants, group needs, and local partner availability before sending the booking details."
 },
 "fq9q": {
  "id": "Apakah saya bisa memilih tanggal keberangkatan sendiri?",
  "en": "Can I choose my own departure date?"
 },
 "fq9a": {
  "id": "Bisa untuk beberapa jenis perjalanan. Jadwal bergantung pada ketersediaan pemandu, kondisi lokasi, pasang surut, cuaca, dan jumlah peserta. Untuk ekspedisi dengan jadwal tetap, tanggal keberangkatan akan dicantumkan di halaman detail.",
  "en": "For some types of trips, yes. The schedule depends on guide availability, site conditions, tides, weather, and the number of participants. For expeditions with a fixed schedule, the departure date is listed on the detail page."
 },
 "fq10q": {
  "id": "Berapa jumlah peserta dalam satu ekspedisi?",
  "en": "How many participants join one expedition?"
 },
 "fq10a": {
  "id": "Jumlah peserta mengikuti kapasitas setiap perjalanan. Informasi seperti jumlah minimum, kapasitas maksimum, dan apakah perjalanan bersifat private atau gabungan akan dicantumkan di detail ekspedisi.",
  "en": "The number of participants follows each trip's capacity. Details such as the minimum, the maximum capacity, and whether the trip is private or shared are listed in the expedition details."
 },
 "fq11q": {
  "id": "Apakah saya bisa ikut seorang diri?",
  "en": "Can I join on my own?"
 },
 "fq11a": {
  "id": "Bisa, tergantung jadwal dan format perjalanannya. Kamu dapat bergabung dengan kelompok yang sudah tersedia atau menunggu sampai jumlah minimum peserta terpenuhi. Tim Terumbu akan membantu mencarikan opsi yang paling sesuai.",
  "en": "Yes, depending on the schedule and the trip format. You can join an existing group or wait until the minimum number of participants is reached. The Terumbu team will help find the best option."
 },
 "fq12q": {
  "id": "Siapa yang akan mendampingi selama perjalanan?",
  "en": "Who will accompany me during the trip?"
 },
 "fq12a": {
  "id": "Kegiatan didampingi pemandu lokal dan, bila diperlukan, tim Terumbu. Pemandu membantu membaca kondisi tempat, menjelaskan aktivitas, serta memberi arahan agar perjalanan tetap aman dan menghormati lingkungan setempat. Bahasa pendampingan akan dicantumkan di detail ekspedisi.",
  "en": "Activities are led by local guides and, when needed, the Terumbu team. Guides help read the conditions of the place, explain the activities, and give directions so the trip stays safe and respects the local environment. The guiding language is listed in the expedition details."
 },
 "fq13q": {
  "id": "Bagaimana dengan transportasi, makanan, dan akomodasi?",
  "en": "What about transport, food, and accommodation?"
 },
 "fq13a": {
  "id": "Fasilitasnya berbeda di setiap lokasi. Detail perjalanan akan menjelaskan titik temu, jenis transportasi, pilihan makanan, serta akomodasi yang tersedia. Kalau kamu punya kebutuhan diet atau preferensi tertentu, sampaikan saat konsultasi.",
  "en": "Facilities differ at each location. The trip details explain the meeting point, type of transport, meal options, and available accommodation. If you have dietary needs or specific preferences, tell us during the consultation."
 },
 "fq14q": {
  "id": "Bagaimana jika cuaca atau kondisi lokasi tidak memungkinkan?",
  "en": "What if the weather or site conditions don't allow the trip?"
 },
 "fq14a": {
  "id": "Rute dan aktivitas bisa berubah mengikuti cuaca, kondisi laut, pasang surut, atau situasi di lapangan. Jika perubahan diperlukan, tim Terumbu bersama mitra lokal akan menyiapkan opsi kegiatan lain, perubahan jadwal, atau langkah berikutnya sesuai kebijakan perjalanan.",
  "en": "Routes and activities can change with the weather, sea conditions, tides, or the situation in the field. If a change is needed, the Terumbu team and local partners will prepare alternative activities, a schedule change, or next steps according to the trip policy."
 },
 "fq15q": {
  "id": "Bagaimana kontribusi dari ekspedisi ini mendukung konservasi?",
  "en": "How does this expedition support conservation?"
 },
 "fq15a": {
  "id": "Setiap ekspedisi dirancang bersama mitra lokal dan mengikuti kebutuhan di lokasi. Kontribusi peserta dapat digunakan untuk mendukung kegiatan lapangan, pemandu, operasional lokal, atau proyek konservasi yang tercantum di detail perjalanan. Dokumentasi dan perkembangan proyek dapat diikuti melalui Peta Dampak Terumbu.",
  "en": "Every expedition is designed with local partners and follows the needs of the site. Participant contributions can support field activities, guides, local operations, or the conservation project listed in the trip details. Documentation and project progress can be followed through the Terumbu Impact Map."
 },
 "fqMore": {
  "id": "Tampilkan semua pertanyaan",
  "en": "Show all questions"
 },
 "fDesc": {
  "id": "Pendanaan konservasi, pengalaman lapangan, pembelajaran, dan hasil dampak yang terverifikasi untuk ekosistem pesisir Indonesia.",
  "en": "Conservation funding, field experience, learning, and verified impact for Indonesia’s coastal ecosystems."
 },
 "fCol1": {
  "id": "Platform",
  "en": "Platform"
 },
 "fCol2": {
  "id": "Tentang Kami",
  "en": "About Us"
 },
 "f1": {
  "id": "Gabung Terumbu",
  "en": "Join Terumbu"
 },
 "f2": {
  "id": "Bisnis & Korporasi",
  "en": "Business & Corporate"
 },
 "f3": {
  "id": "Mitra Kami",
  "en": "Our Partners"
 },
 "f4": {
  "id": "Kebijakan Privasi & Transparansi",
  "en": "Privacy & Transparency Policy"
 },
 "heroalt": {
  "id": "Peserta Terumbu naik perahu menuju lokasi lapangan pesisir",
  "en": "Terumbu participants riding a boat to a coastal field site"
 },
 "e1alt": {
  "id": "Penyelam berenang di atas terumbu karang Raja Ampat",
  "en": "A diver swimming over a coral reef in Raja Ampat"
 },
 "e2alt": {
  "id": "Peserta snorkeling di terumbu karang dengan ikan sersan mayor",
  "en": "Participants snorkeling over a coral reef with sergeant major fish"
 },
 "e3alt": {
  "id": "Sekelompok peserta naik perahu di sekitar Pulau Pramuka",
  "en": "A group of participants on a boat around Pramuka Island"
 },
 "e4alt": {
  "id": "Peserta berjalan di area konservasi mangrove",
  "en": "Participants walking through a mangrove conservation area"
 },
 "e5alt": {
  "id": "Sekelompok peserta bersiap snorkeling bersama pemandu",
  "en": "A group of participants getting ready to snorkel with a guide"
 },
 "pAlt": {
  "id": "Peserta bersiap berangkat dengan perahu",
  "en": "Participants getting ready to set off by boat"
 },
 "phq": {
  "id": "Kata kunci, aktivitas, host",
  "en": "Keywords, activity, host"
 },
 "phpax": {
  "id": "Jumlah peserta",
  "en": "Number of participants"
 },
 "sortA": {
  "id": "Urutkan ekspedisi",
  "en": "Sort expeditions"
 },
 "fA": {
  "id": "Filter ekspedisi",
  "en": "Expedition filters"
 },
 "closeA": {
  "id": "Tutup filter",
  "en": "Close filters"
 },
 "catA": {
  "id": "Kategori ekspedisi",
  "en": "Expedition categories"
 },
 "pgA": {
  "id": "Halaman ekspedisi",
  "en": "Expedition pages"
 },
 "plA": {
  "id": "Prinsip perjalanan",
  "en": "Trip principles"
 },
 "prevA": {
  "id": "Sebelumnya",
  "en": "Previous"
 },
 "nextA": {
  "id": "Berikutnya",
  "en": "Next"
 },
 "stA": {
  "id": "Langkah pemesanan",
  "en": "Booking steps"
 },
 "gkA": {
  "id": "Galeri kegiatan",
  "en": "Activity gallery"
 },
 "gkZoom": {
  "id": "Perbesar foto",
  "en": "Enlarge photo"
 },
 "lbClose": {
  "id": "Tutup",
  "en": "Close"
 },
 "seoTitle": {
  "id": "Ekspedisi Konservasi Pesisir Indonesia | Terumbu.world",
  "en": "Conservation Expeditions in Indonesia"
 },
 "seoDescription": {
  "id": "Pilih ekspedisi konservasi pesisir bersama pemandu lokal: restorasi karang, mangrove, dan belajar di pulau. Cek lokasi, durasi, harga, dan keberangkatan.",
  "en": "Find a coastal expedition with local guides and compare activities, duration, prices and departures."
 },
 "media_heroalt": {
  "id": "/terumbu/20261207/hero-boat.jpg",
  "en": "/terumbu/20261207/hero-boat.jpg"
 },
 "media_e1alt": {
  "id": "/terumbu/20261207/exp-rajaampat.jpg",
  "en": "/terumbu/20261207/exp-rajaampat.jpg"
 },
 "media_e2alt": {
  "id": "/terumbu/20261207/snorkel.jpg",
  "en": "/terumbu/20261207/snorkel.jpg"
 },
 "media_e3alt": {
  "id": "/terumbu/20261207/exp-boat-group.jpg",
  "en": "/terumbu/20261207/exp-boat-group.jpg"
 },
 "media_e4alt": {
  "id": "/terumbu/20261207/mangrove.jpg",
  "en": "/terumbu/20261207/mangrove.jpg"
 },
 "media_e5alt": {
  "id": "/terumbu/20261207/exp-snorkel-group.jpg",
  "en": "/terumbu/20261207/exp-snorkel-group.jpg"
 },
 "media_pAlt": {
  "id": "/terumbu/20261207/story-boat.jpg",
  "en": "/terumbu/20261207/story-boat.jpg"
 },
 "media_g1": {
  "id": "/terumbu/20261207/story-team.jpg",
  "en": "/terumbu/20261207/story-team.jpg"
 },
 "media_g2": {
  "id": "/terumbu/20261207/act-nursery.jpg",
  "en": "/terumbu/20261207/act-nursery.jpg"
 },
 "media_g3": {
  "id": "/terumbu/20261207/act-snorkel.jpg",
  "en": "/terumbu/20261207/act-snorkel.jpg"
 },
 "media_g4": {
  "id": "/terumbu/20261207/act-rangers.jpg",
  "en": "/terumbu/20261207/act-rangers.jpg"
 },
 "media_g5": {
  "id": "/terumbu/20261207/story-boat.jpg",
  "en": "/terumbu/20261207/story-boat.jpg"
 },
 "media_g6": {
  "id": "/terumbu/20261207/story-sunset-hands.jpg",
  "en": "/terumbu/20261207/story-sunset-hands.jpg"
 }
}$copy$::jsonb) ON CONFLICT (page,revision) DO NOTHING;
