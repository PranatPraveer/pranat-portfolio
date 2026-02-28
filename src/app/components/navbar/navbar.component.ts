import { Component, signal, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  template: `
    <nav class="navbar" [class.scrolled]="isScrolled()">
      <div class="nav-container">
        <a href="#home" class="nav-logo">
          <span class="logo-bracket">&lt;</span>PP<span class="logo-bracket">/&gt;</span>
        </a>
        <ul class="nav-links" [class.active]="menuOpen()">
          @for (link of navLinks; track link.id) {
            <li>
              <a [href]="'#' + link.id"
                 class="nav-link"
                 (click)="closeMenu()">
                {{ link.label }}
              </a>
            </li>
          }
          <!-- Theme toggle inside mobile menu too -->
          <li class="mobile-theme-toggle">
            <button class="theme-btn" (click)="toggleTheme()" [attr.aria-label]="'Toggle theme'">
              {{ isDark() ? '☀️' : '🌙' }}
            </button>
          </li>
        </ul>

        <div class="nav-right">
          <button class="theme-btn desktop-theme-btn" (click)="toggleTheme()" [attr.aria-label]="'Toggle theme'">
            <span class="theme-icon">{{ isDark() ? '☀️' : '🌙' }}</span>
          </button>
          <button class="menu-toggle" (click)="toggleMenu()" [attr.aria-label]="'Toggle menu'">
            <span class="bar" [class.open]="menuOpen()"></span>
            <span class="bar" [class.open]="menuOpen()"></span>
            <span class="bar" [class.open]="menuOpen()"></span>
          </button>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      padding: 1rem 2rem;
      transition: all var(--transition-normal);
    }

    .navbar.scrolled {
      background: var(--bg-glass);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border-subtle);
      box-shadow: var(--shadow-card);
      padding: 0.7rem 2rem;
    }

    .nav-container {
      max-width: var(--max-width);
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .nav-logo {
      font-family: var(--font-heading);
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--text-primary);
      transition: color var(--transition-fast);
    }

    .logo-bracket {
      color: var(--accent-primary);
    }

    .nav-links {
      display: flex;
      gap: 0.5rem;
      align-items: center;
    }

    .nav-link {
      padding: 0.5rem 1rem;
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--text-secondary);
      border-radius: var(--radius-full);
      transition: all var(--transition-fast);
    }

    .nav-link:hover {
      color: var(--text-primary);
      background: var(--accent-glow);
    }

    .nav-right {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    /* Theme Toggle */
    .theme-btn {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-card);
      border: 1px solid var(--border-light);
      border-radius: var(--radius-full);
      font-size: 1.1rem;
      cursor: pointer;
      transition: all var(--transition-fast);
      box-shadow: var(--shadow-card);
    }

    .theme-btn:hover {
      border-color: var(--accent-primary);
      transform: scale(1.08);
      box-shadow: var(--shadow-hover);
    }

    .mobile-theme-toggle {
      display: none;
    }

    /* Hamburger */
    .menu-toggle {
      display: none;
      flex-direction: column;
      gap: 5px;
      background: none;
      padding: 0.5rem;
    }

    .bar {
      width: 24px;
      height: 2px;
      background: var(--text-primary);
      border-radius: 2px;
      transition: all var(--transition-fast);
    }

    .bar.open:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
    .bar.open:nth-child(2) { opacity: 0; }
    .bar.open:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }

    @media (max-width: 768px) {
      .menu-toggle { display: flex; }
      .desktop-theme-btn { display: none; }
      .mobile-theme-toggle { display: block; }
      .nav-links {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: var(--bg-primary);
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1.5rem;
        transform: translateX(100%);
        transition: transform var(--transition-normal);
      }
      .nav-links.active {
        transform: translateX(0);
      }
      .nav-link {
        font-size: 1.2rem;
      }
    }
  `]
})
export class NavbarComponent {
  isScrolled = signal(false);
  menuOpen = signal(false);
  isDark = signal(false);

  navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ];

  constructor() {
    const saved = localStorage.getItem('portfolio_theme');
    // Default to dark mode if no preference is saved or if explicitly dark
    if (saved !== 'light') {
      this.isDark.set(true);
      document.documentElement.setAttribute('data-theme', 'dark');
      // Save the default preference if it wasn't there
      if (!saved) localStorage.setItem('portfolio_theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }

  toggleMenu() {
    this.menuOpen.update(v => !v);
  }

  closeMenu() {
    this.menuOpen.set(false);
  }

  toggleTheme() {
    this.isDark.update(v => !v);
    if (this.isDark()) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('portfolio_theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('portfolio_theme', 'light');
    }
  }
}
