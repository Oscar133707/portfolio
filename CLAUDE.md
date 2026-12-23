# Portfolio Website - Oscar Johansson

This portfolio website showcases Oscar Johansson's elite Taekwondo journey and professional services (web development and AI automation) to attract potential clients and sponsors.

## Project Overview

**Purpose:** Professional portfolio to showcase:
- Elite Taekwondo athlete career and achievements
- Web development services
- AI automation and specialist services

**Target Audience:** Potential clients and sponsors (Swedish-speaking market)

**Language:** Swedish by default, with a full English version behind the SV / EN switch (`i18n.tsx`). English for code comments

**Contact:** info@oscarjohansson.eu

## Tech Stack

### Core Framework
- **React:** 19.2.3 (latest stable)
- **TypeScript:** 5.8.2 (strict mode, ES2022 target)
- **Vite:** 6.2.0 (build tool and dev server)

### UI & Animation Libraries
- **Tailwind CSS:** CDN-based (runtime compilation, loaded in index.html)
- **Framer Motion:** 12.23.26 (smooth animations and transitions)
- **Lucide React:** 0.562.0 (icon library)
- **Embla Carousel React:** 8.6.0 + autoplay plugin

### Form Management
- **React Hook Form:** 7.69.0 (form state and validation)

### Development
- **@vitejs/plugin-react:** 5.0.0
- **@types/node:** 22.14.0

### Deployment
- **Platform:** Vercel
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Node Version:** 18
- **Custom Domain:** oscarjohansson.eu

## Project Structure

```
root/
├── components/
│   ├── Navbar.tsx              # Fixed navbar with mobile menu
│   ├── Hero.tsx                # Full-screen hero with split backgrounds
│   ├── AiKoll.tsx              # "Gratis AI-genomgång" promo card (#ai-koll) right after the hero, opens /ai-koll/ in a new tab
│   ├── About.tsx               # About section with carousel/grid
│   ├── TaekwondoCarousel.tsx   # Embla carousel for mobile
│   ├── Portfolio.tsx           # 95 Garage case study + project grid
│   ├── CaseStudy.tsx           # Data-driven large case (95 Garage, Carlström Fitness)
│   ├── PhoneFrame.tsx          # Phone shell for mobile screenshots
│   ├── ProjectCard.tsx         # Individual project cards
│   ├── BrowserFrame.tsx        # Browser-window frame for site screenshots
│   ├── Services.tsx            # Service bento cards with animated micro-scenes
│   ├── SectionHeading.tsx      # Shared h2 + lead
│   ├── Reveal.tsx              # Shared scroll reveal (Framer Motion)
│   ├── useSceneInView.ts       # Starts CSS micro-scenes when visible
│   ├── useAutoSwipe.ts         # Auto-advance for the mobile project swipe row
│   ├── Contact.tsx             # Contact form with validation
│   └── Footer.tsx              # Footer with social links
├── api/
│   ├── contact.ts              # Contact form → Gmail (nodemailer)
│   └── ai-koll.ts              # AI-koll form → Gmail, plain text, replyTo = respondent
├── public/
│   ├── favicon.svg / favicon.ico / apple-touch-icon.png  # "OJ" monogram, white on accent blue (letters drawn as shapes, no font)
│   ├── ai-koll/index.html      # AI-koll pre-workshop form (standalone, no React; tokens copied from index.css; SV/EN switch, ?lang=en)
│   ├── for hero/               # Hero section images
│   └── compressed 2/           # About/portfolio images
├── App.tsx                     # Root component
├── i18n.tsx                    # LangProvider, useLang().tr(sv, en), LangSwitch, auditHref (key "oj-lang", shared with /ai-koll/)
├── index.tsx                   # React DOM entry point
├── index.html                  # HTML template with Tailwind CDN
├── index.css                   # Global styles and accessibility
├── types.ts                    # TypeScript interfaces
├── vite.config.ts              # Vite configuration
├── vercel.json                 # Deployment config
└── package.json                # Dependencies
```

## Development Workflow

### Getting Started
```bash
# Install dependencies
npm install

# Start dev server (http://localhost:3001)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Dev Server
- **Port:** 3001 (moved from 3000 to avoid collision with another local project on this machine)
- **Host:** 0.0.0.0 (accessible from network)
- **Hot Module Replacement:** Enabled

## Component Patterns

### Component Structure
```typescript
import React from 'react';
import { motion } from 'framer-motion';

interface ComponentNameProps {
  // Props interface above component
  title: string;
  optional?: boolean;
}

