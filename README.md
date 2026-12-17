# Professional Next.js Portfolio & Blog

![Banner](./public/readme-banner.png)

A high-performance, aesthetically pleasing developer portfolio and blog built with the latest web technologies. I am an **ML Engineer** by profession, currently pursuing an **MSc in Natural Language Processing** in Trier, Germany. This project showcases the intersection of modern web development and robust backend systems.

## 🚀 Key Features

- **Rich Text Editor**: Powered by [Tiptap](https://tiptap.dev/), featuring custom extensions for resizable images, code blocks with syntax highlighting, and link normalization.
- **Modern Tech Stack**: Built with Next.js 16 (App Router), React 19, and Tailwind CSS 4 for a future-proof development experience.
- **Robust Backend**: Powered by Django 5.2, utilizing Redis for caching and PostgreSQL for reliable data storage.
- **Dynamic Theming**: Smooth dark/light mode transition with a custom `ThemeProvider`.
- **Witty Error Messaging**: Unique 401 Unauthorized handling with a collection of witty, random messages to delight (or mock) the user.
- **Responsive Design**: Fully optimized for all screen sizes, from mobile to desktop.
- **API Integration**: Robust data fetching and management using Axios with global interceptors for error handling.

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Editor**: [Tiptap](https://tiptap.dev/)
- **Language**: TypeScript

### Backend
- **Framework**: [Django 5.2](https://www.djangoproject.com/)
- **Database**: [PostgreSQL](https://www.postgresql.org/)
- **Caching**: [Redis](https://redis.io/)

### Tools & Deployment
- **State/Data**: Axios, React Hot Toast
- **Deployment**: Cloudflare Workers with static assets

## 📂 Project Structure

- `app/`: Next.js App Router directory.
  - `components/`: Reusable UI components (Editor, Home, Theme, etc.).
  - `services/`: API service layers for blogs and tags.
  - `constants/`: Global constants and utility functions.
  - `lib/`: Core libraries and shared configurations (API client).
- `public/`: Static assets like icons and images.

## 🏁 Getting Started

### Prerequisites

- Node.js (Latest LTS)
- Yarn / NPM / PNPM

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd next-portfolio
   ```

2. Install dependencies:
   ```bash
   yarn install
   ```

3. Configure environment variables:
   Create a `.env.local` file in the root directory and add:
   ```env
   NEXT_PUBLIC_API_BASE_URL=your_api_endpoint
   ```

4. Run the development server:
   ```bash
   yarn dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📝 Blog Management

The project includes a robust administrative interface for creating and managing blog posts.
- **Draft Support**: Toggle between draft and published states.
- **Media Management**: Resizable and alignable images within the editor.
- **Tagging System**: Categorize posts for better discoverability.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## Cloudflare Workers

Connect this repository to Workers Builds from the repository root. The Worker name in `wrangler.worker.jsonc` is `next-portfolio`. Use the branch containing these changes (currently `dev`).

- Build command `yarn build`
- Deploy command `npx wrangler deploy --config wrangler.worker.jsonc`
- Preview command if enabled `npx wrangler versions upload --config wrangler.worker.jsonc`
- Build variables `YARN_VERSION=1.22.22` and `NODE_VERSION=24`

Run `yarn start` after building to preview the Worker locally. The separate `wrangler.jsonc` and `yarn start:pages` remain available for Pages. Preview hosts under `abdullah34alrafi.workers.dev` send a noindex header.

Set `NEXT_PUBLIC_API_BASE_URL` to the Django API root ending in `/api/v1`. The editor uses it directly. Optionally set `BLOG_API_BASE_URL` for a different build-time API. Set `NEXT_PUBLIC_CF_BEACON_TOKEN` only for manual Web Analytics installation in production. Keep the editor token in the browser.

The build reads one published snapshot, including article HTML. Invalid data, drafts or API failures stop the build. An empty list deliberately removes all public articles. Legacy UUID and slug URLs resolve through a Worker fallback against `/post-paths.json`. In Workers Settings → Builds → Deploy Hooks, create a deploy hook targeting the production branch and store the URL only on Django as `CF_BLOG_DEPLOY_HOOK`. Verify publish and unpublish, RSS, category pages and old redirects on staging.

Run `node scripts/check-worker.mjs http://localhost:8787` with Wrangler running to check direct links and browser navigation. Keep `assets_navigation_has_no_effect` so old article links reach the redirect handler before the static 404.
