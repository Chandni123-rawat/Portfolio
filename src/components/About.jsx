import { GraduationCap, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About({ isDark }) {
  const { person } = portfolioData;

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-pink-500/15 text-pink-400">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <p className="font-[var(--font-mono)] text-xs uppercase tracking-widest text-pink-400">
              About
            </p>
            <h2
              className={`font-[var(--font-display)] text-2xl font-bold sm:text-3xl ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}
            >
              Background &amp; Education
            </h2>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div
            className={`rounded-2xl border p-6 sm:p-8 lg:col-span-7 ${
              isDark
                ? 'border-white/[0.08] bg-[#0b0b0f]/90'
                : 'border-pink-200 bg-white/90'
            }`}
          >
            <div
              className={`space-y-4 text-sm leading-relaxed sm:text-base ${
                isDark ? 'text-zinc-300' : 'text-zinc-700'
              }`}
            >
              {person.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div
            className={`rounded-2xl border p-6 sm:p-8 lg:col-span-5 ${
              isDark
                ? 'border-pink-500/25 bg-[#0b0b0f]/90'
                : 'border-pink-200 bg-white/90'
            }`}
          >
            <div className="flex items-center gap-2.5 text-pink-400">
              <GraduationCap className="h-5 w-5" />
              <span className="font-[var(--font-mono)] text-xs uppercase tracking-wider">
                Education
              </span>
            </div>

            <h3
              className={`mt-4 font-[var(--font-display)] text-lg font-bold ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}
            >
              {person.education.degree}
            </h3>
            <p className="mt-1.5 text-sm font-medium text-pink-400">
              {person.education.institution}
            </p>
            <p
              className={`mt-4 inline-block rounded-full border px-3 py-1 font-[var(--font-mono)] text-xs ${
                isDark
                  ? 'border-pink-500/25 bg-pink-500/10 text-pink-300'
                  : 'border-pink-300 bg-pink-50 text-pink-700'
              }`}
            >
              Graduation Year: {person.education.graduationYear}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
