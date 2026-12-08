// VisaKids page words. Run: node _tools/make-app-pages.js visakids
// Free / Pro split from _VisaStoreListings/VisaKids/listing.md. Children's app: the page speaks to parents,
// no pushy buying words (Google Families policy spirit) – Pro is a grown-up decision.
module.exports = {
  id: "visagie.philip.visakids",
  title: "VisaKids – maths and spelling for Grade RR to Grade 3, every word spoken",
  description: "A 5-minute daily practice for children from Grade RR to Grade 3: maths with fruit pictures first, spelling where every word is spoken, shapes, typing with a shark, missions and a sticker album. No accounts, works offline. Made in South Africa.",
  hero: {
    kicker: "Grade RR · Grade 1 · Grade 2 · Grade 3",
    title: 'Little sums. <span class="shine">Big smiles.</span>',
    lede: "Five minutes a day with our little springbok: maths that starts with fruit pictures, words that are read out loud, and fireworks for every right answer. Made for children who can't read yet – and the ones who just started.",
    chips: ["🍎 Maths with pictures", "🔊 Every word spoken", "🔤 Spelling & phonics", "🔺 Shapes & sayings", "🦈 Typing with a shark", "🚢 Missions", "⭐ 150 stickers", "📴 Works offline", "🔒 No accounts"],
    stage: [["s1.webp", "s2.webp", "s3.webp", "s5.webp", "s6.webp", "s8.webp"], "s4.webp", "s7.webp"],
    orbits: [
      { t: "🎆 Well done!", pos: "left:2%;top:12%" },
      { t: "2 + 3 = 5 🍎", c: "g", pos: "right:0;top:56%" },
      { t: "⭐ 5-day streak", c: "c", pos: "left:6%;bottom:8%" },
    ],
  },
  ticker: ["Maths with fruit pictures", "Every word read aloud", "Grade RR to Grade 3", "Mistakes are OK – try again", "Spelling, 3- to 5-letter words",
    "Typing with a shark", "Sink the Titanic mission", "150 stickers to collect", "No accounts, no chat", "Works offline"],
  stats: [
    { t: "5 min", label: "a day – one short training" },
    { n: 14, label: "maths levels, from counting to 100" },
    { n: 150, label: "stickers to collect" },
    { t: "Once", label: "Pro is a once-off – no subscription" },
  ],
  showcase: {
    kicker: "What it can do", title: "Learning that feels like play.",
    lede: "Short rounds, a voice that reads everything, and a springbok that cheers your child on.",
    tiles: [
      { title: "Today's training", tag: "free", img: "s1.webp", text: "One button: 10 questions mixed from maths, words and fun. Stars and a streak make it a daily habit." },
      { title: "Maths with pictures", tag: "free", img: "s2.webp", text: "2 apples and 3 bananas – which picture has 5 fruit? Numbers come slowly, later." },
      { title: "Every word spoken", tag: "free", img: "s3.webp", text: "Letters, words and sentences are read aloud by a warm voice – tap the speaker to hear it again." },
      { title: "Typing with the shark", tag: "free", img: "s5.webp", text: "Type fast enough and the springbok swims to the beach before the shark catches him." },
      { title: "Missions", tag: "free", img: "s6.webp", text: "Every right answer helps: sink the Titanic, fly to the Moon, hatch a dino egg." },
      { title: "Sticker album", tag: "free", img: "s7.webp", text: "Earn shiny stickers for pets, farm animals and more – 150 to collect." },
      { title: "Sums to 100 & times tables", tag: "pro", img: "s8.webp", text: "Maths levels 9–14: sums to 20 and 100, sharing, times 2, 5 and 10, and dividing." },
    ],
  },
  walk: {
    kicker: "Tutorial · 1 minute", title: "The first five minutes.",
    lede: "From opening the app to the first sticker.",
    steps: [
      { shot: "s1.webp", title: "Tap Today's training", text: "On the home screen tap <b>Today's training</b> – 10 short questions from maths, words and fun." },
      { shot: "s10.webp", title: "Listen and tap", text: "The voice reads the question. Stuck? Tap <b>👆 Count with me</b> and the fruit is counted out loud." },
      { shot: "s4.webp", title: "Right? Fireworks!", text: "A right answer gets fireworks and a happy springbok. Wrong? A funny sound and <b>try again</b> – never a scolding." },
      { shot: "s6.webp", title: "Missions & stickers", text: "Every right answer counts towards the mission – finish it to win new stickers for the album." },
    ],
  },
  feats: {
    kicker: "And there's more", title: "Made for little learners.",
    items: [
      { icon: "🔊", title: "Hear it again", text: "Every question, letter and word is spoken – as often as your child wants." },
      { icon: "🤗", title: "Mistakes are OK", text: "After two tries the answer glows and the voice explains it. Stuck 3 times? The next one is easier." },
      { icon: "🔺", title: "Shapes & sayings", text: "Find the shape, count the sides, and learn sayings like “as light as a feather”." },
      { icon: "💡", title: "Did you know?", text: "Over a hundred cheerful fun facts after right answers – switch them off in Settings." },
      { icon: "🚢", title: "Ship fans", text: "Titanic questions for little ship lovers, with the ship's horn. Optional." },
      { icon: "📱", title: "Phones & tablets", text: "Big buttons and big pictures – looks great on a tablet too." },
      { icon: "📴", title: "Works offline", text: "No internet needed – great for the car or the waiting room." },
    ],
  },
  howto: {
    kicker: "For grown-ups", title: "Step by step.",
    items: [
      { icon: "🔐", title: "Open the grown-up settings", tag: "free", sub: "Behind a grown-up check", steps: [
        "Tap the gear (<b>Grown-ups</b>) at the top of the home screen.", "Tap the three numbers that are written as words – e.g. <b>two, five, six</b>.",
        "Settings open: child's name, sounds, music, fun facts and ship questions."],
        tip: "A small child can't read the number words yet – that keeps buying and links away from little fingers." },
      { icon: "🎯", title: "Choose a level", tag: "free", sub: "Maths, Words, Fun or Typing", steps: [
        "On the home screen tap <b>Maths</b>, <b>Words</b> or <b>Fun</b>.", "Pick a level – new levels open after enough right answers.",
        "In the grown-up settings you can tick <b>Let my child pick any level</b>."] },
      { icon: "🦈", title: "Start typing practice", tag: "free", sub: "Race the shark", steps: [
        "Open <b>Fun</b> and pick a typing level.", "Type the letters shown – the springbok swims while you type.",
        "The shark speeds up or slows down to match your child."] },
      { icon: "✖️", title: "Times tables & sums to 100", tag: "pro", sub: "Maths levels 9–14", steps: [
        "Open <b>Maths</b> and scroll to level 9 and up.", "Sharing, times 2, 5 and 10, dividing, sums to 20 and to 100.",
        "Each level still starts with pictures before the numbers."] },
    ],
  },
  compare: {
    kicker: "Free vs Pro", title: "Free is a full daily practice. Pro opens every level.",
    rows: [
      "Learn",
      ["Daily training, voice and fireworks", true, true], ["Maths levels 1–8 (counting, adding, taking away, groups)", true, true], ["Maths levels 9–14 (sums to 20 and 100, times tables, dividing)", false, true],
      ["Word levels 1–4 (letters and 3-letter words)", true, true], ["Word levels 5–7 (4- and 5-letter words, sentences)", false, true],
      "Play",
      ["Fun levels 1–4 and typing levels 1–4", true, true], ["Fun levels 5–7 and typing levels 5–8", false, true],
      ["Missions and the sticker album", true, true], ["No ads", false, true],
    ],
  },
  pitch: {
    title: "Every level, no ads – one payment.",
    fine: "Google Play shows the exact price for your country. No subscription, ever. Buying sits behind the grown-up check.",
    list: ["Maths levels 9–14: sums to 100, times tables, dividing", "Word levels 5–7: longer words and sentences", "Fun levels 5–7 and typing levels 5–8", "No ads"],
    how: "In the app: Grown-ups (gear) → VisaKids Pro",
    why: [["Yours to keep", "New phone? Same Google account, tap Restore purchase."], ["Grows with your child", "From counting fruit in Grade RR to times tables in Grade 3."], ["Made in South Africa", "A springbok, local words and a small team behind it."]],
  },
  privacy: { title: "Made for children. Safe by design.", text: "No accounts, no chat, no sign-in and no personal questions. Your child's name, stars and levels stay on the phone. Only a small, child-safe banner on the home screens – never during a lesson, never full-screen." },
  faq: [
    ["Which ages is it for?", "Grade RR to Grade 3 – about 4 to 9 years old. Children who can't read yet can play on their own, because every word is spoken."],
    ["Does my child need to read?", "No. The voice reads every question, letter and word. Maths starts with pictures, so numbers aren't needed at first either."],
    ["Are there ads?", "Only a small, child-safe banner on the home screens – never during a lesson and never full-screen. Pro removes it."],
    ["Can my child buy things by accident?", "No. Settings, buying and links sit behind a grown-up check that a small child can't pass."],
    ["Does it need internet?", "No, it works offline. Internet is only used for the small banner and when a grown-up buys Pro."],
    ["Do I pay again on a new phone?", "No. Use the same Google account and tap Restore purchase in the grown-up settings."],
  ],
};
