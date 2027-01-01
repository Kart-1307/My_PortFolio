import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Copy,
  FileText,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CERTIFICATIONS, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolioData';

const DIRECTORY_CARDS = [
  {
    to: '/experience',
    title: 'Experience',
    meta: '2 Internships',
    description: 'AI SAT workflows at iKomet and full-stack campus automation at Sri Sairam Techno Incubator.',
    icon: Briefcase,
  },
  {
    to: '/projects',
    title: 'Projects',
    meta: `${PROJECTS.length} Repositories`,
    description: 'StockPilot AI, CogniLearn AI, Andaaz Se, AgriVest, JharSafar, ScamGuard AI, and more.',
    icon: FolderGit2,
  },
  {
    to: '/skills',
    title: 'Skills',
    meta: `${SKILL_GROUPS.length} Categories`,
    description: 'Languages, frontend, backend, AWS cloud & databases, AI/ML, and core CS concepts.',
    icon: Code2,
  },
  {
    to: '/education',
    title: 'Education & Certs',
    meta: `${CERTIFICATIONS.length} Certifications`,
    description: 'B.E. CSE (AI & ML) 2024–2028 along with IBM, Microsoft, NPTEL, Scaler, and Cisco credentials.',
    icon: Award,
  },
];

export function HeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div>
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-40 h-96"
          style={{
            background: `radial-gradient(60% 80% at 50% 0%, var(--hero-glow) 0%, transparent 100%)`,
          }}
        />

        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Column */}
            <div className="animate-fade-up lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                <span>{PROFILE.availability}</span>
              </p>

              <h1 className="font-heading mt-6 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                Hi, I&apos;m {PROFILE.name}.
                <span className="mt-1 block text-[var(--text-secondary)]">
                  I build full-stack, cloud &amp; applied AI systems.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
                {PROFILE.objective}
              </p>

              {/* Refined Button Row */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/projects"
                  className="btn-primary group inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>

                <Link
                  to="/resume"
                  className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                >
                  <FileText className="h-4 w-4 text-[var(--accent)]" />
                  <span>View Resume</span>
                </Link>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-transparent px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--accent)]" />
                      <span className="text-[var(--accent)]">Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Clean Social Row */}
              <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-[var(--border-subtle)] pt-6 text-sm text-[var(--text-secondary)]">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-primary)]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-primary)]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-primary)]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email</span>
                </a>
              </div>
            </div>

            {/* Right Column: Clean Editorial Profile Card */}
            <div className="animate-fade-up animate-delay-1 lg:col-span-5">
              <div className="card-surface rounded-2xl p-6 sm:p-7">
                <div className="flex items-center gap-4 border-b border-[var(--border-subtle)] pb-5">
                  <img
                    src="/profile.jpg"
                    alt="Karthikeyan S"
                    width={80}
                    height={80}
                    className="h-20 w-20 shrink-0 rounded-2xl border border-[var(--border-strong)] object-cover object-top shadow-sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                        {PROFILE.name}
                      </h2>
                      <span className="shrink-0 rounded-lg bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-ink)]">
                        2024–2028
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                      Sri Sairam Engineering College
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      B.E. Computer Science &amp; Engineering (AI &amp; ML)
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <p className="text-xs font-medium text-[var(--text-muted)]">Recent Experience</p>
                    <ul className="mt-2 space-y-2 text-sm text-[var(--text-secondary)]">
                      <li className="flex items-center justify-between gap-2">
                        <span className="font-medium text-[var(--text-primary)]">
                          iKomet Technology Solutions
                        </span>
                        <span className="text-xs text-[var(--text-muted)]">AI &amp; Software Intern</span>
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <span className="font-medium text-[var(--text-primary)]">
                          Sri Sairam Techno Incubator
                        </span>
                        <span className="text-xs text-[var(--text-muted)]">Full-Stack Dev Intern</span>
                      </li>
                    </ul>
                  </div>

                  <div className="border-t border-[var(--border-subtle)] pt-4">
                    <p className="text-xs font-medium text-[var(--text-muted)]">Primary Stack</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {['Next.js 15', 'React 19', 'TypeScript', 'Python', 'FastAPI', 'AWS', 'Gemini API'].map(
                        (item) => (
                          <span
                            key={item}
                            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                          >
                            {item}
                          </span>
                        ),
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>Open to On-site &amp; Remote Internships</span>
                    </span>
                    <Link to="/contact" className="font-semibold text-[var(--accent)] hover:underline">
                      Get in touch →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Page Directory Cards */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
              Portfolio Sections
            </p>
            <h2 className="font-heading mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Explore by Page
            </h2>
          </div>
          <Link
            to="/resume"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            <span>Open 1-page printable resume</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DIRECTORY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="card-surface group flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 text-xs font-medium text-[var(--text-muted)]">
                      {card.meta}
                    </span>
                  </div>
                  <h3 className="font-heading mt-4 text-lg font-bold text-[var(--text-primary)]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {card.description}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)]">
                  <span>Open page</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
