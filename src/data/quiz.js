// "Which meme are you?" Each option gives graduated points to its memes:
// position 0 → 4 pts, position 1 → 3, position 2 → 2, position 3 → 1.
// The ids must match the ids in memes.js.
export const questions = [
  {
    q: "It's a free Friday night. What are you doing?",
    options: [
      { text: 'Rewatching a teleserye and crying at the same scene again', memes: ['bakit-parang-kasalanan-ko', 'dalagang-pilipina', 'kara-mia', 'story-of-my-life'] },
      { text: 'Doing an unprompted, very passionate performance alone', memes: ['aljur-abrenica-ooohhhh', 'keratin', 'maui-wowie', 'talk-dirty-to-me'] },
      { text: 'Going feral on the group chat with memes nobody asked for', memes: ['hatdog', 'avisala', 'kagat-na', 'alam-mo-joy-sobrang-saya-ko'] },
      { text: 'Sleeping through plans you made two weeks ago', memes: ['ay-nakatulog', 'first-day-of-class', 'kween-leng-leng', 'crying-while-typing'] },
    ],
  },
  {
    q: "Someone wrongs you. Your immediate reaction is:",
    options: [
      { text: 'Screaming at them for making terrible decisions', memes: ['maiipit-ka-ngani', 'birthday-ko', 'oh-my-god-birthday-mo', 'putok-blush'] },
      { text: 'Posting an unhinged but polished video response', memes: ['pag-tumingin-ka-akin-ka', 'it-really-hurts', 'gaia-polyhymnia', 'na-vertigo-ako'] },
      { text: 'Pretending nothing happened while internally combusting', memes: ['alden-richards-tingin', 'shy-type', 'maymay', 'gigil'] },
      { text: 'A 30-second monologue nobody can follow', memes: ['esophagus-esophagus', 'advance-ako-mag-isip', 'listen-look-and-listen-and-learn', 'pano-mo-nasabi'] },
    ],
  },
  {
    q: "What's your signature move at a party?",
    options: [
      { text: 'The dramatic entrance with rehearsed confidence', memes: ['dalagang-pilipina', 'tayo-ay-nasa-fine-dining-restaurant', 'sobrang-latina', 'hot-maria-clara'] },
      { text: 'The "I didn\'t know I was performing until I was already performing"', memes: ['aljur-abrenica-ooohhhh', 'say-my-name', 'zebbiana-cover', 'lipbite'] },
      { text: 'Sitting in the corner observing everyone like a documentary', memes: ['alden-richards-tingin', 'maria-clara', 'bea-binene-nakawala', 'sabi-ko-trim-lang'] },
      { text: 'Getting everyone to do a chaotic group dance nobody practiced', memes: ['dinorobong-tubo', 'patawad-kamote', 'do-you-wanna-play-with-me', 'pasimple'] },
    ],
  },
  {
    q: "Which describes your energy most accurately?",
    options: [
      { text: 'Quietly unhinged but somehow always right', memes: ['depende-kung-3-yan', 'alice-guo-karen-davila-interview', 'bakit-ako-matatakot', 'miriam-defensor-santiago'] },
      { text: 'Theatrical, expressive, and living for the moment', memes: ['i-like-the-view', 'georgia-water-gun', 'jose-mari-chan', 'love-joy-hope'] },
      { text: 'Chaotic neutral — you confuse yourself too', memes: ['123-go-kanya-kanya-na', 'ice-cream-yummy', 'pipi-vs-ongoloid', 'street-surfer'] },
      { text: 'Effortlessly viral without trying', memes: ['ay-barbie-sabi-ko-na', 'buenos-dias-de-almoranas', 'i-love-chicken-nuggets', 'buntis-ba-si-marian'] },
    ],
  },
  {
    q: "Pick the statement that most applies to you:",
    options: [
      { text: '"I was ahead of my time and I have receipts"', memes: ['anak-itabi-mo-ako-na', 'advance-ako-mag-isip', 'bato-pumasok', 'bato-run'] },
      { text: '"I am going through something and it is cinematic"', memes: ['bakit-parang-kasalanan-ko', 'iskrambol', 'exciting-part', 'sandale'] },
      { text: '"I peaked in a single viral moment and I own it"', memes: ['pitik-queen', 'sumakses-ka-eh', 'tnt-girl-crying-then-posing', 'sino-nag-aano-ano-diyan'] },
      { text: '"I said what I said and I stand by my esophagus"', memes: ['esophagus-esophagus', 'nagkaon-ka-na-lab', 'napkin', 'nasan-ang-sabaw'] },
    ],
  },
  {
    q: "How do you handle work or school stress?",
    options: [
      { text: 'Crying while typing through the deadline', memes: ['otlum', 'crying-while-typing', 'my-family-oh-my-god', 'oh-ulol'] },
      { text: 'Channeling pure rage into productivity', memes: ['bahala-na-kayo-basta-ako-nakaangat-na', 'wala-akong-pakialam', 'sara-pt', 'bobo'] },
      { text: 'Coping with absurd humor and distraction', memes: ['ops-ops-ops', 'good-luck-forgetting-my-eyes', 'pero-nay-aminin-mo', 'hala-ka'] },
      { text: 'Performing like everything is fine', memes: ['alden-dila-photo', 'kuya-natanggal', 'keep-bleedin-hubad-version', 'malunggay-girls'] },
    ],
  },
  {
    q: "What's your social media presence like?",
    options: [
      { text: 'High-energy content creator energy', memes: ['hello-po-team-ryzza', 'i-abby-salle-na-yan', 'juskopo-juskopo', 'what-hafen-vela'] },
      { text: 'Pure shitposting and absurd commentary', memes: ['esmiringhoy', 'mesa-baso', 'my-pronouns-are-he-him', 'putangina'] },
      { text: 'Aesthetic queen with iconic vibes', memes: ['kween-yasmin', 'all-purpose-kween', 'mata-mo-nag-ibang-bansa', 'vice-ganda-y2k'] },
      { text: 'Political commentary and activism', memes: ['ibaba-ang-presyo-ng-bigas-at-fishball', 'jonel', 'lumaki-po-ako-sa-farm-your-honor', 'mar-roxas-traffic-enforcer'] },
    ],
  },
  {
    q: "What's your life philosophy?",
    options: [
      { text: 'Embrace the chaos and keep dancing through it', memes: ['dante-gulapa', 'sierra-madre-baddie', 'she-got-away', 'lebron'] },
      { text: 'Be unapologetically yourself, consequences be damned', memes: ['kaya-mo-yan-crush-kita', 'goodness-gracious', 'peter-jackson', 'asias-texas'] },
      { text: 'Fight for justice and call out the nonsense', memes: ['harry-roque-bleh', 'wala-na-finish-na', 'gandahan-niyo-memes-ko', 'happy-happy-yes'] },
      { text: 'Nothing matters, embrace the absurd', memes: ['titikman', 'walang-kanin-buseng', 'distansiya-kamay', 'robin-in-heat'] },
    ],
  },
  {
    q: "When things get tough, what do you do?",
    options: [
      { text: 'Push through with unshakeable confidence', memes: ['fei-shang-gao-shing', 'saan-niyo-siya-dalahen', 'gusto-ko-maging-criminal', 'dunk-it-jonathan'] },
      { text: 'Dream big and perform through the pain', memes: ['open-open-fek-fek', 'pabebe-girls', 'pabebe-wave', 'pwede-nang-mangarap'] },
      { text: 'Find humor in the struggle', memes: ['sir-tapos-na-po', 'tadtad', 'the-biggest-beef-steak', 'kimmy-go-dong-hae'] },
      { text: 'Accept it and move on with quiet dignity', memes: ['bakit-ka-nang-iistorbo-ng-tulog', '300-lang', 'lalaki-ako-sir', 'ngayon-tayo-ay-mag-luluto-na'] },
    ],
  },
]
