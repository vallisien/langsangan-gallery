import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Compass, Clock, HelpCircle, Ticket, MessageSquare, Info } from 'lucide-react'
import { wings } from '../data/memes'

const wingColors = {
  'avant-garde':       '#C8102E',
  'social-realism':    '#0038A8',
  'existential-dread': '#1A1A2E',
  'absolute-nonsense': '#FCD116',
}

const team = [
  { name: 'Sandy Rosete', role: 'Lead Developer', photo: '/team/sandy rosete.png' },
  { name: 'Emanuel Pausal', role: 'Sub-Developer', photo: '/team/emanuel pausal.png' },
  { name: 'Raizen Fernandez', role: 'Content & Research', photo: '/team/raizen fernandez.png' },
  { name: 'Joshua Llanillo', role: 'UX & Interaction', photo: '/team/joshua llanillo.png' },
  { name: 'Christel Ignacio', role: 'Documentation & QA', photo: '/team/christel ignacio.png' },
]

// How the elements & principles of art are applied
const design = [
  // ── ELEMENTS OF ART ──
  { t: 'Color', d: 'Cream and white base with crimson, yellow, and blue accents drawn from the Philippine flag. Each wing carries its own accent color to signal mood, theme, and gallery identity throughout the interface.' },
  { t: 'Line', d: 'Thin borders and rules separate sections like gallery walls. The timeline uses a vertical line as a continuous thread connecting eras, while the progress bars track the visitor\'s journey.' },
  { t: 'Shape & Form', d: 'Rectangular frames and plaques keep every exhibit uniform. Circular badges and dots mark wings, quiz results, and tour stops, creating clear visual hierarchy through geometric repetition.' },
  { t: 'Value', d: 'The dark ink masterpiece section contrasts sharply against the cream gallery floor. The intro doors, ticket stub, and plaque backgrounds shift from light to dark to signal shifts in context and mood.' },
  { t: 'Texture', d: 'Soft shadows, layered frames, and a glare effect on cards give a physical, printed feel. The MemeFrame component simulates a real ornamental frame with double borders and drop shadows.' },
  { t: 'Space', d: 'Generous white space lets each artifact breathe. The hero reserves a full viewport, exhibit pages avoid crowding, and wing cards maintain consistent padding to create visual rest between elements.' },
  { t: 'Perspective', d: '3D tilt on meme cards, floating parallax frames on the hero, and spring-drop animations create depth on a flat screen. The mouse-following spotlight adds an interactive layer of dimension.' },

  // ── PRINCIPLES OF ART ──
  { t: 'Balance', d: 'The frame-and-plaque layout balances image and information symmetrically. The quiz result screen centers the meme while distributing personality text and curator\'s notes evenly around it.' },
  { t: 'Contrast', d: 'Dark ink panels against cream backgrounds create dramatic shifts. Bold serif headlines paired with light body text, and solid accent blocks beside neutral space, ensure each section stands apart.' },
  { t: 'Emphasis', d: 'The featured masterpiece sits in a dark spotlight section with a mouse-following glow. Quiz results use accent-colored title plates to draw the eye immediately to the meme\'s name.' },
  { t: 'Rhythm', d: 'Repeating card grids, the scrolling marquee ticker, and the page-curtain transitions create a steady visual beat. The timeline\'s alternating left-right layout establishes a rhythmic reading pattern.' },
  { t: 'Pattern', d: 'Meme cards follow a consistent frame-then-label pattern across wings. The ticket\'s barcode, the perforation holes, and the flag stripes at the top establish repeating visual motifs tied to the theme.' },
  { t: 'Proportion', d: 'Clear size hierarchy between hero titles (9xl), section headers (5xl), exhibit titles (3xl), and body text (sm) guides the visitor\'s attention from the biggest statement down to the finest detail.' },
  { t: 'Harmony', d: 'One serif headline font (Playfair Display) and one clean body font (Poppins) keep the gallery consistent across every page. The Philippine flag color palette unifies all wings under one visual language.' },
]

