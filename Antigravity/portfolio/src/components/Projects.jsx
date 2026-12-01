import React, { useState, useRef } from 'react';
import { portfolioProjects } from '../data/portfolioData';
import { PlaceholderArt } from './PlaceholderArt';
import { ArrowRightIcon } from './Icons';
import { ProjectModal } from './ProjectModal';

export function Projects({ t, lang, publicResources = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeProject, setActiveProject] = useState(null);
  const lastTriggerRef = useRef(null);

  const filteredProjects =
    selectedCategory === 'all'
      ? portfolioProjects
      : portfolioProjects.filter((item) => item.category === selectedCategory);

  const getCategoryLabel = (categoryId) => {
    const match = t.projects.categories.find((c) => c.id === categoryId);
    return match ? match.label : categoryId;
  };

  const handleOpenProject = (project, event) => {
    lastTriggerRef.current = event.currentTarget;
    setActiveProject(project);
  };

  const handleCloseModal = () => {
    setActiveProject(null);
    if (lastTriggerRef.current) {
      lastTriggerRef.current.focus();
    }
  };

  const projectResources = activeProject
    ? publicResources.filter(
        (res) => Array.isArray(res.projectIds) && res.projectIds.includes(activeProject.id)
      )
    : [];

  return (
    <section id="projects" className="section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.projects.eyebrow}</span>
          <h2 className="section-title">{t.projects.title}</h2>
          <p className="section-lead">{t.projects.lead}</p>
        </header>

        <div className="filter-toolbar">
          <div
            className="filter-pills"
            role="group"
            aria-label={t.projects.filterLabel}
          >
            {t.projects.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-pill${selectedCategory === cat.id ? ' is-active' : ''}`}
                aria-pressed={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <span className="filter-count" aria-live="polite">
            {filteredProjects.length} {t.projects.countSuffix}
          </span>
        </div>

        {filteredProjects.length === 0 ? (
          <p className="section-lead">{t.projects.emptyState}</p>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map((project) => {
              const linkedCount = publicResources.filter(
                (r) => Array.isArray(r.projectIds) && r.projectIds.includes(project.id)
              ).length;
              return (
                <article key={project.id} className="project-card">
                  <div className="project-thumb">
                    <PlaceholderArt
                      variant={project.artVariant}
                      label={project.title[lang]}
                    />
                  </div>
                  <div className="project-body">
                    <div className="project-meta">
                      <span className="badge badge--placeholder">
                        {getCategoryLabel(project.category)}
                      </span>
                      <span className="badge badge--neutral">{project.milestone}</span>
                    </div>
                    <h3 className="project-title">{project.title[lang]}</h3>
                    <p className="project-summary">{project.summary[lang]}</p>

                    {project.tags?.[lang]?.length ? (
                      <div className="project-tags" aria-label="Tags">
                        {project.tags[lang].map((tag) => (
                          <span key={tag} className="project-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}

                    <div className="project-footer">
                      <span className="project-year">
                        {project.year}
                        {linkedCount > 0 ? ` · ${linkedCount} ${lang === 'ko' ? '자료' : 'files'}` : ''}
                      </span>
                      <button
                        type="button"
                        className="btn btn--ghost"
                        onClick={(e) => handleOpenProject(project, e)}
                      >
                        <span>{t.projects.inspectBtn}</span>
                        <ArrowRightIcon />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          categoryLabel={getCategoryLabel(activeProject.category)}
          resources={projectResources}
          t={t}
          lang={lang}
          onClose={handleCloseModal}
        />
      )}
    </section>
  );
}
