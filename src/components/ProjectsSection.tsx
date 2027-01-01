import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Layers, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';

type FilterTab = 'All' | ProjectCategory;

const FILTER_TABS: FilterTab[] = [
  'All',
  'AI & ML',
  'Full-Stack',
  'Backend & Systems',
  'EdTech',
  'Mobile',
];

const CARD_ACCENTS: Record<string, string> = {
  'stockpilot-ai': 'from-blue-500/15 via-indigo-500/10 to-transparent',
  'cognilearn-ai': 'from-violet-500/15 via-blue-500/10 to-transparent',
  'andaaz-se': 'from-amber-500/15 via-orange-500/10 to-transparent',
  agrivest: 'from-emerald-500/15 via-teal-500/10 to-transparent',
  jharsafar: 'from-sky-500/15 via-blue-500/10 to-transparent',
  'scamguard-ai': 'from-rose-500/15 via-amber-500/10 to-transparent',
  'movie-watchlist-api': 'from-indigo-500/15 via-slate-500/10 to-transparent',
  'two-player-tap-game': 'from-cyan-500/15 via-sky-500/10 to-transparent',
  'flutter-todolist-app': 'from-teal-500/15 via-cyan-500/10 to-transparent',
  'student-management-system': 'from-slate-500/15 via-blue-500/10 to-transparent',
  'hospital-management-system': 'from-slate-500/15 via-indigo-500/10 to-transparent',
};

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
            Selected Work ({PROJECTS.length} Repositories)
          </p>
          <h1 className="font-heading mt-1.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Projects &amp; Builds
          </h1>
        </div>

        <div
          className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
          role="tablist"
          aria-label="Filter projects"
        >
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeFilter === tab}
              onClick={() => setActiveFilter(tab)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                activeFilter === tab
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project, idx) => (
          <article
            key={project.id}
            className={`card-surface animate-fade-up group flex flex-col justify-between overflow-hidden rounded-2xl ${
              idx % 2 === 1 ? 'animate-delay-1' : ''
            }`}
          >
            <div>
              <div
                className={`border-b border-[var(--border-subtle)] bg-gradient-to-br ${
                  CARD_ACCENTS[project.id] ?? 'from-blue-500/10 to-transparent'
                } px-6 py-5`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-[var(--accent)]">
                        {project.subtitle}
                      </span>
                      {project.badge && (
                        <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                          {project.badge}
                        </span>
                      )}
                    </div>
                    <h2 className="font-heading mt-1 text-xl font-bold text-[var(--text-primary)]">
                      {project.title}
                    </h2>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live deployment`}
                        title="Live Demo"
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent)] transition-colors hover:border-[var(--border-strong)]"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} repository on GitHub`}
                      title="GitHub Repo"
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.tagline}
                </p>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 px-6 py-4">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-xs font-medium text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:underline cursor-pointer"
              >
                <span>Case study</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Page Navigation */}
      <div className="mt-12 flex items-center justify-between border-t border-[var(--border-subtle)] pt-6 text-sm">
        <Link
          to="/experience"
          className="inline-flex items-center gap-2 font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Experience</span>
        </Link>
        <Link
          to="/skills"
          className="inline-flex items-center gap-2 font-semibold text-[var(--accent)] hover:underline"
        >
          <span>Next: Skills</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Project Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} case study`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close modal backdrop"
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm cursor-default"
          />
          <div className="animate-fade-up relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <p className="text-xs font-semibold text-[var(--accent)]">
                  {selectedProject.subtitle}
                  {selectedProject.badge ? ` · ${selectedProject.badge}` : ''}
                </p>
                <h3 className="font-heading mt-1 text-2xl font-bold text-[var(--text-primary)]">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedProject.tagline}
            </p>

            <div className="mt-6">
              <h4 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                <Layers className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Architecture &amp; Key Decisions</span>
              </h4>
              <div className="mt-3 space-y-3">
                {selectedProject.architectureNotes.map((note) => (
                  <div
                    key={note.label}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4"
                  >
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{note.label}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {note.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                >
                  <span>View Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