const ComponentName: React.FC<ComponentNameProps> = ({ title, optional }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Component content */}
    </motion.div>
  );
};

export default ComponentName;
```

### Key Conventions
- **Components:** Functional components with `React.FC<Props>` type annotations
- **Props:** Interfaces defined above each component
- **Exports:** Default exports for all components
- **State:** `useState` for local state, react-hook-form for forms
- **Naming:** PascalCase for components, camelCase for functions/variables

### Animation Patterns
```typescript
// Entrance animations
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>

// Scroll-triggered animations
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
>

// Hover animations
<motion.div
  whileHover={{ y: -8 }}
  transition={{ type: "spring", stiffness: 300 }}
>
```

## Styling Conventions

### Tailwind CSS
- **Delivery:** CDN-based (loaded in index.html, NO build-time compilation)
- **Configuration:** Custom theme colors defined in HTML `<script>` tag

**Design system (light theme, Dec 2026 restyle of the Oct 2026 redesign):** tokens live as RGB channel triplets in `:root` in `index.css` and are mapped in the Tailwind CDN config in `index.html` (so `bg-accent/15` etc. works). Colours and type were taken from Oscar's LinkedIn mockup ("Fakturor som inte glöms bort", Dec 2026): warm studio-grey base, white cards, navy ink, bright blue accent. Only colours/fonts changed in the restyle — layout and all animations are unchanged. Method benchmarked against danwikstudio.se — see [docs/design-reference-danwikstudio.md](docs/design-reference-danwikstudio.md) (a Ljungby competitor: borrow techniques, never their look).
```javascript
bas: '#F1F0EC', 'bas-djup': '#E7E6E0',   // page / deeper panels (contact, footer)
yta: '#FCFCFB', 'yta-hog': '#FFFFFF',    // card surfaces
fg: '#0B1A2E', dump: '#4A5263', 'dump-svag': '#5E6573', linje: '#DEDDD7',
accent: '#2760F1',        // bright blue — buttons/fills (white text passes AA)
'accent-ljus': '#1F56E0', // deeper blue for text/icons on the light base (name kept from the dark theme)
guld: '#8F620C',          // medal gold, deepened for contrast on light — athletic merits, "live" states
```
- **Fonts:** Inter only, with optical sizing (`opsz 14..32`). Headings (`font-display`, h1–h4) are heavy and tightly tracked: h1/h2 `font-extrabold`, h3 `font-bold`; letter-spacing −0.04em (h1/h2), −0.025em (h3). No mono font.
- **Photo overlays on light:** gradients over photos use navy (`from-fg/…`), not `from-bas`, and label chips are white glass (`bg-yta/85 border-white/70`). The mobile/tablet hero (<lg) is the exception: the photo stays vivid under a navy scrim (linear + radial `fg` layers, never a white wash, which made the photos look low-quality), with a rounded bottom edge against the light page. Text there is white (`text-white lg:text-fg`), the accent word keeps the same blue `.text-glans` as desktop (Oscar preferred it over a lighter mobile variant), the secondary button is `max-lg:bg-white`, and the navbar logo/links are white until scrolled.
- **Easings:** `ease-mjuk` (reveals), `ease-fjader` (hover lift/arrows), `ease-panel` (drawer). Shadows: `shadow-upphojd`, `shadow-svavande`.
- **CSS building blocks (index.css):** `.yta-textur` (+ `.yta-spegel`) textured section surface, `.yta-rutnat` hero grid, `.skiljelinje` section hairline, `.kort` / `.kort-interaktiv` / `.kort-guld` cards, `.kort-pil` arrow button, `.knapp` + `.knapp-primar` / `.knapp-sekundar` buttons, `.fonster` browser frame, `.text-glans` headline sheen, and the micro-scene keyframes (`bygg-*`, `flode-*`, `puls-ring`, `logg-rad`, `tl-*`).
- **Motion helpers:** `components/Reveal.tsx` (the one scroll reveal used everywhere) and `components/useSceneInView.ts` (adds `is-visible` so CSS micro-scenes only loop once on screen). Don't put Framer transforms and `.kort-interaktiv` on the same element — wrap the card in `<Reveal>` instead.
- **No promises in copy:** Oscar has not committed to response times, fixed prices or free audits — don't add them.

### Custom CSS (index.css)
- Global resets with `overflow-x-hidden` on html, body, #root
- Typography improvements (line-height, letter-spacing)
- Accessibility focus states (2px blue ring)
- Smooth transitions (0.2s ease-in-out)
- Minimum touch target sizes (44px)

### Responsive Design
- **Mobile First:** Design for mobile, enhance for desktop
- **Breakpoints:** sm (640px), md (768px), lg (1024px)
- **Visibility:** Use `hidden lg:block` or `block lg:hidden` patterns
- **Grid:** Use Tailwind's `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`

## Component Details

### Navbar ([components/Navbar.tsx](components/Navbar.tsx))
**Features:**
- Fixed positioning with scroll detection (bg changes on scroll)
- Mobile menu built on the 95garage pattern: `createPortal` renders an always-mounted scrim + drawer directly on `document.body`, animated with CSS `transition-opacity`/`transition-transform` (no `AnimatePresence` — avoids mount/unmount animation races)
- Scroll lock is a single `document.body.style.overflow = isOpen ? 'hidden' : ''` — no `position:fixed`/`scrollTo` scroll-jacking
- Escape key closes the drawer; click on the scrim closes it too
- Smooth scroll to sections (preventDefault + scrollIntoView, relies on each section's `scroll-mt-*` — no hardcoded offset or setTimeout)
- Links: Portfolio, Tjänster, Om mig, Kontakt (no AI-audit link). The CTA button is "Gratis AI-genomgång" → `/ai-koll/` in a new tab (desktop + drawer footer); on tablets (md–lg) it shortens to "AI-genomgång" and the logo name is hidden so the row fits
- `LangSwitch` (SV / EN) next to the CTA on desktop and next to the burger on mobile (white over the hero photo until scrolled)
- Scroll-spy via `IntersectionObserver` over `#portfolio`, `#services`, `#about`, `#contact` highlights the active link in both desktop nav and the drawer
- Lucide React icons

