import { FlaskConical, Cpu } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function EngineeringLab({ isDark }) {
  return (
    <section id="lab" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-pink-500/15 text-pink-400">
            <FlaskConical className="h-4 w-4" />
          </span>
          <div>
            <p className="font-[var(--font-mono)] text-xs uppercase tracking-widest text-pink-400">
              Engineering Lab
            </p>
            <h2
              className={`font-[var(--font-display)] text-2xl font-bold sm:text-3xl ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}
            >
              Core Focus Areas
            </h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {portfolioData.engineeringLab.map((exp) => (
            <div
              key={exp.title}
              className={`rounded-2xl border p-6 transition-all ${
                isDark
                  ? 'border-white/[0.08] bg-[#0b0b0f]/90 hover:border-pink-400/45'
                  : 'border-pink-200 bg-white/90 hover:border-pink-400'
              }`}
            >
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                  isDark
                    ? 'bg-pink-500/15 text-pink-300'
                    : 'bg-pink-100 text-pink-700'
                }`}
              >
                <Cpu className="h-3 w-3" />
                {exp.tag}
              </span>

              <h3
                className={`mt-4 font-[var(--font-display)] text-lg font-bold ${
                  isDark ? 'text-white' : 'text-zinc-900'
                }`}
              >
                {exp.title}
              </h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  isDark ? 'text-zinc-400' : 'text-zinc-600'
                }`}
              >
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
