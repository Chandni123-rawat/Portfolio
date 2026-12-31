import { useState } from 'react';
import { Mail, Copy, Check, Send, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact({ isDark }) {
  const { person } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleCopy = () => {
    navigator.clipboard?.writeText(person.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-pink-500/15 text-pink-400">
            <Mail className="h-4 w-4" />
          </span>
          <div>
            <p className="font-[var(--font-mono)] text-xs uppercase tracking-widest text-pink-400">
              Contact
            </p>
            <h2
              className={`font-[var(--font-display)] text-2xl font-bold sm:text-3xl ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}
            >
              Get in touch
            </h2>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div
            className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-8 lg:col-span-5 ${
              isDark
                ? 'border-white/[0.08] bg-[#0b0b0f]/90'
                : 'border-pink-200 bg-white/90'
            }`}
          >
            <div>
              <h3
                className={`font-[var(--font-display)] text-xl font-bold ${
                  isDark ? 'text-white' : 'text-zinc-900'
                }`}
              >
                Let&apos;s connect
              </h3>
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  isDark ? 'text-zinc-400' : 'text-zinc-600'
                }`}
              >
                Open to internships, full-stack &amp; AI engineering opportunities, and collaborative projects.
              </p>

              <div
                className={`mt-6 rounded-xl border p-4 ${
                  isDark
                    ? 'border-pink-500/20 bg-pink-500/[0.06]'
                    : 'border-pink-200 bg-pink-50'
                }`}
              >
                <span className="text-xs font-medium text-pink-400">Email &amp; Phone</span>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${person.email}`}
                    className={`truncate font-[var(--font-mono)] text-sm ${
                      isDark
                        ? 'text-white hover:text-pink-300'
                        : 'text-zinc-900 hover:text-pink-600'
                    }`}
                  >
                    {person.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                      isDark
                        ? 'border-pink-500/30 bg-pink-500/15 text-pink-200 hover:bg-pink-500/25'
                        : 'border-pink-300 bg-white text-pink-700 hover:bg-pink-100'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2 font-[var(--font-mono)] text-xs text-zinc-400">
                  {person.phone}
                </p>
              </div>
            </div>

            <div
              className={`mt-6 space-y-2 border-t pt-5 ${
                isDark ? 'border-white/[0.06]' : 'border-pink-100'
              }`}
            >
              {person.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                    isDark
                      ? 'text-zinc-300 hover:bg-pink-500/10 hover:text-pink-200'
                      : 'text-zinc-700 hover:bg-pink-50 hover:text-pink-700'
                  }`}
                >
                  <span>{s.label}</span>
                  <span className="inline-flex items-center gap-1 font-[var(--font-mono)] text-xs text-zinc-400">
                    {s.handle}
                    <ArrowUpRight className="h-3.5 w-3.5 text-pink-400" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div
            className={`rounded-2xl border p-6 sm:p-8 lg:col-span-7 ${
              isDark
                ? 'border-white/[0.08] bg-[#0b0b0f]/90'
                : 'border-pink-200 bg-white/90'
            }`}
          >
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-500/20 text-pink-400">
                  <Check className="h-6 w-6" />
                </div>
                <h3
                  className={`mt-4 font-[var(--font-display)] text-xl font-bold ${
                    isDark ? 'text-white' : 'text-zinc-900'
                  }`}
                >
                  Message received!
                </h3>
                <p className="mt-2 max-w-sm text-sm text-zinc-400">
                  Thanks for reaching out.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-full border border-pink-500/30 px-5 py-2 text-xs font-medium text-pink-400 hover:bg-pink-500/15"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      className={`mb-1.5 block text-xs font-medium ${
                        isDark ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className={`w-full rounded-xl border px-4 py-2.5 text-sm outline-none transition-colors focus:border-pink-400 ${
                        isDark
                          ? 'border-white/[0.1] bg-white/[0.03] text-white placeholder-zinc-500'
                          : 'border-pink-200 bg-pink-50/40 text-zinc-900 placeholder-zinc-400'
                      }`}
                    />
                  </div>
                  <div>
                    <label
                      className={`mb-1.5 block text-xs font-medium ${
                        isDark ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className={`w-full rounded-xl border px-4 py-2.5 text-sm outline-none transition-colors focus:border-pink-400 ${
                        isDark
                          ? 'border-white/[0.1] bg-white/[0.03] text-white placeholder-zinc-500'
                          : 'border-pink-200 bg-pink-50/40 text-zinc-900 placeholder-zinc-400'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className={`mb-1.5 block text-xs font-medium ${
                      isDark ? 'text-zinc-300' : 'text-zinc-700'
                    }`}
                  >
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your message..."
                    className={`w-full resize-none rounded-xl border px-4 py-2.5 text-sm outline-none transition-colors focus:border-pink-400 ${
                      isDark
                        ? 'border-white/[0.1] bg-white/[0.03] text-white placeholder-zinc-500'
                        : 'border-pink-200 bg-pink-50/40 text-zinc-900 placeholder-zinc-400'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="pink-glow-btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-pink-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-pink-300 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
