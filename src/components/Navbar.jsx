import { useState } from 'react';
import LogoIcon from '../assets/icons.jsx';

const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#dashboard', label: 'Dashboard' },
  { href: '#benefits', label: 'Benefits' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-background)]/80 backdrop-blur-md"
      aria-label="Main navigation"
    >
      <div className="container flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 font-[family-name:var(--font-heading)] text-lg font-bold">
          <LogoIcon className="h-8 w-8" />
          <span>AutoFlow AI</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-[var(--color-text-muted)] transition-colors duration-[180ms] ease-out hover:text-[var(--color-text)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#pricing"
            className="text-sm text-[var(--color-text-muted)] transition-colors duration-[180ms] ease-out hover:text-[var(--color-text)]"
          >
            Sign in
          </a>
          <a
            href="#cta"
            className="btn-primary rounded-lg px-4 py-2 text-sm font-medium text-white"
            style={{ background: 'var(--color-accent-gradient)' }}
          >
            Start free trial
          </a>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="sr-only">{menuOpen ? 'Close' : 'Menu'}</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-[var(--color-border)] md:hidden">
          <ul className="container flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block rounded-lg px-3 py-2.5 text-sm text-[var(--color-text-muted)] transition-colors duration-[180ms] ease-out hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#cta"
                className="btn-primary block rounded-lg px-4 py-2.5 text-center text-sm font-medium text-white"
                style={{ background: 'var(--color-accent-gradient)' }}
                onClick={() => setMenuOpen(false)}
              >
                Start free trial
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
