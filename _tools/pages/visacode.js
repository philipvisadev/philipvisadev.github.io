// VisaCode page words. Run: node _tools/make-app-pages.js visacode
// Free / Pro split from _VisaStoreListings/VisaCode/listing.md.
module.exports = {
  id: "visagie.philip.visacode",
  title: "VisaCode – learn Python, Java, JavaScript or Delphi with a springbok",
  description: "Learn to code in Python, Java, JavaScript or Delphi step by step: type real code and your springbok acts it out. Raise your own springbok, practise IT theory with Exam Coach, and code on a keyboard made for coding. Made in South Africa.",
  hero: {
    kicker: "Python · Java · JavaScript · Delphi",
    title: 'Learn to code. <span class="shine">Grow a legend.</span>',
    lede: "Pick Python, Java, JavaScript or Delphi, type real code and watch your springbok walk, jump and talk it out. Every lesson, quiz and code run feeds him – from a little calf to a legend in the green and gold.",
    chips: ["🦌 Your own springbok", "🐍 Python", "☕ Java", "🌐 JavaScript", "💻 Delphi", "📝 Exam Coach", "⌨️ Code keyboard with Tab", "🏉 Rugby, gym & bath time", "🇿🇦 English or Afrikaans"],
    stage: [["s8.webp", "s7.webp", "s2.webp", "s3.webp", "s6.webp", "s1.webp"], "s4.webp", "s5.webp"],
    orbits: [
      { t: "🌿 +3 leaves", pos: "left:2%;top:12%" },
      { t: "Walk(2);", c: "g", pos: "right:0;top:56%" },
      { t: "🔥 5-day streak", c: "c", pos: "left:6%;bottom:8%" },
    ],
  },
  ticker: ["Python, Java, JavaScript or Delphi", "Type code, the springbok runs it", "60 lessons, step by step", "Mistakes explained in plain words", "Feed, wash, play rugby, gym",
    "Calf → Junior → Legend", "Exam Coach: tap to answer", "Binary, decimal & hex – every step", "Tab completes your code", "Share your springbok"],
  stats: [
    { n: 4, label: "coding languages – Python, Java, JavaScript, Delphi" },
    { n: 60, label: "lessons in every language" },
    { n: 8, label: "springbok levels to reach" },
    { t: "Once", label: "Pro is a once-off – no subscription" },
  ],
  showcase: {
    kicker: "What it can do", title: "Coding that feels like a game.",
    lede: "Short lessons, a springbok that does what your code says, and rewards for everything you learn.",
    tiles: [
      { title: "4 languages", tag: "free", img: "s7.webp", text: "Python, Java, JavaScript or Delphi – the same 60 lessons, each with its own real rules. Pick one on the home screen, switch any time in Settings." },
      { title: "Your code, live", tag: "free", img: "s2.webp", text: "Type your code and the springbok acts it out about half a second later – walk, jump logs, eat grass, talk." },
      { title: "Raise your springbok", tag: "free", img: "s4.webp", text: "Lessons, code runs and quizzes earn leaves, water, soap and rugby balls. Keep him fed, clean, fit and happy." },
      { title: "Rugby, gym & bath time", tag: "free", img: "s5.webp", text: "Kick for posts, hit the gym, take a shower – and watch him grow from a calf to a legend." },
      { title: "A keyboard made for code", tag: "free", img: "s3.webp", text: "Only the keys you need, quick buttons for begin…end and if, and Tab to complete words like a real code editor." },
      { title: "Exam Coach", tag: "free", img: "s6.webp", text: "IT theory in short rounds you answer with a tap. Learn cards, daily goals and streaks." },
      { title: "Scan & trace", tag: "pro", img: "s1.webp", text: "Photo of Delphi code from a textbook → the app runs it step by step with a trace table." },
    ],
  },
  walk: {
    kicker: "Tutorial · 1 minute", title: "Your first program.",
    lede: "From opening the app to a springbok at the flag.",
    steps: [
      { shot: "s1.webp", title: "Tap Start", text: "On the home screen tap <b>Start</b> to open lesson 1, <b>Hello, springbok</b>." },
      { shot: "s2.webp", title: "Read the task", text: "Tap <b>📋 Task</b> any time to see what to do. Here: change the 2 so the springbok stops exactly on the flag." },
      { shot: "s3.webp", title: "Type – he moves", text: "Change <b>Walk(2);</b> and watch him move while you type. Start a word and tap <b>⇥ Tab</b> to finish it." },
      { shot: "s4.webp", title: "Feed your springbok", text: "Finishing a lesson earns leaves and water. Open your springbok and tap <b>Feed</b> – he grows as you learn." },
    ],
  },
  feats: {
    kicker: "And there's more", title: "Made for learners.",
    items: [
      { icon: "💡", title: "Hints & answers", text: "Stuck? A hint first, then the answer if you need it." },
      { icon: "🧯", title: "Friendly errors", text: "Mistakes explained in plain words, with the exact spot marked." },
      { icon: "🧮", title: "Number solver", text: "Binary ↔ decimal step by step. Hex too with Pro." },
      { icon: "🔔", title: "Daily reminder", text: "A nudge to keep your streak – and your springbok – alive." },
      { icon: "📸", title: "Share your bok", text: "Send a picture of your springbok and see whose is the strongest." },
      { icon: "🔀", title: "Progress per language", text: "Learn Python, then try Java – each language keeps its own ticks and saved code." },
      { icon: "🇿🇦", title: "English or Afrikaans", text: "The whole app in either language – switch in Settings." },
    ],
  },
  howto: {
    kicker: "How to", title: "Step by step.",
    items: [
      { icon: "⌨️", title: "Complete code with Tab", tag: "free", sub: "Like a real code editor", steps: [
        "Tap in the code to open the code keyboard.", "Type the start of a word, like <b>wa</b>.",
        "Tap <b>⇥ Tab</b> (or the gold suggestion) – it becomes <b>Walk();</b> with the cursor inside the brackets."],
        tip: "Tab also finishes your own variable names, and turns <b>begin</b> into a whole begin…end block." },
      { icon: "🏉", title: "Look after your springbok", tag: "free", sub: "The balancing act", steps: [
        "Tap your springbok at the top of the home screen.", "Feed costs 3 🌿, a drink 1 🪣, a bath 1 🧼 and 2 🪣.",
        "Gym makes him strong but uses food, water and fun – and he needs fun above 70% to go."] },
      { icon: "📝", title: "Practise for a test", tag: "free", sub: "Exam Coach", steps: [
        "Tap <b>Exam Coach</b> on the home screen.", "Read the learn cards of a topic, then tap <b>Quick round</b>.",
        "Answer with a tap, see why, and earn XP and items for your springbok."] },
      { icon: "📷", title: "Trace code from a book", tag: "pro", sub: "Scan & trace", steps: [
        "Tap <b>Scan & trace</b> and take a photo of Delphi code (or type it).", "The text is read on your phone.",
        "Step through the program and watch every variable change in the trace table."] },
    ],
  },
  compare: {
    kicker: "Free vs Pro", title: "Free gets you coding. Pro takes you all the way.",
    rows: [
      "Learn",
      ["Python, Java, JavaScript and Delphi", true, true], ["Lessons 1–30 (variables, maths, text, if / else)", true, true], ["Lessons 31–60 (loops, procedures, functions, challenges)", false, true],
      ["Playground & help sheet", true, true], ["Code keyboard with Tab", true, true],
      "Exam Coach",
      ["Topic 1 + binary ↔ decimal solver", true, true], ["All topics + hex solvers", false, true],
      "Extras",
      ["Your springbok – the whole game", true, true], ["Scan & trace", false, true], ["No ads", false, true],
    ],
  },
  pitch: {
    title: "All 60 lessons, in every language. No ads.",
    fine: "Google Play shows the exact price for your country. No subscription, ever.",
    list: ["Lessons 31–60 in all 4 languages", "All Exam Coach topics", "Hex solvers", "Scan & trace", "No ads"],
    how: "In the app: Settings → VisaCode Pro",
    why: [["Yours to keep", "New phone? Same Google account, tap Restore purchase."], ["Learn at your pace", "No timers, no subscription – come back any time."], ["Made in South Africa", "A springbok, rugby and a bit of Afrikaans included."]],
  },
  privacy: { title: "Your code stays on your phone.", text: "No account, no sign-up. Your code, progress and springbok live on your phone, and scanned code is read on the phone too." },
  faq: [
    ["Which languages can I learn?", "Python, Java, JavaScript and Delphi (Object Pascal). The same 60 lessons in each – pick one on the home screen and switch any time in Settings. Exam Coach and Scan & trace use Delphi, like the school IT syllabus."],
    ["What is Delphi?", "Delphi (Object Pascal) is a programming language many schools use to teach coding. VisaCode runs a beginner-friendly part of it right in the app."],
    ["Do I need a computer?", "No. You type and run your code on your phone – the springbok shows what it does."],
    ["Who is it for?", "Students and beginners aged 13 and up – and anyone who wants to learn to code the fun way."],
    ["Do I pay again on a new phone?", "No. Use the same Google account and tap Restore purchase in Settings."],
  ],
};
