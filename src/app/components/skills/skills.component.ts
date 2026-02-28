import { Component } from '@angular/core';

interface SkillCategory {
  name: string;
  icon: string;
  skills: { name: string; level: number }[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  template: `
    <section class="skills section" id="skills">
      <span class="section-label">✦ Skills</span>
      <h2 class="section-title">My Skills</h2>
      <p class="section-subtitle">Technologies and tools I work with to build amazing products.</p>

      <div class="skills-grid">
        @for (category of categories; track category.name) {
          <div class="skill-category">
            <div class="category-header">
              <span class="category-icon">{{ category.icon }}</span>
              <h3>{{ category.name }}</h3>
            </div>
            <div class="skill-list">
              @for (skill of category.skills; track skill.name) {
                <div class="skill-item">
                  <div class="skill-info">
                    <span class="skill-name">{{ skill.name }}</span>
                    <span class="skill-percent">{{ skill.level }}%</span>
                  </div>
                  <div class="skill-bar">
                    <div class="skill-fill" [style.width.%]="skill.level"></div>
                  </div>
                </div>
              }
            </div>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }

    .skill-category {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 2rem;
      transition: all var(--transition-normal);
    }

    .skill-category:hover {
      border-color: var(--accent-primary);
      transform: translateY(-2px);
    }

    .category-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1.5rem;
    }

    .category-icon {
      font-size: 1.5rem;
    }

    .category-header h3 {
      font-size: 1.1rem;
      color: var(--text-primary);
    }

    .skill-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .skill-info {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.3rem;
    }

    .skill-name {
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--text-secondary);
    }

    .skill-percent {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--accent-secondary);
    }

    .skill-bar {
      height: 4px;
      background: var(--bg-primary);
      border-radius: var(--radius-full);
      overflow: hidden;
    }

    .skill-fill {
      height: 100%;
      background: var(--accent-gradient);
      border-radius: var(--radius-full);
      transition: width 1s ease;
    }

    @media (max-width: 900px) {
      .skills-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class SkillsComponent {
  categories: SkillCategory[] = [
    {
      name: 'Frontend',
      icon: '🎨',
      skills: [
        { name: 'Angular', level: 85 },
        { name: 'TypeScript', level: 90 },
        { name: 'HTML/CSS', level: 95 },
        { name: 'JavaScript', level: 92 }
      ]
    },
    {
      name: 'Backend',
      icon: '🔧',
      skills: [
        { name: 'Node.js', level: 88 },
        { name: 'Python', level: 85 },
        { name: 'REST APIs', level: 90 },
        { name: 'Databases', level: 82 }
      ]
    },
    {
      name: 'Tools & Platforms',
      icon: '🚀',
      skills: [
        { name: 'Git & GitHub', level: 92 },
        { name: 'Vercel', level: 85 },
        { name: 'Docker', level: 78 },
        { name: 'CI/CD', level: 80 },
      ]
    }
  ];
}
