// VisaSense page words. Run: node _tools/make-app-pages.js visasense
// Facts from _VisaStoreListings/VisaSense/listing.md. Don't promise battery use per app (Android hides it) or a "health %".
module.exports = {
  id: "visagie.philip.visasense",
  title: "VisaSense – test your phone, part by part",
  description: "Test your phone part by part, watch every sensor live, read the real battery numbers, find the quietest Wi-Fi channel and look up all the specs. No account.",
  familyLede: "Every Visa app works on its own. Here is the rest of the family.",
  hero: {
    kicker: "Phone info & tests",
    title: 'Does everything <span class="shine">still work?</span>',
    lede: "Test your phone part by part, watch every sensor live and read the real battery numbers. Handy when you buy or sell a second-hand phone, or when something feels broken.",
    chips: ["✅ 14 tests", "🧭 Every sensor, live", "🔋 Real battery numbers", "📶 Wi-Fi graph", "📱 All the specs", "🌍 23 languages"],
    stage: [["s1.webp", "s2.webp", "s3.webp", "s4.webp"], "s2.webp", "s3.webp"],
    orbits: [
      { t: "✅ Speaker works", pos: "left:2%;top:12%" },
      { t: "🌡️ 25 °C", c: "g", pos: "right:0;top:56%" },
      { t: "📶 Quietest channel: 6", c: "c", pos: "left:2%;bottom:8%" },
    ],
  },
  ticker: ["Screen", "Touch", "Speaker", "Microphone", "Vibration", "Flash light", "Volume keys", "Compass", "Light sensor", "GPS", "Charging", "Battery", "Wi-Fi", "Processor", "Memory", "Cameras"],
  stats: [
    { n: 14, label: "tests, step by step" },
    { n: 6, label: "tabs – Phone, Sensors, Battery, Wi-Fi, Apps, Tests" },
    { n: 23, label: "languages" },
    { n: 0, label: "accounts – it stays on your phone" },
  ],
  showcase: {
    kicker: "What it does", title: "Look inside your phone.",
    lede: "Big round buttons, plain words and pictures that move.",
    tiles: [
      { title: "Test all", tag: "free", img: "s1.webp", text: "Screen, touch, speaker, microphone, GPS, charging and more. You say <b>Works</b> or <b>Broken</b> and get one clear result." },
      { title: "The real battery", tag: "free", img: "s2.webp", text: "Level, temperature, voltage, charging current and condition. The battery on your screen fills up while you charge." },
      { title: "Every sensor, live", tag: "free", img: "s4.webp", text: "Tap a sensor and watch its graph move. Grey ones are not in your phone." },
      { title: "Wi-Fi graph", tag: "free", img: "s3.webp", text: "See the 2.4 GHz networks around you and the quietest channel for your router. Walk around to find the best spot." },
      { title: "What your apps use", tag: "free", img: "s5.webp", text: "Screen time, internet, background time and storage. Free shows your top 5; Pro shows the full list." },
    ],
  },
  walk: {
    kicker: "Tutorial · 5 minutes", title: "Test a phone from start to finish.",
    lede: "Your own phone, or one you want to buy.",
    steps: [
      { shot: "s1.webp", title: "Open Tests and tap Test all", text: "The big gold button. It takes you through every test, one at a time." },
      { shot: "s1.webp", title: "Do what it says", text: "Rub over the blocks, talk, tilt the phone, plug the charger in. Tap <b>Works</b> or <b>Broken</b>, or <b>Skip</b>." },
      { shot: "s2.webp", title: "Look at the battery", text: "Open <b>Battery</b> while it charges. See if it gets hot and how fast it charges, then tap <b>All details</b>." },
      { shot: "s4.webp", title: "Check the sensors", text: "Open <b>Sensors</b> and pick a group. Bright ones are in this phone, grey ones are not." },
    ],
  },
  feats: {
    kicker: "More inside", title: "Small things that help.",
    items: [
      { icon: "📱", title: "All the specs", text: "Processor, graphics, memory, storage, screen, cameras, network, sound and Android version, in plain words." },
      { icon: "🍃", title: "Light on your phone", text: "It only measures while it is open. Nothing runs in the background to watch your phone." },
      { icon: "❓", title: "Help on every page", text: "Tap the question mark to see how the page you are on works." },
      { icon: "📄", title: "Phone report as PDF", tag: "pro", text: "All the details with your test results. Good to send to a buyer." },
      { icon: "📊", title: "Everything in Excel", tag: "pro", text: "One file with everything the app can read." },
      { icon: "⏺️", title: "Record a sensor", tag: "pro", text: "Tap <b>Record</b>, move the phone, then stop and share the numbers as a file." },
      { icon: "📶", title: "5 and 6 GHz too", tag: "pro", text: "The Wi-Fi graph for the faster bands, if your phone has them." },
      { icon: "📈", title: "The full apps list", tag: "pro", text: "See every app, not only the top 5." },
      { icon: "✉️", title: "Send or copy", tag: "pro", text: "Send your phone's details as a message, or copy them." },
    ],
  },
  howto: {
    kicker: "How to", title: "Handy recipes.",
    items: [
      { icon: "🤝", title: "Buy a second-hand phone", tag: "free", sub: "Before you pay", steps: [
        "Put VisaSense on the phone and open <b>Tests</b>.", "Tap <b>Test all</b> and do every step together with the seller.", "Open <b>Phone</b> and check that the memory and storage are what the advert said."],
        tip: "With Pro you can save it all as a PDF." },
      { icon: "📶", title: "Better Wi-Fi at home", tag: "free", sub: "Find the quiet channel", steps: [
        "Open <b>Wi-Fi</b> and allow location. Android only shows the networks around you with it on.", "Look for <b>Quietest channel</b> above the graph.", "Set that channel in your router's own settings."],
        tip: "Walk around the house and watch the line. Closer to 0 is stronger." },
      { icon: "📈", title: "See what your apps use", tag: "free", sub: "Top 5", steps: [
        "Open <b>Apps</b> and tap <b>Allow</b>.", "Android opens its own list. Find VisaSense and turn it on.", "Go back and choose <b>Screen time</b>, <b>Internet</b>, <b>Background</b> or <b>Storage</b>."] },
      { icon: "📄", title: "Send a phone report", tag: "pro", sub: "PDF or Excel", steps: [
        "Tap the <b>Share</b> icon at the top.", "Choose what goes in, or leave it on <b>Everything</b>.", "Tap <b>PDF</b> or <b>Excel</b> and choose where to send it."],
        tip: "Your IP address and the phone's own name are never sent along." },
    ],
  },
  compare: {
    kicker: "Free vs Pro", title: "All the tests are free.",
    rows: [
      "Free for everyone",
      ["All 14 tests", true, true], ["Every sensor, live", true, true], ["Battery numbers and all the specs", true, true],
      "Pro adds",
      ["Wi-Fi graph", "2.4 GHz", "2.4, 5 and 6 GHz"], ["What your apps use", "Top 5", "The full list"], ["Send or copy your phone's details", false, true],
      ["Phone report as PDF, everything in Excel", false, true], ["Record any sensor to a file", false, true], ["No ads", false, true],
    ],
  },
  pitch: {
    title: "Take the results with you.",
    fine: "Google Play shows the exact price for your country. No subscription, ever.",
    list: ["Phone report as PDF, with your test results", "Everything in one Excel file", "Send or copy your phone's details", "Record any sensor to a file", "The full apps list", "Wi-Fi graph for 5 and 6 GHz", "No ads"],
    how: "In the app: Settings → VisaSense Pro",
    why: [["Pay once", "No monthly fee."], ["Yours to keep", "New phone? Same Google account, tap Restore purchase."], ["No account", "Nothing to sign up for."]],
  },
  privacy: { title: "What it reads stays on your phone.", text: "Unless you share it yourself. The microphone test records nothing, and your place is never kept or sent." },
  faq: [
    ["Why is a sensor grey?", "Your phone doesn't have it. Phones differ: some have fewer sensors, or keep some numbers to themselves."],
    ["Does it show how much battery each app uses?", "No. Android doesn't let apps see that, so VisaSense takes you to Android's own battery page."],
    ["Why does the Wi-Fi graph ask for location?", "Android only shows the networks around you when location is allowed and on. We never read or keep your place."],
    ["Can it repair my phone?", "No. It shows you what works and what doesn't, so you know what to ask for."],
    ["Is this a visa or immigration service?", "No. “Visa” comes from our surname, Visagie."],
  ],
};
