// VisaKeep page words. Run: node _tools/make-app-pages.js visakeep
// Free / Pro split from VisaKeep/HANDOFF.md. Wording: never pills / medicine / doctors / banking / loans / budget.
// Say plainly it's a personal organiser – NOT a visa or immigration service.
module.exports = {
  id: "visagie.philip.visakeep",
  title: "VisaKeep – never miss a licence disc, warranty or birthday again",
  description: "Take a photo, pick the date, and VisaKeep reminds you a month before, a week before and on the day. Plus shopping lists, a monthly budget and a car logbook. Everything stays on your phone.",
  hero: {
    kicker: "Your home admin, sorted",
    title: 'Never miss <span class="shine">a date.</span>',
    lede: "Snap your licence disc, passport, contract or warranty slip, pick the date – VisaKeep reminds you a month before, a week before and on the day. Plus shopping lists, a monthly budget and a car logbook.",
    chips: ["📷 Photo + date", "🔔 Reminded in time", "🛡️ Warranty helper", "🎂 Birthdays", "🛒 Shopping lists", "💰 Monthly budget", "🚗 Car logbook"],
    stage: [["s1.webp", "s6.webp", "s4.webp", "s5.webp"], "s3.webp", "s6.webp"],
    orbits: [
      { t: "🚗 Licence disc in 15 days", pos: "left:2%;top:12%" },
      { t: "🎂 Mom's birthday", c: "g", pos: "right:0;top:56%" },
      { t: "🛡️ TV warranty", c: "c", pos: "left:6%;bottom:8%" },
    ],
  },
  ticker: ["Licence disc", "Roadworthy", "Passport", "Insurance renewal", "Rental contract", "Warranties", "Birthdays",
    "Appointments", "Shopping lists", "Packing lists", "Monthly budget", "Rain gauge", "Fuel & services", "Lent & borrowed"],
  stats: [
    { n: 3, label: "reminders – a month, a week, the day" },
    { n: 5, label: "tabs – Home, Lists, Car, Rain, Budget" },
    { n: 0, label: "accounts – everything stays on your phone" },
    { t: "Once", label: "Pro is a once-off – no subscription" },
  ],
  showcase: {
    kicker: "What it does", title: "Remembers the dates you forget.",
    lede: "One app for the papers, the lists and the car – each with a photo, a date and a reminder.",
    tiles: [
      { title: "What needs doing", tag: "free", img: "s1.webp", text: "One home screen: do now, this week, later. Red when it's close, gold when there's time. Filter, sort and search." },
      { title: "A few taps, done", tag: "free", img: "s2.webp", text: "Tap what it is, tap the date, save. One simple question at a time – almost nothing to type." },
      { title: "Shopping list", tag: "free", img: "s4.webp", text: "Tap things to buy, see about what it costs, tick them off at the shop. Your past shops are kept." },
      { title: "Car logbook", tag: "free", img: "s5.webp", text: "Fuel fill-ups and car work, next service by km, litres per 100 km, costs per month and year." },
      { title: "Budget chart", tag: "pro", img: "s6.webp", text: "Every month of every year on one chart. Tap a colour to see how it went up and down, slide through the months, zoom in with the small graph below it." },
      { title: "Monthly budget", tag: "pro", img: "s7.webp", text: "Set it up step by step, tick off what's paid, and start next month with the same lines in one tap." },
    ],
  },
  walk: {
    kicker: "Tutorial · 1 minute", title: "Keep your first date.",
    lede: "One question at a time, start to finish.",
    steps: [
      { shot: "s1.webp", title: "Tap Keep something", text: "The big gold button at the bottom of the home screen." },
      { shot: "s2.webp", title: "What is it?", text: "Tap <b>Papers</b>, <b>Appointment</b>, <b>Birthday</b>, <b>To do</b>… Car dates like the licence disc live in the <b>Car</b> tab under <b>Car dates</b>." },
      { shot: "s3.webp", title: "Pick the date", text: "Tap one of the ready dates or pick your own, then when to remind you." },
      { shot: "s1.webp", title: "Save. It's kept.", text: "It moves up your home screen as the date gets closer, and we remind you in time." },
    ],
  },
  feats: {
    kicker: "More than dates", title: "Small things that save you trouble.",
    items: [
      { icon: "🛡️", title: "Warranty helper", tag: "pro", text: "Pick the day you bought it and how long the warranty lasts – VisaKeep works out the end date." },
      { icon: "⏰", title: "Appointments with a time", text: "Hairdresser at 14:30? Get a reminder 15 minutes to 3 hours before." },
      { icon: "📨", title: "Send to someone", text: "Share a date on WhatsApp or email – they tap the link and it goes straight into their VisaKeep." },
      { icon: "📱", title: "Home-screen widget", text: "See what's next without opening the app. Pick its colour, glow and what it shows." },
      { icon: "🏠", title: "Lists for everything", tag: "pro", text: "To-do, packing, house jobs and what's at home – with ideas to tap. Running low? It goes onto the shopping list by itself." },
      { icon: "🔧", title: "Lent & borrowed", tag: "pro", text: "Who has your drill, since when – and a reminder to ask for it back." },
      { icon: "📊", title: "Budget chart", tag: "pro", text: "Tap a group and watch the graph change: how payments moved, how income grew. Money carried over is shown on its own, red when you were short." },
      { icon: "💰", title: "Monthly budget", tag: "pro", text: "Debit orders, payments, cash, savings and income – tick each one off as it's paid. Pay days show up on your home screen." },
      { icon: "🌧️", title: "Rain gauge", tag: "pro", text: "Tap the mm after the rain. See the year in bars, with last year as a line. Import your old rain book from Excel." },
      { icon: "⛽", title: "Fills itself in", tag: "pro", text: "Petrol comes from your fuel log, groceries from the prices on your shopping list." },
      { icon: "🔒", title: "PIN-lock the budget", tag: "pro", text: "Optional 4-digit PIN. Forgot it? Your phone's own fingerprint or screen lock opens it." },
      { icon: "🔁", title: "Repeats", tag: "pro", text: "Every week, month or year – birthdays, bin day, sending invoices. Car dates repeat for free." },
      { icon: "🔍", title: "Reads the date", tag: "pro", text: "Take the photo and VisaKeep finds the expiry date on it." },
      { icon: "🔔", title: "More reminders", tag: "pro", text: "60, 30, 14, 7 and 1 day before – pick as many as you like, and several photos per item." },
    ],
  },
  howto: {
    kicker: "How to", title: "Handy recipes.",
    items: [
      { icon: "🛡️", title: "Keep a warranty", tag: "pro", sub: "Claim in time", steps: [
        "Tap <b>Keep something</b>, then <b>Warranty</b>, and tap what you bought.", "Tap the day you bought it and how long the warranty lasts – the end date fills in by itself.",
        "Add a photo of the till slip at the last step."],
        tip: "VisaKeep can read the date from the till slip for you." },
      { icon: "🎂", title: "Never forget a birthday", tag: "free", sub: "Call or WhatsApp from the reminder", steps: [
        "Tap <b>Keep something</b>, then <b>Birthday</b>.", "Type the name or pick the person from your contacts.",
        "On the day, tap <b>Call</b> or <b>WhatsApp</b> right on the reminder."], tip: "With Pro, set it to repeat every year." },
      { icon: "📨", title: "Send a date to the family", tag: "free", sub: "School concert, family lunch", steps: [
        "Open the item and tap <b>Send to someone</b>.", "Choose WhatsApp or email.",
        "They tap the link and tap <b>Add</b> – date, time and reminders included."] },
      { icon: "🛒", title: "Shopping list", tag: "free", sub: "Tap, don't type", steps: [
        "Open <b>Lists</b> → <b>Shopping</b> and tap <b>Pick from the aisles</b>, or type your own.", "In the shop, tap <b>At the shop</b> and tick things off as they go into the trolley.", "Tap <b>Finished</b> – the shop is kept in your <b>History</b>."] },
      { icon: "⛽", title: "Log your fuel", tag: "free", sub: "Litres per 100 km", steps: [
        "Open <b>Car</b> and add your car once.", "After filling up, tap <b>Filled up</b> and type the litres, what you paid and the km.",
        "VisaKeep shows your consumption, costs and when the next service is due."] },
      { icon: "💰", title: "Your monthly budget", tag: "pro", sub: "Like your Excel sheet – on your phone", steps: [
        "Open <b>Budget</b> and tap <b>Step by step</b>: income, debit orders, payments, cash, savings.", "Tap what you have and type only the amounts.",
        "Tick each one as it's paid. Next month, tap the <b>Copy</b> icon on top: same lines, ticks cleared, what's left over brought forward."],
        tip: "Tap 🔒 to lock the budget with a PIN, or the eye to hide the amounts." },
      { icon: "📊", title: "See your budget over time", tag: "pro", sub: "The chart that moves with you", steps: [
        "Open <b>Budget</b> and tap the <b>Chart</b> icon on top.", "Tap a colour in the graph or a row in the list to see it over time. Tap a row inside a group to go deeper.",
        "Slide to change the month. Drag the ends of the small graph to see more or fewer months."], tip: "The Share icon sends the month to Excel." },
    ],
  },
  compare: {
    kicker: "Free vs Pro", title: "Free keeps you covered. Pro keeps everything.",
    rows: [
      "The basics",
      ["Kept items", "15", "Unlimited"], ["Shopping lists", "1", "Unlimited"], ["Cars", "1", "Unlimited"],
      ["Papers · appointments · birthdays · to do", true, true], ["Car dates that repeat every year", true, true],
      ["Send to someone · home-screen widget", true, true], ["Fuel and service logbook", true, true], ["Past shops", "This month", "Every month + prices"],
      "Pro",
      ["Warranties · contracts · home · lent & borrowed", false, true], ["Repeats – every week, month or year", false, true], ["Reads the date from the photo", false, true],
      ["Reminders and photos per item", "1", "As many as you like"], ["To-do, packing and other lists · every aisle", false, true],
      ["Monthly budget · chart · Excel · PIN lock", "Look around", true], ["Rain gauge", "Look around", true], ["No ads", false, true],
    ],
  },
  pitch: {
    title: "Keep everything, repeat everything.",
    fine: "Google Play shows the exact price for your country. No subscription, ever.",
    list: ["Unlimited items, lists and cars", "Repeats every week, month or year", "Reads the date from the photo", "Warranties, contracts, lent & borrowed", "Several reminders and photos per item", "Monthly budget with moving chart & Excel", "Lists for everything · rain gauge", "No ads"],
    how: "In the app: Settings → VisaKeep Pro",
    why: [["Pay once", "No monthly fee for your own dates."], ["Yours to keep", "New phone? Same Google account, tap Restore purchase."], ["No account", "Nothing to sign up for, nothing uploaded."]],
  },
  privacy: { title: "Your papers stay on your phone.", text: "Everything stays on your phone – no account, no cloud, and VisaKeep never connects to your bank. Contacts are picked one at a time, so VisaKeep can't see your contact list. Photos come from your own camera or photo picker." },
  faq: [
    ["Is this a visa or immigration service?", "No. VisaKeep is a personal organiser made by a small team in South Africa. “Visa” comes from the surname Visagie."],
    ["When do the reminders come?", "Around 8 in the morning on the days you chose, and always on the day itself. Appointments with a time remind you the set time before."],
    ["Do I pay again on a new phone?", "No. Use the same Google account and tap Restore purchase in Settings."],
    ["Does the link I send upload my data?", "No. The date sits in the link itself after the “#”, which is never sent to our website."],
  ],
};
