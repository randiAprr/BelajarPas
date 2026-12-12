export type LearningStyle = 'visual' | 'auditori' | 'kinestetik';
export type OptionKey = 'A' | 'B' | 'C';

export interface QuizOption {
  key: OptionKey;
  style: LearningStyle;
  text: string;
}

export interface QuizQuestion {
  id: number;
  context: string;
  question: string;
  options: QuizOption[];
}

export interface StyleProfile {
  id: string;
  title: string;
  shortLabel: string;
  tagline: string;
  description: string;
  studyHabitSummary: string;
  tips: {
    title: string;
    detail: string;
  }[];
  imageSrc: string;
  imageAlt: string;
  accentText: string;
  accentBg: string;
  accentBar: string;
  accentBorder: string;
}

export const STYLE_IMAGES: Record<LearningStyle, { src: string; alt: string }> = {
  visual: {
    src: '/src/assets/images/style_visual_study_1797064280901.jpg',
    alt: 'Meja belajar rapi dengan peta konsep warna-warni, stabilo, dan catatan visual',
  },
  auditori: {
    src: '/src/assets/images/style_auditori_study_1797064280869.jpg',
    alt: 'Dua mahasiswa berdiskusi santai di meja perpustakaan dengan headphone dan perekam suara',
  },
  kinestetik: {
    src: '/src/assets/images/style_kinestetik_study_1797064281627.jpg',
    alt: 'Mahasiswa merakit model praktik dan menyusun kartu alur kerja di meja kerja',
  },
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    context: 'Memahami Materi Baru',
    question:
      'Saat dosen atau guru menerangkan materi baru yang lumayan rumit, hal apa yang paling ngebantu kamu cepat paham?',
    options: [
      {
        key: 'A',
        style: 'visual',
        text: 'Lihat slide presentasi, diagram alur, mind map, atau coretan ilustrasi di papan tulis.',
      },
      {
        key: 'B',
        style: 'auditori',
        text: 'Dengerin penjelasan langsung dengan intonasi yang jelas, diskusi bareng teman, atau dengerin rekaman/podcast materi.',
      },
      {
        key: 'C',
        style: 'kinestetik',
        text: 'Langsung nyoba praktik, bikin contoh kasus sendiri, atau ngutak-atik langsung materinya.',
      },
    ],
  },
  {
    id: 2,
    context: 'Kebiasaan Mencatat',
    question: 'Kalau lagi nyatet materi di kelas atau kuliah, catatanmu biasanya kayak gimana?',
    options: [
      {
        key: 'A',
        style: 'visual',
        text: 'Rapi pakai warna stabilo beda-beda, panah penghubung, kotak/highlight, atau sketsa kecil.',
      },
      {
        key: 'B',
        style: 'auditori',
        text: 'Singkat-singkat aja yang penting poin omongannya ketangkap, sambil sesekali nanya atau ngulangin kata kunci dengan suara pelan.',
      },
      {
        key: 'C',
        style: 'kinestetik',
        text: 'Berantakan di awal tapi penuh coretan percobaan, alur kerja, atau contoh langkah demi langkah.',
      },
    ],
  },
  {
    id: 3,
    context: 'Mengatasi Tugas Buntu',
    question: 'Pas lagi ngerjain tugas atau proyek yang buntu, kebiasaanmu gimana?',
    options: [
      {
        key: 'A',
        style: 'visual',
        text: 'Cari referensi visual, contoh desain/struktur di internet, atau susun papan ide/diagram biar kelihatan gambaran besarnya.',
      },
      {
        key: 'B',
        style: 'auditori',
        text: 'Ngobrol atau curhatin masalahnya ke teman/kelompok biar kebuka sudut pandang baru lewat diskusi.',
      },
      {
        key: 'C',
        style: 'kinestetik',
        text: 'Langsung eksekusi bagian yang bisa dikerjain dulu, trial-error, atau jalan-jalan sebentar biar otak gerak.',
      },
    ],
  },
  {
    id: 4,
    context: 'Persiapan Ujian',
    question: 'Kalau lagi persiapan ujian atau kuis mendadak, cara review materi favoritmu apa?',
    options: [
      {
        key: 'A',
        style: 'visual',
        text: 'Baca ulang rangkuman, flashcard bergambar, tabel perbandingan, atau nonton video penjelasan yang ada visualnya.',
      },
      {
        key: 'B',
        style: 'auditori',
        text: 'Ngebahas soal bareng teman, jelasin ulang materi pakai suara sendiri seolah ngajarin orang lain, atau dengerin rangkuman audio.',
      },
      {
        key: 'C',
        style: 'kinestetik',
        text: 'Kerjain latihan soal sebanyak mungkin, simulasi ujian, atau nulis ulang poin penting dari ingatan.',
      },
    ],
  },
  {
    id: 5,
    context: 'Suasana Belajar',
    question: 'Suasana belajar ideal buat kamu tuh yang seperti apa?',
    options: [
      {
        key: 'A',
        style: 'visual',
        text: 'Tempat yang tertata enak dipandang, pencahayaan cukup, dan minim distraksi visual yang bikin mata loncat ke mana-mana.',
      },
      {
        key: 'B',
        style: 'auditori',
        text: 'Bisa diatur sesuai mood—kadang hening total, kadang sambil muter lo-fi/musik, atau rame-rame diskusi bareng.',
      },
      {
        key: 'C',
        style: 'kinestetik',
        text: 'Nggak terlalu kaku duduk diam berjam-jam; bebas ganti posisi, gerak dikit, atau sambil praktik langsung.',
      },
    ],
  },
  {
    id: 6,
    context: 'Kerja Kelompok',
    question: 'Saat dapet tugas kelompok atau belajar bareng, peran apa yang paling sering bikin kamu nyambung?',
    options: [
      {
        key: 'A',
        style: 'visual',
        text: 'Bikin slide presentasi, infografis, struktur tampilan, atau ngatur visualisasi data/dokumen.',
      },
      {
        key: 'B',
        style: 'auditori',
        text: 'Jadi juru bicara, moderator diskusi, atau tukang jelasin konsep ke anggota tim biar semuanya satu frekuensi.',
      },
      {
        key: 'C',
        style: 'kinestetik',
        text: 'Eksekutor teknis, nyiapin prototipe/demo/alat, atau ngerjain bagian praktik langsung di lapangan.',
      },
    ],
  },
  {
    id: 7,
    context: 'Menjelaskan ke Teman',
    question: 'Kalau ada teman nanya arah jalan atau cara pakai suatu aplikasi/alat, kamu lebih gampang jelasin pakai cara apa?',
    options: [
      {
        key: 'A',
        style: 'visual',
        text: 'Gambarin denahnya, kirim screenshot/panah petunjuk, atau tunjukin letak menunya secara visual.',
      },
      {
        key: 'B',
        style: 'auditori',
        text: 'Jelasin lewat suara/telepon/voice note dengan urut dan jelas sampai dia bilang "oh, paham".',
      },
      {
        key: 'C',
        style: 'kinestetik',
        text: 'Suruh dia langsung coba sambil kamu dampingin, atau kamu praktekin langsung di depannya.',
      },
    ],
  },
  {
    id: 8,
    context: 'Recharge Energi',
    question: 'Setelah seharian belajar atau ngerjain tugas, tanda kamu paling gampang ke-charge ulang tuh gimana?',
    options: [
      {
        key: 'A',
        style: 'visual',
        text: 'Nonton film/series, lihat konten visual santai, atau beres-beres meja biar kelihatan bersih dan lega.',
      },
      {
        key: 'B',
        style: 'auditori',
        text: 'Dengerin musik kesukaan, ngobrol santai bareng teman/keluarga, atau dengerin cerita ringan.',
      },
      {
        key: 'C',
        style: 'kinestetik',
        text: 'Olahraga ringan, keluar jalan/naik motor sebentar, makan enak, atau ngelakuin hobi fisik/tangan.',
      },
    ],
  },
];

