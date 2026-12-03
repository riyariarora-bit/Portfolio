import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolio';

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-accent)';

export function ProjectList() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [expandedProject, setExpandedProject] = useState(null);

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  const getCount = (filter) =>
    filter === 'All'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.categories.includes(filter)).length;

  return (
    <div>
      {/* Minimalist filter pills */}
      <div
        role="group"
        aria-label="Filter projects by domain"
        className="reveal mb-8 flex flex-wrap items-center gap-2"
      >
        {PROJECT_FILTERS.map((filter) => {
          const active = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setActiveFilter(filter);
                setExpandedProject(null);
              }}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm transition-colors cursor-pointer ${
                active
                  ? 'border-(--color-accent) bg-(--color-accent) text-(--color-canvas) font-medium'
                  : 'border-(--color-line) text-(--color-muted) hover:border-(--color-ink) hover:text-(--color-ink)'
              } ${FOCUS_RING}`}
            >
              <span>{filter}</span>
              <span
                className={`font-mono text-xs ${
                  active ? 'text-(--color-canvas)/80' : 'text-(--color-muted)'
                }`}
              >
                {getCount(filter)}
              </span>
            </button>
          );
        })}
      </div>

      <ul>
        {visibleProjects.map((project, index) => {
          const num = String(index + 1).padStart(2, '0');
          const isExpanded = expandedProject === project.name;
          const hasHighlights = project.highlights && project.highlights.length > 0;

          return (
            <li key={project.name} className="border-b border-(--color-line)">
              <div className="grid gap-4 py-8 md:grid-cols-[4rem_1fr_1.4fr_auto] md:items-start md:gap-8">
                <span className="font-mono text-sm text-(--color-muted)">{num}</span>

                <div>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`group inline-flex items-baseline gap-2 ${FOCUS_RING}`}
                  >
                    <h3 className="font-display text-2xl font-bold transition-colors group-hover:text-(--color-accent) md:text-3xl">
                      {project.name}
                    </h3>
                  </a>
                  <p className="mt-1 font-mono text-xs text-(--color-muted)">
                    {project.tag} · {project.year}
                  </p>
                </div>

                <div>
                  <p className="leading-relaxed text-(--color-muted)">{project.desc}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <p className="text-sm text-(--color-ink)/90">
                      {project.stack.join(' · ')}
                    </p>
                    {hasHighlights ? (
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedProject(isExpanded ? null : project.name)
                        }
                        className={`inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-(--color-accent) transition-opacity hover:opacity-80 cursor-pointer ${FOCUS_RING}`}
                      >
                        <span>{isExpanded ? 'Hide notes' : 'Highlights'}</span>
                        <ChevronDown
                          className={`size-3.5 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    ) : null}
                  </div>

                  {isExpanded && hasHighlights ? (
                    <ul className="mt-4 space-y-2 border-l border-(--color-accent)/50 pl-4 text-sm text-(--color-muted)">
                      {project.highlights.map((item) => (
                        <li key={item} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>

                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.name} on GitHub`}
                  className={`group hidden rounded-full border border-transparent p-2 text-(--color-muted) transition-all hover:border-(--color-line) hover:text-(--color-accent) md:inline-flex ${FOCUS_RING}`}
                >
                  <ArrowUpRight className="size-6 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