**Key Functions:**
- `handleNavClick()` - Closes the drawer, then smooth-scrolls to the target section on the next animation frame
- `useEffect` (scroll-lock) - Toggles `body.style.overflow` and binds/unbinds the Escape-key listener based on `isOpen`
- `useEffect` (scroll-spy) - `IntersectionObserver` driving `activeId`
- `useEffect` - Scroll listener for navbar styling

**Important:** The drawer is portalled to `<body>` specifically to escape `<nav>`'s stacking/clip context — do not move it back inside `<nav>`.

### Page order (App.tsx)
Hero → AiKoll → Portfolio → Services → About → Contact. The "Så går det till" process section was removed (Dec 2026) — Oscar's first clients will mostly be consulting/workshops, so a website-build timeline was noise; don't bring it back. About sits right before Contact (Dec 2026, modelled on excellent-timing.com); nav links follow the same order.

### Language (SV / EN)
- `LangProvider` (index.tsx) holds the language: `?lang=en` > saved choice (`localStorage["oj-lang"]`) > Swedish. It sets `<html lang>`, the title and meta description (Swedish ones come from index.html).
- Components translate inline: `const { tr } = useLang(); tr('svensk text', 'English text')` — works for strings, arrays and JSX. Data arrays that need translating are built inside the component (`getCases(tr)` in Portfolio). Add both languages for every new user-facing string.
- The form at /ai-koll/ reads and writes the same key, and `auditHref(lang)` adds `?lang=en`, so site and form always match.

### AiKoll ([components/AiKoll.tsx](components/AiKoll.tsx)) and the form at /ai-koll/
- Public name: **Gratis AI-genomgång** / Free AI audit (renamed from "AI-koll" Dec 2026; the URL /ai-koll stays so shared links keep working). Email subject: "AI-genomgång: …".
- White `.kort` card: heading, short lead (prepares the workshop — never promises results), CTA to `/ai-koll/`, and `KollScene`, a CSS micro-scene of the form itself (`koll-*` keyframes in index.css). Keep its question texts in sync with the form.
- The form (`public/ai-koll/index.html`) is standalone HTML posting to `api/ai-koll.ts` (Gmail, plain text, replyTo = respondent). Answers are stored with the Swedish texts in `Q`; `EN` only translates what is shown, so the email to Oscar is always Swedish (plus "Språk: engelska" when filled in English). Question 7 drives the workshop — keep it. `vercel.json` has an explicit rewrite so `/ai-koll` without slash serves the form.
- After Jahongir tested it (Dec 2026): question 7's subline quotes what was picked in question 5 (`oneSub()`), so it reads as a follow-up; the thank-you screen shows "Boka mötet" → `CONFIG.booking`, the Google Calendar booking page "Genomgång inför AI-workshop" (hours from Hem, `hem tider`: Mon 7–9, 17:15–18, 20:30–21:30; Tue/Thu 17:15–20; Fri 18–21:30; Sat 8–21:30; Sun 8–17, 18–21:30 — PostNord 8–17, home 17:15; 30 min Google Meet, 24 h notice, 15 min buffer, checks the main calendar only — never the "Availability calendar Oscar", whose events would block the free times); dictation rebuilds the field from the start value and collapses cumulative results (Android/iOS send "Yeah", "Yeah I", … as separate results) — never append.

