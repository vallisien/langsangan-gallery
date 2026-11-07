import AudioGuide from './AudioGuide'
import RelatabilityMeter from './RelatabilityMeter'

// The museum plaque shown next to each artifact
export default function Plaque({ meme, wing, isQuizResult = false, accentColor = '#C8102E' }) {
  const abstract = meme.abstract
  const rows = [
    ['Source', meme.source],
    ['Circa', meme.circa],
    ['Wing', wing?.name],
  ]

  return (
    <aside className="border-t-4 border-sun bg-ink p-6 text-cream sm:p-8">
      <p className="text-[11px] uppercase tracking-[0.3em] text-sun">Exhibit Plaque</p>
      <h1 className="mt-2 font-display text-3xl font-black leading-tight sm:text-4xl">{meme.title}</h1>

      <dl className="mt-6 space-y-3 text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="flex gap-4 border-b border-cream/15 pb-2">
            <dt className="w-24 shrink-0 pt-0.5 text-xs uppercase tracking-widest text-cream/50">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      {/* ── QUIZ RESULT PERSONALITY BLOCK ── */}
      {isQuizResult && meme.personality && (
        <div
          className="mt-6 rounded border-l-4 p-4"
          style={{ borderColor: accentColor, backgroundColor: 'rgba(255,255,255,0.05)' }}
        >
          <p
            className="text-[10px] uppercase tracking-[0.3em] mb-2"
            style={{ color: accentColor }}
          >
            You are this meme
          </p>
          <p className="text-sm font-light leading-relaxed text-cream/85">
            {meme.personality}
          </p>

          {/* Abstract snippet */}
          <div className="mt-4 border-t border-cream/10 pt-4">
            <p className="text-[10px] uppercase tracking-widest text-cream/40 mb-2">
              Curator's note
            </p>
            <p className="text-xs font-light leading-relaxed text-cream/60">
              {abstract.split('\n\n')[0]}
            </p>
          </div>
        </div>
      )}

      <h2 className="mt-6 text-xs uppercase tracking-[0.25em] text-sun">Curator's Abstract</h2>
      <div className="mt-2 space-y-3 font-light leading-relaxed text-cream/85 text-justify">
        {abstract.split('\n\n').map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <AudioGuide key={meme.id + abstract} text={`${meme.title}. ${abstract}`} />
      <RelatabilityMeter key={meme.id} id={meme.id} />
    </aside>
  )
}
