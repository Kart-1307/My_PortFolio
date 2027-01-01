import { ArrowLeft, ArrowRight, Award, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';

export function CredentialsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="border-b border-[var(--border-subtle)] pb-6">
        <p className="text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
          Background
        </p>
        <h1 className="font-heading mt-1.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Education &amp; Certifications
        </h1>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Education */}
        <div className="animate-fade-up space-y-4 lg:col-span-5">
          <h2 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            <GraduationCap className="h-4 w-4 text-[var(--accent)]" />
            <span>Education</span>
          </h2>

          {EDUCATION.map((edu, index) => (
            <div key={edu.institution} className="card-surface rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-ink)]">
                  {edu.period}
                </span>
                {index === 0 && (
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    Undergraduate
                  </span>
                )}
              </div>
              <h3 className="font-heading mt-3 text-base font-bold text-[var(--text-primary)]">
                {edu.institution}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{edu.degree}</p>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="animate-fade-up animate-delay-1 lg:col-span-7">
          <h2 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            <Award className="h-4 w-4 text-[var(--accent)]" />
            <span>Certifications ({CERTIFICATIONS.length})</span>
          </h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="card-surface flex flex-col justify-between rounded-xl p-4"
              >
                <p className="text-sm font-semibold text-[var(--text-primary)]">{cert.title}</p>
                <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
                  <span className="text-[var(--text-muted)]">
                    {cert.provider ?? 'Course Certification'}
                  </span>
                  <span className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 font-medium text-[var(--text-secondary)]">
                    {cert.domain}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Page Navigation */}
      <div className="mt-12 flex items-center justify-between border-t border-[var(--border-subtle)] pt-6 text-sm">
        <Link
          to="/skills"
          className="inline-flex items-center gap-2 font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Skills</span>
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 font-semibold text-[var(--accent)] hover:underline"
        >
          <span>Next: Contact</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
