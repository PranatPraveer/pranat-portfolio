import { Component, signal } from '@angular/core';

interface DisplayMessage {
    role: 'user' | 'assistant';
    content: string;
}

@Component({
    selector: 'app-chat-widget',
    standalone: true,
    template: `
    <div class="chat-widget">
      <div class="chat-messages" id="chatMessages">
        @if (messages().length === 0) {
          <div class="chat-empty">
            <span class="chat-icon">✨</span>
            <p>Ask me anything about Pranat...</p>
            <div class="suggestions">
              @for (s of suggestions; track s) {
                <button class="suggestion-chip" (click)="askSuggestion(s)">{{ s }}</button>
              }
            </div>
          </div>
        }
        @for (msg of messages(); track $index) {
          <div class="chat-bubble" [class.user]="msg.role === 'user'" [class.assistant]="msg.role === 'assistant'">
            <span class="bubble-text">{{ msg.content }}</span>
          </div>
        }
        @if (isTyping()) {
          <div class="chat-bubble assistant typing">
            <span class="dot"></span>
            <span class="dot"></span>
            <span class="dot"></span>
          </div>
        }
      </div>
      <form class="chat-input-area" (submit)="sendMessage($event)">
        <input
          type="text"
          class="chat-input"
          placeholder="Ask me anything about Pranat..."
          [value]="inputValue()"
          (input)="onInput($event)"
          [disabled]="isTyping()"
          id="chatInput"
        />
        <button type="submit" class="chat-send" [disabled]="!inputValue().trim() || isTyping()">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 2L11 13"/>
            <path d="M22 2L15 22L11 13L2 9L22 2Z"/>
          </svg>
        </button>
      </form>
    </div>
  `,
    styles: [`
    .chat-widget {
      width: 100%;
      max-width: 500px;
      background: var(--bg-card);
      border: 1px solid var(--border-light);
      border-radius: var(--radius-lg);
      overflow: hidden;
      backdrop-filter: blur(10px);
    }

    .chat-messages {
      padding: 1.25rem;
      min-height: 140px;
      max-height: 280px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .chat-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.6rem;
      padding: 1rem 0;
      color: var(--text-muted);
      font-size: 0.9rem;
    }

    .chat-icon { font-size: 1.5rem; }

    .suggestions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      justify-content: center;
      margin-top: 0.25rem;
    }

    .suggestion-chip {
      font-size: 0.75rem;
      padding: 0.3rem 0.7rem;
      background: var(--accent-glow);
      color: var(--accent-secondary);
      border: 1px solid rgba(108, 99, 255, 0.15);
      border-radius: var(--radius-full);
      transition: all var(--transition-fast);
    }

    .suggestion-chip:hover {
      background: var(--accent-primary);
      color: white;
    }

    .chat-bubble {
      padding: 0.6rem 1rem;
      border-radius: var(--radius-md);
      max-width: 85%;
      font-size: 0.9rem;
      line-height: 1.5;
      animation: fadeInUp 0.3s ease;
      white-space: pre-wrap;
    }

    .chat-bubble.user {
      align-self: flex-end;
      background: var(--accent-primary);
      color: white;
      border-bottom-right-radius: 4px;
    }

    .chat-bubble.assistant {
      align-self: flex-start;
      background: var(--bg-card-hover);
      color: var(--text-primary);
      border-bottom-left-radius: 4px;
    }

    .chat-bubble.typing {
      display: flex;
      gap: 4px;
      padding: 0.8rem 1.2rem;
    }

    .dot {
      width: 6px;
      height: 6px;
      background: var(--text-muted);
      border-radius: 50%;
      animation: pulse 1.2s infinite;
    }

    .dot:nth-child(2) { animation-delay: 0.2s; }
    .dot:nth-child(3) { animation-delay: 0.4s; }

    .chat-input-area {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1rem;
      border-top: 1px solid var(--border-subtle);
      background: rgba(0, 0, 0, 0.05);
    }

    .chat-input {
      flex: 1;
      background: none;
      border: none;
      outline: none;
      color: var(--text-primary);
      font-family: var(--font-body);
      font-size: 0.9rem;
      padding: 0.5rem;
    }

    .chat-input::placeholder { color: var(--text-muted); }
    .chat-input:disabled { opacity: 0.5; }

    .chat-send {
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--accent-primary);
      color: white;
      border-radius: var(--radius-full);
      transition: all var(--transition-fast);
    }

    .chat-send:disabled { opacity: 0.4; cursor: not-allowed; }

    .chat-send:not(:disabled):hover {
      background: var(--accent-secondary);
      transform: scale(1.05);
    }

    @media (max-width: 768px) {
      .chat-widget { max-width: 100%; }
    }
  `]
})
export class ChatWidgetComponent {
    messages = signal<DisplayMessage[]>([]);
    inputValue = signal('');
    isTyping = signal(false);

