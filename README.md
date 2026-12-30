<div align="center">

  <img src="docs/banner.svg" alt="Vishal O — Full-Stack Developer Portfolio" width="100%" />

  <br /><br />

  <a href="https://github.com/vishal37654/MyPortfolio37654">
    <img src="https://img.shields.io/badge/React-19.3-090B0E?style=for-the-badge&logo=react&logoColor=10B981" alt="React 19" />
  </a>
  <a href="https://www.typescriptlang.org/">
    <img src="https://img.shields.io/badge/TypeScript-7.0-090B0E?style=for-the-badge&logo=typescript&logoColor=38BDF8" alt="TypeScript 7" />
  </a>
  <a href="https://vite.dev/">
    <img src="https://img.shields.io/badge/Vite-8.4-090B0E?style=for-the-badge&logo=vite&logoColor=6EE7B7" alt="Vite 8" />
  </a>
  <a href="https://tailwindcss.com/">
    <img src="https://img.shields.io/badge/Tailwind_CSS-4.3-090B0E?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS 4" />
  </a>
  <a href="https://threejs.org/">
    <img src="https://img.shields.io/badge/Three.js-0.188-090B0E?style=for-the-badge&logo=threedotjs&logoColor=FFFFFF" alt="Three.js" />
  </a>
  <a href="https://motion.dev/">
    <img src="https://img.shields.io/badge/Motion-15.0-090B0E?style=for-the-badge&logo=framer&logoColor=10B981" alt="Motion" />
  </a>

  <br />

  <a href="https://github.com/vishal37654/MyPortfolio37654/commits/master">
    <img src="https://img.shields.io/github/last-commit/vishal37654/MyPortfolio37654?style=flat-square&color=10B981&labelColor=0D141C" alt="Last Commit" />
  </a>
  <a href="https://github.com/vishal37654/MyPortfolio37654">
    <img src="https://img.shields.io/github/repo-size/vishal37654/MyPortfolio37654?style=flat-square&color=38BDF8&labelColor=0D141C" alt="Repo Size" />
  </a>
  <a href="https://www.linkedin.com/in/vishal-omprakash-/">
    <img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&logo=linkedin&logoColor=white&labelColor=0D141C" alt="LinkedIn" />
  </a>
  <a href="mailto:vishalprakash9372@gmail.com">
    <img src="https://img.shields.io/badge/Email-Contact-10B981?style=flat-square&logo=gmail&logoColor=white&labelColor=0D141C" alt="Email" />
  </a>

  <br /><br />

  <p align="center">
    A modern, interactive <strong>Full-Stack Developer portfolio</strong> for <strong>Vishal O</strong> (Chennai, India) — showcasing production systems built across <code>React.js</code>, <code>Java Spring Boot</code>, <code>.NET (C#)</code>, and <code>SQL Server</code>, wrapped in an obsidian-emerald UI with live 3D scenes.
  </p>

  <p align="center">
    <a href="#-features">Features</a> &nbsp;·&nbsp;
    <a href="#-featured-systems">Featured Systems</a> &nbsp;·&nbsp;
    <a href="#-tech-stack">Tech Stack</a> &nbsp;·&nbsp;
    <a href="#-brand-emblem--assets">Emblem</a> &nbsp;·&nbsp;
    <a href="#-project-structure">Structure</a> &nbsp;·&nbsp;
    <a href="#-getting-started">Getting Started</a> &nbsp;·&nbsp;
    <a href="#-contact">Contact</a>
  </p>

</div>

<p align="center">
  <img src="docs/divider.svg" alt="" width="100%" />
</p>

## ✨ Features

| Feature | Description |
| :--- | :--- |
| **Interactive 3D Developer Core** | Custom Three.js / React Three Fiber centerpiece (`DeveloperCoreScene`) with rotating octahedron/icosahedron geometry, layered orbital rings (`Frontend`, `Backend`, `Database`), and layer focus controls. |
| **3D Tech Stack Constellation** | Interactive orbitable node graph (`TechStack3D`) that dynamically highlights technologies when filtering by category (`All`, `Frontend`, `Backend`, `Databases`, `Tools & Workflow`). |
| **Dual Theme System** | Crisp **Obsidian Dark** default and clean **Light** theme powered by CSS custom properties and `ThemeContext`, persisted via `localStorage`. |
| **Kinetic Motion & Accessibility** | Scroll-linked progress bar, hero parallax transforms, staggered reveals, and custom `TextScramble` headers wrapped in `<MotionConfig reducedMotion="user">`. |
| **Case-Study Project Cards** | Interactive tab switcher inside each featured project toggling between **Key Deliverables** and **System Architecture**, paired with quick ownership and engine metrics. |
| **One-Click Resume & Contact** | Direct PDF resume download, copy-to-clipboard email/phone buttons with toast feedback, social links (LinkedIn, GitHub, WhatsApp), and a validated mailto inquiry form. |
| **Fault-Tolerant 3D Canvas** | Dedicated `CanvasErrorBoundary` keeps the portfolio usable on devices or browsers where WebGL is unavailable. |

<p align="center">
  <img src="docs/divider.svg" alt="" width="100%" />
</p>

## 🚀 Featured Systems

Portfolio data lives in [`src/data/resume.ts`](src/data/resume.ts) and highlights two end-to-end production platforms delivered as **Sole Full-Stack Developer**:

| System | Role | Core Stack | Highlights |
| :--- | :--- | :--- | :--- |
| **Vendor Portal Management** | Sole Full-Stack Developer | `React.js` · `.NET (C#)` · `MS SQL Server` · `Material UI` · `REST APIs` | End-to-end vendor onboarding, product cataloguing, purchase order lifecycle, auth, multi-table SQL joins, filtering & search. |
| **F&B Management System** | Sole Full-Stack Developer | `React.js` · `Java Spring Boot` · `MySQL` · `REST APIs` | POS, inventory, billing with tax & multi-payment-mode support, customer records, sales reports, RBAC & real-time stock deduction. |

<p align="center">
  <img src="docs/divider.svg" alt="" width="100%" />
</p>

## 🛠 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Core Framework** | React `19.3`, TypeScript `7.0`, Vite `8.4` |
| **Styling & Design** | Tailwind CSS `4.3` (`@tailwindcss/vite`), CSS Variables (Dark/Light tokens) |
| **Typography** | Self-hosted [`@fontsource/space-grotesk`](https://fontsource.org/) & [`@fontsource/jetbrains-mono`](https://fontsource.org/) |
| **3D Graphics** | Three.js `0.188`, `@react-three/fiber` `9.8`, `@react-three/drei` `10.7` |
| **Animation & Icons** | Motion `15.0`, `@phosphor-icons/react`, `react-icons` |
| **Linting & Quality** | Oxlint `1.97` |

<p align="center">
  <img src="docs/divider.svg" alt="" width="100%" />
</p>

## 🎨 Brand Emblem & Assets

<table>
  <tr>
    <td align="center" width="220">
      <img src="docs/emblem.svg" alt="Vishal O Orbital Emblem" width="170" />
    </td>
    <td>
      <h3><code>&lt; VO &gt;</code> Orbital Core Emblem</h3>
      <p>
        Designed specifically for <strong>vishal.dev</strong> using the site's obsidian (<code>#090B0E</code>), emerald (<code>#10B981</code>), and sky (<code>#38BDF8</code>) palette. The monogram is constructed from pure vector geometry for crisp, font-independent rendering across browsers and GitHub.
      </p>
      <ul>
        <li><code>docs/emblem.svg</code> — High-detail showcase emblem with orbital rings &amp; HUD ticks</li>
        <li><code>docs/banner.svg</code> — README header banner with architectural grid &amp; constellation motif</li>
        <li><code>docs/divider.svg</code> — Minimal gradient section rule</li>
        <li><code>public/favicon.svg</code> — Streamlined browser icon synchronized with the emblem</li>
      </ul>
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/divider.svg" alt="" width="100%" />
</p>

## 📂 Project Structure

```text
MyPortfolio37654/
├── docs/
│   ├── banner.svg                 # README header banner
│   ├── divider.svg                # README gradient section divider
│   └── emblem.svg                 # High-detail <VO> brand emblem
├── public/
│   ├── favicon.svg                # Vector site icon matching emblem
│   ├── icons.svg                  # SVG icon sprite
│   └── vishal-resume.pdf          # Downloadable resume PDF
├── src/
│   ├── components/
│   │   ├── three/
│   │   │   ├── CanvasErrorBoundary.tsx
│   │   │   ├── DeveloperCoreScene.tsx
│   │   │   └── TechStack3D.tsx
│   │   ├── ContactSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ScrollProgressBar.tsx
│   │   ├── SkillsSection.tsx
│   │   └── TextScramble.tsx
│   ├── context/
│   │   └── ThemeContext.tsx       # Dark/light theme state + persistence
│   ├── data/
│   │   └── resume.ts              # Centralized portfolio content
│   ├── App.tsx
│   ├── index.css                  # Tailwind v4 + font imports + tokens
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

<p align="center">
  <img src="docs/divider.svg" alt="" width="100%" />
</p>

## ⚡ Getting Started

### Prerequisites

- **Node.js** `20+` (recommended)
- **npm** `10+`

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/vishal37654/MyPortfolio37654.git
cd MyPortfolio37654

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start local development server with HMR |
| `npm run build` | Type-check (`tsc -b`) and build production bundle (`vite build`) |
| `npm run lint` | Run Oxlint across the codebase |
| `npm run preview` | Preview the built production bundle locally |

### Customization

- **Profile, Experience, Projects & Skills:** Edit [`src/data/resume.ts`](src/data/resume.ts)
- **Colors, Fonts & Theme Tokens:** Update [`src/index.css`](src/index.css)
- **Resume PDF:** Replace [`public/vishal-resume.pdf`](public/vishal-resume.pdf)
- **Site Icon & Title:** Update [`public/favicon.svg`](public/favicon.svg) and [`index.html`](index.html)

<p align="center">
  <img src="docs/divider.svg" alt="" width="100%" />
</p>

## 📬 Contact

<div align="center">

  <a href="https://github.com/vishal37654/MyPortfolio37654">
    <img src="docs/emblem.svg" alt="Vishal O Emblem" width="56" />
  </a>

  <h3>Vishal O — Trainee Software Engineer @ Aadasteck</h3>
  <p>Building scalable full-stack systems across <strong>React.js</strong>, <strong>Spring Boot</strong>, <strong>.NET (C#)</strong> &amp; <strong>SQL Server</strong>.</p>

  <a href="https://www.linkedin.com/in/vishal-omprakash-/">
    <img src="https://img.shields.io/badge/LinkedIn-Vishal_O-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="https://github.com/vishal37654">
    <img src="https://img.shields.io/badge/GitHub-vishal37654-11151B?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="mailto:vishalprakash9372@gmail.com">
    <img src="https://img.shields.io/badge/Email-vishalprakash9372%40gmail.com-10B981?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" />
  </a>

  <br /><br />

  <sub>Crafted with React 19, TypeScript, Tailwind CSS v4, Three.js &amp; Motion · Chennai, India</sub>

</div>