export const STYLE_PROFILES: Record<string, StyleProfile> = {
  visual: {
    id: 'visual',
    title: 'Visual',
    shortLabel: 'Tipe Visual',
    tagline: 'Otakmu paling cepat menangkap pola, warna, diagram, dan gambaran besar.',
    description:
      'Kamu mudah memahami materi saat informasi ditata secara rapi dan terstruktur di depan mata. Teks panjang tanpa jeda bikin cepat jenuh, tapi begitu diubah jadi mind map, tabel perbandingan, atau ilustrasi alur, konsep yang rumit langsung kebayang utuh.',
    studyHabitSummary: 'Andalkan peta konsep, kode warna stabilo, dan video visual terstruktur.',
    tips: [
      {
        title: 'Ubah catatan jadi Mind Map atau Flowchart',
        detail:
          'Daripada menyalin paragraf panjang, pecah materi bab jadi cabang ide dengan panah hubungan sebab-akibat.',
      },
      {
        title: 'Pakai sistem 3 warna stabilo yang konsisten',
        detail:
          'Misalnya: biru untuk definisi utama, kuning untuk kata kunci ujian, dan hijau untuk contoh kasus.',
      },
      {
        title: 'Buat tabel perbandingan & flashcard bergambar',
        detail:
          'Saat menghafal rumus atau teori yang mirip, jejerkan perbedaannya dalam format kolom agar mudah dipindai mata.',
      },
      {
        title: 'Rapikan area meja sebelum mulai belajar',
        detail:
          'Meja yang bersih dan bebas tumpukan barang bikin fokus matamu langsung terkunci ke buku atau layar.',
      },
    ],
    imageSrc: STYLE_IMAGES.visual.src,
    imageAlt: STYLE_IMAGES.visual.alt,
    accentText: 'text-sky-700',
    accentBg: 'bg-sky-50',
    accentBar: 'bg-sky-600',
    accentBorder: 'border-sky-200',
  },
  auditori: {
    id: 'auditori',
    title: 'Auditori',
    shortLabel: 'Tipe Auditori',
    tagline: 'Kamu paling tajam menyerap informasi lewat suara, diskusi, dan ritme penjelasan.',
    description:
      'Otakmu bekerja seperti perekam yang peka terhadap intonasi, alur cerita, dan tanya jawab. Membaca diam-diam berjam-jam sering terasa hambar, tapi mendengarkan penjelasan yang runtut atau mengulang konsep dengan suaramu sendiri bikin ingatan nempel jauh lebih kuat.',
    studyHabitSummary: 'Andalkan diskusi aktif, teknik mengajar ulang, dan rekaman audio ringkas.',
    tips: [
      {
        title: 'Terapkan Teknik Feynman dengan suara keras',
        detail:
          'Setelah baca satu sub-bab, tutup buku dan jelaskan ulang konsepnya seolah kamu sedang mengajari teman.',
      },
      {
        title: 'Rekam ringkasan materi pakai Voice Note',
        detail:
          'Rekam poin-poin penting ujian berdurasi 3–5 menit, lalu putar ulang saat perjalanan ke kampus atau sekolah.',
      },
      {
        title: 'Jadwalkan sesi diskusi singkat bareng teman',
        detail:
          'Tukar pemahaman 20 menit sebelum ujian jauh lebih efektif buatmu daripada begadang membaca sendirian.',
      },
      {
        title: 'Atur audio lingkungan sesuai kebutuhan fokus',
        detail:
          'Gunakan instrumen lo-fi atau white noise tanpa lirik saat butuh ketenangan, dan hindari ruang yang berisik obrolan.',
      },
    ],
    imageSrc: STYLE_IMAGES.auditori.src,
    imageAlt: STYLE_IMAGES.auditori.alt,
    accentText: 'text-emerald-700',
    accentBg: 'bg-emerald-50',
    accentBar: 'bg-emerald-600',
    accentBorder: 'border-emerald-200',
  },
  kinestetik: {
    id: 'kinestetik',
    title: 'Kinestetik',
    shortLabel: 'Tipe Kinestetik',
    tagline: 'Kamu paham paling cepat lewat praktik langsung, simulasi, dan gerak aktif.',
    description:
      'Duduk diam membaca teori dari awal sampai akhir bukan cara terbaik buatmu. Otakmu menyala saat tangan ikut bekerja—mengerjakan contoh soal, membongkar studi kasus nyata, atau mengaitkan konsep dengan pengalaman fisik sehari-hari.',
    studyHabitSummary: 'Andalkan latihan soal langsung, simulasi kasus, dan jeda gerak berkala.',
    tips: [
      {
        title: 'Langsung kerjakan contoh soal sebelum teori penuh',
        detail:
          'Lihat 1 contoh pengerjaan, lalu langsung coba soal serupa agar otakmu menangkap logika langkah demi langkahnya.',
      },
      {
        title: 'Belajar dalam blok fokus 25 menit (Pomodoro aktif)',
        detail:
          'Setiap selesai 1 blok, berdiri, peregangan 3 menit, atau ambil minum supaya energimu tidak drop karena duduk kaku.',
      },
      {
        title: 'Tulis ulang inti materi tanpa melihat buku',
        detail:
          'Aktivitas fisik menulis ulang dari ingatan (active recall) jauh lebih efektif buatmu daripada sekadar membaca ulang.',
      },
      {
        title: 'Ubah konsep abstrak jadi proyek atau simulasi mini',
        detail:
          'Pakai sticky notes yang bisa digeser-geser untuk menyusun alur tugas, atau buat demo kecil saat memahami teori.',
      },
    ],
    imageSrc: STYLE_IMAGES.kinestetik.src,
    imageAlt: STYLE_IMAGES.kinestetik.alt,
    accentText: 'text-amber-700',
    accentBg: 'bg-amber-50',
    accentBar: 'bg-amber-600',
    accentBorder: 'border-amber-200',
  },
  'visual-auditori': {
    id: 'visual-auditori',
    title: 'Kombinasi Visual-Auditori',
    shortLabel: 'Kombinasi Visual-Auditori',
    tagline: 'Kamu paling maksimal saat melihat gambaran jelasnya sekaligus mendengar penjelasannya.',
    description:
      'Skor belajarmu seimbang antara Visual dan Auditori! Kamu cepat paham ketika materi disajikan dengan ilustrasi, slide, atau diagram yang rapi sambil disertai narasi suara atau diskusi interaktif.',
    studyHabitSummary: 'Gabungkan video pembelajaran berdiagram dengan sesi merangkum lewat suara.',
    tips: [
      {
        title: 'Nonton video edukasi sambil bikin mind map singkat',
        detail:
          'Dengarkan penjelasan visualnya, lalu petakan poin utamanya dengan diagram panah di buku catatan.',
      },
      {
        title: 'Presentasikan catatan visualmu ke teman belajar',
        detail:
          'Jelaskan skema atau tabel yang kamu buat secara lisan—kombinasi melihat dan berbicara mengunci ingatan dua kali lipat.',
      },
      {
        title: 'Pakai warna stabilo + baca kata kunci pelan',
        detail:
          'Tandai kata penting dengan warna kontras lalu ucapkan definisinya sekali agar langsung terekam secara visual dan bunyi.',
      },
      {
        title: 'Diskusi kelompok pakai papan tulis atau layar bersama',
        detail:
          'Saat kerja tim, tuliskan alur diskusi di whiteboard atau slide agar obrolan tetap terarah.',
      },
    ],
    imageSrc: STYLE_IMAGES.visual.src,
    imageAlt: STYLE_IMAGES.visual.alt,
    accentText: 'text-blue-700',
    accentBg: 'bg-blue-50',
    accentBar: 'bg-blue-600',
    accentBorder: 'border-blue-200',
  },
  'visual-kinestetik': {
    id: 'visual-kinestetik',
    title: 'Kombinasi Visual-Kinestetik',
    shortLabel: 'Kombinasi Visual-Kinestetik',
    tagline: 'Kamu belajar paling cepat lewat sketsa alur kerja yang langsung dipraktikkan.',
    description:
      'Skor belajarmu seimbang antara Visual dan Kinestetik! Kamu butuh melihat struktur atau contoh nyatanya terlebih dahulu, lalu segera mencoba mengutak-atik dan mengerjakannya sendiri.',
    studyHabitSummary: 'Gabungkan skema alur visual dengan eksekusi latihan soal atau prototipe.',
    tips: [
      {
        title: 'Sketsa alur langkah sebelum langsung praktik',
        detail:
          'Gambar 3–5 kotak tahapan kerja di kertas, lalu eksekusi satu per satu sambil mencoret tahap yang sudah selesai.',
      },
      {
        title: 'Pakai sticky notes warna untuk memetakan tugas',
        detail:
          'Tempel ide atau materi di meja/dinding dan susun ulang posisinya secara fisik supaya gambaran besarnya terlihat.',
      },
      {
        title: 'Pelajari video tutorial sambil langsung ikut mencoba',
        detail:
          'Jangan hanya ditonton sampai habis—jeda tiap bagian untuk langsung mempraktikkan langkah yang ditunjukkan.',
      },
      {
        title: 'Tulis ulang rangkuman dalam bentuk kartu soal',
        detail:
          'Tulis pertanyaan di sisi depan kartu dan diagram jawaban di belakangnya untuk latihan aktif.',
      },
    ],
    imageSrc: STYLE_IMAGES.kinestetik.src,
    imageAlt: STYLE_IMAGES.kinestetik.alt,
    accentText: 'text-blue-700',
    accentBg: 'bg-blue-50',
    accentBar: 'bg-blue-600',
    accentBorder: 'border-blue-200',
  },
  'auditori-kinestetik': {
    id: 'auditori-kinestetik',
    title: 'Kombinasi Auditori-Kinestetik',
    shortLabel: 'Kombinasi Auditori-Kinestetik',
    tagline: 'Kamu paling nyambung saat belajar sambil berdiskusi aktif dan praktik langsung.',
    description:
      'Skor belajarmu seimbang antara Auditori dan Kinestetik! Kamu sulit betah hanya memandangi teks diam. Belajar bareng sambil membahas soal, mencoba langsung, dan bergerak santai adalah kombinasi terbaikmu.',
    studyHabitSummary: 'Gabungkan pembahasan lisan dengan latihan soal dan simulasi nyata.',
    tips: [
      {
        title: 'Belajar bareng sambil bedah latihan soal langsung',
        detail:
          'Daripada sekadar membaca materi bersama, langsung kerjakan soal lalu diskusikan cara penyelesaian masing-masing.',
      },
      {
        title: 'Ucapkan langkah pengerjaan sambil menulis atau mengetik',
        detail:
          'Menjelaskan alur jawaban dengan suara pelan saat mengerjakan latihan membantu otak tetap fokus tanpa bosan.',
      },
      {
        title: 'Dengarkan rekaman materi sambil jalan santai',
        detail:
          'Putar ringkasan audio atau podcast kuliah saat bergerak ringan untuk mengulang konsep tanpa terasa kaku.',
      },
      {
        title: 'Ambil peran eksekutor sekaligus presenter di tim',
        detail:
          'Terlibat langsung membuat demo lalu memaparkannya ke kelompok bikin kamu menguasai materi luar dalam.',
      },
    ],
    imageSrc: STYLE_IMAGES.auditori.src,
    imageAlt: STYLE_IMAGES.auditori.alt,
    accentText: 'text-blue-700',
    accentBg: 'bg-blue-50',
    accentBar: 'bg-blue-600',
    accentBorder: 'border-blue-200',
  },
};

