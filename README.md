# Eliott — Portfolio (React + MUI)

A React + Material UI rebuild of the Folio Tailwind portfolio template, with the same sections,
routing, and interactive behavior, restructured into reusable components.

## Setup

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## Structure

```
src/
  theme.js                MUI theme (orange accent, light/dark tokens, "ink" alt-card tokens)
  data.js                  All copy/content — edit this to change text, add projects
  main.jsx                 BrowserRouter + ColorModeProvider + CssBaseline
  App.jsx                   Routes: "/" (Home) and "/projects" (ProjectsPage)
  context/
    ColorModeContext.jsx    Light/dark mode state, persisted to localStorage
  pages/
    Home.jsx                 Assembles the homepage sections
    ProjectsPage.jsx          "/projects" — filterable grid of all case studies
  components/
    Layout.jsx                Navbar + page content + Footer, shared by both routes
    Navbar.jsx                 Sticky nav, mobile drawer, dark-mode toggle, route-aware links
    Hero.jsx                    Intro, stats, CTA buttons
    Skills.jsx                 3-card grid, middle card uses the "ink" dark highlight
    Work.jsx                      Homepage preview: one tall featured project + 2 stacked
    About.jsx                      Bio + stack/tools chips
    Testimonials.jsx                3-column grid, star ratings, alternating ink card
    Blog.jsx                         Blog post cards
    Contact.jsx                       Full dark "ink" panel with a validated form
    Footer.jsx                         Footer
    common/
      Section.jsx                      Shared container/padding wrapper for every section
      ProjectCard.jsx                   Standard project card (used on Home + Projects page)
      FeaturedProjectCard.jsx           Larger card with full case-study copy
```

## Functionality included

- **Light / dark mode** — toggle in the navbar, persisted to `localStorage`, falls back to the
  OS `prefers-color-scheme` on first visit. The orange accent color is identical in both modes;
  only neutral backgrounds/text adapt for contrast.
- **Routing** — `/` is the homepage, `/projects` is a dedicated all-projects page with a working
  category filter (All / UI/UX Design / Frontend Development / Landing Pages), driven entirely
  by `src/data.js`.
- **Smooth-scroll + cross-page anchor navigation** — nav links scroll to sections on the
  homepage; from the Projects page, the same links route back to `/` and then scroll to the
  right section.
- **Responsive mobile menu** — hamburger opens a MUI `Drawer`; body scroll locks while it's open.
- **Scroll-aware navbar** — translucent/blurred background with a border once you scroll down.
- **Contact form validation** — required-field and email-format checks with inline errors, and a
  success alert on submit. `handleSubmit` in `Contact.jsx` is where you'd wire up a real endpoint.
- **Hover interactions** — cards lift with a shadow on hover across skills/work/testimonials/blog.

## Customizing

- Swap all text/images/projects by editing `src/data.js` — nothing else needs to change.
- Colors, spacing and the "ink" (dark highlight card) tokens live in `src/theme.js`.
- Images currently point to Unsplash/Pravatar URLs as placeholders — swap in your own.

## Notes

Built with Vite + React Router. Requires Node 18+.
