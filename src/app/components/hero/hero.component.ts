import { Component } from '@angular/core';
import { ChatWidgetComponent } from '../chat-widget/chat-widget.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [ChatWidgetComponent],
  template: `
    <section class="hero" id="home">
      <div class="hero-bg">
        <div class="mesh-gradient">
          <div class="mesh-blob blob-1"></div>
          <div class="mesh-blob blob-2"></div>
          <div class="mesh-blob blob-3"></div>
        </div>
        <div class="geometric-grid"></div>
        <div class="glowing-lines">
          <div class="line line-1"></div>
          <div class="line line-2"></div>
        </div>
      </div>
      <div class="hero-content">
        <div class="hero-text">
          <div class="hero-badge">
            <span class="badge-dot"></span>
            Available for opportunities
          </div>
          <h1 class="hero-title">
            Hi, I'm <span class="highlight">Pranat Praveer</span>
          </h1>
          <p class="hero-subtitle">Software Engineer</p>
          <p class="hero-desc">
            Building scalable apps, websites, and automations.
            I deliver the best tech solutions while mastering body and mind as my path to excellence.
          </p>
          <div class="hero-actions">
            <a href="#projects" class="btn-primary">View Projects</a>
            <a href="#contact" class="btn-secondary">Get in Touch</a>
          </div>
        </div>
        <div class="hero-chat">
          <app-chat-widget />
        </div>
      </div>
      <div class="scroll-indicator">
        <div class="scroll-line"></div>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      padding: 6rem 2rem 4rem;
    }

    /* === Innovative Background === */
    .hero-bg {
      position: absolute;
      inset: 0;
      z-index: 0;
      background: var(--bg-primary);
      overflow: hidden;
    }

    .mesh-gradient {
      position: absolute;
      width: 100%;
      height: 100%;
      top: 0;
      left: 0;
      opacity: var(--orb-opacity);
      filter: blur(80px);
      z-index: 1;
    }

    .mesh-blob {
      position: absolute;
      border-radius: 50%;
      mix-blend-mode: screen;
    }

    [data-theme="dark"] .mesh-blob {
      mix-blend-mode: normal;
    }

    .blob-1 {
      width: 600px;
      height: 600px;
      background: #ff6b00;
      top: -200px;
      right: -100px;
      animation: morphBlob 12s ease-in-out infinite alternate;
    }

    .blob-2 {
      width: 500px;
      height: 500px;
      background: #ff9d00;
      bottom: -150px;
      left: -200px;
      animation: morphBlob 15s ease-in-out infinite alternate-reverse;
    }

    .blob-3 {
      width: 400px;
      height: 400px;
      background: #ff4500;
      top: 30%;
      left: 30%;
      animation: floatOrbit 18s linear infinite;
    }

    .geometric-grid {
      position: absolute;
      inset: -50%;
      z-index: 2;
      background-image:
        linear-gradient(var(--border-light) 1px, transparent 1px),
        linear-gradient(90deg, var(--border-light) 1px, transparent 1px);
      background-size: 80px 80px;
      transform: perspective(1000px) rotateX(60deg) translateY(-100px) translateZ(-200px);
      animation: gridMove 20s linear infinite;
      opacity: 0.6;
      mask-image: radial-gradient(ellipse at center, black 10%, transparent 70%);
      -webkit-mask-image: radial-gradient(ellipse at center, black 10%, transparent 70%);
    }

    .glowing-lines {
      position: absolute;
      inset: 0;
      z-index: 3;
      pointer-events: none;
    }

    .line {
      position: absolute;
      background: linear-gradient(90deg, transparent, var(--accent-primary), transparent);
      height: 1px;
      width: 40vw;
      opacity: 0.5;
      transform-origin: left;
    }

    .line-1 {
      top: 30%;
      left: -10vw;
      transform: rotate(35deg);
      animation: pulseLine 6s ease-in-out infinite;
    }

    .line-2 {
      bottom: 20%;
      right: -10vw;
      transform: rotate(-25deg);
      animation: pulseLine 8s ease-in-out infinite 2s;
    }

    @keyframes morphBlob {
      0% { transform: scale(1) translate(0, 0) rotate(0deg); border-radius: 50%; }
      50% { transform: scale(1.2) translate(50px, -50px) rotate(90deg); border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
      100% { transform: scale(0.9) translate(-30px, 80px) rotate(180deg); border-radius: 50% 40% 30% 70% / 60% 40% 50% 50%; }
    }

    @keyframes floatOrbit {
      0% { transform: rotate(0deg) translateX(100px) rotate(0deg); }
      100% { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
    }

    @keyframes gridMove {
      0% { transform: perspective(1000px) rotateX(60deg) translateY(0) translateZ(-200px); }
      100% { transform: perspective(1000px) rotateX(60deg) translateY(80px) translateZ(-200px); }
    }

    @keyframes pulseLine {
      0%, 100% { opacity: 0.1; width: 30vw; }
      50% { opacity: 0.6; width: 50vw; }
    }

    /* === Content Styles === */
    .hero-content {
      position: relative;
      z-index: 10;
      max-width: var(--max-width);
      width: 100%;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      align-items: center;
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.8rem;
      font-weight: 500;
      color: var(--accent-secondary);
      padding: 0.4rem 1rem;
      background: var(--accent-glow);
      border: 1px solid rgba(255, 107, 0, 0.2);
      border-radius: var(--radius-full);
      margin-bottom: 1.5rem;
      animation: fadeInUp 0.6s ease;
      backdrop-filter: blur(4px);
    }

    .badge-dot {
      width: 8px;
      height: 8px;
      background: #ff6b00;
      border-radius: 50%;
      animation: pulse 2s infinite;
      box-shadow: 0 0 8px rgba(255, 107, 0, 0.6);
    }

    .hero-title {
      font-size: clamp(2.5rem, 6vw, 4rem);
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 1rem;
      animation: fadeInUp 0.6s ease 0.1s both;
    }

    .highlight {
      background: var(--accent-gradient);
      background-size: 200% 200%;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: gradientShift 4s ease infinite;
    }

    .hero-subtitle {
      font-family: var(--font-heading);
      font-size: 1.4rem;
      font-weight: 500;
      color: var(--accent-secondary);
      margin-bottom: 1rem;
      animation: fadeInUp 0.6s ease 0.2s both;
    }

    .hero-desc {
      font-size: 1.05rem;
      color: var(--text-secondary);
      max-width: 480px;
      line-height: 1.7;
      margin-bottom: 2rem;
      animation: fadeInUp 0.6s ease 0.3s both;
    }

    .hero-actions {
      display: flex;
      gap: 1rem;
      animation: fadeInUp 0.6s ease 0.4s both;
    }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.8rem 1.8rem;
      background: var(--accent-primary);
      color: white;
      font-weight: 600;
      font-size: 0.95rem;
      border-radius: var(--radius-full);
      transition: all var(--transition-normal);
    }

    .btn-primary:hover {
      background: var(--accent-secondary);
      transform: translateY(-2px);
      box-shadow: 0 8px 30px rgba(108, 99, 255, 0.3);
    }

    .btn-secondary {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.8rem 1.8rem;
      border: 1px solid var(--border-light);
      color: var(--text-primary);
      font-weight: 600;
      font-size: 0.95rem;
      border-radius: var(--radius-full);
      transition: all var(--transition-normal);
    }

    .btn-secondary:hover {
      border-color: var(--accent-primary);
      background: var(--accent-glow);
      transform: translateY(-2px);
    }

    .hero-chat {
      display: flex;
      justify-content: center;
      animation: fadeInUp 0.8s ease 0.5s both;
    }

    .scroll-indicator {
      position: absolute;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%);
      z-index: 1;
    }

    .scroll-line {
      width: 2px;
      height: 40px;
      background: var(--accent-gradient);
      border-radius: 2px;
      animation: pulse 2s infinite;
    }

    @media (max-width: 900px) {
      .hero-content {
        grid-template-columns: 1fr;
        text-align: center;
      }
      .hero-desc { margin-left: auto; margin-right: auto; }
      .hero-actions { justify-content: center; }
      .hero-badge { margin-left: auto; margin-right: auto; }
    }
  `]
})
export class HeroComponent { }