export interface ScoreBreakdownItem {
  style: LearningStyle;
  label: string;
  count: number;
  percentage: number;
}

export interface QuizCalculationResult {
  profile: StyleProfile;
  breakdown: ScoreBreakdownItem[];
  dominantStyles: LearningStyle[];
}

export function calculateQuizResult(
  answers: Record<number, LearningStyle>
): QuizCalculationResult {
  const counts: Record<LearningStyle, number> = {
    visual: 0,
    auditori: 0,
    kinestetik: 0,
  };

  Object.values(answers).forEach((style) => {
    counts[style] += 1;
  });

  const total = QUIZ_QUESTIONS.length;
  const maxCount = Math.max(counts.visual, counts.auditori, counts.kinestetik);

  const orderedStyles: LearningStyle[] = ['visual', 'auditori', 'kinestetik'];
  const dominantStyles = orderedStyles.filter((style) => counts[style] === maxCount);

  let profileKey = dominantStyles[0];
  if (dominantStyles.length === 2) {
    profileKey = `${dominantStyles[0]}-${dominantStyles[1]}` as LearningStyle;
  }

  const profile = STYLE_PROFILES[profileKey] ?? STYLE_PROFILES.visual;

  const labels: Record<LearningStyle, string> = {
    visual: 'Visual',
    auditori: 'Auditori',
    kinestetik: 'Kinestetik',
  };

  const breakdown: ScoreBreakdownItem[] = orderedStyles.map((style) => ({
    style,
    label: labels[style],
    count: counts[style],
    percentage: Math.round((counts[style] / total) * 100),
  }));

  return {
    profile,
    breakdown,
    dominantStyles,
  };
}
