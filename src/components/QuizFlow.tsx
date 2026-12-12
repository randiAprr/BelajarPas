import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Eye,
  Hand,
  Headphones,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  QUIZ_QUESTIONS,
  calculateQuizResult,
  type LearningStyle,
  type QuizOption,
} from '../data/quizData';
import { ResilientImage } from './ResilientImage';

type FlowStage = 'quiz' | 'gate' | 'result';

interface QuizFlowProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

const STYLE_ICON_MAP: Record<LearningStyle, typeof Eye> = {
  visual: Eye,
  auditori: Headphones,
  kinestetik: Hand,
};

const STYLE_BAR_COLORS: Record<LearningStyle, string> = {
  visual: 'bg-sky-600',
  auditori: 'bg-emerald-600',
  kinestetik: 'bg-amber-600',
};

const STYLE_TEXT_COLORS: Record<LearningStyle, string> = {
  visual: 'text-sky-700',
  auditori: 'text-emerald-700',
  kinestetik: 'text-amber-700',
};

export function QuizFlow({ sectionRef }: QuizFlowProps) {
  const [stage, setStage] = useState<FlowStage>('quiz');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, LearningStyle>>({});
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [formErrors, setFormErrors] = useState<{ name?: string; email?: string }>({});
  const [copied, setCopied] = useState(false);

  const advanceTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const totalQuestions = QUIZ_QUESTIONS.length;
  const selectedStyle = answers[currentQuestion.id];
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  const result = useMemo(() => calculateQuizResult(answers), [answers]);

  function handleSelectOption(option: QuizOption) {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
    }

    const updatedAnswers = {
      ...answers,
      [currentQuestion.id]: option.style,
    };
    setAnswers(updatedAnswers);

    advanceTimerRef.current = window.setTimeout(() => {
      if (currentIndex < totalQuestions - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        setStage('gate');
      }
      advanceTimerRef.current = null;
    }, 220);
  }

  function handlePrevQuestion() {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }

  function handleNextQuestion() {
    if (!selectedStyle) return;
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setStage('gate');
    }
  }

  function handleGateSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmedName = userName.trim();
    const trimmedEmail = userEmail.trim();
    const nextErrors: { name?: string; email?: string } = {};

    if (trimmedName.length < 2) {
      nextErrors.name = 'Isi nama panggilan atau nama lengkapmu dulu (minimal 2 huruf).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      nextErrors.email = 'Masukkan format email yang valid (contoh: nama@email.com).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFormErrors(nextErrors);
      return;
    }

    setFormErrors({});
    setStage('result');
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleRestart() {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    setAnswers({});
    setCurrentIndex(0);
    setFormErrors({});
    setCopied(false);
    setStage('quiz');
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function handleCopySummary() {
    const cleanName = userName.trim() || 'Teman Belajar';
    const breakdownText = result.breakdown
      .map((item) => `- ${item.label}: ${item.count}/8 (${item.percentage}%)`)
      .join('\n');
    const tipsText = result.profile.tips
      .map((tip, idx) => `${idx + 1}. ${tip.title} — ${tip.detail}`)
      .join('\n');

    const summary = [
      `Hasil Tes Gaya Belajar BelajarPas — ${cleanName}`,
      `Gaya Belajar Utama: ${result.profile.title}`,
      ``,
      `Rincian Skor:`,
      breakdownText,
      ``,
      `Ringkasan:`,
      result.profile.description,
      ``,
      `4 Tips Belajar Pas:`,
      tipsText,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  }

  return (
    <section
      id="kuis"
      ref={sectionRef}
      className="border-t border-slate-200/80 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {stage === 'quiz' && (
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Tes Gaya Belajar · {currentQuestion.context}
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-blue-700 tabular-nums">
                  Pertanyaan {currentIndex + 1} / {totalQuestions}
                </p>
              </div>
              <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                {progressPercent}% selesai
              </span>
            </div>

            <div
              className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-200"
              role="progressbar"
              aria-valuenow={currentIndex + 1}
              aria-valuemin={1}
              aria-valuemax={totalQuestions}
              aria-label={`Progres kuis pertanyaan ${currentIndex + 1} dari ${totalQuestions}`}
            >
              <div
                className="h-full rounded-full bg-blue-600 transition-transform duration-200 ease-out origin-left"
                style={{ transform: `scaleX(${(currentIndex + 1) / totalQuestions})` }}
              />
            </div>

            <h2
              className="mt-7 font-display text-xl font-bold leading-snug text-slate-900 sm:text-2xl"
              style={{ textWrap: 'balance' }}
            >
              {currentQuestion.question}
            </h2>

            <div className="mt-6 space-y-3.5" role="radiogroup" aria-label={currentQuestion.question}>
              {currentQuestion.options.map((option) => {
                const isSelected = selectedStyle === option.style;
                return (
                  <button
                    key={option.key}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectOption(option)}
                    className={`group flex w-full min-h-[56px] items-start gap-4 rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:p-5 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold transition-colors duration-150 ${
                        isSelected
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-slate-300 bg-slate-50 text-slate-700 group-hover:border-slate-400'
                      }`}
                    >
                      {option.key}
                    </span>
                    <span className="flex-1 text-sm leading-relaxed sm:text-base">
                      {option.text}
                    </span>
                    {isSelected && (
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-blue-600"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={handlePrevQuestion}
                disabled={currentIndex === 0}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>

              {selectedStyle ? (
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <span>{currentIndex === totalQuestions - 1 ? 'Lanjut ke Hasil' : 'Lanjut'}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              ) : (
                <p className="text-xs text-slate-500">Pilih salah satu opsi untuk lanjut</p>
              )}
            </div>
          </div>
        )}

        {stage === 'gate' && (
          <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10">
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-700">
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>8/8 Pertanyaan Selesai</span>
            </div>

            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Hasil Gaya Belajarmu Udah Siap!
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-600">
              Isi nama dan email kamu di bawah untuk melihat hasil analisisnya. Boleh pakai nama &amp; email bebas/dummy—data hanya diproses langsung di browser kamu.
            </p>

            <form onSubmit={handleGateSubmit} noValidate className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="belajar-name"
                  className="block text-sm font-semibold text-slate-800"
                >
                  Nama Lengkap
                </label>
                <input
                  id="belajar-name"
                  type="text"
                  value={userName}
                  onChange={(e) => {
                    setUserName(e.target.value);
                    if (formErrors.name) setFormErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Contoh: Nadia Kusuma"
                  autoComplete="name"
                  className={`mt-1.5 w-full min-h-[44px] rounded-xl border bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                    formErrors.name
                      ? 'border-red-500 focus:ring-red-200'
                      : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                  }`}
                />
                {formErrors.name && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600" role="alert">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{formErrors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="belajar-email"
                  className="block text-sm font-semibold text-slate-800"
                >
                  Alamat Email
                </label>
                <input
                  id="belajar-email"
                  type="email"
                  value={userEmail}
                  onChange={(e) => {
                    setUserEmail(e.target.value);
                    if (formErrors.email) setFormErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="Contoh: nadia@contoh.id"
                  autoComplete="email"
                  className={`mt-1.5 w-full min-h-[44px] rounded-xl border bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                    formErrors.email
                      ? 'border-red-500 focus:ring-red-200'
                      : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                  }`}
                />
                {formErrors.email && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600" role="alert">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{formErrors.email}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setStage('quiz')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ubah Jawaban</span>
                </button>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <span>Lihat Hasil Gaya Belajarku</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        )}

        {stage === 'result' && (
          <div className="space-y-8">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10">
              <div className="grid items-start gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="text-sm font-medium text-slate-500">
                    Hasil Analisis Gaya Belajar · {userEmail.trim()}
                  </p>

                  <h2
                    className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
                    style={{ textWrap: 'balance' }}
                  >
                    Selamat, {userName.trim()}! Gaya Belajar Utamamu Adalah:{' '}
                    <span className={result.profile.accentText}>{result.profile.title}</span>
                  </h2>

                  <p className="mt-3 text-base font-medium text-slate-800">
                    {result.profile.tagline}
                  </p>

                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {result.profile.description}
                  </p>

                  {result.dominantStyles.length > 1 && (
                    <p className="mt-4 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-sm leading-relaxed text-blue-900">
                      Skor teratasmu seri di dua kategori, artinya kamu fleksibel memadukan strategi dari kedua gaya belajar ini sesuai jenis mata pelajaran atau mata kuliah yang sedang dipelajari.
                    </p>
                  )}
                </div>

                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                    <ResilientImage
                      src={result.profile.imageSrc}
                      alt={result.profile.imageAlt}
                      fallbackTitle={result.profile.title}
                      aspectClassName="aspect-[4/3]"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-200 pt-7">
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Rincian Skor dari 8 Pertanyaan
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {result.breakdown.map((item) => {
                    const Icon = STYLE_ICON_MAP[item.style];
                    const isDominant = result.dominantStyles.includes(item.style);
                    return (
                      <div
                        key={item.style}
                        className={`rounded-xl border p-4 ${
                          isDominant
                            ? 'border-slate-300 bg-white'
                            : 'border-slate-200 bg-white/70'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div
                            className={`flex items-center gap-2 text-sm font-semibold ${
                              STYLE_TEXT_COLORS[item.style]
                            }`}
                          >
                            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{item.label}</span>
                          </div>
                          <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
                            {item.count}/8 · {item.percentage}%
                          </span>
                        </div>

                        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full transition-transform duration-300 ease-out origin-left ${
                              STYLE_BAR_COLORS[item.style]
                            }`}
                            style={{ transform: `scaleX(${item.count / totalQuestions})` }}
                          />
                        </div>
                        {isDominant && (
                          <p className="mt-2 text-xs font-medium text-slate-600">
                            Kecenderungan utama
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
              <div className="max-w-2xl">
                <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                  4 Tips Belajar Pas buat Kamu
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {result.profile.studyHabitSummary}
                </p>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {result.profile.tips.map((tip, index) => (
                  <div
                    key={tip.title}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-5"
                  >
                    <span className="font-mono text-xs font-semibold text-blue-600 tabular-nums">
                      0{index + 1}.
                    </span>
                    <h4 className="mt-2 font-display text-base font-semibold text-slate-900">
                      {tip.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {tip.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ulangi Tes</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Ringkasan Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Salin Ringkasan &amp; Tips</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
