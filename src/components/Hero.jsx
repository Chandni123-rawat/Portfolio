import { useEffect, useState } from 'react';
import { ArrowDown, FileText, Github, Linkedin, Code2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero({ isDark }) {
  const { person } = portfolioData;
  const roles = person.typedRoles;

  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = isDeleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (!isDeleting && text === current) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setText(
          isDeleting
            ? current.slice(0, text.length - 1)
            : current.slice(0, text.length + 1)
        );
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex, roles]);

  const iconMap = {
    GitHub: Github,
    LinkedIn: Linkedin,
    LeetCode: Code2,
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-64px)] items-center justify-center px-5 py-20 sm:px-8"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h1
          className={`font-[var(--font-display)] text-4xl font-extrabold tracking-tight sm:text-6xl ${
            isDark ? 'text-white' : 'text-zinc-900'
          }`}
        >
          Hi, I&apos;m {person.name}
        </h1>

        <div className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight sm:text-5xl">
          <span className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>I&apos;m a </span>
          <span className="text-pink-400">{text}</span>
          <span className="animate-caret ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-1 bg-pink-400" />
        </div>

        <p
          className={`mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-zinc-400' : 'text-zinc-600'
          }`}
        >
          {person.subtitle}
        </p>

        <p className="mt-4 text-xs font-medium tracking-wide text-zinc-500 sm:text-sm">
          {person.roleLine}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="pink-glow-btn inline-flex items-center gap-2 rounded-xl bg-pink-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-pink-300"
          >
            View Projects
            <ArrowDown className="h-4 w-4" />
          </a>

          <a
            href={person.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition-colors ${
              isDark
                ? 'border-zinc-800 bg-[#0d0d11] text-white hover:border-pink-500/40 hover:bg-zinc-900'
                : 'border-pink-200 bg-white text-zinc-900 hover:border-pink-400 hover:bg-pink-50'
            }`}
          >
            <FileText className="h-4 w-4" />
            Resume
          </a>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          {person.socials.map((s) => {
            const Icon = iconMap[s.label] || Github;
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                title={s.label}
                className={`transition-colors ${
                  isDark
                    ? 'text-zinc-400 hover:text-pink-400'
                    : 'text-zinc-600 hover:text-pink-600'
                }`}
              >
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
