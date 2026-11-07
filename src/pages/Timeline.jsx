import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import { playSound } from '../lib/sound'

const eras = [
  {
    years: 'Early 2000s',
    color: '#0038A8',
    title: 'The Text Brigade Era',
    subtitle: 'SMS · Forwarded Emails · Chain Messages',
    summary:
      'Before Facebook, Filipino humor lived in the inbox. Jokes, hugot lines, and prayer chains were forwarded by the millions — the Philippines was the undisputed texting capital of the world. Comedy traveled at Php 1 per SMS.',
    artifacts: [],
    stat: '~300M texts sent daily in PH (2004)',
    preview: '/memes/1.jpg',
  },
  {
    years: 'Late 2000s',
    color: '#FCD116',
    title: 'Friendster & Early Social Media',
    subtitle: 'Photo Captions · Bulletin Boards · Multiply',
    summary:
      'Friendster profiles, Multiply blogs, and photo caption wars introduced Filipinos to shareable digital humor. The first "reaction photos" emerged here — candid shots of friends paired with witty captions that spread through testimonials and bulletins.',
    artifacts: [],
    stat: 'PH had 4M+ Friendster users at its peak',
    preview: '/memes/2.jpg',
  },
  {
    years: '2010–2013',
    color: '#C8102E',
    title: 'Facebook Pages & Hugot Culture',
    subtitle: 'Relatable Pages · Image Macros · Teleserye Clips',
    summary:
      'Philippine Facebook exploded with relatable pages and hugot lines. Teleserye drama went from TV screens to timelines. Films like Four Sisters and a Wedding (2013) and shows like The Gift gave birth to iconic reaction images — "Bakit parang kasalanan ko?" became everyday digital vocabulary.',
    artifacts: ['bakit-parang-kasalanan-ko', 'hatdog'],
    stat: 'PH became the #1 most engaged FB country per capita',
    preview: '/memes/3.jpg',
  },
  {
    years: '2014–2016',
    color: '#0038A8',
    title: 'The Viral Video Boom',
    subtitle: 'Facebook Video · Celebrity Moments · Street Content',
    summary:
      "Facebook's autoplay video feature turned casual mobile recordings into national phenomena. Street dance videos, live performances gone wrong, and unscripted celebrity moments became the new prime-time entertainment. \"Talk Dirty to Me\" and \"Story of My Life\" defined this era of unfiltered, chaotic joy.",
    artifacts: ['talk-dirty-to-me', 'story-of-my-life'],
    stat: 'Facebook video views grew 100% every 6 months globally (2015)',
    preview: '/memes/4.jpg',
  },
  {
    years: '2017–2019',
    color: '#FCD116',
    title: 'The Rise of the Character Meme',
    subtitle: 'Reaction Images · Noontime TV · Celebrity Archetypes',
    summary:
      "This era crowned specific expressions and personas as universal digital language. \"Birthday ko?\" from It's Showtime, \"KeRAtin\" from a shampoo ad, and Alden Richards's blank stare from The Gift became the go-to reaction templates for Filipino netizens expressing confusion, confidence, and chaos.",
    artifacts: ['birthday-ko', 'keratin', 'alden-richards-tingin'],
    stat: "It's Showtime averaged 4M+ viewers daily",
    preview: '/memes/alden richards tingin.jpg',
  },
  {
    years: '2019–2020',
    color: '#C8102E',
    title: 'Mimiyuuuh & The Confidence Revolution',
    subtitle: 'Viral Challenges · Gender Fluidity · TikTok Migration',
    summary:
      'Content creator Mimiyuuuh redefined Filipino internet culture by pairing viral audio tracks with hyper-confident, gender-fluid performances. The Dalagang Pilipina challenge subverted the conservative Maria Clara archetype. "It Really Hurts" brought 2000s OPM into TikTok feeds. These weren\'t just trends — they were statements.',
    artifacts: ['dalagang-pilipina', 'it-really-hurts'],
    stat: 'Mimiyuuuh gained 1M+ followers in under 6 months',
    preview: '/memes/5.png',
  },
  {
    years: '2020–2022',
    color: '#0038A8',
    title: 'Pandemic Meme Culture',
    subtitle: 'Lockdown Content · TikTok · Zoom Fails',
    summary:
      'COVID-19 lockdowns turned the entire country into content creators. TikTok surged as the primary meme delivery system. Filipino families produced unscripted viral gold — "Ay Barbie, Sabi Ko Na" captured a boy\'s unguarded joy with a Barbie doll, dismantling gender toy norms in 30 seconds flat.',
    artifacts: ['ay-barbie-sabi-ko-na'],
    stat: 'TikTok PH downloads grew 300%+ during ECQ (2020)',
    preview: '/memes/6.jpg',
  },
  {
    years: '2023–Present',
    color: '#FCD116',
    title: 'The Audio Meme & Absurdist Era',
    subtitle: 'Viral Soundbites · Dance Trends · Digital Folklore',
    summary:
      'Sound is now the primary meme medium. From Aljur Abrenica\'s operatic belting to Kween Yasmin\'s esophagus monologue and the Dinorobong Tubo glitch dance — Filipino internet humor has entered full absurdism. These aren\'t jokes. They are cultural artifacts of a generation processing reality through deliberate nonsense.',
    artifacts: ['aljur-abrenica-ooohhhh', 'esophagus-esophagus', 'dinorobong-tubo'],
    stat: 'PH ranks Top 3 globally for TikTok time spent (2024)',
    preview: '/memes/7.jpg',
  },
]

