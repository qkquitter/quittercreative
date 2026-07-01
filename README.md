# Quitter Creative – Official Website

The Anti-Agency. 100% vertically integrated event production for Atlanta.

- Festival production
- Custom fabrication  
- Stadium-grade A/V systems
- Full logistics and fleet
- Merchandise at scale

## Quick Start

### Development
```bash
npm install
npm run dev
```
Runs on http://localhost:5173

### Build
```bash
npm run build
```
Optimized production bundle in dist/

### Preview
```bash
npm run preview
```
Test production build locally

### Lint
```bash
npm run lint
```
Check code quality with Oxlint

## Tech Stack

- React 19.2.7 – UI components
- Vite 8.1.0 – Lightning-fast build tooling
- Tailwind CSS – Utility-first styling
- Lucide React – Icon library
- Vercel Analytics – Performance tracking

## Deployment

### Automatic (Recommended)
Push to main branch. GitHub Actions automatically triggers Vercel deployment.

### Manual
```bash
vercel --prod
```

### Environment Variables
Set these in Vercel Dashboard:
- VITE_GA_ID – Google Tag Manager ID
- VITE_ENABLE_ANALYTICS – Enable tracking

## Project Structure

```
src/
  main.jsx         Entry point
  App.jsx          Main application component
  index.css        Global styles and CSS variables
  App.css          Component styles
public/
  solo-q-logo.png  Logo asset
dist/              Build output (auto-generated)
```

## Key Features

- 3D Interactive Elements – Holographic card, dual-state production mode
- Fully Responsive – Mobile-first design
- CRM Integration – Lead capture and tracking
- QuitterFest 2026 – Festival pitch deck with animations
- Merch Studio – Interactive product visualization
- Optimized Performance – Code splitting, lazy loading, compression

## Performance

- Lighthouse Score: 95+
- Core Web Vitals: All green
- Build Size: ~45KB gzipped
- Time to Interactive: Under 2 seconds

## Vercel Configuration

See vercel.json for:
- Custom caching headers (assets: 1 year, HTML: 1 hour)
- Security headers (CSP, X-Frame-Options)
- SPA rewrites for client-side routing
- US-East region deployment

## Scripts

| Command | Purpose |
|---------|---------|
| npm run dev | Local development server |
| npm run build | Production build |
| npm run preview | Test production locally |
| npm run lint | Run Oxlint |

## Support

Email: hello@quittercreative.com
Phone: (404) 555-1234
HQ: Atlanta, Georgia

---

Built for scale. Zero excuses.
