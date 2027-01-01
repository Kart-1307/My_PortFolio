import { useState } from 'react';
import { ArrowLeft, Check, Copy, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="border-b border-[var(--border-subtle)] pb-6">
        <p className="text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
          Contact
        </p>
        <h1 className="font-heading mt-1.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Get in Touch
        </h1>
      </div>

      <div className="animate-fade-up mt-10 grid gap-6 lg:grid-cols-12">
        <div className="card-surface rounded-2xl p-8 lg:col-span-7">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Open for Software, AI &amp; Cloud Engineering Internships
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            If you&apos;d like to discuss an internship role, engineering team fit, or collaborate
            on a project, feel free to email me directly or reach out via LinkedIn and GitHub.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <Mail className="h-4 w-4" />
              <span>Send Email</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[var(--accent)]" />
                  <span className="text-[var(--accent)]">Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>

            <Link
              to="/resume"
              className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium"
            >
              <FileText className="h-4 w-4 text-[var(--accent)]" />
              <span>Printable Resume</span>
            </Link>
          </div>
        </div>

        <div className="card-surface flex flex-col justify-between rounded-2xl p-7 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Direct Profiles
            </p>
            <div className="mt-4 space-y-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5 text-sm transition-colors hover:border-[var(--border-strong)]"
              >
                <span className="inline-flex items-center gap-2.5 font-medium text-[var(--text-primary)]">
                  <Mail className="h-4 w-4 text-[var(--accent)]" />
                  <span>Email</span>
                </span>
                <span className="text-xs text-[var(--text-secondary)]">{PROFILE.email}</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5 text-sm transition-colors hover:border-[var(--border-strong)]"
              >
                <span className="inline-flex items-center gap-2.5 font-medium text-[var(--text-primary)]">
                  <Github className="h-4 w-4 text-[var(--accent)]" />
                  <span>GitHub</span>
                </span>
                <span className="text-xs text-[var(--text-secondary)]">{PROFILE.githubLabel}</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5 text-sm transition-colors hover:border-[var(--border-strong)]"
              >
                <span className="inline-flex items-center gap-2.5 font-medium text-[var(--text-primary)]">
                  <Linkedin className="h-4 w-4 text-[var(--accent)]" />
                  <span>LinkedIn</span>
                </span>
                <span className="text-xs text-[var(--text-secondary)]">karthikeyan-s</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Page Navigation */}
      <div className="mt-12 flex items-center justify-between border-t border-[var(--border-subtle)] pt-6 text-sm">
        <Link
          to="/education"
          className="inline-flex items-center gap-2 font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Education &amp; Certs</span>
        </Link>
        <Link
          to="/resume"
          className="inline-flex items-center gap-2 font-semibold text-[var(--accent)] hover:underline"
        >
          <span>View Printable Resume →</span>
        </Link>
      </div>
    </section>
  );
}
