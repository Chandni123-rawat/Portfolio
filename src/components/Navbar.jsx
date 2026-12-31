import { useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Engineering Lab', href: '#lab' },
  { label: 'Coding Profiles', href: '#profiles' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ isDark, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors ${
        isDark
          ? 'border-white/[0.06] bg-[#050507]/85'
          : 'border-pink-200/70 bg-white/85'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8">
        <a
          href="#home"
          onClick={() => setActive('#home')}
          className="flex items-center gap-2.5 text-sm font-bold tracking-tight"
        >
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-md border text-xs font-bold ${
              isDark
                ? 'border-pink-500/40 bg-pink-500/15 text-pink-400'
                : 'border-pink-400 bg-pink-100 text-pink-600'
            }`}
          >
            {portfolioData.person.initials}
          </span>
          <span className={isDark ? 'text-white' : 'text-zinc-900'}>
            {portfolioData.person.name}
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActive(link.href)}
                className={`relative py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? isDark
                      ? 'text-white'
                      : 'text-pink-600'
                    : isDark
                      ? 'text-zinc-400 hover:text-pink-300'
                      : 'text-zinc-600 hover:text-pink-600'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-pink-400" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
              isDark
                ? 'border-zinc-800 bg-zinc-900/90 text-zinc-300 hover:border-pink-500/40 hover:text-pink-300'
                : 'border-pink-200 bg-pink-50 text-pink-600 hover:bg-pink-100'
            }`}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className={`flex h-8 w-8 items-center justify-center rounded-lg border lg:hidden ${
              isDark
                ? 'border-zinc-800 bg-zinc-900/90 text-zinc-300'
                : 'border-pink-200 bg-pink-50 text-pink-700'
            }`}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          className={`border-t px-4 py-3 lg:hidden ${
            isDark ? 'border-white/[0.06] bg-[#08080c]' : 'border-pink-100 bg-white'
          }`}
        >
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActive(link.href);
                  setOpen(false);
                }}
                className={`rounded-lg px-3 py-2 text-xs font-medium ${
                  active === link.href
                    ? 'bg-pink-500/15 text-pink-400'
                    : isDark
                      ? 'text-zinc-300 hover:bg-white/5'
                      : 'text-zinc-700 hover:bg-pink-50'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