// ── MOBILE CARD ──────────────────────────────────────────────────────────────
// A self-contained card with preview image, colored top border, and all era info.
function MobileEraCard({ era, index }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
      onViewportEnter={() => playSound('hover')}
      className="overflow-hidden rounded-xl border border-ink/10 bg-white shadow-md"
    >
      {/* Colored stripe + preview image */}
      <div className="relative h-36 w-full overflow-hidden" style={{ borderTop: `4px solid ${era.color}` }}>
        {era.preview ? (
          <img
            src={era.preview}
            alt={era.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full" style={{ backgroundColor: `${era.color}15` }} />
        )}
        {/* Gradient overlay for readability */}
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent" />
        {/* Year badge */}
        <span
          className="absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest text-white"
          style={{ backgroundColor: era.color }}
        >
          {era.years}
        </span>
      </div>

      {/* Card body */}
      <div className="p-5">
        <h2 className="font-display text-xl font-black leading-tight">{era.title}</h2>
        <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ink/50">{era.subtitle}</p>
        <p className="mt-3 text-sm font-light leading-relaxed text-ink/70">{era.summary}</p>

        {/* Stat pill */}
        <div
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-cream px-3 py-1.5 text-xs text-ink/60"
        >
          <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: era.color }} />
          <span>{era.stat}</span>
        </div>

        {/* Artifact links */}
        {era.artifacts.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {era.artifacts.map((id) => (
              <Link
                key={id}
                to={`/artifact/${id}`}
                className="rounded-full border border-ink/20 px-3 py-1.5 text-xs uppercase tracking-widest text-ink/60 transition hover:border-crimson hover:text-crimson"
                onClick={() => playSound('click')}
              >
                → View artifact
              </Link>
            ))}
          </div>
        )}
      </div>
    </motion.li>
  )
}

// ── DESKTOP ROW ───────────────────────────────────────────────────────────────
// Alternating left/right two-column layout with the timeline track.
function DesktopEraRow({ era, index }) {
  const isLeft = index % 2 === 0

  return (
    <li className="relative mb-20 grid grid-cols-2 gap-16">
      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 400, damping: 18, delay: 0.1 }}
        className="absolute left-1/2 top-3 z-10 -translate-x-1/2"
      >
        <div
          className="h-6 w-6 rounded-full border-4 border-[#FFFDF8] shadow-lg"
          style={{ backgroundColor: era.color }}
        />
      </motion.div>

      {/* Text content */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50, y: 20 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        onViewportEnter={() => playSound('hover')}
        className={isLeft ? 'col-start-1 pr-8 text-right' : 'col-start-2 pl-8'}
      >
        <motion.span
          className="inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest text-white"
          style={{ backgroundColor: era.color }}
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25, duration: 0.4 }}
        >
          {era.years}
        </motion.span>

        <h2 className="mt-3 font-display text-2xl font-black leading-tight lg:text-3xl">{era.title}</h2>
        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ink/50">{era.subtitle}</p>
        <p className="mt-3 font-light leading-relaxed text-ink/70 text-justify">{era.summary}</p>

        <motion.div
          className={`mt-3 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream px-3 py-1.5 text-xs text-ink/60 ${isLeft ? 'flex-row-reverse' : ''}`}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: era.color }} />
          {era.stat}
        </motion.div>

        {era.artifacts.length > 0 && (
          <div className={`mt-4 flex flex-wrap gap-2 ${isLeft ? 'justify-end' : ''}`}>
            {era.artifacts.map((id) => (
              <Link
                key={id}
                to={`/artifact/${id}`}
                className="rounded-full border border-ink/20 px-3 py-1 text-xs uppercase tracking-widest text-ink/60 transition hover:border-crimson hover:text-crimson"
                onClick={() => playSound('click')}
              >
                → View artifact
              </Link>
            ))}
          </div>
        )}
      </motion.div>

      {/* Preview image */}
      {era.preview && (
        <motion.div
          initial={{ opacity: 0, x: isLeft ? 50 : -50, y: 20 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className={isLeft ? 'col-start-2 pl-8' : 'col-start-1 row-start-1 pr-8'}
        >
          <div className="overflow-hidden border-2 shadow-xl" style={{ borderColor: era.color }}>
            <img
              src={era.preview}
              alt={era.title}
              className="h-52 w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </motion.div>
      )}
    </li>
  )
}

