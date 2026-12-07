# Super Sales 🛍️

**A landing page for field sales software, built for speed and accessibility.**

🔗 **Live:** [super-sales-pi.vercel.app](https://super-sales-pi.vercel.app)

![Super Sales landing page](docs/screenshot.jpg)

## About

A responsive, single-page marketing site for Supersales, a field sales app. I used it to practise what makes a page feel fast: a quick first load, a layout that holds still while it loads, and accessible markup.

## Features

- Responsive layout from phone to desktop, with a scrolling logo banner on small screens
- CSS entrance animations and animated SVG stars
- Responsive WebP hero image, preloaded so it shows up early
- Self-hosted fonts, lazy-loaded logos and long-lived caching for static files
- Mobile menu that works with touch and keyboard, including Escape to close
- Semantic landmarks, alt text and label colours that meet WCAG AA contrast for large text

## Lighthouse

| Mobile | Before | After |
| --- | --- | --- |
| Performance | 72 | **98** |
| Accessibility | 92 | **100** |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| Largest Contentful Paint | 11.2 s | **1.9 s** |

Median of three runs on local production builds, December 2026, with Lighthouse's DevTools throttling (slow 4G). Scores on the live site will vary.

What made the difference: resized WebP images, a preloaded hero image, self-hosted fonts, and company logos moved out of the JavaScript bundle.

## Tech stack

| Part | Tech |
| --- | --- |
| UI | React 18, TypeScript |
| Styling | Tailwind CSS 3, PostCSS, Autoprefixer |
| Testing | React Testing Library, Jest |
| Hosting | Vercel |

## Run it locally

```bash
git clone https://github.com/dyahnrchls/super-sales.git
cd super-sales
npm install
npm start        # http://localhost:3000
```

Other scripts: `npm test` runs the tests, `npm run build` makes a production build.

## Author

**Dyah Noorcholisa** · Full-stack engineer, frontend first
[LinkedIn](https://linkedin.com/in/dyahnrchls) · [GitHub](https://github.com/dyahnrchls)

---

Bootstrapped with [Create React App](https://github.com/facebook/create-react-app).
