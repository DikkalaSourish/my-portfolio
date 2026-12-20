# Sourish D. — Personal Portfolio

Personal portfolio website for **Dikkala Sourish**, a B.Tech CSE (AI & ML) student and aspiring AI Engineer / Generative AI Developer based in Srikakulam, Andhra Pradesh, India.

### Live Portfolio
**[https://sourish-portfolio-one.vercel.app](https://sourish-portfolio-one.vercel.app)**

---

## Overview

This portfolio showcases my background, technical skills, internship experience, education, featured AI & full-stack projects, certifications, and ways to get in touch. It features a modern dark emerald UI with smooth Framer Motion animations, a custom page loader, responsive layouts across desktop and mobile, and one-click resume access.

## Key Features

- **Smooth Page Loader (`PageLoader`)** — Animated loading screen with a spinning gradient ring, `SD` monogram, and cubic-eased progress bar before revealing the portfolio (with `prefers-reduced-motion` support).
- **Hero Section** — Dynamic role rotator, availability badge, portrait card with floating tech chips (`Python`, `GenAI`, `React`, `AWS`), social links, and direct resume download (`My_Resume.pdf`).
- **About Me** — Overview of my AI/ML journey paired with a styled `profile.ts` code card and highlight cards.
- **Technical Skills** — Categorized skill grid covering Programming Languages (`Python`, `Java`, `SQL`), Frontend (`HTML`, `CSS`), AI & Machine Learning, Backend (`Node.js`, `REST APIs`), Cloud & Database (`AWS`, `DynamoDB`, `S3`, `Supabase`, `MongoDB`), and Tools.
- **Experience & Education** — Timeline cards for internship experience and academic history.
- **Projects** — Showcase of AI and web development projects.
- **Certifications** — Displays verified certifications including:
  - AWS Certified Cloud Practitioner — Amazon Web Services
  - AWS Nano degree in Future Business Professional — Amazon Web Services
  - Microsoft Certified AI Agents Builder using Co-Pilot Associate — Microsoft
  - Programming in Java — NPTEL (IIT Madras)
  - Introduction to Large Language Models — NPTEL (IIT Delhi & IIT Bombay)
- **Contact Section** — Direct Email, GitHub, and LinkedIn links, plus a validated **Send Message** form that opens **Gmail Compose** in a new tab with the recipient, subject, and message prefilled (also supports EmailJS when configured via environment variables).
- **Accessibility & Performance** — Skip-to-content link, scroll progress bar, keyboard-friendly navigation, semantic HTML, and fast Vite production bundling.

## Tech Stack

- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite 8](https://vite.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
- **Email Integration:** Gmail Compose redirect (default) & optional [EmailJS](https://www.emailjs.com/)
- **Linting:** [oxlint](https://oxc.rs/)
- **Deployment:** [Vercel](https://vercel.com/)

## Project Structure

```text
├── public/
│   ├── My_Resume.pdf        # Resume served by Navbar & Hero buttons
│   ├── profile.jpg          # Hero portrait image
│   ├── favicon.svg
│   └── og-image.png
├── src/
│   ├── components/          # UI sections (PageLoader, Navbar, Hero, About, Skills, etc.)
│   ├── data/                # Structured content (personal, skills, certifications, projects, etc.)
│   ├── hooks/               # Custom hooks (useActiveSection, useScrolled)
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Getting Started (Local Development)

1. **Clone the repository**
   ```bash
   git clone https://github.com/DikkalaSourish/<your-repo-name>.git
   cd <your-repo-name>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview the production build**
   ```bash
   npm run preview
   ```

## Deployment

This project is deployed on **Vercel** at [https://sourish-portfolio-one.vercel.app](https://sourish-portfolio-one.vercel.app).

To deploy updates via Vercel CLI:
```bash
npx vercel --prod --yes --project sourish-portfolio
```

## Contact

- **Email:** [sourishdikkala005@gmail.com](mailto:sourishdikkala005@gmail.com)
- **GitHub:** [github.com/DikkalaSourish](https://github.com/DikkalaSourish)
- **LinkedIn:** [linkedin.com/in/sourish-dikkala-6983742a3](https://www.linkedin.com/in/sourish-dikkala-6983742a3)
- **Location:** Srikakulam, Andhra Pradesh, India

---

© 2026 Dikkala Sourish. Licensed under the ISC License.
