# Korlie Website - Frontend Only

A modern, clean frontend-only website built with React, TypeScript, and TailwindCSS.

## 🚀 Tech Stack

- **React 19.2.0** - UI library
- **TypeScript 5.6.3** - Type safety
- **Vite 7.1.9** - Build tool and dev server
- **TailwindCSS 4.1.14** - Utility-first CSS framework
- **Wouter 3.3.5** - Lightweight routing
- **Framer Motion 12.23.24** - Animations
- **Radix UI** - Accessible component primitives
- **React Query** - Data fetching and caching (for future API integration)
- **React Hook Form + Zod** - Form handling and validation

## 📁 Project Structure

```
KorlieLionClear/
├── client/                # Frontend source code
│   ├── index.html        # Entry HTML file
│   ├── public/           # Static assets
│   └── src/
│       ├── App.tsx       # Main app component
│       ├── main.tsx      # Entry point
│       ├── index.css     # Global styles
│       ├── components/   # UI components
│       ├── pages/        # Page components
│       ├── hooks/        # Custom React hooks
│       └── lib/          # Utilities and helpers
├── attached_assets/      # Additional assets
├── package.json          # Dependencies
├── vite.config.ts        # Vite configuration
├── tsconfig.json         # TypeScript configuration
└── postcss.config.js     # PostCSS configuration
```

## 🛠 Installation

### Prerequisites

- **Node.js** v20.x or higher
- **npm** v10.x or higher

### Steps

1. **Clone the repository** (if applicable)
   ```bash
   git clone <repository-url>
   cd KorlieLionClear
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## 🏃‍♂️ Running the Project

### Development Mode

Start the development server with hot reload:

```bash
npm run dev
```

The website will be available at `http://localhost:5000`

### Build for Production

Create an optimized production build:

```bash
npm run build
```

The output will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Type Checking

Run TypeScript type checking:

```bash
npm run check
```

## 🌐 Available Pages

The website includes the following routes:

- `/` - Home page
- `/about` - About page
- `/services` - Services overview
- `/services/:slug` - Individual service details
- `/team` - Team page
- `/careers` - Careers page
- `/contact` - Contact page
- `/legal` - Legal information
- `*` - 404 Not Found page

## 🎨 Styling

This project uses:

- **TailwindCSS v4** for utility-first styling
- **CSS Variables** for theming
- **Framer Motion** for smooth animations
- Custom components built with Radix UI primitives

## 🔧 Configuration

### Vite Config

The Vite configuration includes:

- Path aliases: `@/` points to `client/src/`
- Development server on port 5000
- Optimized build settings

### TypeScript

Strict mode enabled with ESNext features and DOM types.

## 📦 Key Dependencies

### UI & Styling
- `react` & `react-dom` - Core React libraries
- `tailwindcss` - Utility-first CSS
- `framer-motion` - Animation library
- `lucide-react` - Icon library

### Components
- Multiple `@radix-ui/*` packages for accessible components
- `cmdk` - Command menu
- `sonner` - Toast notifications

### Forms & Validation
- `react-hook-form` - Form management
- `zod` - Schema validation
- `@hookform/resolvers` - Form validation integration

### Routing & State
- `wouter` - Lightweight routing
- `@tanstack/react-query` - Server state management

## 🧹 What Was Removed (Backend Cleanup)

The following backend-related items were removed to create a pure frontend project:

### Folders Removed:
- `/server` - Express server code
- `/shared` - Shared schemas and types (backend)
- `/script` - Build scripts
- `/.local` - Local Replit files
- `/.replit` - Replit configuration

### Files Removed:
- `drizzle.config.ts` - Database configuration
- `vite-plugin-meta-images.ts` - Custom Replit plugin
- `.replit` - Replit environment settings

### Dependencies Removed:
- Express & middleware (express, express-session, etc.)
- Database (drizzle-orm, drizzle-kit, @neondatabase/serverless)
- Authentication (passport, passport-local)
- Backend types (@types/express, @types/passport, etc.)
- Replit plugins (@replit/vite-plugin-*)
- WebSocket server (ws)
- Session stores (connect-pg-simple, memorystore)

### Configuration Updated:
- `package.json` - Removed backend scripts and dependencies
- `vite.config.ts` - Removed Replit plugins and backend references
- `tsconfig.json` - Removed server and shared directory references
- `.gitignore` - Removed server/public reference

## 📝 Notes

- This is now a **frontend-only** project with no backend dependencies
- All API calls have been removed from the query client
- If you need to add backend integration in the future, you can use the React Query setup to fetch from external APIs
- The project is ready to be deployed to static hosting services (Vercel, Netlify, GitHub Pages, etc.)

## 🚀 Deployment

Since this is a static frontend application, you can deploy it to:

- **Vercel**: `npm install -g vercel && vercel`
- **Netlify**: Drag and drop the `dist/` folder
- **GitHub Pages**: Push the `dist/` folder to a gh-pages branch
- **Any static hosting service**

## 📄 License

MIT

---

**Built with ❤️ by Korlie Technologies**