const features = [
  { icon: Compass, title: 'Guided Tour', desc: 'A curtain-wipe walkthrough of every exhibit, with arrow-key navigation, a floor-plan map, and per-wing accent theming.' },
  { icon: Clock, title: 'Meme Timeline', desc: 'A scroll-driven vertical timeline tracing Filipino internet humor from the SMS era to today\'s TikTok soundbites, with era statistics and artifact links.' },
  { icon: HelpCircle, title: 'Personality Quiz', desc: 'A five-question quiz that scores answers against meme archetypes and reveals the visitor\'s inner meme, complete with personality analysis and curator\'s note.' },
  { icon: Ticket, title: 'Visitor Ticket', desc: 'A canvas-rendered, downloadable admission ticket personalized with the visitor\'s name and their quiz-assigned wing pass.' },
  { icon: MessageSquare, title: 'Guestbook', desc: 'A nomination form where visitors can submit memes they believe deserve a place in the permanent collection.' },
  { icon: Info, title: 'Interactive Details', desc: 'Custom cursor, ambient background music, a security guard who reacts when you touch the art, lights toggle, audio guides, and a relatability meter on each plaque.' },
]

// Inline SVG logos for each tool - self-contained, no external requests
const techLogos = {
  React: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
      <circle cx="12" cy="12" r="2" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </g>
    </svg>
  ),
  Vite: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
      <path d="M3 4l9 16 9-16-9 3-9-3z" fill="#646CFF" />
      <path d="M12 7l-6 1 6 10 6-10-6-1z" fill="#A800FF" />
      <path d="M12 7l-6 1 6 10V7z" fill="#FFD02E" opacity="0.6" />
    </svg>
  ),
  Framer: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
      <path d="M4 2h16v6H12l8 6v8H4v-6h8L4 10V2z" fill="#FF6B6B" />
      <path d="M4 8h8l8 6v8H4v-6h8L4 8z" fill="#1A1A2E" opacity="0.3" />
    </svg>
  ),
  Tailwind: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
      <path d="M12 4c-2 0-3.3 1-4 3 .7-1 1.7-1.3 3-1 1.3.3 2 1 3 1s2-.7 3-1c1.3-.3 2.3 0 3 1-.7-2-2-3-4-3-1.3 0-2.7.7-4 .7S12.7 4 12 4z" fill="#38BDF8" />
      <path d="M4 12c-2 0-3.3 1-4 3 .7-1 1.7-1.3 3-1 1.3.3 2 1 3 1s2-.7 3-1c1.3-.3 2.3 0 3 1-.7-2-2-3-4-3-1.3 0-2.7.7-4 .7S4.7 12 4 12z" fill="#0EA5E9" />
      <path d="M12 12c-2 0-3.3 1-4 3 .7-1 1.7-1.3 3-1 1.3.3 2 1 3 1s2-.7 3-1c1.3-.3 2.3 0 3 1-.7-2-2-3-4-3-1.3 0-2.7.7-4 .7S12.7 12 12 12z" fill="#7DD3FC" />
    </svg>
  ),
  Router: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
      <circle cx="12" cy="12" r="10" stroke="#CA4245" strokeWidth="2" />
      <path d="M8 12c0-2 1.5-4 4-4s4 2 4 4-1.5 4-4 4" stroke="#CA4245" strokeWidth="2" fill="none" />
      <circle cx="12" cy="12" r="1.5" fill="#CA4245" />
    </svg>
  ),
  Lucide: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
      <path d="M12 2l3 6 6 1-4.5 4 1 6L12 16l-5.5 3 1-6L3 9l6-1 3-6z" fill="#F59E0B" stroke="#D97706" strokeWidth="0.5" />
    </svg>
  ),
  WebAudio: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
      <rect x="9" y="3" width="6" height="12" rx="3" fill="#FF6B6B" />
      <path d="M9 11v2a3 3 0 006 0v-2" stroke="#FF6B6B" strokeWidth="1.5" fill="none" />
      <line x1="12" y1="15" x2="12" y2="20" stroke="#FF6B6B" strokeWidth="1.5" />
      <line x1="9" y1="20" x2="15" y2="20" stroke="#FF6B6B" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
}

