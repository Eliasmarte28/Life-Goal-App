# 🎯 Life Goal App

A personal life goals tracker to help you set, measure, and achieve your dreams — built with React + TypeScript.

## Features

- ✅ **Create & manage goals** – Add goals with title, description, category, priority, deadline, and progress
- 🗂️ **7 categories** – Health, Career, Finance, Education, Relationships, Personal Growth, Other
- 🔥 **Priority levels** – High, Medium, Low (with colour-coded cards)
- 📊 **Progress tracking** – Interactive slider per card; status updates automatically
- 🔍 **Search & filter** – Search by text, filter by category / priority / status
- ↕️ **Sorting** – Sort by date added, deadline, priority, progress or title
- 📈 **Stats dashboard** – See totals, completed, in-progress, average progress and overdue count
- 💾 **Persistent storage** – All data saved in `localStorage` (no account needed)
- 🌙 **Dark mode** – Respects system preference automatically
- 📱 **Responsive** – Works on mobile and desktop

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (comes with Node)

### Install & run locally

```bash
git clone https://github.com/Eliasmarte28/Life-Goal-App.git
cd Life-Goal-App
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build        # outputs to dist/
npm run preview      # preview the production build locally
```

## Deployment

The `dist/` folder after `npm run build` can be deployed to any static hosting service:

| Platform | Command |
|----------|---------|
| **Netlify** | Drag-and-drop `dist/` or use `netlify deploy` |
| **Vercel** | `vercel --prod` |
| **GitHub Pages** | Push `dist/` to `gh-pages` branch |
| **Any CDN** | Upload `dist/` contents |

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) – build tool & dev server
- `localStorage` – zero-backend personal data persistence

## Roadmap

- [ ] Export/import goals as JSON
- [ ] Milestones per goal
- [ ] Reminder notifications
- [ ] Backend + authentication for multi-device sync