### Hero ([components/Hero.tsx](components/Hero.tsx))
**Features:**
- Full-screen split background (left/right images)
- Gradient overlay for text readability
- Staggered CTA button animations
- Eager image loading (above fold)

**Layout:** Split background with centered content container.

### About ([components/About.tsx](components/About.tsx))
**Features:**
- Mobile: TaekwondoCarousel component
- Desktop: 2-column image grid with complex heights
- whileInView animations for scroll triggers
- Hover scale effect on images

**Images:** 3 images with different aspect ratios in responsive grid.

### TaekwondoCarousel ([components/TaekwondoCarousel.tsx](components/TaekwondoCarousel.tsx))
**Features:**
- Mobile-only (hidden on lg+ breakpoints)
- Embla Carousel with autoplay plugin
- Auto-resume after 10 seconds of inactivity
- Keyboard navigation (arrow keys, space/enter)
- Touch/swipe support
- Navigation arrows fade after 3 seconds
- Image counter display

**Important:** Complex interaction states - test keyboard nav and autoplay behavior.

### Portfolio ([components/Portfolio.tsx](components/Portfolio.tsx))
**Features:**
- Two large `CaseStudy` blocks from the `cases` array (`CaseStudyData[]`), then `ProjectCard`s Mindsport → Josco: a horizontal scroll-snap swipe row on mobile (<md, 85% width cards with a peek of the next), a 2-col grid on md+. The row auto-advances via `useAutoSwipe`: the active dot fills (`.dot-fyll`, 2.6 s) and its `onAnimationEnd` scrolls to the next card. Plays only while on screen, pauses on touch/wheel/focus and resumes after 10 s, never plays with prefers-reduced-motion (the global rule would make the fill end instantly and loop). Delita was removed (client switched providers).
  1. **95 Garage** — screenshot + handshake photo, results 5,0 / 250+ / 48 h (verified proof points, don't invent more).
  2. **Carlström Fitness** (baratraning.se, launched 2026-12-04) — `reversed` layout, desktop screenshot + mobile screenshot in `PhoneFrame`. No results yet; the proof slot shows Oscar's own `note` (hidden on phones, <md, to keep the case short — Oscar's call) until Patrik's quote arrives — then swap `note` for `quote: { text, name, role }`.
