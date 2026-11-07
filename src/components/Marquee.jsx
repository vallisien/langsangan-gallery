// Endlessly scrolling "Now Showing" ticker
const ticker = [
  'Now Showing',
  'Hatdog!',
  'Birthday Ko?',
  'Bakit Parang Kasalanan Ko?',
  'Avisala!',
  'Ay Nakatulog!',
  'Esophagus, Esophagus',
  'Papunta Pa Lang Tayo Sa Exciting Part',
  'It Really Hurts, Ang Mag-Mahal Ng Ganito',
  'Sabi Ko Trim Lang',
  'Kuya, Natanggal',
  'Na-Vertigo Ako',
  'Open Open Fek Fek',
  'Sandaleeee!',
  'Sino Nag-Aano Ano Diyan?!',
  'Juskopo! Juskopo!',
  'Buenos Dias De Almoranas',
  'Oh My God, Birthday Mo?!',
  'Free Admission',
  'Kaya Mo \'Yan, Crush Kita!',
  'Say My Name, Say My Name',
  'Love, Joy, Hope!',
  'Hot Maria Clara',
  'All-Purpose Kween',
  'Pwede Nang Mangarap',
]

export default function Marquee() {
  const row = [...ticker, ...ticker]

  return (
    <div className="overflow-hidden border-y-2 border-ink bg-sun py-3">
      <div className="animate-marquee flex w-max whitespace-nowrap font-display text-2xl font-black uppercase hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 pr-10">
            {t}
            <span className="text-crimson">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}