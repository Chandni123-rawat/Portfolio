import { Code2, ExternalLink, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  GitHub: Github,
  LinkedIn: Linkedin,
  LeetCode: Code2,
};

export default function CodingProfiles({ isDark }) {
  return (
    <section id="profiles" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-pink-500/15 text-pink-400">
            <Code2 className="h-4 w-4" />
          </span>
          <div>
            <p className="font-[var(--font-mono)] text-xs uppercase tracking-widest text-pink-400">
              Coding Profiles
            </p>
            <h2
              className={`font-[var(--font-display)] text-2xl font-bold sm:text-3xl ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}
            >
              Developer &amp; Problem-Solving Links
            </h2>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {portfolioData.person.socials.map((profile) => {
            const Icon = iconMap[profile.label] || Code2;
            return (
              <a
                key={profile.label}
                href={profile.href}
                target="_blank"
                rel="noreferrer"
                className={`group rounded-2xl border p-6 transition-all hover:-translate-y-1 ${
                  isDark
                    ? 'border-white/[0.08] bg-[#0b0b0f]/90 hover:border-pink-400/50'
                    : 'border-pink-200 bg-white/90 hover:border-pink-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-5 w-5 text-pink-400" />
                    <h3
                      className={`font-[var(--font-display)] text-base font-bold group-hover:text-pink-400 ${
                        isDark ? 'text-white' : 'text-zinc-900'
                      }`}
                    >
                      {profile.label}
                    </h3>
                  </div>
                  <ExternalLink className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-pink-400" />
                </div>

                <p className="mt-3 font-[var(--font-mono)] text-xs text-zinc-400">
                  {profile.handle}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
