import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowUp,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import {
  ABOUT,
  CREDENTIALS,
  EDUCATION_PRIMARY,
  EDUCATION_SECONDARY,
  NAV_ITEMS,
  PROFILE,
  TOOLKIT,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { ProjectList } from './components/ProjectList';
import { ResumeModal } from './components/ResumeModal';
import { SectionHeader } from './components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-accent)';

export default function App() {
  const rootRef = useRef(null);
  const [activeSection, setActiveSection] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [mailSent, setMailSent] = useState(false);
  const [lastDraft, setLastDraft] = useState('');
  const [draftCopied, setDraftCopied] = useState(false);

  // Smooth scrolling + GSAP ScrollTrigger animations (respecting reduced motion)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let lenis;
    let tickHandler;

    if (!prefersReducedMotion) {
      lenis = new Lenis();
      lenis.on('scroll', ScrollTrigger.update);
      tickHandler = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tickHandler);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.to('.hero-name', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, rootRef);

    return () => {
      ctx.revert();
      if (tickHandler) gsap.ticker.remove(tickHandler);
      if (lenis) lenis.destroy();
    };
  }, []);

  // Scroll progress bar & active section scroll-spy
  useEffect(() => {
    const updateScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(progress);

      const offset = window.scrollY + 180;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= offset) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const body = `${message}\n\n— ${name} (${email})`;

    setLastDraft(body);
    setMailSent(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      `Portfolio enquiry from ${name}`,
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyDraft = async () => {
    if (!lastDraft) return;
    try {
      await navigator.clipboard.writeText(lastDraft);
      setDraftCopied(true);
      setTimeout(() => setDraftCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const inputClass =
    'w-full border-b border-(--color-line) bg-transparent py-3 text-lg placeholder:text-(--color-muted) focus:border-(--color-accent) focus:outline-none transition-colors';

  return (
    <div ref={rootRef}>
      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="no-print">
        {/* Hero */}
        <section
          id="top"
          className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-28"
        >
          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.35fr_1fr]">
            <div className="order-2 md:order-1">
              <div className="mb-5 flex flex-col items-start gap-2 font-mono text-sm text-(--color-muted) sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <span>{PROFILE.eyebrow}</span>
                <span aria-hidden="true" className="hidden text-(--color-line) sm:inline">
                  /
                </span>
                <span className="inline-flex items-center gap-2 text-xs text-(--color-accent)">
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-(--color-accent)"
                  />
                  {PROFILE.availability}
                </span>
              </div>

              <h1 className="hero-name font-display text-[clamp(3.5rem,10vw,9rem)] font-extrabold leading-[0.9] tracking-tighter">
                {PROFILE.firstName}
                <br />
                {PROFILE.lastName}
                <span className="text-(--color-accent)">.</span>
              </h1>

              <p className="mt-6 font-display text-2xl font-bold md:text-3xl">
                {PROFILE.rolePrefix}{' '}
                <span className="text-(--color-accent)">|</span>{' '}
                {PROFILE.roleSuffix}
              </p>

              <div className="mt-6 max-w-xl">
                <h2 className="mb-2 font-mono text-xs uppercase tracking-widest text-(--color-muted)">
                  Introduction
                </h2>
                <p className="text-lg leading-relaxed text-(--color-muted)">
                  {PROFILE.intro}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className={`inline-flex items-center gap-2 rounded-full bg-(--color-ink) px-7 py-3.5 font-medium text-(--color-canvas) transition-colors hover:bg-(--color-accent) cursor-pointer ${FOCUS_RING}`}
                >
                  <FileText className="size-4" />
                  Resume &amp; PDF
                </button>

                <a
                  href="#work"
                  className={`rounded-full border border-(--color-line) px-7 py-3.5 font-medium transition-colors hover:border-(--color-ink) ${FOCUS_RING}`}
                >
                  See my work
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className={`rounded-full border border-(--color-line) p-3.5 transition-colors hover:border-(--color-accent) hover:text-(--color-accent) ${FOCUS_RING}`}
                >
                  <Github className="size-5" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className={`rounded-full border border-(--color-line) p-3.5 transition-colors hover:border-(--color-accent) hover:text-(--color-accent) ${FOCUS_RING}`}
                >
                  <Linkedin className="size-5" />
                </a>
              </div>
            </div>

            <div className="order-1 md:order-2 md:justify-self-end">
              <img
                src={PROFILE.portrait}
                alt={PROFILE.portraitAlt}
                width={900}
                height={1200}
                className="aspect-[4/5] w-44 rounded-2xl border border-(--color-line) object-cover object-top md:w-full md:max-w-sm"
              />
            </div>
          </div>
        </section>

        {/* 01 About */}
        <section id="about" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <SectionHeader number="01" title="Background & interests" />
          <div className="grid gap-12 md:grid-cols-2">
            <div className="reveal">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-(--color-muted)">
                Background
              </h3>
              <p className="text-lg leading-relaxed text-(--color-muted)">
                {ABOUT.background}
              </p>
            </div>

            <div className="reveal">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-(--color-muted)">
                Interests
              </h3>
              <ul className="border-t border-(--color-line)">
                {ABOUT.interests.map((interest, idx) => (
                  <li
                    key={interest}
                    className="flex items-baseline gap-4 border-b border-(--color-line) py-4"
                  >
                    <span className="font-mono text-sm text-(--color-accent)">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-2xl font-bold">
                      {interest}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 02 Toolkit */}
        <section id="toolkit" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <SectionHeader number="02" title="Toolkit" />
          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLKIT.map((category) => (
              <div key={category.group} className="reveal">
                <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-(--color-muted)">
                  {category.group}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-(--color-line) px-4 py-1.5 text-sm transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 03 Work */}
        <section id="work" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <SectionHeader number="03" title="Selected work" />
          <ProjectList />
        </section>

        {/* 04 Education */}
        <section id="education" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <SectionHeader number="04" title="Where I studied" />
          <ul>
            {EDUCATION_PRIMARY.map((edu) => (
              <li
                key={edu.what + edu.when}
                className="reveal grid gap-1 border-b border-(--color-line) py-6 md:grid-cols-[14rem_1fr_auto] md:gap-8"
              >
                <span className="font-mono text-sm text-(--color-muted)">
                  {edu.when}
                </span>
                <div>
                  <p className="text-xl font-medium">{edu.what}</p>
                  {edu.where ? (
                    <p className="text-(--color-muted)">{edu.where}</p>
                  ) : null}
                </div>
                <span className="font-mono text-sm text-(--color-accent)">
                  {edu.note}
                </span>
              </li>
            ))}
          </ul>

          <ul className="mt-6">
            {EDUCATION_SECONDARY.map((edu) => (
              <li
                key={edu.what}
                className="reveal grid grid-cols-[7rem_1fr_auto] gap-x-4 py-2 text-sm text-(--color-muted) md:grid-cols-[14rem_1fr_auto] md:gap-x-8"
              >
                <span className="font-mono">{edu.when}</span>
                <span>{edu.what}</span>
                <span className="font-mono">{edu.note}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 05 Credentials */}
        <section
          id="credentials"
          className="mx-auto max-w-6xl px-6 py-24 md:py-32"
        >
          <SectionHeader number="05" title="Credentials" />
          <ul>
            {CREDENTIALS.map((cred) => (
              <li
                key={cred.title}
                className="reveal grid grid-cols-[4rem_1fr] gap-4 border-b border-(--color-line) py-5 md:grid-cols-[6rem_1fr_auto]"
              >
                <span className="font-mono text-sm text-(--color-muted)">
                  {cred.year}
                </span>
                <span className="text-lg">{cred.title}</span>
                <span className="col-start-2 text-(--color-muted) md:col-start-3">
                  {cred.issuer}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* 06 Contact */}
        <section id="contact" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <SectionHeader number="06" title="Say hello" />
          <div className="grid gap-16 md:grid-cols-2">
            <div className="reveal">
              <p className="font-display text-3xl font-bold leading-tight md:text-4xl">
                Have an internship, project or idea? Let&apos;s talk.
              </p>

              <div className="mt-8 space-y-3 text-(--color-muted)">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className={`flex items-center gap-3 transition-colors hover:text-(--color-ink) ${FOCUS_RING}`}
                  >
                    <Mail className="size-5" />
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className={`inline-flex items-center gap-1.5 rounded-full border border-(--color-line) px-3 py-1 font-mono text-xs transition-colors hover:border-(--color-accent) hover:text-(--color-accent) cursor-pointer ${FOCUS_RING}`}
                  >
                    {emailCopied ? (
                      <>
                        <Check className="size-3.5 text-(--color-accent)" />
                        <span className="text-(--color-accent)">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex w-fit items-center gap-3 transition-colors hover:text-(--color-ink) ${FOCUS_RING}`}
                >
                  <Github className="size-5" />
                  {PROFILE.githubLabel}
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex w-fit items-center gap-3 transition-colors hover:text-(--color-ink) ${FOCUS_RING}`}
                >
                  <Linkedin className="size-5" />
                  LinkedIn
                </a>
              </div>
            </div>

            <form onSubmit={handleFormSubmit} className="reveal space-y-6">
              <input
                name="name"
                required
                placeholder="Your name"
                aria-label="Your name"
                className={inputClass}
              />
              <input
                name="email"
                type="email"
                required
                placeholder="Your email"
                aria-label="Your email"
                className={inputClass}
              />
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Your message"
                aria-label="Your message"
                className={inputClass}
              />
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className={`rounded-full bg-(--color-ink) px-8 py-3.5 font-medium text-(--color-canvas) transition-colors hover:bg-(--color-accent) cursor-pointer ${FOCUS_RING}`}
                >
                  Send message
                </button>
                {mailSent ? (
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className={`inline-flex items-center gap-1.5 rounded-full border border-(--color-line) px-4 py-2 text-xs text-(--color-muted) transition-colors hover:border-(--color-accent) hover:text-(--color-accent) cursor-pointer ${FOCUS_RING}`}
                  >
                    <Copy className="size-3.5" />
                    {draftCopied ? 'Message copied!' : 'Copy message text'}
                  </button>
                ) : null}
              </div>
              {mailSent ? (
                <p className="text-sm text-(--color-accent)">
                  Opening your email app… If it didn&apos;t open, you can copy
                  your message above or email {PROFILE.email}.
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </main>

      <footer className="no-print border-t border-(--color-line) px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-(--color-muted)">
          <span>© 2026 {PROFILE.firstName} {PROFILE.lastName}</span>
          <a
            href="#top"
            className={`inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider transition-colors hover:text-(--color-accent) ${FOCUS_RING}`}
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5" />
          </a>
        </div>
      </footer>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
