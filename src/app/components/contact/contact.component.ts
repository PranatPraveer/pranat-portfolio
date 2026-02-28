import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `
    <section class="contact section" id="contact">
      <span class="section-label">✦ Contact</span>
      <h2 class="section-title">Get in Touch</h2>
      <p class="section-subtitle">Have a project in mind or just want to say hello? I'd love to hear from you.</p>

      <div class="contact-grid">
        <div class="contact-info">
          <div class="info-card">
            <div class="info-icon">📧</div>
            <div>
              <h4>Email</h4>
              <p>praveer.pranat2&#64;gmail.com</p>
            </div>
          </div>
          <div class="info-card">
            <div class="info-icon">📍</div>
            <div>
              <h4>Location</h4>
              <p>Kolkata, India</p>
            </div>
          </div>
          <div class="info-card">
            <div class="info-icon">💼</div>
            <div>
              <h4>Status</h4>
              <p class="status-available">Available for opportunities</p>
            </div>
          </div>

          <div class="social-links">
            <a href="https://github.com/PranatPraveer" target="_blank" rel="noopener" class="social-link" aria-label="GitHub">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/pranat-praveer-5406b33a2/" target="_blank" rel="noopener" class="social-link" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="https://twitter.com/PranatPraveer" target="_blank" rel="noopener" class="social-link" aria-label="Twitter/X">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Setup Instructions Alert -->
        @if (!hasFormspreeUrl) {
          <div class="setup-alert">
            <h4>⚠️ Action Required: Enable Email Delivery</h4>
            <p>1. Go to <a href="https://formspree.io" target="_blank" rel="noopener">formspree.io</a> and sign up (free).</p>
            <p>2. Create a new form to get your endpoint URL.</p>
            <p>3. In <code>contact.component.ts</code>, replace <code>YOUR_FORMSPREE_URL_HERE</code> with your URL and change <code>hasFormspreeUrl</code> to <code>true</code>.</p>
          </div>
        }

        <form 
          class="contact-form" 
          action="https://formspree.io/f/mbdabqze" 
          method="POST"
          (submit)="handleSubmit($event)"
        >
          <div class="form-group">
            <label for="name">Name</label>
            <input type="text" id="name" name="name" placeholder="Your name" required />
          </div>
          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" placeholder="your@email.com" required />
          </div>
          <div class="form-group">
            <label for="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="Your message..." required></textarea>
          </div>
          <button type="submit" class="submit-btn" [class.sent]="formSent()">
            {{ formSent() ? '✓ Sending...' : 'Send Message' }}
          </button>
        </form>
      </div>
    </section>
  `,
  styles: [`
    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1.2fr;
      gap: 3rem;
      align-items: start;
    }

    .info-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.25rem;
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      margin-bottom: 1rem;
      transition: all var(--transition-fast);
    }

    .info-card:hover {
      border-color: var(--accent-primary);
    }

    .info-icon {
      font-size: 1.5rem;
    }

    .info-card h4 {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--text-muted);
      margin-bottom: 0.15rem;
    }

    .info-card p {
      font-size: 0.95rem;
      color: var(--text-primary);
    }

    .status-available {
      color: #4ade80 !important;
      font-weight: 500;
    }

    .social-links {
      display: flex;
      gap: 0.75rem;
      margin-top: 1.5rem;
    }

    .social-link {
      width: 44px;
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      color: var(--text-secondary);
      transition: all var(--transition-fast);
    }

    .social-link:hover {
      background: var(--accent-primary);
      border-color: var(--accent-primary);
      color: white;
      transform: translateY(-2px);
    }

    .contact-form {
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 2rem;
    }

    .form-group {
      margin-bottom: 1.25rem;
    }

    .form-group label {
      display: block;
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--text-secondary);
      margin-bottom: 0.5rem;
    }

    .form-group input,
    .form-group textarea {
      width: 100%;
      padding: 0.75rem 1rem;
      background: var(--bg-primary);
      border: 1px solid var(--border-light);
      border-radius: var(--radius-sm);
      color: var(--text-primary);
      font-family: var(--font-body);
      font-size: 0.9rem;
      transition: border-color var(--transition-fast);
      resize: vertical;
    }

    .form-group input:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: var(--accent-primary);
      box-shadow: 0 0 0 3px var(--accent-glow);
    }

    .form-group input::placeholder,
    .form-group textarea::placeholder {
      color: var(--text-muted);
    }

    .submit-btn {
      width: 100%;
      padding: 0.85rem;
      background: var(--accent-primary);
      color: white;
      font-weight: 600;
      font-size: 0.95rem;
      border-radius: var(--radius-sm);
      transition: all var(--transition-normal);
    }

    .submit-btn:hover {
      background: var(--accent-secondary);
      transform: translateY(-1px);
    }

    .submit-btn.sent {
      background: #4ade80;
      color: #0a0a0f;
    }

    .setup-alert {
      background: rgba(255, 107, 0, 0.1);
      border: 1px solid rgba(255, 107, 0, 0.3);
      border-radius: var(--radius-md);
      padding: 1.25rem;
      margin-bottom: 1.5rem;
    }

    .setup-alert h4 {
      color: var(--accent-primary);
      font-size: 0.95rem;
      margin-bottom: 0.5rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .setup-alert p {
      font-size: 0.85rem;
      color: var(--text-secondary);
      margin-bottom: 0.25rem;
      line-height: 1.5;
    }

    .setup-alert a {
      color: var(--accent-primary);
      text-decoration: underline;
    }

    .setup-alert code {
      background: var(--bg-primary);
      padding: 0.1rem 0.3rem;
      border-radius: 4px;
      font-family: monospace;
      color: var(--text-primary);
    }

    @media (max-width: 768px) {
      .contact-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ContactComponent {
  formSent = signal(false);

  // Set this to true and replace the action URL in the template once you have a Formspree URL
  hasFormspreeUrl = true;

  handleSubmit(event: Event) {
    if (!this.hasFormspreeUrl) {
      event.preventDefault(); // Prevent form from submitting to the placeholder URL
      alert('⚠️ Please set up Formspree first to enable email delivery! See the instructions above the form.');
      return;
    }

    // If hasFormspreeUrl is true, we let the native HTML form submission happen
    // This will securely post the data to Formspree and redirect the user to a Success page.
    this.formSent.set(true);
  }
}
