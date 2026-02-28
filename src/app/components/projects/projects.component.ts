import { Component } from '@angular/core';

interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  icon: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  template: `
    <section class="projects section" id="projects">
      <span class="section-label">✦ Projects</span>
      <h2 class="section-title">Featured Projects</h2>
      <p class="section-subtitle">A curated selection of projects that showcase my skills in building software.</p>

      <div class="projects-grid">
        @for (project of projects; track project.title) {
          <a [href]="project.link" target="_blank" rel="noopener" class="project-card">
            <div class="project-icon">{{ project.icon }}</div>
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
            <div class="project-tags">
              @for (tag of project.tags; track tag) {
                <span class="tag">{{ tag }}</span>
              }
            </div>
            <div class="project-link-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M7 17L17 7"/>
                <path d="M7 7h10v10"/>
              </svg>
            </div>
          </a>
        }
      </div>

      <div class="projects-cta">
        <a href="https://github.com" target="_blank" rel="noopener" class="github-link">
          Explore all projects on GitHub →
        </a>
      </div>
    </section>
  `,
  styles: [`
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }

    .project-card {
      position: relative;
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 2rem;
      transition: all var(--transition-normal);
      display: block;
      overflow: hidden;
    }

    .project-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: var(--accent-gradient);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform var(--transition-normal);
    }

    .project-card:hover::before {
      transform: scaleX(1);
    }

    .project-card:hover {
      border-color: var(--accent-primary);
      background: var(--bg-card-hover);
      transform: translateY(-4px);
      box-shadow: 0 12px 40px rgba(108, 99, 255, 0.08);
    }

    .project-icon {
      font-size: 2rem;
      margin-bottom: 1rem;
    }

    .project-card h3 {
      font-size: 1.2rem;
      margin-bottom: 0.5rem;
      color: var(--text-primary);
    }

    .project-card p {
      font-size: 0.9rem;
      color: var(--text-secondary);
      line-height: 1.6;
      margin-bottom: 1rem;
    }

    .project-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .tag {
      font-size: 0.75rem;
      font-weight: 500;
      padding: 0.25rem 0.75rem;
      background: var(--accent-glow);
      color: var(--accent-secondary);
      border-radius: var(--radius-full);
      border: 1px solid rgba(108, 99, 255, 0.15);
    }

    .project-link-icon {
      position: absolute;
      top: 1.5rem;
      right: 1.5rem;
      color: var(--text-muted);
      transition: all var(--transition-fast);
    }

    .project-card:hover .project-link-icon {
      color: var(--accent-primary);
      transform: translate(2px, -2px);
    }

    .projects-cta {
      text-align: center;
      margin-top: 2.5rem;
    }

    .github-link {
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--accent-secondary);
      transition: color var(--transition-fast);
    }

    .github-link:hover {
      color: var(--accent-primary);
    }

    @media (max-width: 768px) {
      .projects-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'Nebula',
      description: 'Arcade runner game with procedural terrain generation and dynamic gameplay mechanics.',
      tags: ['Game Dev', 'Procedural Gen', 'JavaScript'],
      link: 'https://github.com',
      icon: '🌌'
    },
    {
      title: 'Guess Who?',
      description: 'Mobile adaptation of the classic board game with camera and gallery integration for custom boards.',
      tags: ['Mobile', 'Camera API', 'UI/UX'],
      link: 'https://github.com',
      icon: '🎲'
    },
    {
      title: 'Portfolio Website',
      description: 'Modern portfolio with AI chat assistant, glassmorphism design, and smooth animations.',
      tags: ['Angular', 'TypeScript', 'CSS'],
      link: 'https://github.com',
      icon: '💼'
    }
  ];
}
