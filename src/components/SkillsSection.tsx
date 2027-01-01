import { ArrowLeft, ArrowRight, Cloud, Code2, Cpu, Globe, Layers, Server } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SKILL_GROUPS } from '../data/portfolioData';

const GROUP_ICONS: Record<string, typeof Code2> = {
  'programming-languages': Code2,
  frontend: Globe,
  backend: Server,
  'cloud-databases': Cloud,
  'ai-ml': Cpu,
  'core-tools': Layers,
};

export function SkillsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
            Skills
          </p>
          <h1 className="font-heading mt-1.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Technical Stack &amp; Core Concepts
          </h1>
        </div>
        <p className="max-w-md text-sm text-[var(--text-secondary)]">
          Programming languages, frontend/backend frameworks, AWS cloud services, and AI/ML tooling.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, idx) => {
          const Icon = GROUP_ICONS[group.id] ?? Code2;
          return (
            <div
              key={group.id}
              className={`card-surface animate-fade-up rounded-2xl p-6 ${
                idx % 2 === 1 ? 'animate-delay-1' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-heading text-base font-bold text-[var(--text-primary)]">
                    {group.title}
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">{group.description}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Page Navigation */}
      <div className="mt-12 flex items-center justify-between border-t border-[var(--border-subtle)] pt-6 text-sm">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Projects</span>
        </Link>
        <Link
          to="/education"
          className="inline-flex items-center gap-2 font-semibold text-[var(--accent)] hover:underline"
        >
          <span>Next: Education &amp; Certs</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
