import { GraduationCap, Sparkles, Trophy, Users } from 'lucide-react';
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
              Background, Education &amp; Achievements
            </h2>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Bio + Achievements & Leadership */}
          <div className="space-y-6 lg:col-span-7">
            <div
              className={`rounded-2xl border p-6 sm:p-8 ${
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

            <div className="grid gap-6 sm:grid-cols-2">
              <div
                className={`rounded-2xl border p-6 ${
                  isDark
                    ? 'border-white/[0.08] bg-[#0b0b0f]/90'
                    : 'border-pink-200 bg-white/90'
                }`}
              >
                <div className="flex items-center gap-2 text-pink-400">
                  <Trophy className="h-4 w-4" />
                  <span className="font-[var(--font-mono)] text-xs uppercase tracking-wider">
                    Achievements
                  </span>
                </div>
                <ul
                  className={`mt-4 space-y-2.5 text-xs leading-relaxed sm:text-sm ${
                    isDark ? 'text-zinc-300' : 'text-zinc-700'
                  }`}
                >
                  {person.achievements.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pink-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`rounded-2xl border p-6 ${
                  isDark
                    ? 'border-white/[0.08] bg-[#0b0b0f]/90'
                    : 'border-pink-200 bg-white/90'
                }`}
              >
                <div className="flex items-center gap-2 text-pink-400">
                  <Users className="h-4 w-4" />
                  <span className="font-[var(--font-mono)] text-xs uppercase tracking-wider">
                    Leadership
                  </span>
                </div>
                <h3
                  className={`mt-3 font-[var(--font-display)] text-sm font-bold ${
                    isDark ? 'text-white' : 'text-zinc-900'
                  }`}
                >
                  {person.leadership.role}
                </h3>
                <p className="text-xs text-pink-400">{person.leadership.org}</p>
                <ul
                  className={`mt-3 space-y-2 text-xs leading-relaxed ${
                    isDark ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  {person.leadership.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pink-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Education */}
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

            <div className="mt-5 space-y-5">
              {person.education.map((edu) => (
                <div
                  key={edu.institution + edu.degree}
                  className={`border-b pb-4 last:border-none last:pb-0 ${
                    isDark ? 'border-white/[0.06]' : 'border-pink-100'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      className={`font-[var(--font-display)] text-base font-bold ${
                        isDark ? 'text-white' : 'text-zinc-900'
                      }`}
                    >
                      {edu.institution}
                    </h3>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 font-[var(--font-mono)] text-[11px] ${
                        isDark
                          ? 'border-pink-500/25 bg-pink-500/10 text-pink-300'
                          : 'border-pink-300 bg-pink-50 text-pink-700'
                      }`}
                    >
                      {edu.score}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-pink-400">{edu.degree}</p>
                  <p className="mt-1 font-[var(--font-mono)] text-xs text-zinc-500">
                    {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
