import { Component } from '@angular/core';

@Component({
    selector: 'app-footer',
    standalone: true,
    template: `
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-top">
          <a href="#home" class="footer-logo">
            <span class="logo-bracket">&lt;</span>PP<span class="logo-bracket">/&gt;</span>
          </a>
          <nav class="footer-nav">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#achievements">Achievements</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div class="footer-divider"></div>
        <div class="footer-bottom">
          <p>&copy; {{ currentYear }} Pranat Praveer. All rights reserved.</p>
          <p class="footer-tagline">Built with Angular & passion ✦</p>
        </div>
      </div>
    </footer>
  `,
    styles: [`
    .footer {
      border-top: 1px solid var(--border-subtle);
      padding: 3rem 2rem 2rem;
    }

    .footer-content {
      max-width: var(--max-width);
      margin: 0 auto;
    }

    .footer-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }

    .footer-logo {
      font-family: var(--font-heading);
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--text-primary);
    }

    .logo-bracket {
      color: var(--accent-primary);
    }

    .footer-nav {
      display: flex;
      gap: 1.5rem;
    }

    .footer-nav a {
      font-size: 0.9rem;
      color: var(--text-secondary);
      transition: color var(--transition-fast);
    }

    .footer-nav a:hover {
      color: var(--accent-primary);
    }

    .footer-divider {
      height: 1px;
      background: var(--border-subtle);
      margin-bottom: 1.5rem;
    }

    .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .footer-bottom p {
      font-size: 0.85rem;
      color: var(--text-muted);
    }

    .footer-tagline {
      color: var(--accent-secondary) !important;
    }

    @media (max-width: 768px) {
      .footer-top {
        flex-direction: column;
        gap: 1.5rem;
      }
      .footer-nav {
        flex-wrap: wrap;
        justify-content: center;
      }
      .footer-bottom {
        flex-direction: column;
        gap: 0.5rem;
        text-align: center;
      }
    }
  `]
})
export class FooterComponent {
    currentYear = new Date().getFullYear();
}
