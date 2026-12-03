import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-accent)';

export function Navbar({ activeSection, scrollProgress, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 border-b border-(--color-line)/60 bg-(--color-canvas)/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          className={`font-display text-lg font-bold tracking-tight ${FOCUS_RING}`}
        >
          {PROFILE.initials}
          <span className="text-(--color-accent)">.</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 transition-colors ${
                  isActive
                    ? 'text-(--color-ink)'
                    : 'text-(--color-muted) hover:text-(--color-ink)'
                } ${FOCUS_RING}`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-(--color-accent) transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
          <button
            type="button"
            onClick={onOpenResume}
            className={`rounded-full border border-(--color-line) px-4 py-1.5 text-xs font-mono uppercase tracking-wider text-(--color-ink) transition-colors hover:border-(--color-accent) hover:text-(--color-accent) cursor-pointer ${FOCUS_RING}`}
          >
            Resume
          </button>
        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex items-center justify-center rounded-full border border-(--color-line) p-2 text-(--color-ink) transition-colors hover:border-(--color-accent) hover:text-(--color-accent) md:hidden ${FOCUS_RING}`}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Hairline gold scroll progress indicator */}
      <div
        aria-hidden="true"
        className="h-px bg-(--color-accent) transition-transform duration-100 origin-left"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Mobile navigation drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Mobile"
          className="border-t border-(--color-line) bg-(--color-canvas)/95 px-6 py-6 backdrop-blur-md md:hidden"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-baseline justify-between border-b border-(--color-line)/60 py-3.5 transition-colors ${
                      isActive ? 'text-(--color-accent)' : 'text-(--color-ink)'
                    } ${FOCUS_RING}`}
                  >
                    <span className="font-display text-2xl font-bold">{item.label}</span>
                    <span className="font-mono text-xs text-(--color-muted)">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenResume();
            }}
            className={`mt-6 w-full rounded-full bg-(--color-ink) px-6 py-3 font-medium text-(--color-canvas) transition-colors hover:bg-(--color-accent) ${FOCUS_RING}`}
          >
            View &amp; Save Resume
          </button>
        </nav>
      ) : null}
    </header>
  );
}
