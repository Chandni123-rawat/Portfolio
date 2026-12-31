import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer({ isDark }) {
  return (
    <footer
      className={`border-t py-8 ${
        isDark ? 'border-white/[0.06]' : 'border-pink-200/70'
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-zinc-500 sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} {portfolioData.person.name}.</p>

        <a
          href="#home"
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
            isDark
              ? 'border-pink-500/20 text-pink-300 hover:border-pink-400/50 hover:bg-pink-500/10'
              : 'border-pink-200 text-pink-700 hover:border-pink-400 hover:bg-pink-50'
          }`}
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