export default function Timeline() {
  const ref = useRef(null)
  const mobileRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90%', 'end 50%'] })
  const { scrollYProgress: mobileScrollY } = useScroll({ target: mobileRef, offset: ['start 90%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 25 })
  const mobileScaleY = useSpring(mobileScrollY, { stiffness: 80, damping: 25 })

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-5 sm:py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="text-xs uppercase tracking-[0.35em] text-crimson">Meme Timeline</p>
        <h1 className="mt-3 font-display text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
          How Pinoy Humor Traveled
        </h1>
        <p className="mt-4 max-w-2xl text-base font-light text-ink/70 sm:mt-6 sm:text-lg">
          From P1 text messages to viral TikTok soundbites — two decades of Filipino internet culture, preserved as digital folklore.
        </p>
      </motion.div>

      {/* Stats bar */}
      <motion.div
        className="mt-8 grid grid-cols-3 gap-2 border-t border-b border-ink/10 py-5 sm:mt-10 sm:flex sm:flex-wrap sm:gap-6 sm:py-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {[
          { label: 'Eras documented', value: eras.length },
          { label: 'Years covered', value: '20+' },
          { label: 'Platforms', value: 'SMS → TikTok' },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-display text-2xl font-black text-crimson sm:text-3xl">{s.value}</p>
            <p className="mt-1 text-[9px] uppercase tracking-widest text-ink/50 sm:text-xs">{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* ── MOBILE: card stack (< md) ── */}
      <div ref={mobileRef} className="relative mt-10 md:hidden">
        {/* Track */}
        <div className="absolute bottom-0 left-3 top-0 w-0.5 bg-ink/10" />
        {/* Scroll progress fill */}
        <motion.div
          style={{ scaleY: mobileScaleY }}
          className="absolute bottom-0 left-3 top-0 w-0.5 origin-top bg-crimson"
        />
        <ol className="flex flex-col gap-5 pl-10">
          {eras.map((era, i) => (
            <MobileEraCard key={era.years} era={era} index={i} />
          ))}
        </ol>
      </div>

      {/* ── DESKTOP: alternating two-column timeline (≥ md) ── */}
      <div ref={ref} className="relative mt-16 hidden md:block">
        {/* Track */}
        <div className="absolute bottom-0 left-1/2 top-0 w-0.5 bg-ink/10" />
        {/* Scroll progress fill */}
        <motion.div
          style={{ scaleY }}
          className="absolute bottom-0 left-1/2 top-0 w-0.5 origin-top bg-crimson"
        />

        <ol>
          {eras.map((era, i) => (
            <DesktopEraRow key={era.years} era={era} index={i} />
          ))}
        </ol>

        {/* End marker */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          className="relative left-1/2 flex -translate-x-1/2 items-center justify-center"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-crimson text-cream text-xs font-bold">
            Now
          </div>
        </motion.div>
      </div>

      {/* Footer CTA */}
      <motion.div
        className="mt-16 border-t border-ink/10 pt-10 text-center sm:mt-20 sm:pt-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-display text-xl font-bold sm:text-2xl">The archive is still growing.</p>
        <p className="mt-2 text-sm text-ink/60 sm:text-base">Browse the collection or nominate a meme for the permanent exhibition.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
          <Link
            to="/wing/avant-garde"
            className="w-full bg-ink px-6 py-3 text-sm uppercase tracking-widest text-cream transition hover:bg-crimson sm:w-auto"
          >
            Browse the collection
          </Link>
          <Link
            to="/guestbook"
            className="w-full border border-ink px-6 py-3 text-sm uppercase tracking-widest transition hover:bg-sun sm:w-auto"
          >
            Nominate a meme
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
