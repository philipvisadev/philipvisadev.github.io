// VisaReport page words. Run: node _tools/make-app-pages.js visareport
// Facts from _VisaStoreListings/VisaReport/listing.md. Wording rules: never promise rescue or that help is coming; never look like
// the police or government; keep "not connected to any government" and the source links on the page (Play's government-information rule).
module.exports = {
  id: "visagie.philip.visareport",
  title: "VisaReport – see and report what happens near you",
  description: "Power out? Road blocked? Fire on the hill? Tap what happened, check the place and send. A live map from the people around you, and your own SOS page. No account.",
  familyLede: "Every Visa app works on its own. Here is the rest of the family.",
  hero: {
    kicker: "From the people, for the people",
    title: 'What happens <span class="shine">near you?</span>',
    lede: "Power out? Road blocked? Fire on the hill? Tap what happened, check the place and send. See what the people around you are reporting, live on the map.",
    chips: ["📣 A few taps", "🗺️ Live map", "👁️ Checked by neighbours", "🔔 Alerts near you", "🆘 Your own SOS page", "🌍 23 languages"],
    stage: [["s1.webp", "s2.webp", "s3.webp", "s4.webp"], "s3.webp", "s6.webp"],
    orbits: [
      { t: "🚦 Traffic lights out", pos: "left:2%;top:12%" },
      { t: "👁️ I saw it too", c: "g", pos: "right:0;top:56%" },
      { t: "✅ It is over", c: "c", pos: "left:6%;bottom:8%" },
    ],
  },
  ticker: ["Power outages", "Blocked roads", "Traffic lights", "Burst pipes", "Fires", "Floods", "Storm damage", "Accidents", "Crime", "Missing people", "Mobile network", "Unrest"],
  stats: [
    { n: 8, label: "kinds of reports, from outages to roads" },
    { n: 4, label: "people nearby make a report verified" },
    { n: 23, label: "languages" },
    { n: 0, label: "accounts – no name needed" },
  ],
  showcase: {
    kicker: "What it does", title: "Your area, right now.",
    lede: "A community app. It is not the police, an emergency service or a government app, and nobody is sent when you report. In an emergency, phone your local emergency number first.",
    tiles: [
      { title: "Tap what happened", tag: "free", img: "s1.webp", text: "Big round buttons for crime, accidents, fire, weather, outages, roads, unrest and missing people. Almost nothing to type." },
      { title: "Live map", tag: "free", img: "s2.webp", text: "See what is going on now: roads, traffic lights, burst pipes, floods, power and networks. Old news drops off by itself." },
      { title: "Near me", tag: "free", img: "s3.webp", text: "What is going on, what is new, what is not fixed yet and who is missing. Filter, sort and group the list." },
      { title: "Checked by neighbours", tag: "free", img: "s4.webp", text: "People nearby tap <b>I saw it too</b>, <b>Not true</b> or <b>It is over</b>, and add a note like “Road closed” or “Under control”." },
      { title: "Your own SOS page", tag: "free", img: "s6.webp", text: "Emergency numbers and your own people on one page. You make the call and send the message yourself." },
      { title: "Trends", tag: "pro", img: "s7.webp", text: "Reports per day, the time of day and the top towns. Look back a year, or over all time." },
    ],
  },
  walk: {
    kicker: "Tutorial · 1 minute", title: "Send your first report.",
    lede: "Four small steps. Stay safe: don't go closer to look, and don't use the app while you drive.",
    steps: [
      { shot: "s1.webp", title: "Tap what happened", text: "On the first screen, tap the round button that fits, like <b>Outage</b> or <b>Roads</b>." },
      { shot: "s5.webp", title: "Tap what kind", text: "The buttons change to the choices for that kind. Tap the middle one to go back." },
      { shot: "s2.webp", title: "Check the place", text: "Your area is filled in. Tap it to move the pin on the map. Choose <b>Minor</b>, <b>Serious</b> or <b>Critical</b>, and when it happened." },
      { shot: "s4.webp", title: "Tap Report, then Send", text: "You see once more what goes out. After <b>Send</b>, people nearby can say if they saw it too." },
    ],
  },
  feats: {
    kicker: "Good to have", title: "Made for real life.",
    items: [
      { icon: "📶", title: "No signal? It waits", text: "The report stays on your phone and goes out later, by itself." },
      { icon: "🔔", title: "Alerts near you", text: "Get a notification when something is reported in your area. Switch it off whenever you like." },
      { icon: "📱", title: "Home-screen widget", text: "See the latest near you without opening the app." },
      { icon: "☎️", title: "Emergency contacts", text: "Emergency numbers for your country, your own numbers, and community numbers shared by people near you." },
      { icon: "🚓", title: "Published figures", text: "Compare community reports with published yearly police figures for South Africa, the UK, the USA and much of Europe." },
      { icon: "📰", title: "News counts", text: "See how often the news wrote about something, next to what people reported." },
      { icon: "📍", title: "A rough place when it matters", text: "Reports about crime, unrest and missing people are placed to about 1 km, never on an exact address." },
      { icon: "🙈", title: "Hide what is wrong", text: "Open a report, tap the warning sign and choose <b>Report &amp; hide</b>. It leaves your phone at once." },
      { icon: "🗓️", title: "Full history", tag: "pro", text: "1 year and all time, next to the free 7 and 30 days." },
    ],
  },
  howto: {
    kicker: "How to", title: "Handy to know.",
    items: [
      { icon: "🆘", title: "Set up your SOS page", tag: "free", sub: "Do it now, not when you need it", steps: [
        "Hold the red <b>SOS</b> button for 2 seconds.", "Tap the pencil at the top.", "Add your people, your security company and your car tracker, then tap <b>Done</b>."],
        tip: "You can write your own message too, like “Asthma attack, bring my pump”." },
      { icon: "💬", title: "Tell your people where you are", tag: "free", sub: "SMS or WhatsApp", steps: [
        "Hold <b>SOS</b> for 2 seconds.", "Tap <b>SMS my people</b>, or tap one person to call, WhatsApp or SMS.", "Your phone opens the message with your location filled in. You press send."],
        tip: "The page also shows your address, so you can read it out on the phone." },
      { icon: "👁️", title: "Check a report near you", tag: "free", sub: "Help your neighbours", steps: [
        "Tap the bars icon at the top, then <b>Near me</b>.", "Open a report.", "Tap <b>I saw it too</b>, <b>Not true</b>, <b>Still there</b> or <b>It is over</b>."] },
      { icon: "🔔", title: "Switch alerts on or off", tag: "free", sub: "For your own area", steps: [
        "Open <b>Settings</b>, then <b>Area</b>.", "Check that your area is right, or tap <b>Change</b>.", "Tick or untick <b>Alerts near you</b>."] },
    ],
  },
  compare: {
    kicker: "Free vs Pro", title: "Everything you need is free.",
    rows: [
      "Free for everyone",
      ["Report and check reports", true, true], ["Live map and Near me", true, true], ["Alerts and home-screen widget", true, true],
      ["SOS page and emergency contacts", true, true], ["Published police figures and news counts", true, true],
      "Pro",
      ["How far back", "7 and 30 days", "1 year and all time"], ["Trends: per day, time of day, top towns", false, true], ["No ads", false, true],
    ],
  },
  pitch: {
    title: "See the bigger picture.",
    fine: "Google Play shows the exact price for your country. No subscription, ever.",
    list: ["Full history: 1 year and all time", "Trends per day", "Time of day", "Top towns", "No ads"],
    how: "In the app: Settings → VisaReport Pro",
    why: [["Pay once", "No monthly fee."], ["Safety stays free", "Reports, alerts and the SOS page never need Pro."], ["Yours to keep", "New phone? Same Google account, tap Restore purchase."]],
  },
  privacy: { title: "No account. No name. No photos.", text: "A report holds only what happened, the place and the numbers you tap. Crime, unrest and missing people are placed to about 1 km. Your SOS people stay on your phone." },
  faq: [
    ["Is this the police or a government app?", "No. VisaReport is a community app made by a small team in South Africa. It is not connected to, or approved by, any government or police service. Nobody is sent when you report. In an emergency, phone your local emergency number first."],
    ["Where do the police figures come from?", 'From public sources: South Africa – SAPS crime records via <a href="https://doi.org/10.25828/5MAW-4H90">DataFirst</a>; UK – <a href="https://www.gov.uk/government/statistics/police-recorded-crime-open-data-tables">Home Office</a>, ONS, Scottish Government and PSNI; USA – <a href="https://cde.ucr.cjis.gov">FBI Crime Data Explorer</a>; Europe – <a href="https://ec.europa.eu/eurostat">Eurostat</a>. News counts: <a href="https://www.gdeltproject.org">The GDELT Project</a>. Maps © OpenStreetMap contributors.'],
    ["Can I trust a report?", "Reports come from the public and may be wrong or incomplete. Look for the ones that people nearby have verified, and don't decide about your safety from the app alone."],
    ["What may I not post?", 'No names, number plates, home addresses, insults or guesses. Read the <a href="rules.html">community rules</a>.'],
    ["Is this a visa or immigration service?", "No. “Visa” comes from our surname, Visagie."],
  ],
};
