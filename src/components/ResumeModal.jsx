import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  CREDENTIALS,
  EDUCATION_PRIMARY,
  EDUCATION_SECONDARY,
  PROFILE,
  PROJECTS,
  TOOLKIT,
} from '../data/portfolio';

export function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Riya Arora Resume Preview"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 px-4 py-8 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="print-only-resume mx-auto max-w-3xl rounded-2xl border border-(--color-line) bg-(--color-surface) p-6 text-(--color-ink) shadow-2xl md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print mb-6 flex items-center justify-between border-b border-(--color-line) pb-4">
          <span className="font-mono text-xs uppercase tracking-widest text-(--color-accent)">
            ATS Resume Preview
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full bg-(--color-ink) px-5 py-2 text-sm font-medium text-(--color-canvas) transition-colors hover:bg-(--color-accent) cursor-pointer"
            >
              <Printer className="size-4" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="rounded-full border border-(--color-line) p-2 text-(--color-muted) transition-colors hover:border-(--color-ink) hover:text-(--color-ink) cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        <div className="space-y-6 text-sm leading-relaxed">
          <header className="border-b border-(--color-line) pb-4">
            <h2 className="font-display text-3xl font-bold tracking-tight">
              {PROFILE.firstName} {PROFILE.lastName}
            </h2>
            <p className="mt-1 text-(--color-muted)">
              {PROFILE.rolePrefix} | {PROFILE.roleSuffix} · {PROFILE.location}
            </p>
            <p className="mt-2 font-mono text-xs text-(--color-muted)">
              {PROFILE.email} · {PROFILE.githubLabel} · linkedin.com/in/riya-arora-457277343
            </p>
          </header>

          <section>
            <h3 className="mb-1.5 font-mono text-xs uppercase tracking-widest text-(--color-accent)">
              Summary
            </h3>
            <p className="text-(--color-muted)">{PROFILE.intro}</p>
          </section>

          <section>
            <h3 className="mb-2 font-mono text-xs uppercase tracking-widest text-(--color-accent)">
              Education
            </h3>
            <ul className="space-y-2">
              {EDUCATION_PRIMARY.map((edu) => (
                <li key={edu.what} className="flex flex-wrap justify-between gap-2">
                  <div>
                    <p className="font-medium">{edu.what}</p>
                    <p className="text-(--color-muted)">{edu.where}</p>
                  </div>
                  <div className="text-right font-mono text-xs text-(--color-muted)">
                    <p>{edu.when}</p>
                    <p className="text-(--color-accent)">{edu.note}</p>
                  </div>
                </li>
              ))}
              {EDUCATION_SECONDARY.map((edu) => (
                <li
                  key={edu.what}
                  className="flex flex-wrap justify-between gap-2 text-xs text-(--color-muted)"
                >
                  <span>
                    {edu.when} — {edu.what}
                  </span>
                  <span className="font-mono">{edu.note}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="mb-2 font-mono text-xs uppercase tracking-widest text-(--color-accent)">
              Technical Skills
            </h3>
            <div className="grid gap-1.5 text-xs">
              {TOOLKIT.map((group) => (
                <p key={group.group}>
                  <span className="font-medium">{group.group}: </span>
                  <span className="text-(--color-muted)">{group.items.join(', ')}</span>
                </p>
              ))}
            </div>
          </section>

          <section>
            <h3 className="mb-2 font-mono text-xs uppercase tracking-widest text-(--color-accent)">
              Selected Projects
            </h3>
            <ul className="space-y-3">
              {PROJECTS.slice(0, 6).map((proj) => (
                <li key={proj.name}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-medium">{proj.name}</span>
                    <span className="font-mono text-xs text-(--color-muted)">
                      {proj.stack.join(' · ')}
                    </span>
                  </div>
                  <p className="text-xs text-(--color-muted)">{proj.desc}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="mb-2 font-mono text-xs uppercase tracking-widest text-(--color-accent)">
              Certifications
            </h3>
            <ul className="grid gap-1 text-xs sm:grid-cols-2">
              {CREDENTIALS.map((cred) => (
                <li key={cred.title} className="text-(--color-muted)">
                  <span className="font-mono text-(--color-ink)">{cred.year}</span> ·{' '}
                  {cred.title} ({cred.issuer})
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
