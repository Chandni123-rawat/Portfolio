import { Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const techLogos = {
  Java: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
      <path d="M8 17c2.5 1 6.5 1 8.5 0M7 14c3 1.2 7 1.2 10 0M12 3c1.5 2-1.5 3.5 0 5.5M14.5 4.5c1 1.5-1 2.5 0 4" stroke="#F89820" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M7 19.5c3.5 1.3 7.5 1.3 10.5 0" stroke="#5382A1" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  'JavaScript (ES6+)': (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
      <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
      <path d="M10.5 16.5c0 1.2-.7 1.8-1.8 1.8-.8 0-1.4-.4-1.7-1l1.2-.7c.2.4.4.6.8.6.4 0 .6-.2.6-.8v-4.9h1.5v5zm3.3 1.8c-1.2 0-2-.6-2.4-1.4l1.2-.7c.3.5.7.8 1.3.8.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1.1-1.8-2.3 0-1.1.9-2 2.2-2 1 0 1.7.3 2.2 1.2l-1.2.7c-.2-.4-.5-.6-1-.6-.4 0-.7.3-.7.6 0 .4.3.6 1 .9l.4.2c1.3.5 2 1.1 2 2.4 0 1.4-1.1 2.2-2.7 2.2z" fill="#000" />
    </svg>
  ),
  Python: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
      <path d="M11.9 2C8.6 2 8.8 3.4 8.8 3.4v1.5h3.2v.5H7.5S5 5.1 5 8.5s2.2 3.3 2.2 3.3h1.3v-1.6s-.1-2.2 2.2-2.2h3.7s2.1 0 2.1-2V4c0-2-2.1-2-4.6-2zm-1.4 1.2a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2z" fill="#3776AB" />
      <path d="M12.1 22c3.3 0 3.1-1.4 3.1-1.4v-1.5H12v-.5h4.5S19 18.9 19 15.5s-2.2-3.3-2.2-3.3h-1.3v1.6s.1 2.2-2.2 2.2H9.6s-2.1 0-2.1 2v2c0 2 2.1 2 4.6 2zm1.4-1.2a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2z" fill="#FFD43B" />
    </svg>
  ),
  HTML5: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
      <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#E34F26" />
      <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#EF652A" />
      <path d="M7.5 7.5h9l-.3 2.2H9.9l.2 2.2h5.8l-.5 5-3.4 1-3.4-1-.2-2.3h2.1l.1 1 1.4.4 1.4-.4.2-2H8.1L7.5 7.5z" fill="#FFF" />
    </svg>
  ),
  CSS3: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
      <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#1572B6" />
      <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#33A9DC" />
      <path d="M7.5 7.5h9l-.3 2.2h-6.1l.2 2.2h5.6l-.5 5-3.4 1-3.4-1-.2-2.3h2.1l.1 1 1.4.4 1.4-.4.2-2H8.2l-.2-2.1h6.3l.2-2H7.5z" fill="#FFF" />
    </svg>
  ),
  'React.js': (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
      <circle cx="12" cy="12" r="2" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.4" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
    </svg>
  ),
  'Node.js': (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
      <path d="M12 2l8.5 4.9v9.8L12 21.6l-8.5-4.9V6.9L12 2z" fill="#539E43" />
      <path d="M12 7.2c-2.4 0-4.2 1.4-4.2 3.3 0 2 1.6 2.8 4 3.2 1.7.3 2 .7 2 1.2 0 .6-.7 1-1.7 1-1.2 0-1.9-.4-2.2-1.1l-1.5.8c.5 1.2 1.8 1.9 3.7 1.9 2.2 0 3.6-1.1 3.6-2.8 0-1.8-1.3-2.5-3.8-2.9-1.6-.3-2.2-.6-2.2-1.2 0-.6.6-1 1.4-1 .9 0 1.5.3 1.8.9l1.4-.8c-.5-1-1.6-1.5-2.3-1.5z" fill="#FFF" />
    </svg>
  ),
  'Express.js': (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#27272A" stroke="#A1A1AA" strokeWidth="1.2" />
      <path d="M6.5 15l3.5-6m0 6L6.5 9M13 12h4.5c0-1.7-1-2.8-2.3-2.8-1.4 0-2.4 1.2-2.4 2.9 0 1.8 1 2.9 2.5 2.9 1 0 1.7-.4 2.1-1" stroke="#F4F4F5" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  MongoDB: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
      <path d="M12 2.5c2.8 3.2 4.5 6.4 4.5 9.6 0 3.6-1.8 6.4-4 7.9v2h-1v-2c-2.2-1.5-4-4.3-4-7.9 0-3.2 1.7-6.4 4.5-9.6z" fill="#47A248" />
      <path d="M12 2.5v17.5c2.2-1.5 4-4.3 4-7.9 0-3.2-1.7-6.4-4-9.6z" fill="#59B352" />
    </svg>
  ),
  FastAPI: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
      <circle cx="12" cy="12" r="9.5" fill="#009688" />
      <path d="M13 5.5L8 13h3.8l-.8 5.5L16 11h-3.8l.8-5.5z" fill="#FFF" />
    </svg>
  ),
  LangGraph: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
      <circle cx="6" cy="12" r="2.5" fill="#F472B6" />
      <circle cx="18" cy="7" r="2.5" fill="#F9A8D4" />
      <circle cx="18" cy="17" r="2.5" fill="#EC4899" />
      <path d="M8.3 11l7.4-3M8.3 13l7.4 3" stroke="#FBCFE8" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
};

export default function Skills({ isDark }) {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-pink-500/15 text-pink-400">
            <Layers className="h-4 w-4" />
          </span>
          <div>
            <p className="font-[var(--font-mono)] text-xs uppercase tracking-widest text-pink-400">
              Skills
            </p>
            <h2
              className={`font-[var(--font-display)] text-2xl font-bold sm:text-3xl ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}
            >
              Technical Stack
            </h2>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skills.map((group) => (
            <div
              key={group.category}
              className={`rounded-2xl border p-6 transition-colors ${
                isDark
                  ? 'border-white/[0.08] bg-[#0b0b0f]/90 hover:border-pink-500/35'
                  : 'border-pink-200 bg-white/90 hover:border-pink-400'
              }`}
            >
              <h3 className="font-[var(--font-display)] text-base font-semibold text-pink-400">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      isDark
                        ? 'border-pink-500/20 bg-pink-500/[0.07] text-zinc-200 hover:border-pink-400/50'
                        : 'border-pink-200 bg-pink-50 text-pink-800 hover:border-pink-400'
                    }`}
                  >
                    {techLogos[item]}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
