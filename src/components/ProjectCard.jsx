import React from 'react';
import Icon from './Icon.jsx';

// Incomplete links stay in the data file, never on the published website.
const isLink = (value) => typeof value === 'string' && /^https?:\/\//i.test(value);
export default function ProjectCard({ project, ui }) {
  return <article className="project-card overflow-hidden">
    <div className="row g-0 align-items-stretch">
      <div className="col-md-5 project-visual"><img src={`${import.meta.env.BASE_URL}${project.image}`} alt={project.imageAlt} loading="lazy" width="900" height="650"/></div>
      <div className="col-md-7 d-flex flex-column project-content">
        <div className="eyebrow mb-2">{project.subtitle}</div>
        <h3>{project.name}</h3>
        <p className="muted">{project.description}</p>
        <ul className="tag-list mb-4" aria-label={ui.technologies || "Technologies"}>{project.tech.map(tech => <li key={tech} className="skill-tag">{tech}</li>)}</ul>
        <div className="d-flex gap-3 flex-wrap mt-auto">
          {isLink(project.github) && <a className="project-link" href={project.github} target="_blank" rel="noopener noreferrer"><Icon name="github" size={18}/> {ui.source}</a>}
          {isLink(project.demo) && <a className="project-link" href={project.demo} target="_blank" rel="noopener noreferrer"><Icon name="external" size={18}/> {ui.demo}</a>}
          {project.status !== 'in-progress' && !isLink(project.github) && !isLink(project.demo) && <span className="muted small">{ui.pending}</span>}
        </div>
      </div>
    </div>
  </article>;
}
