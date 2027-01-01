import { ArrowLeft, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

export function ResumePage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
      {/* Top Action Bar (Hidden in Print) */}
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5 shadow-sm">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
          <span className="text-[var(--border-strong)]">|</span>
          <p className="text-xs text-[var(--text-secondary)]">
            1-page ATS printable resume · Click <strong className="font-semibold text-[var(--text-primary)]">Print / Save PDF</strong> to export.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
        >
          <Printer className="h-3.5 w-3.5" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      {/* Printable Paper Resume Sheet */}
      <div className="print-only-sheet rounded-2xl border border-zinc-200 bg-white p-6 text-slate-900 shadow-xl sm:p-10">
        <header className="border-b border-slate-300 pb-3 text-center">
          <h1 className="font-serif text-2xl font-bold tracking-wide text-slate-950 uppercase sm:text-3xl">
            {PROFILE.name}
          </h1>
          <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-slate-700">
            <a href={`mailto:${PROFILE.email}`} className="hover:underline">
              {PROFILE.email}
            </a>
            <span>|</span>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {PROFILE.linkedinLabel}
            </a>
            <span>|</span>
            <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {PROFILE.githubLabel}
            </a>
          </p>
        </header>

        <section className="mt-4">
          <h2 className="border-b border-slate-800 pb-0.5 text-xs font-bold tracking-wider text-slate-900 uppercase">
            Career Objective
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-800">{PROFILE.objective}</p>
        </section>

        <section className="mt-4">
          <h2 className="border-b border-slate-800 pb-0.5 text-xs font-bold tracking-wider text-slate-900 uppercase">
            Education
          </h2>
          <div className="mt-1.5 space-y-1">
            {EDUCATION.map((edu) => (
              <div key={edu.institution} className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <p>
                  <strong className="font-semibold text-slate-950">{edu.institution}</strong> —{' '}
                  <span className="italic text-slate-800">{edu.degree}</span>
                </p>
                <span className="font-semibold text-slate-900">{edu.period}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <h2 className="border-b border-slate-800 pb-0.5 text-xs font-bold tracking-wider text-slate-900 uppercase">
            Technical Skills
          </h2>
          <div className="mt-1.5 space-y-1 text-xs text-slate-800">
            {SKILL_GROUPS.map((group) => (
              <p key={group.id}>
                <strong className="font-semibold text-slate-950">{group.title}:</strong>{' '}
                {group.items.join(', ')}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <h2 className="border-b border-slate-800 pb-0.5 text-xs font-bold tracking-wider text-slate-900 uppercase">
            Experience
          </h2>
          <div className="mt-2 space-y-3">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <p>
                    <strong className="font-semibold text-slate-950">{exp.company}</strong> —{' '}
                    <span className="italic text-slate-800">{exp.role}</span>
                  </p>
                  <span className="font-semibold text-slate-900">{exp.period}</span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs leading-snug text-slate-800">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <h2 className="border-b border-slate-800 pb-0.5 text-xs font-bold tracking-wider text-slate-900 uppercase">
            Projects
          </h2>
          <div className="mt-2 space-y-2.5">
            {PROJECTS.filter((proj) => proj.featuredInResume).map((proj) => (
              <div key={proj.id}>
                <p className="text-xs">
                  <strong className="font-semibold text-slate-950">{proj.title}</strong> —{' '}
                  <span className="text-slate-800">{proj.subtitle}</span> |{' '}
                  <span className="italic text-slate-700">
                    {proj.stack.join(', ')}
                    {proj.badge && proj.id !== 'andaaz-se' ? ` (${proj.badge})` : ''}
                  </span>
                  {proj.liveUrl && proj.id === 'andaaz-se' && (
                    <>
                      {' '}
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-blue-700 underline"
                      >
                        Live Demo
                      </a>
                    </>
                  )}
                </p>
                <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-xs leading-snug text-slate-800">
                  {proj.resumeBullet ? (
                    <li>{proj.resumeBullet}</li>
                  ) : (
                    proj.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)
                  )}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <h2 className="border-b border-slate-800 pb-0.5 text-xs font-bold tracking-wider text-slate-900 uppercase">
            Certifications
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-800">
            {CERTIFICATIONS.map((cert) =>
              cert.provider ? `${cert.title} (${cert.provider})` : cert.title,
            ).join(' | ')}
          </p>
        </section>
      </div>
    </section>
  );
}