    readonly suggestions = [
        'What are his skills?',
        'Tell me about projects',
        'Who is Pranat?',
    ];

    /** Topic → multiple response variants for natural feel */
    private readonly responses: { keywords: string[]; answers: string[] }[] = [
        {
            keywords: ['hello', 'hi', 'hey', 'hola', 'sup', 'yo'],
            answers: [
                'Hey there! 👋 I\'m Pranat\'s portfolio assistant. Ask me about his skills, projects, achievements, or anything else!',
                'Hello! 👋 Great to see you here. Feel free to ask about Pranat\'s work, experience, or how to get in touch!',
                'Hi! 😊 Welcome to Pranat\'s portfolio. What would you like to know about him?',
            ]
        },
        {
            keywords: ['who', 'about', 'tell me', 'introduce', 'yourself', 'pranat'],
            answers: [
                'Pranat Praveer is a Software Engineer & Full Stack Developer from India. He builds scalable apps, websites, and automations — and believes in mastering both body and mind as a path to excellence.',
                'Pranat is a passionate Software Engineer who loves building scalable solutions. He\'s an active hackathon competitor, Science Club member, and continuous learner with a growth mindset.',
                'Pranat Praveer is a Full Stack Developer specializing in modern web technologies. His philosophy: "Building more than software. Mastering body and mind is my path to excellence."',
            ]
        },
        {
            keywords: ['skill', 'tech', 'stack', 'language', 'framework', 'tool', 'know', 'proficient', 'good at'],
            answers: [
                'Pranat is skilled in React, Angular, Node.js, TypeScript, JavaScript, Python, HTML/CSS, REST APIs, GraphQL, Git, Docker, Vercel, and cloud platforms (AWS/GCP). A true full-stack engineer! 🚀',
                'His tech stack includes: Frontend (React, Angular, TypeScript, HTML/CSS), Backend (Node.js, Python, REST APIs, GraphQL), and Tools (Git, Docker, Vercel, Supabase, AWS/GCP).',
                'Pranat works across the full stack — React & Angular on the frontend, Node.js & Python on the backend, plus Docker, CI/CD, and cloud platforms for deployment. Check the Skills section for details!',
            ]
        },
        {
            keywords: ['project', 'built', 'build', 'portfolio', 'work', 'app', 'application'],
            answers: [
                'Pranat has built some cool projects! 🧩 Cube Solver (CV-powered Rubik\'s solver), 🌳 Improvement Tree (gamified self-improvement app), 🌌 Nebula (procedural arcade game), and 🎲 Guess Who? (mobile board game with camera integration).',
                'Notable projects include a real-time Rubik\'s Cube Solver using computer vision, a gamified personal development app called Improvement Tree, and Nebula — an arcade runner with procedural terrain. Scroll down to see them all!',
                'From a computer vision Cube Solver to a procedural game engine (Nebula) to this very portfolio with AI chat — Pranat loves building diverse, impactful projects. Check the Projects section below! ⬇️',
            ]
        },
        {
            keywords: ['achievement', 'award', 'certif', 'accomplish', 'milestone', 'hackathon'],
            answers: [
                'Pranat\'s achievements include: 🤖 Google AI Program graduate, 🏆 3rd place at Cassini Hackathon, 🏃 Half-Marathon finisher, 🏂 Alpine freeride snowboarding, and 💪 Weighted handstand push-ups!',
                'He\'s completed Google\'s intensive AI training program, placed 3rd in the Cassini space-tech hackathon, finished a half-marathon (21.1 km!), and conquered alpine freeride snowboarding in Austria.',
                'From winning hackathons to running half-marathons — Pranat pushes boundaries in tech and life. Check the Achievements section for the full story!',
            ]
        },
        {
            keywords: ['experience', 'job', 'career', 'professional', 'role'],
            answers: [
                'Pranat is a Software Engineer specializing in full-stack development. He handles the complete development lifecycle — from concept to deployment — using modern technologies and best practices.',
                'As a Full Stack Developer, Pranat builds scalable applications with React, Angular, Node.js, and cloud technologies. He\'s also an active open-source contributor and hackathon competitor.',
                'Pranat has professional experience across the full stack, from crafting responsive UIs to building robust APIs and deploying to cloud platforms. He\'s always looking for new challenges!',
            ]
        },
        {
            keywords: ['contact', 'reach', 'email', 'connect', 'hire', 'freelance', 'available', 'work together', 'collaborate'],
            answers: [
                'Pranat is currently available for new opportunities and collaboration! 🟢 You can reach out through the Contact section below, or connect on GitHub and LinkedIn.',
                'Want to work with Pranat? He\'s open to opportunities and freelance projects! Scroll down to the Contact section to send a message or find his social links.',
                'Great news — Pranat is available for new projects! Head to the Contact section at the bottom of the page to get in touch. He\'d love to hear from you! 📬',
            ]
        },
        {
            keywords: ['hobby', 'interest', 'passion', 'fun', 'free time', 'outside', 'besides'],
            answers: [
                'Beyond coding, Pranat is passionate about fitness and personal growth. He\'s a half-marathon runner, alpine snowboarder, and has mastered weighted handstand push-ups! 💪',
                'Pranat lives by "mastering body and mind." He runs half-marathons, snowboards alpine freeride in Austria, and trains calisthenics. Not your average developer! 🏔️',
                'When not coding, Pranat pushes his physical limits — running 21.1km races, snowboarding glaciers, and training advanced calisthenics. He believes discipline in fitness fuels discipline in code.',
            ]
        },
        {
            keywords: ['education', 'study', 'university', 'degree', 'learn', 'course', 'school'],
            answers: [
                'Pranat has a strong foundation in computer science and has completed multiple professional certifications, including Google\'s 5-week intensive AI training program.',
                'He\'s a continuous learner — completed Google\'s AI Program and stays up-to-date with the latest technologies. He believes in learning by building real projects.',
                'Pranat combines formal education with hands-on learning through hackathons, open-source contributions, and professional certifications like Google\'s AI Program.',
            ]
        },
        {
            keywords: ['location', 'where', 'country', 'city', 'based', 'live', 'from'],
            answers: [
                'Pranat is based in India 🇮🇳 and is open to both local and remote opportunities worldwide!',
                'He\'s located in India and works with clients and teams globally. Remote or on-site — he\'s flexible!',
            ]
        },
        {
            keywords: ['cube', 'rubik', 'solver', 'vision'],
            answers: [
                'The Cube Solver is a desktop app that uses computer vision (OpenCV + Python) to scan a Rubik\'s Cube in real-time and calculate the solution. One of Pranat\'s most technically impressive projects! 🧩',
            ]
        },
        {
            keywords: ['improvement', 'tree', 'gamif', 'personal development', 'habit'],
            answers: [
                'Improvement Tree is a full-stack mobile app with a cloud backend that gamifies personal development. Track habits, set goals, and grow like a tree! Built with React Native and Node.js. 🌳',
            ]
        },
        {
            keywords: ['nebula', 'game', 'arcade', 'procedural'],
            answers: [
                'Nebula is an arcade runner game featuring procedural terrain generation and dynamic gameplay mechanics. Every run is unique thanks to the procedural generation engine! 🌌',
            ]
        },
        {
            keywords: ['guess', 'board game', 'camera'],
            answers: [
                'Guess Who? is a mobile adaptation of the classic board game with a twist — it uses camera and gallery integration so you can create custom boards with real photos! 🎲📸',
            ]
        },
        {
            keywords: ['react', 'angular', 'frontend', 'front-end', 'ui'],
            answers: [
                'Pranat is highly proficient in both React (90%) and Angular (85%), along with TypeScript, JavaScript, and modern CSS. He builds responsive, accessible, and performant UIs.',
            ]
        },
        {
            keywords: ['node', 'backend', 'back-end', 'server', 'api', 'python'],
            answers: [
                'On the backend, Pranat works with Node.js, Python, REST APIs, GraphQL, and various databases. He builds scalable, well-structured server-side applications.',
            ]
        },
        {
            keywords: ['philosophy', 'mindset', 'believe', 'motto', 'value'],
            answers: [
                '"Building more than software. Mastering body and mind is my path to excellence." — Pranat believes discipline in all areas of life fuels his growth as an engineer and person.',
                'Pranat\'s philosophy is about holistic growth. He sees software engineering as more than just code — it\'s about problem-solving, discipline, and continuous improvement in every aspect of life.',
            ]
        },
        {
            keywords: ['github', 'open source', 'code', 'repo', 'repository'],
            answers: [
                'You can explore all of Pranat\'s projects on his GitHub profile! He actively contributes to open-source and keeps his repos well-documented. Check the Projects section for links.',
            ]
        },
        {
            keywords: ['thank', 'thanks', 'awesome', 'great', 'cool', 'nice', 'amazing'],
            answers: [
                'You\'re welcome! 😊 Feel free to explore the portfolio and don\'t hesitate to reach out via the Contact section if you want to connect with Pranat!',
                'Glad I could help! 🙌 If you have more questions, just ask. Or head to the Contact section to reach Pranat directly!',
                'Thanks! 😄 Don\'t forget to check out the Projects and Achievements sections for more details about Pranat\'s work!',
            ]
        },
        {
            keywords: ['bye', 'goodbye', 'see you', 'later', 'cya'],
            answers: [
                'Goodbye! 👋 Thanks for visiting Pranat\'s portfolio. Feel free to come back anytime!',
                'See you! 🙌 Don\'t forget to connect with Pranat through the Contact section. Have a great day!',
            ]
        },
        {
            keywords: ['resume', 'cv', 'download', 'pdf'],
            answers: [
                'You can request Pranat\'s resume by reaching out through the Contact section. He\'d be happy to share his detailed CV with you! 📄',
                'Want Pranat\'s resume? Drop a message in the Contact section below and he\'ll send it your way!',
            ]
        },
        {
            keywords: ['strength', 'strong', 'best at', 'superpower', 'advantage'],
            answers: [
                'Pranat\'s biggest strengths are his full-stack versatility, problem-solving mindset, and ability to learn new technologies quickly. He thrives under pressure — hackathons prove that! 💪',
                'His top strengths: adaptability across the full stack, a disciplined work ethic shaped by athletics, and a genuine passion for building impactful solutions.',
                'What sets Pranat apart is his blend of technical depth and personal discipline. He approaches coding challenges with the same determination he brings to running half-marathons.',
            ]
        },
        {
            keywords: ['weak', 'improve', 'challenge', 'struggle', 'difficult'],
            answers: [
                'Pranat believes in continuous growth. He\'s always pushing to deepen his expertise in cloud architecture and system design while staying current with the rapidly evolving tech landscape.',
                'Like any great engineer, Pranat is honest about growth areas. He\'s currently deepening his knowledge of distributed systems and advanced DevOps practices.',
            ]
        },
        {
            keywords: ['salary', 'pay', 'rate', 'charge', 'cost', 'price', 'budget'],
            answers: [
                'For rates and project pricing, Pranat prefers to discuss directly based on scope and requirements. Reach out via the Contact section and he\'ll be happy to talk! 💼',
                'Compensation discussions are best had directly! Drop Pranat a message through the Contact section to discuss your project and budget.',
            ]
        },
        {
            keywords: ['remote', 'onsite', 'on-site', 'office', 'hybrid', 'wfh', 'work from home'],
            answers: [
                'Pranat is flexible with work arrangements — remote, hybrid, or on-site. He\'s experienced working with distributed teams across different time zones. 🌍',
                'Whether it\'s remote, hybrid, or in-office — Pranat adapts well! He\'s based in India and has experience collaborating with global teams.',
            ]
        },
        {
            keywords: ['team', 'collaborate', 'together', 'group', 'teamwork', 'leadership', 'lead'],
            answers: [
                'Pranat is both a strong team player and a capable leader. As a hackathon competitor and Science Club member, he thrives in collaborative environments and enjoys mentoring peers. 🤝',
                'He loves working in teams! His hackathon experience proves he can collaborate under pressure, ideate quickly, and deliver results with diverse groups.',
            ]
        },
        {
            keywords: ['design', 'figma', 'ux', 'ui design', 'wireframe', 'prototype', 'css', 'styling'],
            answers: [
                'Pranat has a strong eye for design and is proficient with modern CSS, responsive layouts, and creating polished user interfaces. He builds UIs that are both beautiful and functional. 🎨',
                'While primarily an engineer, Pranat has solid UI/UX sensibilities. He crafts clean, responsive designs with modern CSS — this portfolio is a great example!',
            ]
        },
        {
            keywords: ['database', 'sql', 'mongo', 'postgresql', 'supabase', 'firebase', 'data', 'storage'],
            answers: [
                'Pranat works with various databases including SQL databases, Supabase, and cloud storage solutions. He designs efficient schemas and writes optimized queries. 🗃️',
                'On the data side, Pranat is experienced with relational databases, Supabase, and cloud-based storage. He understands data modeling and query optimization.',
            ]
        },
        {
            keywords: ['test', 'testing', 'unit test', 'jest', 'cypress', 'quality', 'qa', 'bug'],
            answers: [
                'Pranat values code quality and writes tests to ensure reliability. He\'s familiar with testing frameworks and believes in catching bugs before they reach production. ✅',
                'Quality matters! Pranat follows testing best practices, writes unit and integration tests, and believes in continuous integration to maintain code stability.',
            ]
        },
        {
            keywords: ['deploy', 'hosting', 'vercel', 'aws', 'cloud', 'ci/cd', 'devops', 'docker', 'container'],
            answers: [
                'Pranat deploys projects using Vercel, AWS, and GCP. He\'s skilled with Docker containerization, CI/CD pipelines, and modern DevOps workflows for smooth deployments. 🚀',
                'From Docker to Vercel to AWS — Pranat handles the full deployment pipeline. He sets up CI/CD workflows so code goes from commit to production seamlessly.',
            ]
        },
        {
            keywords: ['ai', 'machine learning', 'ml', 'artificial intelligence', 'deep learning', 'gpt', 'model'],
            answers: [
                'Pranat completed Google\'s intensive AI training program and understands foundational AI/ML concepts. He knows how to integrate AI services into business applications and stays current with the latest developments. 🤖',
                'With his Google AI Program certification, Pranat understands how to leverage AI in real-world applications. He\'s passionate about the intersection of AI and software engineering.',
            ]
        },
        {
            keywords: ['motivation', 'inspire', 'driven', 'why', 'purpose', 'goal'],
            answers: [
                'Pranat is driven by the belief that technology can solve real problems. His goal is to create impactful software while continuously growing as both an engineer and a person. 🎯',
                'What motivates Pranat? The challenge of turning ideas into reality. Whether it\'s a hackathon project or a personal fitness goal, he\'s fueled by the pursuit of excellence.',
                'Pranat\'s purpose: build meaningful software, keep learning, and inspire others through his journey of mastering both technology and personal growth.',
            ]
        },
        {
            keywords: ['favorite', 'prefer', 'like most', 'best', 'love'],
            answers: [
                'Pranat enjoys working across the full stack, but he especially loves building interactive frontends with React and Angular. Seeing users interact with his creations is the best reward! ❤️',
                'He loves the problem-solving aspect of coding — particularly building complex features that feel simple and intuitive to end users.',
            ]
        },
        {
            keywords: ['how old', 'age', 'young', 'birthday', 'born'],
            answers: [
                'Pranat is a young, ambitious engineer early in his career with big goals ahead. He lets his work speak louder than numbers! 😊',
                'Age is just a number! What matters is Pranat\'s portfolio of real projects, certifications, and achievements. Check them out below!',
            ]
        },
        {
            keywords: ['fun fact', 'interesting', 'surprise', 'random', 'trivia', 'something cool'],
            answers: [
                'Fun fact: Pranat can solve a Rubik\'s Cube AND built a computer vision app that does it automatically! He also ran a half-marathon (21.1 km) and snowboarded down Austrian glaciers. 🤯',
                'Here\'s a cool one: Pranat combined his love for puzzles and coding to create a Rubik\'s Cube solver that uses a camera to scan and solve the cube in real-time!',
                'Did you know? Pranat conquered a freeride snowboard descent from one of the highest glaciers in Austria AND mastered weighted handstand push-ups. An engineer with serious athletic skills! 🏂💪',
            ]
        },
        {
            keywords: ['website', 'portfolio', 'site', 'this', 'page', 'built with', 'made with'],
            answers: [
                'This portfolio is built with Angular 21, TypeScript, and pure CSS — featuring a dark/light theme toggle, glassmorphism design, and this very chat widget you\'re using! ✨',
                'You\'re looking at it! This site was built by Pranat using Angular with a custom design system, gradient animations, responsive layout, and an offline AI chat assistant.',
            ]
        },
        {
            keywords: ['typescript', 'javascript', 'js', 'ts'],
            answers: [
                'TypeScript is one of Pranat\'s strongest languages (90% proficiency). He uses it extensively with Angular and React projects for type-safe, maintainable code. JavaScript is at 92%!',
                'Pranat is highly proficient in both TypeScript and JavaScript. He prefers TypeScript for production apps due to its type safety and better developer experience.',
            ]
        },
        {
            keywords: ['git', 'version control', 'github', 'branch', 'commit', 'pull request'],
            answers: [
                'Pranat is highly skilled with Git & GitHub (92% proficiency). He follows best practices with branching strategies, clean commits, and well-documented pull requests. Check out his GitHub! 🐙',
            ]
        },
        {
            keywords: ['freelance', 'contract', 'gig', 'part-time', 'side project', 'startup'],
            answers: [
                'Pranat is open to freelance work, contract roles, and startup collaborations! If you have an interesting project, reach out through the Contact section below. 🚀',
                'Got a project idea? Pranat takes on freelance and contract work! He loves working with startups and bringing ideas to life. Head to the Contact section to connect.',
            ]
        },
        {
            keywords: ['help', 'what can you', 'what do you', 'how do you', 'can you'],
            answers: [
                'I can tell you about Pranat\'s skills, projects, achievements, education, experience, philosophy, and how to get in touch. Try asking something like "What are his skills?" or "Tell me about his projects!" 💡',
                'I know all about Pranat! Ask me about his tech stack, projects he\'s built, achievements, where he\'s based, his philosophy, or how to contact him. Fire away! 😊',
            ]
        },
    ];

