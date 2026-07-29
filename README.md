# The Wolf of Wall Street — Interactive Movie Experience

![The Wolf of Wall Street interactive cinematic experience](./app/opengraph-image.jpg)

An unofficial, fan-made cinematic web experience inspired by Martin Scorsese’s *The Wolf of Wall Street*. The site combines editorial storytelling, market-terminal language, real promotional film imagery, and carefully controlled motion to explore ambition, luxury, power, chaos, collapse, and consequence.

**Live site:** [wolf-of-wall-street-experience.vercel.app](https://wolf-of-wall-street-experience.vercel.app)

**Source:** [github.com/TheYeldo/wolf-of-wall-street-experience](https://github.com/TheYeldo/wolf-of-wall-street-experience)

## Highlights

- Short market-opening preloader with live percentage and fictional ticker values
- Complete English and Russian localization with `/en` and `/ru` routes, localized metadata, and a language switcher
- Browser-language detection on the root URL with English as the fallback locale
- Floating active-section navigation and accessible animated mobile menu
- Full-bleed cinematic hero featuring Leonardo DiCaprio as Jordan Belfort
- Premium editorial film introduction and accurate film ledger
- Five-stage sticky rise narrative with responsive mobile fallback
- High-energy Stratton Oakmont sales-board interface
- Animated presentation statistics with explicit fictional-data labeling
- Fictional trading terminal with an animated SVG chart, candles, watchlist, and feed
- GSAP ScrollTrigger horizontal gallery on desktop and a vertical touch layout on mobile
- Editorial character profiles for Jordan, Donnie, Naomi, Mark Hanna, and Patrick Denham
- A desaturated collapse chapter with a falling market chart
- Custom image-error treatment, scroll progress, film grain, and desktop cursor follower
- Full `prefers-reduced-motion` fallback, including removal of pinned horizontal scrolling
- File-based Open Graph artwork, custom W$ favicon, sitemap, robots metadata, and canonical metadata

## Technology

- Next.js 16.2 (App Router, Turbopack)
- React 19.2
- TypeScript 5
- Tailwind CSS 4
- Framer Motion 12
- GSAP 3 with ScrollTrigger
- Lucide React
- Next.js Image and `next/font`
- ESLint 9
- Vercel

## Local development

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation and production

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Project structure

```text
app/                         App Router entry, metadata, global visual system
components/
  characters/                Editorial cast showcase
  fall/                      Collapse and consequence chapter
  film/                      Film-information ledger
  final/                     Closing cinematic frame
  footer/                    Credits and fan-project disclaimer
  gallery/                   GSAP desktop gallery + mobile fallback
  hero/                      Hero and fictional market ticker
  market/                    Statistics, chart, and terminal
  navigation/                Floating navigation and mobile menu
  story/                     Introduction, rise, Stratton, mindset intermission
  ui/                        Grain, image fallback, reveal, cursor, preloader
data/                        Typed editorial and fictional market data
lib/                         Small shared utilities
public/images/
  wolf-of-wall-street/       Optimized local promotional stills and poster
types/                       Shared TypeScript interfaces
```

## Film imagery

The project includes 23 optimized local promotional images and stills. They are stored in [`public/images/wolf-of-wall-street`](./public/images/wolf-of-wall-street) so the production experience never depends on fragile image hotlinks.

Every filename, scene, source page, direct source asset, and usage location is documented in [`IMAGE_SOURCES.md`](./IMAGE_SOURCES.md). All stills were sourced from the public TMDB gallery for the film and locally optimized as progressive JPEGs. Next.js serves responsive AVIF/WebP derivatives at runtime.

## Deployment

The application is deployed as a statically prerendered Next.js App Router site on Vercel. English and Russian pages are generated at build time, while the root URL redirects visitors according to their browser language. No runtime environment variables, external APIs, credentials, or paid services are required.

## Accessibility and performance

- Semantic landmark and heading structure
- Keyboard-accessible navigation and controls
- Visible focus treatment and skip link
- Descriptive alternative text for film imagery
- No autoplaying audio
- Reduced-motion alternatives for parallax, infinite animation, and GSAP pinning
- Responsive verification from 320 px through 1920 px without page overflow
- Lazy loading for below-the-fold images and dynamically split heavy interactive sections
- GSAP context cleanup and static local data

## Credits

Design and development by [TheYeldo](https://github.com/TheYeldo).

Film directed by Martin Scorsese, screenplay by Terence Winter, based on the memoir by Jordan Belfort. The project uses original editorial copy and fictional market presentation data.

## Disclaimer

Unofficial fan-made project created for personal, educational, and portfolio purposes. All film imagery, characters, names, and related materials belong to their respective copyright holders. This project is not affiliated with Paramount Pictures, Red Granite Pictures, the filmmakers, or the actors.
