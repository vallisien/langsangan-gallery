# Lansangan Gallery — Museo ng Meme

A digital interface design project that treats Filipino memes as cultural artifacts. Memes are born on the *lansangan* (street) of the internet — in feeds, group chats, and comment sections. Here, they are taken off the street and placed in ornamental frames, inviting visitors to explore how viral humor narrates contemporary Filipino identity.

## Features

- **Home / Lobby** — Full-viewport hero with parallax floating meme frames (fills the screen on load), scrolling marquee ticker, curator's welcome, featured masterpiece of the month, floor plan of exhibition wings, and a "Plan Your Visit" section
- **Exhibition Wings** — Four thematic galleries: Avant-Garde (Pop Culture & Entertainment), Social Realism (Political & Social Commentary), Existential Dread (Academics & Work Life), and Absolute Nonsense (Absurdism & Shitposting)
- **Artifact Pages** — Each meme has its own exhibit page with an ornamental MemeFrame, museum plaque, curator's abstract, audio guide, and relatability meter. If the artifact matches the visitor's quiz result, a personalized personality block appears
- **Guided Tour** — A curtain-wipe walkthrough of every exhibit with arrow-key navigation, a floor-plan map, per-wing accent theming, a red theater curtain transition, and a centered prev/next navigation bar on all screen sizes
- **Meme Timeline** — A scroll-driven vertical timeline tracing Filipino internet humor from the SMS era to today's TikTok soundbites, with era statistics and artifact links. Includes a crimson scroll-progress bar on both desktop and mobile
- **Personality Quiz** — Nine questions that score answers against meme archetypes and reveal the visitor's inner meme. All 137 memes in the collection are eligible results, distributed across all four wings with graduated scoring. Results include a personality analysis, curator's note, and up to five "Also close matches"
- **Visitor Ticket** — A canvas-rendered, downloadable admission ticket personalized with the visitor's name and selected wing pass (or All Wings Pass)
- **Guestbook** — A nomination form where visitors can submit memes they believe deserve a place in the permanent collection
- **Interactive Details** — Custom cursor, ambient background music (icon-only toggle in mobile navbar, full pill in the drawer), a security guard who reacts when you touch the art, lights toggle, and audio guides

## Tech Stack

| Tool | Role |
|------|------|
| React 19 | UI Framework |
| Vite | Build Tool |
| Framer Motion | Animation |
| Tailwind CSS v4 | Styling |
| React Router v7 | Routing |
| Lucide React | Icons |
| Web Audio API | Audio |

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The dev server starts at `http://localhost:5173`.

### Build

```bash
npm run build
```

Output is generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```
langsangan-gallery/
├── public/
│   ├── memes/              # Meme media files (mp4, jpg, png)
│   ├── hero_bg.mp4         # Hero section video background
│   ├── Elevator Music *.mp3# Background music tracks
│   └── icons.svg           # Favicon and icons
├── src/
│   ├── components/
│   │   ├── AudioGuide.jsx      # Text-to-speech audio guide button
│   │   ├── BgMusic.jsx         # Ambient background music player
│   │   ├── CustomCursor.jsx    # Custom mouse cursor
│   │   ├── Guard.jsx           # Security guard reaction on art-touching
│   │   ├── Intro.jsx           # Gallery door entrance animation
│   │   ├── LightsToggle.jsx    # Dark/light mode toggle
│   │   ├── Marquee.jsx         # Scrolling meme ticker
│   │   ├── MemeCard.jsx        # 3D tilt meme card for grids
│   │   ├── MemeFrame.jsx       # Ornamental frame wrapper for memes
│   │   ├── Navbar.jsx          # Top navigation with wings dropdown
│   │   ├── PageTransition.jsx  # Route transition wrapper
│   │   ├── Plaque.jsx          # Museum plaque with abstract + quiz result
│   │   ├── RelatabilityMeter.jsx# Relatability voting widget
│   │   ├── RevealText.jsx      # Masked text reveal animation
│   │   └── ScrollProgress.jsx  # Top scroll progress bar
│   ├── data/
│   │   ├── memes.js            # Wings + meme collection (137 artifacts)
│   │   └── quiz.js             # 9 quiz questions, 4 memes per option, all 137 memes covered
│   ├── lib/
│   │   ├── intro.js            # Intro state management
│   │   └── sound.js            # Web Audio sound effects
│   ├── pages/
│   │   ├── About.jsx           # About the project + design notes
│   │   ├── Artifact.jsx        # Single meme exhibit page
│   │   ├── Guestbook.jsx       # Meme nomination form
│   │   ├── Home.jsx            # Lobby / landing page
│   │   ├── Quiz.jsx            # Personality quiz
│   │   ├── Ticket.jsx          # Ticket generator with canvas
│   │   ├── Timeline.jsx        # Meme history timeline
│   │   ├── Tour.jsx            # Guided tour with curtain transitions
│   │   └── Wing.jsx            # Wing gallery listing page
│   ├── App.jsx                 # Root app with routing
│   ├── main.jsx                # Entry point
│   └── index.css               # Tailwind theme + global styles
├── vercel.json                 # SPA routing rewrite config
└── vite.config.js              # Vite + Tailwind plugin config
```

## Adding Memes

1. Place the media file in `public/memes/`
2. Add a new entry in `src/data/memes.js` inside the `memes` array:

```js
{
  id: 'unique-slug',
  title: 'Meme Title',
  wing: 'avant-garde',           // or 'social-realism', 'existential-dread', 'absolute-nonsense'
  image: '/memes/your-file.mp4', // or .jpg, .png, etc.
  source: 'Origin / Platform',
  circa: '2024',
  featured: false,               // set true to make it "Masterpiece of the Month"
  abstract: 'First paragraph.\\n\\nSecond paragraph.',
  personality: 'You are...',
}
```

3. Add the meme's `id` to at least one option's `memes` array in `src/data/quiz.js` so it can appear as a quiz result

## Deployment

The project is configured for Vercel with SPA routing rewrites in `vercel.json`. To deploy:

```bash
npm run build
```

Then deploy the `dist/` directory to your preferred static host (Vercel, Netlify, etc.).

## The Curatorial Team

| Name | Role |
|------|------|
| Sandy Rosete | Lead Developer |
| Emanuel Pausal | Sub-Developer |
| Raizen Fernandez | Content & Research |
| Joshua Llanillo | UX & Interaction |
| Christel Ignacio | Documentation & QA |

## License

This is an academic project for a digital interface design course. All meme content belongs to their respective creators and is used here for educational and cultural commentary purposes.
