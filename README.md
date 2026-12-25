# Sudhakar Bhaskar — Portfolio

Personal portfolio website for **Sudhakar Bhaskar** (Software Engineer & Backend Developer), built with Next.js (App Router), React, and Tailwind CSS.

## Features

- **Hero & Achievements**: Animated introduction and key metrics (`HeroSection`, `AchievementsSection`).
- **Skills & DevOps Showcase**: Interactive skills ticker and DevOps tooling/workflow showcase (`SkillsTicker`, `DevOpsShowcase`).
- **About & Projects**: Background overview and filterable project gallery (`AboutSection`, `ProjectsSection`).
- **Contact Form**: Email delivery powered by [Resend](https://resend.com/) via `/api/send` (`EmailSection`).

## Tech Stack

- **Framework**: Next.js 13 (App Router) & React 18
- **Styling**: Tailwind CSS
- **Animations & UI**: Framer Motion, Heroicons, `react-type-animation`, `react-animated-numbers`
- **Email API**: Resend

## Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/SudhakarBhaskar656/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Create a `.env` file in the root directory and add your Resend API key (required for `/api/send`):
   ```env
   RESEND_API_KEY=your_resend_api_key
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Create production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint

## License

This project is licensed under the [MIT License](LICENSE).
