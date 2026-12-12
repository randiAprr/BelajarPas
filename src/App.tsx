/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import {
  Header,
  HeroSection,
  HowItWorksSection,
  ValuePropSection,
} from './components/LandingSections';
import { QuizFlow } from './components/QuizFlow';

export default function App() {
  const quizSectionRef = useRef<HTMLElement | null>(null);

  function scrollToQuiz() {
    quizSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header onStartQuiz={scrollToQuiz} />

      <main>
        <HeroSection onStartQuiz={scrollToQuiz} />
        <ValuePropSection />
        <HowItWorksSection onStartQuiz={scrollToQuiz} />
        <QuizFlow sectionRef={quizSectionRef} />
      </main>

      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-slate-900">BelajarPas</span>
            <span aria-hidden="true">·</span>
            <span>Tes Gaya Belajar Siswa &amp; Mahasiswa</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#manfaat"
              className="transition-colors hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              Manfaat
            </a>
            <a
              href="#cara-kerja"
              className="transition-colors hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              Cara Kerja
            </a>
            <a
              href="#kuis"
              className="transition-colors hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              Mulai Kuis
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
