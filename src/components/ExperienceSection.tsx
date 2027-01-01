import { ArrowLeft, ArrowRight, Briefcase, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
            Experience
          </p>
          <h1 className="font-heading mt-1.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Internships &amp; Engineering Work
          </h1>
        </div>
        <p className="max-w-md text-sm text-[var(--text-secondary)]">
          Building production educational workflows and full-stack operational tools.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {EXPERIENCES.map((exp, idx) => (
          <article
            key={exp.id}
            className={`card-surface animate-fade-up flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${
              idx === 1 ? 'animate-delay-1' : ''
            }`}
          >
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                      {exp.company}
                    </h2>
                    <p className="text-sm font-medium text-[var(--accent)]">{exp.role}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
                  <Calendar className="h-3 w-3 text-[var(--text-muted)]" />
                  <span>{exp.period}</span>
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {exp.summary}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Page Navigation */}
      <div className="mt-12 flex items-center justify-between border-t border-[var(--border-subtle)] pt-6 text-sm">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Home</span>
        </Link>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 font-semibold text-[var(--accent)] hover:underline"
        >
          <span>Next: Projects</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
