import { useState } from 'react';
import { FolderGit2, ExternalLink, Github } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects({ isDark }) {
  const categories = ['All', 'AI / GenAI', 'Full Stack'];
  const [active, setActive] = useState('All');

  const filtered =
    active === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-pink-500/15 text-pink-400">
              <FolderGit2 className="h-4 w-4" />
            </span>
            <div>
              <p className="font-[var(--font-mono)] text-xs uppercase tracking-widest text-pink-400">
                Projects
              </p>
              <h2
                className={`font-[var(--font-display)] text-2xl font-bold sm:text-3xl ${
                  isDark ? 'text-white' : 'text-zinc-900'
                }`}
              >
                Featured Projects
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  active === cat
                    ? 'bg-pink-400 text-zinc-950 shadow-md shadow-pink-500/25'
                    : isDark
                      ? 'border border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-pink-400/40 hover:text-pink-200'
                      : 'border border-pink-200 bg-white text-zinc-600 hover:border-pink-400 hover:text-pink-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.title}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all ${
                isDark
                  ? 'border-white/[0.08] bg-[#0b0b0f]/90 hover:border-pink-400/45'
                  : 'border-pink-200 bg-white/90 hover:border-pink-400'
              }`}
            >
              <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-pink-400/80 to-transparent opacity-60 transition-opacity group-hover:opacity-100" />

              <div>
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                    isDark
                      ? 'border-pink-500/25 bg-pink-500/10 text-pink-300'
                      : 'border-pink-200 bg-pink-50 text-pink-700'
                  }`}
                >
                  {project.category}
                </span>

                <h3
                  className={`mt-4 font-[var(--font-display)] text-lg font-bold transition-colors group-hover:text-pink-400 ${
                    isDark ? 'text-white' : 'text-zinc-900'
                  }`}
                >
                  {project.title}
                </h3>

                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    isDark ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  {project.description}
                </p>

                {project.highlights && (
                  <ul
                    className={`mt-4 space-y-1.5 text-xs leading-relaxed ${
                      isDark ? 'text-zinc-300' : 'text-zinc-700'
                    }`}
                  >
                    {project.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pink-400" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-md px-2.5 py-1 font-[var(--font-mono)] text-[11px] ${
                        isDark
                          ? 'bg-white/[0.04] text-zinc-300'
                          : 'bg-pink-50 text-pink-800'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  className={`mt-5 flex items-center gap-4 border-t pt-4 ${
                    isDark ? 'border-white/[0.06]' : 'border-pink-100'
                  }`}
                >
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-400 transition-colors hover:text-pink-300"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                      isDark
                        ? 'text-zinc-400 hover:text-white'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
