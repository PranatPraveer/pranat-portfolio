import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section class="about section" id="about">
      <span class="section-label">✦ About Me</span>
      <h2 class="section-title">Building More Than Software</h2>
      <p class="section-subtitle">A blend of technical craft and personal growth philosophy.</p>

      <div class="about-grid">
        <div class="about-card">
          <div class="card-icon">⚡</div>
          <h3>Craft</h3>
          <p>
            Building scalable websites, and automations. I understand what advantages
            modern tech can provide, helping me advise on the solutions a business actually needs.
          </p>
          <p class="card-highlight">
            I am a Passionate Full Stack Developer who find & deliver the best tech solution for businesses.
          </p>
          <p class="card-note">
            Active Hackathon competitor. Feel free to invite me to collaborate.
          </p>
        </div>

        <div class="about-card">
          <div class="card-icon">🧠</div>
          <h3>Mindset</h3>
          <p>
            Building more than software. My passions provide the discipline and focus I need to grow.
          </p>
          <p class="card-highlight">
            Mastering body and mind is my path to excellence.
          </p>
          <p class="card-note">
            Continuous learner with a growth mindset — always pushing boundaries in both tech and life.
          </p>
        </div>

        <div class="about-card">
          <div class="card-icon">🚀</div>
          <h3>Tech Stack</h3>
          <p>
            Specializing in Angular, Node.js, and full-stack development.
            Proficient in TypeScript,and Python.
          </p>
          <p class="card-highlight">
            From concept to deployment — I can handle the complete development lifecycle.
          </p>
          <p class="card-note">
            Experienced with Vercel, Supabase, and modern CI/CD pipelines.
          </p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about {
      position: relative;
    }

    .about-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }

    .about-card {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 2rem;
      transition: all var(--transition-normal);
    }

    .about-card:hover {
      border-color: var(--accent-primary);
      background: var(--bg-card-hover);
      transform: translateY(-4px);
      box-shadow: 0 12px 40px rgba(108, 99, 255, 0.08);
    }

    .card-icon {
      font-size: 2rem;
      margin-bottom: 1rem;
    }

    .about-card h3 {
      font-size: 1.3rem;
      margin-bottom: 0.75rem;
      color: var(--text-primary);
    }

    .about-card p {
      font-size: 0.95rem;
      color: var(--text-secondary);
      line-height: 1.7;
      margin-bottom: 0.75rem;
    }

    .card-highlight {
      color: var(--accent-secondary) !important;
      font-weight: 500;
      font-style: italic;
    }

    .card-note {
      font-size: 0.85rem !important;
      color: var(--text-muted) !important;
    }

    @media (max-width: 900px) {
      .about-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AboutComponent { }