const tech = [
  { label: 'React 19', desc: 'UI Framework', logo: 'React' },
  { label: 'Vite', desc: 'Build Tool', logo: 'Vite' },
  { label: 'Framer Motion', desc: 'Animation', logo: 'Framer' },
  { label: 'Tailwind CSS v4', desc: 'Styling', logo: 'Tailwind' },
  { label: 'React Router v7', desc: 'Routing', logo: 'Router' },
  { label: 'Lucide React', desc: 'Icons', logo: 'Lucide' },
  { label: 'Web Audio API', desc: 'Audio', logo: 'WebAudio' },
]

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
}

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      {/* ───────── HEADER ───────── */}
      <div className="flex items-center gap-6">
        <img
          src="/Lansangan Gallery_Logo.png"
          alt="Lansangan Gallery logo"
          className="h-20 w-20 shrink-0 mix-blend-multiply sm:h-28 sm:w-28"
        />
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-crimson">About the Gallery</p>
          <h1 className="mt-1 font-display text-5xl font-black leading-tight sm:text-6xl">The Project</h1>
        </div>
      </div>

      {/* ───────── INTRO ───────── */}
      <div className="mt-8 grid gap-8 md:grid-cols-5">
        <p className="md:col-span-3 text-lg font-light leading-relaxed text-ink/70">
          Lansangan Gallery (Museo ng Meme) is a digital interface design project that treats Filipino
          memes as cultural artifacts. The word <em className="text-ink">lansangan</em> — Tagalog for
          "street" — captures where these memes are born: in the feeds, group chats, and comment sections
          of the internet. Here, they are taken off the street and placed in a frame, inviting visitors to
          explore how viral humor narrates contemporary Filipino identity in digital spaces.
        </p>
        <div className="md:col-span-2">
          <div className="rounded border-l-4 border-crimson bg-cream/60 p-5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-crimson mb-2">Quick Facts</p>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between border-b border-ink/10 pb-1.5">
                <dt className="text-ink/50">Exhibits</dt>
                <dd className="font-semibold">100+ memes</dd>
              </div>
              <div className="flex justify-between border-b border-ink/10 pb-1.5">
                <dt className="text-ink/50">Wings</dt>
                <dd className="font-semibold">4 galleries</dd>
              </div>
              <div className="flex justify-between border-b border-ink/10 pb-1.5">
                <dt className="text-ink/50">Eras documented</dt>
                <dd className="font-semibold">Early 2000s → Present</dd>
              </div>
              <div className="flex justify-between pb-1">
                <dt className="text-ink/50">Admission</dt>
                <dd className="font-semibold text-crimson">Free</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* ───────── CURATOR'S STATEMENT ───────── */}
      <motion.section {...reveal} className="mt-16 border-l-4 border-sun bg-cream/60 p-8">
        <h2 className="text-xs uppercase tracking-[0.3em] text-crimson">Curator's Statement</h2>
        <div className="mt-4 space-y-4 font-display text-xl leading-relaxed text-ink/80">
          <p>
            Memes are the folk art of the internet. They are created collectively, shared freely, and
            understood instinctively — no gallery wall required. Yet they carry the same cultural weight
            as any traditional art form: they document what a people find funny, what they struggle with,
            and what they refuse to take seriously.
          </p>
          <p>
            In the Philippines, where humor is both coping mechanism and social commentary, memes do
            more than entertain. They preserve the teleserye lines we quote to death, the political
            frustrations we mask in satire, the academic panic we bond over, and the absurdist chaos we
            embrace without question. Each meme in this collection is a fragment of contemporary Filipino
            consciousness — a snapshot of what we collectively felt, laughed at, and passed on.
          </p>
          <p>
            By placing them in ornamental frames, writing curator's abstracts, and assigning them to
            museum wings, Lansangan Gallery asks a simple question: <em>What happens when we treat the
            internet's loudest, fastest, most disposable art form with the reverence of a museum?</em> The
            answer, we think, is that the memes were always more than jokes. They were always artifacts.
            We just hadn't built the gallery yet.
          </p>
        </div>
      </motion.section>

      {/* ───────── THE FOUR WINGS ───────── */}
      <section className="mt-16">
        <h2 className="text-xs uppercase tracking-[0.3em] text-crimson">The Exhibition Wings</h2>
        <p className="mt-2 font-display text-3xl font-black sm:text-4xl">Four Rooms, One Conversation</p>
        <p className="mt-3 max-w-2xl text-sm font-light text-ink/60">
          The collection is organized into four thematic wings, each representing a distinct vein of
          Filipino digital culture. Every wing carries its own accent color drawn from the Philippine flag.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {wings.map((w, i) => (
            <motion.div
              key={w.slug}
              {...reveal}
              className="group relative overflow-hidden border border-ink/15 bg-[#FFFDF8] p-6 transition hover:border-ink hover:shadow-lg"
            >
              <div className="flex items-start gap-4">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-black text-white"
                  style={{ backgroundColor: wingColors[w.slug] }}
                >
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold leading-tight">{w.name}</h3>
                  <p className="mt-0.5 text-xs uppercase tracking-[0.2em] text-ink/50">{w.subtitle}</p>
                  <p className="mt-2 text-sm font-light leading-relaxed text-ink/70">{w.description}</p>
                  <Link
                    to={`/wing/${w.slug}`}
                    className="mt-3 inline-block text-xs uppercase tracking-widest text-crimson transition hover:gap-3"
                    style={{ color: wingColors[w.slug] }}
                  >
                    Enter this wing →
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ───────── FEATURES ───────── */}
      <section className="mt-16">
        <h2 className="text-xs uppercase tracking-[0.3em] text-crimson">Interactions & Features</h2>
        <p className="mt-2 font-display text-3xl font-black sm:text-4xl">Beyond The Frame</p>
        <p className="mt-3 max-w-2xl text-sm font-light text-ink/60">
          The gallery isn't just a static collection. Every visitor gets a personalized experience — from
          finding out which meme they are to walking away with a souvenir ticket.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              {...reveal}
              className="border border-ink/15 bg-[#FFFDF8] p-6 transition hover:border-ink hover:shadow-md"
            >
              <f.icon className="text-crimson" size={24} />
              <h3 className="mt-3 font-display text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-ink/70">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ───────── DESIGN NOTES ───────── */}
      <section className="mt-16">
        <h2 className="text-xs uppercase tracking-[0.3em] text-crimson">Design Notes</h2>
        <p className="mt-2 font-display text-3xl font-black sm:text-4xl">Elements & Principles of Art</p>
        <p className="mt-3 max-w-2xl text-sm font-light text-ink/60">
          The interface applies traditional art theory to a digital space. The first row covers the seven
          elements of art; the second row covers the seven principles of design. Each decision — from color
          to rhythm — maps to a specific element or principle.
        </p>
        <div className="mt-8 grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2">
          {design.map((item) => (
            <motion.div key={item.t} {...reveal} className="bg-[#FFFDF8] p-5">
              <h3 className="font-display text-lg font-bold">{item.t}</h3>
              <p className="mt-1 text-sm font-light leading-relaxed text-ink/70">{item.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ───────── TECHNOLOGY ───────── */}
      <motion.section {...reveal} className="mt-16">
        <h2 className="text-xs uppercase tracking-[0.3em] text-crimson">Built With</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {tech.map((t) => (
            <motion.div
              key={t.label}
              whileHover={{ y: -4 }}
              className="flex items-center gap-3 rounded-lg border border-ink/15 bg-[#FFFDF8] px-5 py-4 transition hover:border-ink hover:shadow-md"
            >
              {techLogos[t.logo]}
              <div>
                <p className="text-sm font-semibold leading-tight">{t.label}</p>
                <p className="text-[10px] uppercase tracking-widest text-ink/40">{t.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ───────── TEAM ───────── */}
      <section className="mt-16">
        <h2 className="text-xs uppercase tracking-[0.3em] text-crimson">The Curatorial Team</h2>
        <p className="mt-2 font-display text-3xl font-black sm:text-4xl">Behind The Frames</p>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {team.map((m, i) => (
            <motion.div key={i} {...reveal} className="text-center">
              <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border-2 border-ink/80 bg-cream">
                <img
                  src={m.photo}
                  alt={m.name}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
                <span
                  className="flex h-full w-full items-center justify-center font-display text-2xl font-black text-ink/70"
                  style={{ display: 'none' }}
                >
                  {m.name[0]}
                </span>
              </div>
              <p className="mt-3 font-semibold">{m.name}</p>
              <p className="text-xs uppercase tracking-widest text-flagblue">{m.role}</p>
            </motion.div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-ink/40">
          A multidisciplinary team handling development, content research, UX design, and quality assurance to bring this project to life.
        </p>
      </section>

      {/* ───────── CTA ───────── */}
      <motion.section
        {...reveal}
        className="mt-20 border-t-4 border-sun bg-ink p-6 sm:p-10 text-center text-cream"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-sun">Ready to explore?</p>
        <h2 className="mt-4 font-display text-3xl font-black sm:text-4xl">Step into the gallery</h2>
        <p className="mx-auto mt-4 max-w-md font-light text-cream/70">
          Walk the wings, take the quiz, grab your ticket, and discover which Filipino meme lives inside you.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="bg-sun px-6 py-3 text-sm uppercase tracking-widest text-ink transition hover:bg-cream"
          >
            Enter the lobby
          </Link>
          <Link
            to="/quiz"
            className="border border-cream/30 px-6 py-3 text-sm uppercase tracking-widest text-cream transition hover:bg-crimson hover:border-crimson"
          >
            Which meme are you?
          </Link>
          <Link
            to="/tour"
            className="border border-cream/30 px-6 py-3 text-sm uppercase tracking-widest text-cream transition hover:bg-crimson hover:border-crimson"
          >
            Guided tour
          </Link>
        </div>
      </motion.section>
    </div>
  )
}
