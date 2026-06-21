# Product Requirements Document (PRD)
## 3D Sci-Fi Modern Portfolio Website

**Version:** 1.0
**Status:** Draft
**Owner:** [Manjeet Kumar]
**Last Updated:** June 21, 2026

---

## 1. Product Vision

### 1.1 What Are We Building?
A personal portfolio website with a **3D sci-fi aesthetic** — a single-page, scroll-driven experience that blends futuristic visual design (holographic UI, glowing particles, depth-based 3D elements) with the practical job of a portfolio: showcasing who the person is, what they've built, and how to reach them.

The site is not just a resume in browser form — it's an interactive showcase environment. Visitors should feel like they've stepped into a HUD (heads-up display) or a spacecraft control deck, with content presented as "data panels" floating in 3D space.

### 1.2 Why Are We Building It?
- **Differentiation:** Generic portfolio templates blend together. A 3D sci-fi theme creates a memorable, distinctive first impression that signals technical skill and design sensibility.
- **Demonstrate capability:** For a developer/designer audience, the site itself is a proof-of-work — building advanced 3D/WebGL interactions is evidence of front-end skill.
- **Engagement:** Interactive, animated experiences increase time-on-site and the likelihood a recruiter/client remembers the candidate.
- **Conversion:** Ultimately the site must drive one outcome — getting visitors to view projects and make contact (hire, collaborate, or connect).

### 1.3 Goals & Success Metrics
| Goal | Metric |
|---|---|
| Memorable first impression | Avg. session duration > 1:30 |
| Showcase projects effectively | Project section click-through rate > 40% |
| Drive contact | Contact form submission / click rate |
| Performance despite heavy visuals | Lighthouse Performance score ≥ 85 (desktop), ≥ 75 (mobile) |
| Accessibility | No motion-sickness triggers; reduced-motion fallback available |

### 1.4 Target Audience
- Recruiters and hiring managers (quick scanners — need clarity despite the visual flair)
- Fellow developers/designers (appreciate technical execution)
- Potential clients/collaborators (need to quickly understand skills + see proof)

---

## 2. Website Structure

The site is a single-page application with smooth-scroll navigation between four core sections. A persistent nav (top bar or floating side dock styled like a HUD menu) allows jumping directly to any section.

### 2.1 Hero Section
**Purpose:** Immediate "wow" moment + core identity statement.

- Full-viewport 3D scene as the background (e.g., a rotating planet, floating geometric shapes, a particle starfield, or an animated holographic avatar/model).
- Headline: Name + role (e.g., "JOHN DOE — Full-Stack Engineer // Digital Architect"), styled like a terminal boot-up or HUD readout (optional typewriter/glitch text-reveal animation).
- Subheadline: one-line value proposition.
- Primary CTA button ("View Projects" or "Initiate Contact") styled as a glowing sci-fi button.
- Scroll indicator (animated chevron or pulsing signal icon) prompting the user to scroll.
- Optional: subtle parallax — 3D scene reacts to mouse movement/device tilt.

### 2.2 About Section
**Purpose:** Establish credibility and personality.

- Short bio (2–4 sentences) framed as a "pilot dossier" or "system profile" — e.g., a card styled like a sci-fi ID badge or character stat panel.
- Skills displayed as a HUD-style radial chart, animated progress bars, or floating 3D tags/icons that orbit or drift.
- Optional timeline/journey strip (career milestones) rendered as a holographic data trail.
- Optional downloadable resume CTA ("Download Dossier").

### 2.3 Projects Section
**Purpose:** Core proof-of-work; primary driver of conversion.

- Grid or horizontal "carousel" of project cards, each styled as a floating 3D panel/hologram with a subtle hover-tilt (3D card effect).
- Each card shows: project thumbnail/preview, title, 1-line description, tech-stack tags, and links (Live Demo / GitHub).
- Clicking a card expands into a detail view/modal with more imagery, the problem/solution narrative, and technologies used.
- Filter/sort by category (e.g., Web, AI/ML, Game Dev, Mobile) using animated tab transitions.
- Optional: each project card has a faint glow color-coded by category.

### 2.4 Contact Section
**Purpose:** Convert visitor interest into a real connection.