    private readonly fallbacks = [
        'That\'s an interesting question! While I don\'t have specific info on that, feel free to explore the sections below or reach out directly via the Contact section.',
        'Great question! I might not have the exact answer, but you can find more details about Pranat\'s work in the Projects, Skills, and Achievements sections below.',
        'Hmm, I\'m not sure about that one. Try asking about Pranat\'s skills, projects, achievements, or how to get in touch — I know a lot about those! 😊',
        'I don\'t have that info handy, but Pranat would love to answer directly! Head to the Contact section to send him a message.',
    ];

    onInput(event: Event) {
        this.inputValue.set((event.target as HTMLInputElement).value);
    }

    askSuggestion(text: string) {
        this.inputValue.set(text);
        const fakeEvent = new Event('submit');
        fakeEvent.preventDefault = () => { };
        this.sendMessage(fakeEvent);
    }

    sendMessage(event: Event) {
        event.preventDefault();
        const text = this.inputValue().trim();
        if (!text || this.isTyping()) return;

        this.messages.update(msgs => [...msgs, { role: 'user', content: text }]);
        this.inputValue.set('');
        this.isTyping.set(true);

        // Simulate typing delay for natural feel
        const delay = 400 + Math.random() * 600;
        setTimeout(() => {
            const response = this.getResponse(text);
            this.messages.update(msgs => [...msgs, { role: 'assistant', content: response }]);
            this.isTyping.set(false);

            setTimeout(() => {
                const el = document.getElementById('chatMessages');
                if (el) el.scrollTop = el.scrollHeight;
            }, 50);
        }, delay);
    }