- Proof slot priority in `CaseStudy`: `results` → `quote` → `note`. Accent media hangs off the right edge (never covers the screenshot's headline). No "delivered" feature chips (Oscar removed them Dec 2026: they said nothing new and crowded the case) — don't add them back.
- Screenshots: `public/compressed 2/{95garage,mindsport,josco,carlstrom}-skarm.jpg` (1290×712), `carlstrom-mobil.jpg` (540 wide, iPhone 390×844 viewport)
- Static data hardcoded in the component: `cases` (`CaseStudyData[]`) and `projects` (`Project[]`)

**Data Location:** `projects` array defined in component file.

### ProjectCard ([components/ProjectCard.tsx](components/ProjectCard.tsx))
**Features:**
- `.kort-interaktiv` card link: hairline + floating shadow + arrow on hover (CSS, only under `@media (hover:hover)`)
- Screenshot in `BrowserFrame` (URL derived from `project.link`), lazy loaded

**Animation:** no own reveal — `Portfolio` wraps the whole row in one `<Reveal>` (a per-card reveal would leave the off-screen card in the mobile swipe row invisible).

### Services ([components/Services.tsx](components/Services.tsx))
**Features:**
- Three compact cards in one row on lg (Webbutveckling, AI-automation, AI-konsult), each with a looping CSS micro-scene (`WebScene`: a page builds itself and goes "Publicerad"; `AiScene`: Förfrågan → AI → Svar flow with log rows; `KonsultScene`: workshop Q&A bubbles). Illustrative only — no fake numbers.
- No index numbers and no feature checklists (Oscar removed them). Sized so the whole section fits one screen height on desktop (scenes 204px, `lg:py-12`) — keep it that way.
- CTAs: "Diskutera ditt projekt" (#contact) on the first two, "Gratis AI-genomgång" (new tab) on AI-konsult

### Contact ([components/Contact.tsx](components/Contact.tsx))
**Features:**
- React Hook Form with validation
- Fields: name, email, service checkboxes, message
- Email pattern validation
- Loading state during submission
- Success message with 5-second auto-hide
- Deeper `bas-djup` section, form inside a white `.kort`

**Validation Rules:**
- Name: Required
- Email: Required + pattern validation
- Message: Required

**Important:** Maintain validation rules - form quality is critical for client acquisition.

### Footer ([components/Footer.tsx](components/Footer.tsx))
**Features:**
- Social links: Instagram, LinkedIn
- Email contact link
- Dynamic copyright year (`new Date().getFullYear()`)

**Important:** Year is dynamic - never hardcode.

## Image Management

### Image Locations
- **Hero Images:** `public/for hero/` (split background images)
- **About/Portfolio:** `public/compressed 2/` (carousel and grid images)

### Image Loading Strategy
- **Above Fold (Hero):** Eager loading (`loading="eager"`)
- **Below Fold (About, Portfolio):** Lazy loading (`loading="lazy"`)

### Usage Pattern
```typescript
// Always use public/ URL references
<img src="/for hero/image.jpg" alt="Description" />
<img src="/compressed 2/image.jpg" alt="Description" loading="lazy" />
```

**Important:** Images moved to public/ for production builds - never import from relative paths.

## Type Safety

### TypeScript Configuration
- **Strict Mode:** Enabled
- **Target:** ES2022
- **Module:** ESNext
- **Lib:** ES2022, DOM, DOM.Iterable
- **Path Alias:** `@/` → root directory

### Shared Types (types.ts)
```typescript
export interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  link: string;
}
```

### Component Typing Pattern
```typescript
interface Props {
  required: string;
  optional?: number;
}

const Component: React.FC<Props> = ({ required, optional }) => {
  // Component implementation
};
```

## Accessibility Standards

### Focus States
- 2px blue ring on focus-visible
- Visible keyboard navigation
- Proper tab order

### Touch Targets
- Minimum 44px for all interactive elements
- Proper spacing between clickable areas

### ARIA Labels
- Add aria-label to icon-only buttons
- Use role attributes for custom elements
- Ensure proper heading hierarchy

### Keyboard Navigation
- Full keyboard support in carousel
- Enter/Space for button activation
- Proper focus management in mobile menu

### Language
- `lang="sv"` on HTML element
- Swedish content for screen readers

## Content & Language

### Primary Language: Swedish
- All user-facing text in Swedish
- UI labels, buttons, form fields
- Error messages and validation text
- Success/confirmation messages

### Code Comments
- Mix of English and Swedish
- Technical comments in English
- User-facing comment references in Swedish

### Tone & Voice
- Professional yet approachable
- Emphasize elite athlete mindset + technical expertise
- Confidence without arrogance
- Action-oriented CTAs

### Target Keywords
- Webbutvecklare (Web Developer)
- AI-specialist (AI Specialist)
- Automation
- Elite Taekwondo
- Portfolio

## Quality Standards

### Before Making Changes
1. **Understand existing patterns** - Read similar components first
2. **Check types.ts** - Use existing interfaces before creating new ones
3. **Review component structure** - Follow established patterns
4. **Maintain Swedish language** - All user-facing text in Swedish
5. **Consider mobile first** - Mobile responsiveness is critical

### During Development
1. **Follow naming conventions** - PascalCase components, camelCase functions
2. **Use Framer Motion** - For complex animations (not CSS unless decorative)
3. **Maintain responsiveness** - Test at mobile, tablet, desktop breakpoints
4. **Add TypeScript types** - All props, state, and functions
5. **Use Lucide React** - For all icons (consistent library)
6. **Preserve accessibility** - Focus states, ARIA labels, keyboard nav

### Before Committing
1. **Test mobile and desktop** - Verify responsive behavior
2. **Check accessibility** - Keyboard navigation, focus states
3. **Build TypeScript** - Run `npm run build` to verify compilation
4. **Test forms** - If Contact form changed, test validation
5. **Verify animations** - Smooth performance, no jank
6. **Check images** - Load correctly from public/ folder
7. **Test mobile menu** - Open/close functionality works

## Safety Rules

### NEVER Do These Things
- ❌ **Remove overflow-x-hidden** - Fixes horizontal scroll on mobile (critical fix)
- ❌ **Move the mobile drawer back inside `<nav>`** - It must stay portalled to `document.body` via `createPortal`, otherwise it's trapped in `<nav>`'s stacking/clip context and can't paint over the page
- ❌ **Change Tailwind CDN setup** - Project uses runtime CDN, not build-time
- ❌ **Hardcode years** - Use `new Date().getFullYear()` for dynamic dates
- ❌ **Skip form validation** - Contact form validation is essential for quality
- ❌ **Break mobile menu** - Recently fixed close functionality
- ❌ **Mix languages in UI** - each language version must be complete: every user-facing string goes through `tr(sv, en)`
- ❌ **Import images from relative paths** - Use public/ folder URLs

### ALWAYS Do These Things
- ✅ **Test mobile menu** - Verify open/close/navigation after changes
- ✅ **Preserve Swedish language** - Swedish stays the default; English only via the SV / EN switch
- ✅ **Use public/ folder** - Images load from public/ for production builds
- ✅ **Test scroll behavior** - After any navbar or section changes
- ✅ **Maintain type safety** - All components fully typed
- ✅ **Add lazy loading** - Images below fold should lazy load
- ✅ **Check mobile responsiveness** - Mobile-first is critical

## Common Mistakes to Avoid

1. **Image Imports**
   - ❌ `import img from './images/photo.jpg'`
   - ✅ `<img src="/for hero/photo.jpg" />`

2. **Horizontal Scrolling**
   - ❌ Adding elements that overflow viewport width
   - ✅ Use `overflow-x-hidden` and constrain widths

3. **Mobile Menu**
   - ❌ Breaking close button or scroll restoration
   - ✅ Test menu open/close/navigation thoroughly

4. **Language Mixing**
   - ❌ "Send message" button text
   - ✅ "Skicka meddelande" button text

5. **Image Loading**
   - ❌ All images eager loading
   - ✅ Hero eager, below-fold lazy

6. **Scroll Behavior**
   - ❌ Changing navbar scroll detection without testing
   - ✅ Test scroll behavior at different viewport sizes

7. **Hardcoded Data**
   - ❌ Projects data embedded in JSX
   - ✅ Projects data in array, mapped to components

8. **Component Type**
   - ❌ Class components
   - ✅ Functional components with React.FC

9. **TypeScript**
   - ❌ Skipping prop types
   - ✅ All props fully typed with interfaces

## Recent Fixes (Do Not Break)

These issues were recently resolved - be careful not to reintroduce them:

1. **Navbar Navigation** - Proper scroll handling and section navigation
2. **Mobile Menu** - Logo replaces "Meny" text, close button works correctly
3. **Horizontal Scrolling** - Fixed with overflow-x-hidden on all sections
4. **Images for Production** - Moved to public/ folder for correct build paths
5. **Email Contact** - Updated to info@oscarjohansson.eu

## Git Workflow

### Current Branch
- **Main Branch:** `main`
- Working on: `main`

### Commit Messages
- Use descriptive commit messages
- Reference what was fixed/added
- Keep messages concise (under 72 chars for first line)

### Before Pushing
1. Test build locally: `npm run build`
2. Preview production build: `npm run preview`
3. Verify mobile menu functionality
4. Check responsive behavior
5. Ensure TypeScript compiles without errors

## Deployment

### Vercel Configuration
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Build Process
1. Install dependencies: `npm install`
2. Build: `npm run build` (outputs to `dist/`)
3. Deploy: Vercel auto-deploys from git push to main

### Preview Before Deploy
```bash
npm run build
npm run preview
```
Visit http://localhost:4173 to test production build locally.

### Custom Domain (oscarjohansson.eu)
Domain is connected via Strato DNS. DNS settings:
- **A record:** `oscarjohansson.eu` → `76.76.21.21`
- **CNAME:** `www.oscarjohansson.eu` → `cname.vercel-dns.com`

### Deploy via CLI
```bash
npx vercel --prod
```

### Environment Variables
- **GEMINI_API_KEY:** Configured in vite.config.ts (not currently used in components)
- Stored in .env.local (not committed to git) and in Vercel dashboard

## Support & Feedback

For issues with this website's codebase or suggestions for improvements, contact Oscar Johansson at info@oscarjohansson.eu.

---

**Built with ❤️ using React, TypeScript, Vite, and Tailwind CSS**