- Section framed as a "Transmission" or "Establish Connection" console.
- Contact form (Name, Email, Message) styled with terminal-input aesthetics (glowing focus states, scanline effects).
- Direct links/icons for email, LinkedIn, GitHub, X/Twitter — styled as satellite/signal icons.
- Form submission gives animated feedback (e.g., "Transmission Sent" confirmation with a signal-pulse animation).
- Footer with copyright + back-to-top control styled as a "return to orbit" button.

---

## 3. User Experience

### 3.1 What Should Users Feel?
- **Awe / curiosity** on first load — the hero should feel cinematic, not gimmicky.
- **Confidence in competence** — the polish of the interactions should silently communicate skill.
- **Clarity, not confusion** — despite the sci-fi skin, information hierarchy must remain obvious; visitors should never wonder "where do I find X."
- **Smooth, weighty motion** — interactions should feel physical (momentum, easing) rather than abrupt, evoking a futuristic but tactile UI (think spacecraft dashboards, not cheap flashy effects).
- **A sense of being guided** — like a UI that responds to and anticipates the user, similar to a co-pilot HUD.

### 3.2 How Should Users Interact?
- **Scroll-driven storytelling:** Each section transition is tied to scroll position (using scroll-linked animation, e.g., GSAP ScrollTrigger or Framer Motion `useScroll`).
- **Mouse/pointer-reactive 3D elements:** Hero and About 3D objects subtly respond to cursor position (parallax tilt), and on mobile, to device orientation/gyroscope where available.
- **Hover micro-interactions:** Buttons, nav items, and project cards react with glow, scale, or tilt on hover — instant, satisfying feedback.
- **Keyboard & screen-reader accessible navigation:** All interactive elements must be reachable via Tab/Enter; ARIA labels for icon-only controls.
- **Reduced-motion respect:** If the OS/browser signals `prefers-reduced-motion`, animations are minimized/disabled and replaced with simple fades — avoiding any disorientation or motion sickness.
- **Mobile-first touch interactions:** Swipeable project carousel, tap-to-expand cards, no functionality should depend solely on hover (no dead-ends on touch devices).

---

## 4. Visual Requirements

### 4.1 Theme
A dark, futuristic, "command-deck" aesthetic combining minimal sci-fi UI (HUD panels, scanlines, glassmorphism) with depth from 3D rendering.

- Visual language references: spacecraft dashboards, cyberpunk interfaces, holographic projections, deep-space environments.
- Typography: a geometric/monospace display font for headers (e.g., Orbitron, Space Grotesk, Rajdhani) paired with a clean, highly readable sans-serif for body copy (e.g., Inter, Sora) to keep long-form text legible despite the stylized headers.
- UI chrome: thin glowing borders, angled/cut corners on panels, subtle grid or scanline overlays, glassmorphic translucent panels over the 3D background.

### 4.2 Colors
A dark base palette with one or two saturated neon accent colors — avoid an overload of colors that would undercut the "high-tech minimalism" feel.

| Role | Color | Hex (example) |
|---|---|---|
| Background (primary) | Deep space black/navy | `#05070D` |
| Background (secondary) | Charcoal panel | `#0E121A` |
| Primary accent | Electric cyan | `#00F5FF` |
| Secondary accent | Violet/magenta glow | `#9D4DFF` |
| Text (primary) | Off-white | `#E8F1F8` |
| Text (secondary/muted) | Cool gray | `#7C8A9A` |
| Success/status | Neon green | `#39FF88` |
| Warning/alert | Amber | `#FFB23F` |

*Note: exact palette is flexible/brandable — the rule is: one dark neutral base, 1–2 neon accents max, used consistently for interactive/glow elements only.*

### 4.3 Animations
- **Entrance animations:** Staggered fade/slide-up reveals for text and cards as they enter the viewport (Intersection Observer-driven).
- **3D scene animation:** Continuous idle motion (slow rotation/drift of particles, geometry, or planet) so the hero never feels static, even without user input.
- **Hover states:** Glow intensification, slight scale (1.02–1.05x), and tilt (perspective transform) on cards/buttons.
- **Scroll-linked effects:** Camera/3D object movement tied to scroll progress; section backgrounds may subtly shift in depth or color as the user scrolls.
- **Text reveal effects:** Optional glitch, typewriter, or decode-scramble effect for key headlines (used sparingly — once or twice per page, not on every text block).
- **Loading sequence:** A short "boot-up"/system-initializing animation (progress bar or radar sweep) before the hero scene fully renders, to mask asset load time.

