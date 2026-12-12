import { ArrowRight, Compass, Eye, Headphones, Hand, Target, Timer, Lightbulb } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import { STYLE_IMAGES } from '../data/quizData';

interface HeaderProps {
  onStartQuiz: () => void;
}

export function Header({ onStartQuiz }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-slate-50/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          BelajarPas
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="#manfaat"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-slate-900 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            Manfaat
          </a>
          <a
            href="#tipe-belajar"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-slate-900 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            Tipe Belajar
          </a>
          <a
            href="#cara-kerja"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-slate-900 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            Cara Kerja
          </a>
          <a
            href="#kuis"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-slate-900 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            Mulai Kuis
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Mulai Tes
          </button>
        </div>
      </div>
    </header>
  );
}

interface HeroSectionProps {
  onStartQuiz: () => void;
}

export function HeroSection({ onStartQuiz }: HeroSectionProps) {
  return (
    <section id="beranda" className="border-b border-slate-200/80 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-blue-700">
              Untuk Siswa SMA &amp; Mahasiswa
            </p>
            <h1
              className="mt-3 font-display font-bold tracking-tight text-slate-900"
              style={{
                fontSize: 'clamp(2.125rem, 3.8vw, 3.25rem)',
                lineHeight: 1.12,
                textWrap: 'balance',
              }}
            >
              Belajar Berjam-jam Tapi Nggak Masuk-Masuk? Mungkin Gaya Belajarmu Belum Pas!
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Cuma butuh 2 menit buat cari tahu apakah kamu tipe Visual, Auditori, atau Kinestetik.
              Temukan strategi belajar paling efektif buat kamu sekarang.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartQuiz}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-blue-600 px-6 py-3 text-base font-semibold text-white transition-all duration-150 hover:bg-blue-700 active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span>Tes Gaya Belajarmu (Gratis 2 Menit)</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-500">
              <span>8 Pertanyaan Santai</span>
              <span aria-hidden="true">·</span>
              <span>Tanpa Login</span>
              <span aria-hidden="true">·</span>
              <span>Langsung Dapat Tips Belajar</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <ResilientImage
                src="/src/assets/images/hero_belajar_pas_1797064279324.jpg"
                alt="Meja belajar mahasiswa dengan peta konsep warna-warni, headphone, dan kartu catatan"
                fallbackTitle="Temukan cara belajar yang paling pas buat kerja otakmu"
                aspectClassName="aspect-video lg:h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ValuePropSection() {
  const benefits = [
    {
      icon: Timer,
      title: 'Hemat Waktu & Energi',
      description:
        'Stop maksa metode belajar yang bikin cepat lelah dan buntu. Fokus ke cara yang paling cepat masuk ke ingatanmu.',
    },
    {
      icon: Target,
      title: 'Hasil Lebih Maksimal',
      description:
        'Paham materi lebih cepat dengan teknik yang sesuai cara kerja otakmu, baik saat kejar deadline tugas maupun persiapan ujian.',
    },
    {
      icon: Lightbulb,
      title: 'Tips Langsung Pakai',
      description:
        'Dapatkan saran praktis yang konkret dan langsung bisa diterapkan buat tugas sekolah, praktikum, atau perkuliahan hari ini.',
    },
  ];

  const learningStylesPreview = [
    {
      key: 'visual' as const,
      icon: Eye,
      name: 'Visual',
      summary:
        'Cepat paham lewat diagram alur, warna stabilo, tabel perbandingan, dan gambaran besar materi.',
      colorClass: 'text-sky-700',
    },
    {
      key: 'auditori' as const,
      icon: Headphones,
      name: 'Auditori',
      summary:
        'Nempel kuat lewat diskusi bareng teman, penjelasan lisan, rekaman suara, atau ngulang konsep dengan suara sendiri.',
      colorClass: 'text-emerald-700',
    },
    {
      key: 'kinestetik' as const,
      icon: Hand,
      name: 'Kinestetik',
      summary:
        'Paling nyambung kalau langsung praktik, ngerjain latihan soal, simulasi kasus, atau gerak aktif saat belajar.',
      colorClass: 'text-amber-700',
    },
  ];

  return (
    <>
      <section id="manfaat" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Kenapa Kamu Perlu Tahu Gaya Belajarmu?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Sering kali masalahnya bukan di materi yang terlalu susah, tapi cara belajarnya yang belum cocok sama cara otakmu memproses informasi.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-8">
            {benefits.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col gap-3 py-6 sm:flex-row sm:items-start sm:gap-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-blue-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-base leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="tipe-belajar" className="border-y border-slate-200/80 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <h2
              className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Mengenal 3 Gaya Belajar Utama
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Setiap orang punya kecenderungan dominan—atau kombinasi dari dua gaya sekaligus. Kenali ciri dasarnya sebelum mulai tes.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {learningStylesPreview.map((item) => {
              const Icon = item.icon;
              const image = STYLE_IMAGES[item.key];
              return (
                <article
                  key={item.key}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/60"
                >
                  <ResilientImage
                    src={image.src}
                    alt={image.alt}
                    fallbackTitle={`Gaya Belajar ${item.name}`}
                    aspectClassName="aspect-[4/3]"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <div className={`flex items-center gap-2 text-sm font-semibold ${item.colorClass}`}>
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Tipe {item.name}</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {item.summary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

interface HowItWorksSectionProps {
  onStartQuiz: () => void;
}

export function HowItWorksSection({ onStartQuiz }: HowItWorksSectionProps) {
  const steps = [
    {
      number: '01.',
      title: 'Jawab 8 Pertanyaan Santai',
      description:
        'Pilih jawaban yang paling menggambarkan kebiasaan belajarmu sehari-hari—dari cara nyatet di kelas sampai cara recharge energi.',
    },
    {
      number: '02.',
      title: 'Isi Nama & Email Bebas',
      description:
        'Masukkan nama dan email (boleh pakai email dummy/bebas) untuk membuka halaman analisis. Tanpa bikin akun atau password.',
    },
    {
      number: '03.',
      title: 'Dapatkan Hasil & Tips Kilat',
      description:
        'Lihat tipe gaya belajar dominanmu lengkap dengan rincian skor serta 4 langkah praktis yang siap dipakai buat belajar hari ini.',
    },
  ];

  return (
    <section id="cara-kerja" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl">
          <h2
            className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            3 Langkah Simpel Biar Belajar Lebih Pas
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Alurnya ringan, cepat, dan seluruh hasilnya langsung dihitung di browser kamu.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartQuiz}
          className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 md:self-auto"
        >
          <Compass className="h-4 w-4 text-blue-600" aria-hidden="true" />
          <span>Langsung Coba Kuisnya</span>
        </button>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.number}
            className="rounded-2xl border border-slate-200 bg-white p-6"
          >
            <span className="font-mono text-sm font-semibold text-blue-600 tabular-nums">
              {step.number}
            </span>
            <h3 className="mt-3 font-display text-lg font-semibold text-slate-900">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
