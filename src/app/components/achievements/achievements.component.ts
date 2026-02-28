import { Component } from '@angular/core';

interface Achievement {
  title: string;
  description: string;
  icon: string;
  year: string;
}

@Component({
  selector: 'app-achievements',
  standalone: true,
  template: `
    <section class="achievements section" id="achievements">
      <span class="section-label">✦ Achievements</span>
      <h2 class="section-title">My Achievements</h2>
      <p class="section-subtitle">From code to peaks, every achievement tells a story of dedication.</p>

      <div class="achievements-grid">
        @for (item of achievements; track item.title) {
          <div class="achievement-card">
            <div class="achievement-icon">{{ item.icon }}</div>
            <div class="achievement-content">
              <div class="achievement-year">{{ item.year }}</div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
            </div>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .achievements-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }

    .achievement-card {
      display: flex;
      gap: 1.25rem;
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 1.75rem;
      transition: all var(--transition-normal);
    }

    .achievement-card:hover {
      border-color: var(--accent-primary);
      background: var(--bg-card-hover);
      transform: translateY(-3px);
      box-shadow: 0 10px 30px rgba(108, 99, 255, 0.06);
    }

    .achievement-icon {
      font-size: 2rem;
      flex-shrink: 0;
      width: 50px;
      height: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--accent-glow);
      border-radius: var(--radius-md);
    }

    .achievement-year {
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--accent-primary);
      margin-bottom: 0.4rem;
    }

    .achievement-content h3 {
      font-size: 1.1rem;
      margin-bottom: 0.4rem;
      color: var(--text-primary);
    }

    .achievement-content p {
      font-size: 0.9rem;
      color: var(--text-secondary);
      line-height: 1.6;
    }

    @media (max-width: 768px) {
      .achievements-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AchievementsComponent {
  achievements: Achievement[] = [
    {
      title: 'Half-Marathon Finisher',
      description: '21.1 km of mental battle. Completed first half-marathon, requiring months of dedication and training.',
      icon: '🏃',
      year: '2023'
    },
    {
      title: 'Open Source Contributions',
      description: 'Actively contributing to open-source projects, helping build tools that developers rely on daily.',
      icon: '🌐',
      year: 'Ongoing'
    }
  ];
}