### 4.4 Transitions
- Section-to-section transitions use smooth easing curves (`cubic-bezier` ease-out) — no linear motion, nothing jarring.
- Page/section transitions of 300–600ms; avoid anything longer that feels sluggish.
- Modal/detail views (project expansion) transition via shared-element/morph animation from the card's position rather than a generic fade-in.
- Route or view changes (if multi-page) use a consistent signature transition (e.g., a brief scanline wipe) to reinforce the sci-fi theme.

---

## 5. Technical Requirements

### 5.1 Stack
**Recommended: React + Three.js (via React Three Fiber)**, for the following reasons:
- React Three Fiber (`@react-three/fiber`) + `@react-three/drei` for declarative, maintainable 3D scenes integrated with React component state.
- **Framer Motion** or **GSAP (with ScrollTrigger)** for 2D UI animation and scroll-linked sequencing.
- **Tailwind CSS** for utility-first styling of the HUD/panel UI layer.
- Plain **HTML/CSS/JS with vanilla Three.js** is an acceptable lighter-weight alternative if React is not desired — but React is preferred for maintainability of multiple interactive sections and future content updates.

| Layer | Technology |
|---|---|
| Framework | React (Vite) |
| 3D rendering | Three.js / React Three Fiber + drei |
| Animation | Framer Motion, GSAP + ScrollTrigger |
| Styling | Tailwind CSS |
| Forms | Static form handler (e.g., Formspree/EmailJS) or serverless function |
| Deployment | Vercel / Netlify |

### 5.2 Performance Goals
- **Lighthouse Performance:** ≥ 85 desktop, ≥ 75 mobile.
- **First Contentful Paint:** < 1.8s on a throttled 4G connection.
- **3D scene budget:** Target 60fps on mid-range laptops/desktops; graceful degradation to simplified geometry/particle count on lower-end or mobile GPUs (detect via feature/perf check, not just screen width).
- **Asset optimization:** Compressed textures/models (`.glb` with Draco compression where applicable), lazy-loaded below-the-fold assets, code-splitting per section.
- **Avoid layout thrash:** 3D canvas should not block main-thread scroll performance — use `requestAnimationFrame`-driven updates, not scroll-event-synchronous calculations.
- **Fallback mode:** Provide a lightweight/static visual fallback for devices that fail WebGL support detection, so the site degrades to a 2D-styled version rather than breaking.

### 5.3 Responsive Design
- **Breakpoints:** Mobile (< 640px), Tablet (640–1024px), Desktop (> 1024px).
- 3D scene complexity (particle count, model detail) scales down on smaller/lower-power devices to preserve frame rate.
- Navigation collapses to a mobile-friendly menu (e.g., bottom dock or hamburger styled as a HUD toggle).
- Project grid reflows from multi-column (desktop) → 1–2 column (tablet) → single-column swipeable carousel (mobile).
- Touch targets meet a minimum 44×44px tap area; no interaction is hover-only.
- Text scales fluidly (`clamp()`-based typography) to remain legible across breakpoints without manual per-breakpoint overrides.

### 5.4 Accessibility
- Honor `prefers-reduced-motion` for all non-essential animation.
- Maintain WCAG AA contrast minimums for body text against dark backgrounds, even with neon accent colors.
- All interactive elements keyboard-navigable with visible focus states (styled to match theme, e.g., glow outline).
- Alt text for all images/project thumbnails; ARIA labels for icon-only buttons.

### 5.5 Browser Support
- Latest two versions of Chrome, Firefox, Safari, Edge.
- WebGL 2 required for full 3D experience; automatic fallback to static/CSS-only mode if unsupported.

---

## 6. Out of Scope (v1)
- CMS/backend for dynamically managing project content (content is hardcoded/config-driven for v1).
- Multi-language support.
- Blog/articles section.
- User accounts or authentication.

---

## 7. Open Questions
- Final color palette — confirm exact accent colors against personal branding.
- Confirm whether a custom 3D model (e.g., a personal avatar) will be commissioned, or stock/procedural geometry is sufficient for v1.
- Confirm contact form backend (serverless function vs. third-party service).