    private getResponse(input: string): string {
        const lower = ' ' + input.toLowerCase().replace(/[?!.,]/g, '') + ' ';

        // Find best matching topic (weighted by keyword length + match count)
        let bestMatch: { keywords: string[]; answers: string[] } | null = null;
        let bestScore = 0;

        for (const topic of this.responses) {
            let score = 0;
            for (const kw of topic.keywords) {
                let matched = false;
                if (kw.includes(' ')) {
                    // Multi-word keyword: use substring match
                    matched = lower.includes(kw);
                } else if (kw.length <= 3) {
                    // Short keywords (hi, ai, ux, js, ts, etc.): strict word boundary both sides
                    const regex = new RegExp(`\\b${kw}\\b`, 'i');
                    matched = regex.test(input);
                } else {
                    // Longer keywords: match at word start so plurals work (skill→skills)
                    const regex = new RegExp(`\\b${kw}`, 'i');
                    matched = regex.test(input);
                }
                if (matched) {
                    // Longer keywords are more specific, give them more weight
                    score += kw.length;
                }
            }
            if (score > bestScore) {
                bestScore = score;
                bestMatch = topic;
            }
        }

        if (bestMatch && bestScore > 0) {
            return bestMatch.answers[Math.floor(Math.random() * bestMatch.answers.length)];
        }

        return this.fallbacks[Math.floor(Math.random() * this.fallbacks.length)];
    }
}
