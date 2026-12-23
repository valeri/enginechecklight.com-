"use strict";
const T = {
  en: {
    tagline: "Your mechanic in your pocket", recent: "Recent", newd: "New diagnosis", example: "Example",
    emptyT: "Check-engine light on?", emptyS: "Enter the error code, a photo, the sound or just describe it. You get the likely cause, whether it is safe to drive, and a fair repair price.",
    car: "Your car", make: "Make", model: "Model", year: "Year", engine: "Engine (optional)",
    makePh: "e.g. Audi", modelPh: "e.g. A4", yearPh: "2016", enginePh: "e.g. 2.0 TFSI",
    what: "What is happening?", what_hint: "Add any of these. More detail gives a better answer.",
    code: "Error code", codeHint: "e.g. P0301 or B143C-11", photo: "Photo", takePhoto: "Choose photo", sound: "Sound",
    soundType: "What does it sound like?", soundWhen: "When does it happen?", describe: "Describe it",
    textHint: "e.g. Car shakes at 100 km/h, worse when braking", diagnose: "Diagnose", back: "Back",
    thinking: "Checking your car…", thinkingSub: "This takes 10–40 seconds.",
    needInput: "Add a code, photo, sound or description first.", badCode: "That code doesn't look right. Codes look like P0301 or B143C-11: one letter, four characters and an optional 2-character failure type.",
    safe_yes: "Safe to drive", safe_short_distance: "Drive only a short distance", safe_no: "Do not drive",
    sev_low: "Low", sev_medium: "Medium", sev_high: "High", sev_critical: "Critical", severity: "severity",
    causes: "Most likely causes", cost: "Fair repair price", checks: "Checks you can do", questions: "Answer these for a better result",
    freeLeft: (n, l) => `${n} of ${l} free checks left today`, freeOut: "You've used today's free checks. Come back tomorrow, or join the Pro waitlist for unlimited checks.", proOn: "Pro · unlimited", upgrade: "See Pro",
    scan: "Scan code from photo", scanHint: "Screenshot of a scanner app, or a photo of the dash or scan tool screen.", scanning: "Reading the code…", scanFound: "Codes found. Tap one to use it:", scanNone: "No error code found in that photo. Try a sharper, closer shot.", proOnly: "Reading codes from a photo is part of Pro.", scanGot: c => `Found ${c}.`,
    pwTitle: "ECLight Pro", pwSub: "Unlimited diagnoses for every car you own.",
    pw1: "Unlimited checks every day", pw2: "Read error codes from a screenshot or photo", pw3: "Fair-price check on any repair quote", pw4: "History for up to 5 cars",
    monthly: "Monthly", yearly: "Yearly", save: "Save 48%", planned: "Planned price",
    pwSoon: "Pro is coming soon. Leave your email and we'll tell you first, with a launch discount.", email: "Email", join: "Join the waitlist", joined: "You're on the list. We'll email you when Pro launches.",
    demo: "Demo mode: the AI is not switched on yet, so you see a sample answer.",
    signIn: "Sign in", signInT: "Sign in", signInS: "Keep your history on every device. We'll email you a sign-in link — no password.", sendLink: "Email me a link",
    checkMail: e => `Check your email. We sent a sign-in link to ${e}. It works for 15 minutes.`, devLink: "Development: open the sign-in link", useOther: "Use a different email",
    signedAs: e => `Signed in as ${e}`, signOut: "Sign out", loginOk: "You're signed in.", loginBad: "That sign-in link has expired or was already used. Ask for a new one.", loginOff: "Sign-in isn't available yet.",
    badEmail: "Enter a valid email address.", tooMany: "Too many tries. Try again later.",
    privacy: "Privacy", disclaimerFoot: "AI estimate, not a replacement for a mechanic.",
    svc: "AI diagnosis", navServices: "Services", navPrices: "Prices", navLights: "Indicators", navFaq: "FAQ", theme: "Change theme", menu: "Menu",
    callT: "Want a technician to check it on the spot?", callS: "ECLight comes to you anywhere in Tbilisi, 24/7. Diagnostics 100 ₾, call-out 50 ₾.",
    callBtn: "Call 596 518 518", waBtn: "WhatsApp", waMsg: "Hello, I need diagnostics at my location.", waCode: "Code",
    installT: "Install ECLight", installS: "Add it to your home screen. It opens like an app, no app store needed.", installBtn: "Install the app", installLink: "Install app", close: "Close",
    iosSteps: ["Tap the Share button {share} at the bottom (or top) of Safari", "Scroll down and choose “Add to Home Screen”", "Tap “Add”. The icon appears on your home screen."], installed: "App installed. Find it on your home screen.",
    errors: { quota: "You've used today's free checks.", failed: "The diagnosis didn't work this time. No credit was used. Try again.", scan_failed: "Couldn't read that photo. Try again.", network: "No connection. Check your internet and try again.", photoBad: "That photo could not be read. Try a JPEG or PNG." },
    sys: { P: "Powertrain", C: "Chassis", B: "Body", U: "Network" }, generic: "generic", maker: "maker-specific", fault: "fault", ftbUnknown: "failure type",
    codeExplained: "Code explained", cxSystem: "System", cxKind: "Type", cxTitle: "Meaning", cxModule: "Module", cxComponent: "Component", cxLook: "Where to look", unsure: "Not fully sure",
    sounds: { knock: "Knock", squeal: "Squeal", grind: "Grind", hiss: "Hiss", rattle: "Rattle", click: "Click", whine: "Whine", clunk: "Clunk", hum: "Hum" },
    whens: { start: "Starting", idle: "Idle", accelerate: "Accelerating", brake: "Braking", turn: "Turning", bumps: "Over bumps", always: "All the time" },
  },
  ka: {
    tagline: "შენი მექანიკოსი ჯიბეში", recent: "ბოლო", newd: "ახალი დიაგნოსტიკა", example: "მაგალითი",
    emptyT: "ჩეკ ენჯინი აინთო?", emptyS: "შეიყვანე შეცდომის კოდი, ფოტო, ხმა ან უბრალოდ აღწერე. გაიგებ სავარაუდო მიზეზს, შეიძლება თუ არა მგზავრობა და შეკეთების სამართლიან ფასს.",
    car: "შენი მანქანა", make: "მარკა", model: "მოდელი", year: "წელი", engine: "ძრავი (არასავალდ.)",
    makePh: "მაგ. Audi", modelPh: "მაგ. A4", yearPh: "2016", enginePh: "მაგ. 2.0 TFSI",
    what: "რა ხდება?", what_hint: "დაამატე ნებისმიერი. მეტი დეტალი — უკეთესი პასუხი.",
    code: "შეცდომის კოდი", codeHint: "მაგ. P0301 ან B143C-11", photo: "ფოტო", takePhoto: "ფოტოს არჩევა", sound: "ხმა",
    soundType: "როგორი ხმაა?", soundWhen: "როდის ისმის?", describe: "აღწერე",
    textHint: "მაგ. 100 კმ/სთ-ზე მანქანა კანკალებს, დამუხრუჭებისას უარესდება", diagnose: "დიაგნოსტიკა", back: "უკან",
    thinking: "ვამოწმებ მანქანას…", thinkingSub: "ამას 10–40 წამი სჭირდება.",
    needInput: "ჯერ დაამატე კოდი, ფოტო, ხმა ან აღწერა.", badCode: "კოდი არასწორად გამოიყურება. კოდი ასეთია: P0301 ან B143C-11 — ერთი ასო, ოთხი სიმბოლო და სურვილისამებრ 2-სიმბოლოიანი ხარვეზის ტიპი.",
    safe_yes: "მგზავრობა უსაფრთხოა", safe_short_distance: "მხოლოდ მოკლე მანძილზე", safe_no: "არ იმგზავრო",
    sev_low: "დაბალი", sev_medium: "საშუალო", sev_high: "მაღალი", sev_critical: "კრიტიკული", severity: "სიმძიმე",
    causes: "სავარაუდო მიზეზები", cost: "შეკეთების სამართლიანი ფასი", checks: "რისი შემოწმება შეგიძლია", questions: "უპასუხე უკეთესი შედეგისთვის",
    freeLeft: (n, l) => `დღეს დარჩა ${n} უფასო შემოწმება ${l}-დან`, freeOut: "დღევანდელი უფასო შემოწმებები გამოიყენე. დაბრუნდი ხვალ, ან ჩაეწერე Pro-ს მოლოდინის სიაში ულიმიტო შემოწმებისთვის.", proOn: "Pro · ულიმიტო", upgrade: "Pro-ს ნახვა",
    scan: "კოდის წაკითხვა ფოტოდან", scanHint: "სკანერის აპის სქრინშოტი, ან დაფის თუ სკანერის ეკრანის ფოტო.", scanning: "ვკითხულობ კოდს…", scanFound: "ნაპოვნი კოდები. აირჩიე ერთი:", scanNone: "ფოტოზე შეცდომის კოდი ვერ ვიპოვე. სცადე უფრო მკვეთრი და ახლო კადრი.", proOnly: "კოდის წაკითხვა ფოტოდან Pro პაკეტშია.", scanGot: c => `ნაპოვნია ${c}.`,
    pwTitle: "ECLight Pro", pwSub: "ულიმიტო დიაგნოსტიკა ყველა შენი მანქანისთვის.",
    pw1: "ულიმიტო შემოწმება ყოველდღე", pw2: "შეცდომის კოდის წაკითხვა სქრინშოტიდან ან ფოტოდან", pw3: "ხელოსნის ფასის შემოწმება", pw4: "ისტორია 5-მდე მანქანისთვის",
    monthly: "თვიური", yearly: "წლიური", save: "დაზოგე 48%", planned: "დაგეგმილი ფასი",
    pwSoon: "Pro მალე გაეშვება. დატოვე ელფოსტა და პირველს შეგატყობინებთ, გაშვების ფასდაკლებით.", email: "ელფოსტა", join: "მოლოდინის სიაში ჩაწერა", joined: "სიაში ხარ. Pro-ს გაშვებისას მოგწერთ.",
    demo: "სადემონსტრაციო რეჟიმი: AI ჯერ არ არის ჩართული, ამიტომ ხედავ ნიმუშ პასუხს.",
    signIn: "შესვლა", signInT: "შესვლა", signInS: "ისტორია შეინახე ყველა მოწყობილობაზე. ელფოსტაზე გამოგიგზავნით შესვლის ბმულს — პაროლის გარეშე.", sendLink: "ბმულის გამოგზავნა",
    checkMail: e => `შეამოწმე ელფოსტა. შესვლის ბმული გავუგზავნეთ ${e}-ს. მოქმედებს 15 წუთი.`, devLink: "დეველოპმენტი: შესვლის ბმულის გახსნა", useOther: "სხვა ელფოსტის გამოყენება",
    signedAs: e => `შესული ხარ როგორც ${e}`, signOut: "გასვლა", loginOk: "შესული ხარ.", loginBad: "შესვლის ბმული ვადაგასულია ან უკვე გამოყენებულია. მოითხოვე ახალი.", loginOff: "შესვლა ჯერ მიუწვდომელია.",
    badEmail: "შეიყვანე სწორი ელფოსტა.", tooMany: "ძალიან ბევრი მცდელობა. სცადე მოგვიანებით.",
    privacy: "კონფიდენციალურობა", disclaimerFoot: "AI-ის შეფასება, ხელოსანს არ ცვლის.",
    svc: "AI დიაგნოსტიკა", navServices: "სერვისები", navPrices: "ფასები", navLights: "ინდიკატორები", navFaq: "კითხვები", theme: "თემის შეცვლა", menu: "მენიუ",
    callT: "გინდათ, ხელოსანი ადგილზე მოვიდეს?", callS: "ECLight მოვა მთელ თბილისში, 24 საათი. დიაგნოსტიკა 100 ₾, გამოძახება 50 ₾.",
    callBtn: "დარეკვა 596 518 518", waBtn: "WhatsApp", waMsg: "გამარჯობა, მჭირდება დიაგნოსტიკა ადგილზე მოსვლით.", waCode: "კოდი",
    installT: "დააყენე ECLight", installS: "დაამატე ტელეფონის მთავარ ეკრანზე. გაიხსნება როგორც აპი, მაღაზიიდან გადმოწერა არ სჭირდება.", installBtn: "აპის დაყენება", installLink: "აპად დაყენება", close: "დახურვა",
    iosSteps: ["დააჭირე Share ღილაკს {share} Safari-ის ქვემოთ (ან ზემოთ)", "ჩამოსქროლე და აირჩიე „Add to Home Screen“ (მთავარ ეკრანზე დამატება)", "დააჭირე „Add“ (დამატება). აიკონი გამოჩნდება მთავარ ეკრანზე."], installed: "აპი დაყენდა. იპოვი მთავარ ეკრანზე.",
    errors: { quota: "დღევანდელი უფასო შემოწმებები გამოიყენე.", failed: "დიაგნოსტიკა ამჯერად ვერ მოხერხდა. კრედიტი არ დაგეხარჯა. სცადე თავიდან.", scan_failed: "ფოტო ვერ წავიკითხე. სცადე თავიდან.", network: "კავშირი არ არის. შეამოწმე ინტერნეტი და სცადე თავიდან.", photoBad: "ფოტო ვერ წავიკითხე. სცადე JPEG ან PNG." },
    sys: { P: "ძრავი/ტრანსმისია", C: "შასი", B: "ძარა", U: "ქსელი" }, generic: "ზოგადი", maker: "მწარმოებლის", fault: "ხარვეზი", ftbUnknown: "ხარვეზის ტიპი",
    codeExplained: "კოდის გაშიფვრა", cxSystem: "სისტემა", cxKind: "ტიპი", cxTitle: "მნიშვნელობა", cxModule: "ბლოკი", cxComponent: "კომპონენტი", cxLook: "სად მოძებნო", unsure: "ზუსტად დარწმუნებული არ არის",
    sounds: { knock: "კაკუნი", squeal: "წრიპინი", grind: "ხეხვა", hiss: "შიშინი", rattle: "ჩხრიალი", click: "ტკაცუნი", whine: "ზუზუნი", clunk: "ბრახუნი", hum: "გუგუნი" },
    whens: { start: "დაქოქვისას", idle: "ადგილზე", accelerate: "აჩქარებისას", brake: "დამუხრუჭებისას", turn: "მოხვევისას", bumps: "ორმოებზე", always: "მუდმივად" },
  },
};

// Live research (POST /api/check): strings for both languages.
Object.assign(T.en, {
  credits: "Credits", buyCredits: "Buy credits", creditsT: "Buy credits",
  creditsS: "1 credit = 1 answer from a live search of official and expert sources. Reading the code and recalls is always free. Credits don't expire.",
  perCredit: p => `${p} per credit`, popular: "Most popular", buy: "Buy", soon: "Coming soon", creditsWord: n => n === 1 ? "credit" : "credits",
  payUnavailable: "Payments are being connected. Buying will open very soon.", checkoutFailed: "Couldn't open the payment page. Try again.",
  giftT: n => `Sign in and get ${n} free credits`, giftS: "We'll email you a sign-in link, no password needed.",
  costLine: n => `A search uses 1 credit · you have ${n}`, costUnlimited: "Tester account · searches are free",
  lowCredits: n => n > 0 ? `You have ${n} credit left` : "You have no credits left", lowCreditsS: "Buy a pack to keep searching. The code breakdown stays free.",
  extendIncluded: "Included in the credit you already used.", scanLogin: "Sign in to read codes from a photo. It's free.",
  balanceLabel: "Balance",
  searching: "Quick search: official sources first…", searchingSub: "Usually 15–40 seconds.",
  extendT: "The quick search found no confirmed answer", extendS: "The extended search checks official sources first (government, manufacturer, standards), then the wider web. It takes 1–3 minutes.", extendBtn: "Start extended search",
  extending: "Extended search is running…", extendingSub: "Official sources first, then the wider web. Usually 1–3 minutes. Keep the app open; the answer also goes into Recent.",
  definition: "What the code means", defNotFound: "Definition not found in sources. No source we found states what this exact code means for your car, so we don't guess.",
  source: "Source", sources: "Sources", bulletins: "Bulletins and recalls found", recalls: "Official recalls (NHTSA, US market)", noRecalls: "No NHTSA recalls for this car.",
  complaints: n => `${n} owner complaint${n === 1 ? "" : "s"} at NHTSA mention this code`, confidence: "Confidence",
  conf_high: "High", conf_medium: "Medium", conf_low: "Low", cached: d => `From our knowledge base (researched ${d}).`,
  cxSub: "Subsystem", reserved: "reserved", retry: "Try again", researchOut: "The live search needs 1 credit. The code breakdown above is free.",
  rerrors: { busy: "Too many searches right now. Try again in a little while. No credit was used.", rate_limited: "Too many requests right now. Wait a minute and try again. No credit was used.", research_failed: "The search didn't work this time. No credit was used. Try again.", not_configured: "Live search isn't switched on yet." },
  subs: { fuel_air_metering: "Fuel and air metering", injector_circuit: "Injector circuit", ignition_misfire: "Ignition / misfire", auxiliary_emission: "Auxiliary emission controls", speed_idle_control: "Speed and idle control", computer_output_circuit: "Computer output circuit", transmission: "Transmission", hybrid_propulsion: "Hybrid propulsion" },
});
Object.assign(T.ka, {
  credits: "კრედიტები", buyCredits: "კრედიტების ყიდვა", creditsT: "კრედიტების ყიდვა",
  creditsS: "1 კრედიტი = 1 პასუხი ცოცხალი ძიებით ოფიციალურ და პროფესიულ წყაროებში. კოდის გაშიფვრა და გამოძახებები ყოველთვის უფასოა. კრედიტებს ვადა არ გასდით.",
  perCredit: p => `${p} ერთი კრედიტი`, popular: "ყველაზე პოპულარული", buy: "ყიდვა", soon: "მალე", creditsWord: () => "კრედიტი",
  payUnavailable: "გადახდის სისტემა ერთდება. ყიდვა ძალიან მალე გაიხსნება.", checkoutFailed: "გადახდის გვერდი ვერ გაიხსნა. სცადე თავიდან.",
  giftT: n => `შედი და მიიღე ${n} უფასო კრედიტი`, giftS: "ელფოსტაზე გამოგიგზავნით შესვლის ბმულს, პაროლი არ გჭირდება.",
  costLine: n => `ერთი ძიება = 1 კრედიტი · გაქვს ${n}`, costUnlimited: "სატესტო ანგარიში · ძიება უფასოა",
  lowCredits: n => n > 0 ? `დაგრჩა ${n} კრედიტი` : "კრედიტი აღარ დაგრჩა", lowCreditsS: "იყიდე პაკეტი და განაგრძე ძიება. კოდის გაშიფვრა უფასო რჩება.",
  extendIncluded: "შედის უკვე დახარჯულ კრედიტში.", scanLogin: "ფოტოდან კოდის წასაკითხად შედი ანგარიშზე. უფასოა.",
  balanceLabel: "ბალანსი",
  searching: "სწრაფი ძიება: ჯერ ოფიციალური წყაროები…", searchingSub: "ჩვეულებრივ 15–40 წამი.",
  extendT: "სწრაფმა ძიებამ დადასტურებული პასუხი ვერ იპოვა", extendS: "გაფართოებული ძიება ჯერ ოფიციალურ წყაროებს ამოწმებს (სახელმწიფო, მწარმოებელი, სტანდარტები), მერე ფართო ინტერნეტს. სჭირდება 1–3 წუთი.", extendBtn: "გაფართოებული ძიების დაწყება",
  extending: "მიმდინარეობს გაფართოებული ძიება…", extendingSub: "ჯერ ოფიციალური წყაროები, მერე ფართო ინტერნეტი. ჩვეულებრივ 1–3 წუთი. აპი ღია დატოვე, პასუხი „ბოლო“ სიაშიც გამოჩნდება.",
  definition: "რას ნიშნავს კოდი", defNotFound: "განმარტება წყაროებში ვერ მოიძებნა. ვერცერთ ნაპოვნ წყაროში არ წერია, რას ნიშნავს ზუსტად ეს კოდი შენი მანქანისთვის, ამიტომ არ ვვარაუდობთ.",
  source: "წყარო", sources: "წყაროები", bulletins: "ნაპოვნი ბიულეტენები და გამოძახებები", recalls: "ოფიციალური გამოძახებები (NHTSA, აშშ-ის ბაზარი)", noRecalls: "ამ მანქანაზე NHTSA-ს გამოძახება არ არის.",
  complaints: n => `NHTSA-ში მფლობელთა ${n} საჩივარში ეს კოდია ნახსენები`, confidence: "სანდოობა",
  conf_high: "მაღალი", conf_medium: "საშუალო", conf_low: "დაბალი", cached: d => `ჩვენი ცოდნის ბაზიდან (მოძიებულია ${d}).`,
  cxSub: "ქვესისტემა", reserved: "რეზერვირებული", retry: "თავიდან ცდა", researchOut: "ცოცხალ ძიებას 1 კრედიტი სჭირდება. ზემოთ კოდის გაშიფვრა უფასოა.",
  rerrors: { busy: "ახლა ძალიან ბევრი ძიებაა. სცადე ცოტა ხანში. კრედიტი არ დაგეხარჯა.", rate_limited: "ახლა ძალიან ბევრი მოთხოვნაა. დაელოდე ერთ წუთს და სცადე თავიდან. კრედიტი არ დაგეხარჯა.", research_failed: "ძიება ამჯერად ვერ მოხერხდა. კრედიტი არ დაგეხარჯა. სცადე თავიდან.", not_configured: "ცოცხალი ძიება ჯერ ჩართული არ არის." },
  subs: { fuel_air_metering: "საწვავისა და ჰაერის დოზირება", injector_circuit: "ინჟექტორის წრედი", ignition_misfire: "ანთება / გამოტოვება", auxiliary_emission: "გამონაბოლქვის დამხმარე კონტროლი", speed_idle_control: "ბრუნებისა და უქმი სვლის კონტროლი", computer_output_circuit: "კომპიუტერის გამომავალი წრედი", transmission: "გადაცემათა კოლოფი", hybrid_propulsion: "ჰიბრიდული ამძრავი" },
});
const TIER_LABEL = {
  en: { official_government: "Official · government", official_manufacturer: "Official · manufacturer", official_standard: "Official · standard", professional: "Professional", community: "Community" },
  ka: { official_government: "ოფიციალური · სახელმწიფო", official_manufacturer: "ოფიციალური · მწარმოებელი", official_standard: "ოფიციალური · სტანდარტი", professional: "პროფესიონალური", community: "ფორუმი / სხვა" },
};
// First digit of the failure type byte: its category (SAE J2012-DA). [English, Georgian]
const FTB_CAT = {
  0: ["General failure information", "ზოგადი ინფორმაცია ხარვეზზე"], 1: ["General electrical failure", "ზოგადი ელექტრული ხარვეზი"],
  2: ["General signal failure", "ზოგადი სიგნალის ხარვეზი"], 3: ["FM / PWM failure", "სიხშირის / PWM სიგნალის ხარვეზი"],
  4: ["System internal failure", "სისტემის შიდა ხარვეზი"], 5: ["System programming failure", "სისტემის პროგრამირების ხარვეზი"],
  6: ["Algorithm based failure", "ალგორითმით დადგენილი ხარვეზი"], 7: ["Mechanical failure", "მექანიკური ხარვეზი"],
  8: ["Bus signal / message failure", "ქსელის (CAN) სიგნალის / შეტყობინების ხარვეზი"], 9: ["Component failure", "კომპონენტის ხარვეზი"],
};
const ftbCat = b => { const e = FTB_CAT[String(b || "")[0]]; return e ? e[S.lang === "ka" ? 1 : 0] : (S.lang === "ka" ? "მწარმოებლის განსაზღვრული" : "Reserved / manufacturer defined"); };
const TIER_ORDER = ["official_government", "official_manufacturer", "official_standard", "professional", "community"];

// SAE J2012-DA failure type byte (the "-11" in B143C-11): [English, Georgian].
const FTB = {
  "57": ["Invalid / incompatible software component", "არასწორი / შეუთავსებელი პროგრამული კომპონენტი"],
  "00": ["No sub type information", "დამატებითი ინფორმაცია არ არის"],
  "01": ["General electrical failure", "ზოგადი ელექტრული ხარვეზი"],
  "02": ["General signal failure", "ზოგადი სიგნალის ხარვეზი"],
  "03": ["FM / PWM failure", "სიხშირული / PWM სიგნალის ხარვეზი"],
  "04": ["System internal failure", "სისტემის შიდა ხარვეზი"],
  "05": ["System programming failure", "სისტემის პროგრამირების ხარვეზი"],
  "06": ["Algorithm based failure", "ალგორითმით გამოვლენილი ხარვეზი"],
  "07": ["Mechanical failure", "მექანიკური ხარვეზი"],
  "08": ["Bus signal / message failure", "სალტის სიგნალის / შეტყობინების ხარვეზი"],
  "09": ["Component failure", "კომპონენტის ხარვეზი"],
  "11": ["Circuit short to ground", "მოკლე ჩართვა მასაზე"],
  "12": ["Circuit short to battery", "მოკლე ჩართვა კვებაზე"],
  "13": ["Circuit open", "გაწყვეტილი წრედი"],
  "14": ["Circuit short to ground or open", "მოკლე ჩართვა მასაზე ან გაწყვეტა"],
  "15": ["Circuit short to battery or open", "მოკლე ჩართვა კვებაზე ან გაწყვეტა"],
  "16": ["Circuit voltage below threshold", "წრედის ძაბვა ზღვარზე დაბალია"],
  "17": ["Circuit voltage above threshold", "წრედის ძაბვა ზღვარზე მაღალია"],
  "18": ["Circuit current below threshold", "წრედის დენი ზღვარზე დაბალია"],
  "19": ["Circuit current above threshold", "წრედის დენი ზღვარზე მაღალია"],
  "1A": ["Circuit resistance below threshold", "წრედის წინაღობა ზღვარზე დაბალია"],
  "1B": ["Circuit resistance above threshold", "წრედის წინაღობა ზღვარზე მაღალია"],
  "1C": ["Circuit voltage out of range", "წრედის ძაბვა დიაპაზონს გარეთაა"],
  "1D": ["Circuit current out of range", "წრედის დენი დიაპაზონს გარეთაა"],
  "1E": ["Circuit resistance out of range", "წრედის წინაღობა დიაპაზონს გარეთაა"],
  "1F": ["Circuit intermittent", "წრედი წყვეტილად მუშაობს"],
  "21": ["Signal amplitude below minimum", "სიგნალის ამპლიტუდა მინიმუმზე დაბალია"],
  "22": ["Signal amplitude above maximum", "სიგნალის ამპლიტუდა მაქსიმუმზე მაღალია"],
  "23": ["Signal stuck low", "სიგნალი დაბალ მნიშვნელობაზე გაიჭედა"],
  "24": ["Signal stuck high", "სიგნალი მაღალ მნიშვნელობაზე გაიჭედა"],
  "25": ["Signal shape / waveform failure", "სიგნალის ფორმის ხარვეზი"],
  "26": ["Signal rate of change below threshold", "სიგნალი ზედმეტად ნელა იცვლება"],
  "27": ["Signal rate of change above threshold", "სიგნალი ზედმეტად სწრაფად იცვლება"],
  "28": ["Signal bias out of range / zero adjustment failure", "სიგნალის ნულოვანი დონე არასწორია"],
  "29": ["Signal invalid", "სიგნალი არავალიდურია"],
  "2A": ["Signal stuck in range", "სიგნალი დიაპაზონში გაიჭედა"],
  "2B": ["Signal cross coupled", "სიგნალი სხვა წრედთანაა გადაბმული"],
  "2C": ["Signal value incorrect", "სიგნალის მნიშვნელობა არასწორია"],
  "2D": ["Signal stuck out of range", "სიგნალი დიაპაზონს გარეთ გაიჭედა"],
  "2E": ["Signal not available", "სიგნალი მიუწვდომელია"],
  "2F": ["Signal erratic", "სიგნალი არასტაბილურია"],
  "31": ["No signal", "სიგნალი არ არის"],
  "32": ["Signal low time below minimum", "სიგნალის დაბალი დონის დრო მინიმუმზე ნაკლებია"],
  "33": ["Signal low time above maximum", "სიგნალის დაბალი დონის დრო მაქსიმუმზე მეტია"],
  "34": ["Signal high time below minimum", "სიგნალის მაღალი დონის დრო მინიმუმზე ნაკლებია"],
  "35": ["Signal high time above maximum", "სიგნალის მაღალი დონის დრო მაქსიმუმზე მეტია"],
  "36": ["Signal frequency too low", "სიგნალის სიხშირე ძალიან დაბალია"],
  "37": ["Signal frequency too high", "სიგნალის სიხშირე ძალიან მაღალია"],
  "38": ["Signal frequency incorrect", "სიგნალის სიხშირე არასწორია"],
  "39": ["Signal has too few pulses", "სიგნალს ძალიან ცოტა იმპულსი აქვს"],
  "3A": ["Signal has too many pulses", "სიგნალს ძალიან ბევრი იმპულსი აქვს"],
  "41": ["General checksum failure", "საკონტროლო ჯამის ხარვეზი"],
  "42": ["General memory failure", "მეხსიერების ზოგადი ხარვეზი"],
  "43": ["Special memory failure", "სპეციალური მეხსიერების ხარვეზი"],
  "44": ["Data memory failure", "მონაცემთა მეხსიერების ხარვეზი"],
  "45": ["Program memory failure", "პროგრამის მეხსიერების ხარვეზი"],
  "46": ["Calibration / parameter memory failure", "კალიბრაციის / პარამეტრების მეხსიერების ხარვეზი"],
  "47": ["Watchdog / safety processor failure", "საკონტროლო (watchdog) პროცესორის ხარვეზი"],
  "48": ["Supervision software failure", "საკონტროლო პროგრამის ხარვეზი"],
  "49": ["Internal electronic failure", "ბლოკის შიდა ელექტრონული ხარვეზი"],
  "4A": ["Incorrect component installed", "დაყენებულია არასწორი კომპონენტი"],
  "4B": ["Over temperature", "გადახურება"],
  "51": ["Not programmed", "არ არის დაპროგრამებული"],
  "52": ["Not activated", "არ არის აქტივირებული"],
  "53": ["Deactivated", "დეაქტივირებულია"],
  "54": ["Missing calibration", "კალიბრაცია აკლია"],
  "55": ["Not configured", "არ არის კონფიგურირებული"],
  "56": ["Invalid / incompatible configuration", "არასწორი / შეუთავსებელი კონფიგურაცია"],
  "61": ["Signal calculation failure", "სიგნალის გამოთვლის ხარვეზი"],
  "62": ["Signal compare failure", "სიგნალების შედარების ხარვეზი"],
  "63": ["Circuit / component protection time-out", "წრედის / კომპონენტის დაცვის დრო ამოიწურა"],
  "64": ["Signal plausibility failure", "სიგნალი დამაჯერებელი არ არის"],
  "65": ["Signal has too few transitions / events", "სიგნალს ძალიან ცოტა ცვლილება აქვს"],
  "66": ["Signal has too many transitions / events", "სიგნალს ძალიან ბევრი ცვლილება აქვს"],
  "67": ["Signal incorrect after event", "სიგნალი არასწორია მოვლენის შემდეგ"],
  "68": ["Event information", "ინფორმაცია მოვლენის შესახებ"],
  "71": ["Actuator stuck", "ამძრავი გაიჭედა"],
  "72": ["Actuator stuck open", "ამძრავი ღიად გაიჭედა"],
  "73": ["Actuator stuck closed", "ამძრავი დახურულად გაიჭედა"],
  "74": ["Actuator slipping", "ამძრავი სრიალებს"],
  "75": ["Emergency position not reachable", "ავარიულ პოზიციას ვერ აღწევს"],
  "76": ["Wrong mounting position", "არასწორად არის დამონტაჟებული"],
  "77": ["Commanded position not reachable", "მითითებულ პოზიციას ვერ აღწევს"],
  "78": ["Alignment or adjustment incorrect", "გასწორება ან რეგულირება არასწორია"],
  "79": ["Mechanical linkage failure", "მექანიკური გადაცემის ხარვეზი"],
  "7A": ["Fluid leak or seal failure", "სითხის გაჟონვა ან შუასადების დაზიანება"],
  "7B": ["Low fluid level", "სითხის დაბალი დონე"],
  "81": ["Invalid serial data received", "მიღებულია არასწორი მონაცემები"],
  "82": ["Alive / sequence counter incorrect or not updated", "შეტყობინების მთვლელი არასწორია ან არ ახლდება"],
  "83": ["Signal protection calculation (checksum) incorrect", "შეტყობინების საკონტროლო ჯამი არასწორია"],
  "84": ["Signal below allowable range", "სიგნალი დასაშვებ დიაპაზონზე დაბალია"],
  "85": ["Signal above allowable range", "სიგნალი დასაშვებ დიაპაზონზე მაღალია"],
  "86": ["Signal invalid", "სიგნალი არავალიდურია"],
  "87": ["Missing message", "შეტყობინება არ მოდის"],
  "88": ["Bus off", "სალტე გათიშულია"],
  "89": ["Message length incorrect", "შეტყობინების სიგრძე არასწორია"],
  "8A": ["Message timing incorrect", "შეტყობინების დროითი პარამეტრები არასწორია"],
  "8B": ["Message counter incorrect", "შეტყობინების მთვლელი არასწორია"],
  "8C": ["Message content incorrect", "შეტყობინების შინაარსი არასწორია"],
  "8D": ["Message source incorrect", "შეტყობინების წყარო არასწორია"],
  "8E": ["Message not supported", "შეტყობინება არ არის მხარდაჭერილი"],
  "8F": ["Erratic", "არასტაბილური"],
  "91": ["Parametric", "პარამეტრული ხარვეზი"],
  "92": ["Performance or incorrect operation", "მუშაობს ცუდად ან არასწორად"],
  "93": ["No operation", "არ მუშაობს"],
  "94": ["Unexpected operation", "მოულოდნელად ამოქმედდა"],
  "95": ["Incorrect assembly", "არასწორად არის აწყობილი"],
  "96": ["Component internal failure", "კომპონენტის შიდა ხარვეზი"],
  "97": ["Component or system operation obstructed or blocked", "კომპონენტის მუშაობა შეფერხებული ან დაბლოკილია"],
  "98": ["Component or system over temperature", "კომპონენტის ან სისტემის გადახურება"],
};
const ftbText = f => { const e = FTB[f]; return e ? e[S.lang === "ka" ? 1 : 0] : t("ftbUnknown"); };

const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (_) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} },
};
const blankForm = () => ({ make: "", model: "", year: "", engine: "", code: "", text: "", sound: null, when: [], photo: null, photoUrl: null });
const S = {
  lang: LS.get("ecl-lang", (navigator.language || "").startsWith("ka") ? "ka" : "en"),
  view: "home", error: "", notice: "", loading: true,
  me: { user: null, credits: { balance: 0, unlimited: false, signedIn: false }, packs: [], features: { login: false, live: false, payments: false, freeCredits: 3 } },
  form: { ...blankForm(), ...LS.get("ecl-car", {}) },
  history: LS.get("ecl-history", []), current: null, yearly: true,
  scan: { busy: false, codes: null, msg: "" },
  auth: { email: "", sent: false, devLink: "", busy: false, err: "" },
  wait: { email: "", done: false, busy: false, err: "" },
  install: { hidden: LS.get("ecl-install-hidden", false), help: false },
};
if (!T[S.lang]) S.lang = "en";
const t = k => T[S.lang][k];
const cr = () => S.me.credits;
const canCheck = () => cr().unlimited || cr().balance > 0;
const setCredits = c => { if (c) S.me.credits = c; };
const gift = () => S.me.features.freeCredits ?? 3;
const creditLine = () => cr().unlimited ? t("costUnlimited") : S.me.user ? t("costLine")(cr().balance) : t("giftT")(gift());
// Out of credits: signed in -> the packs screen; not signed in -> sign in first (with the free-credit gift).
function goBuy() {
  if (!S.me.user) { S.notice = t("giftT")(gift()); S.view = "account"; S.error = ""; render(); return; }
  S.notice = ""; go("credits");
}
// Always-visible credits button in the top bar.
const creditPill = () => {
  if (cr().unlimited) return "";
  if (!S.me.user) return S.me.features.login ? `<button class="cr" data-act="buy-start" aria-label="${esc(t("giftT")(gift()))}">${icons.bolt} ${gift()}<span class="plus">+</span></button>` : "";
  const n = cr().balance;
  return `<button class="cr${n <= 1 ? " low" : ""}" data-go="credits" aria-label="${t("credits")}: ${n}. ${t("buyCredits")}">${icons.bolt} ${n}<span class="plus">+</span></button>`;
};
// Big, obvious buy card, shown when credits are low or the visitor has none yet.
function creditCard() {
  if (cr().unlimited) return "";
  if (!S.me.user) {
    if (!S.me.features.login) return "";
    return `<div class="panel credit-card"><div><b>${esc(t("giftT")(gift()))}</b><p class="note">${t("giftS")}</p></div><button class="primary" data-act="buy-start">${t("signIn")}</button></div>`;
  }
  if (cr().balance > 1) return "";
  return `<div class="panel credit-card"><div><b>${esc(t("lowCredits")(cr().balance))}</b><p class="note">${t("lowCreditsS")}</p></div><button class="primary" data-go="credits">${t("buyCredits")}</button></div>`;
}

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const sevColor = s => ({ low: "var(--ok)", medium: "var(--warn)", high: "var(--high)" }[s] || "var(--crit)");
const icons = {
  engine: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5h6M11 5v3M5 12v4M3 11v6M5 14H3M7 8h7l2 2.5h2.5V9H21v9h-2.5v-1.5H16L13.5 19H9l-2-2H5v-6z"/></svg>',
  wrench: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 1.3-1.3a4 4 0 0 0-5-5L3 10l2-2 3.3 3.3"/></svg>',
  code: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10v4M11 10v4M15 10v4"/></svg>',
  cam: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  wave: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 11v2"/></svg>',
  text: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"/></svg>',
  scan: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10"/></svg>',
  user: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  check: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>',
  warn: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/></svg>',
  share: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Share"><path d="M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1"/></svg>',
  bolt: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  stop: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z"/><path d="M9 9l6 6M15 9l-6 6"/></svg>',
};

// ---------- API ----------
async function api(path, body) {
  const opts = { credentials: "same-origin", headers: {} };
  if (body !== undefined) { opts.method = "POST"; opts.headers["content-type"] = "application/json"; opts.body = JSON.stringify(body); }
  let res;
  try { res = await fetch(path, opts); } catch (_) { return { ok: false, status: 0, data: { error: "network" } }; }
  let data = {};
  try { data = await res.json(); } catch (_) {}
  return { ok: res.ok, status: res.status, data };
}
// Code check (was _incoming/diagnoseClient.js). basic: instant and free. research: live search, one check.
const checkBody = (f, dc, step) => ({ step, lang: S.lang, code: dc.c, make: f.make.trim(), model: f.model.trim(), year: f.year.trim(), engine: f.engine.trim(), text: f.text.trim() });
const diagnoseBasic = (f, dc) => api("/api/check", checkBody(f, dc, "basic"));
const diagnoseResearch = (f, dc) => api("/api/check", checkBody(f, dc, "quick"));
// Extended search: starts a background job (202 { jobId }) or answers at once from the knowledge base.
const diagnoseExtended = (f, dc) => api("/api/check", checkBody(f, dc, "research"));
const pollJob = id => api(`/api/check/${encodeURIComponent(id)}`);
async function loadMe() {
  const r = await api("/api/me");
  if (r.ok) S.me = r.data;
  if (S.me.user) {
    const h = await api("/api/history");
    if (h.ok) S.history = h.data.items || [];
  }
}

// ---------- helpers ----------
// Same rule as src/dtc.js: base code plus optional failure type, canonical form "B143C-11".
function decodeCode(raw) {
  const m = /^([PCBU][0-3][0-9A-F]{3})(?:[\s:\-_.]*([0-9A-F]{2}))?$/.exec((raw || "").trim().toUpperCase());
  if (!m) return null;
  const base = m[1], ftb = m[2] || null;
  return { c: ftb ? `${base}-${ftb}` : base, base, ftb, sys: t("sys")[base[0]], generic: base[1] === "0" || base[1] === "2" };
}
// Shrink a photo to at most 1568 px on the long side and send it as JPEG (well under the 4 MB limit).
function compressImage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 1568 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement("canvas");
      c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve({ media_type: "image/jpeg", data: c.toDataURL("image/jpeg", 0.85).split(",")[1] });
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("bad image")); };
    img.src = url;
  });
}
let toastTimer;
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg; el.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 3800);
}

// ---------- install as an app ----------
// Chrome, Edge and Samsung Internet fire beforeinstallprompt: we keep it and show our own button.
// iOS has no install API, so there we show the Share → Add to Home Screen steps instead.
let installPrompt = null;
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const canInstall = () => !isStandalone() && (installPrompt || isIOS);
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installPrompt = e; if (!S.loading) render(true); });
window.addEventListener("appinstalled", () => { installPrompt = null; toast(t("installed")); if (!S.loading) render(true); });

async function installApp() {
  if (installPrompt) {
    const p = installPrompt;
    p.prompt();
    const { outcome } = await p.userChoice;
    if (outcome === "accepted") installPrompt = null;
    render(true); return;
  }
  // iOS: open the banner with the steps.
  S.install = { hidden: false, help: true }; LS.set("ecl-install-hidden", false);
  if (S.view !== "home") go("home"); else render(true);
}

function installBanner() {
  if (!canInstall() || S.install.hidden) return "";
  const steps = S.install.help && !installPrompt
    ? `<ol>${t("iosSteps").map(x => `<li>${esc(x).replace("{share}", icons.share)}</li>`).join("")}</ol>`
    : `<button class="primary" data-act="install">${t("installBtn")}</button>`;
  return `<div class="panel install" role="region" aria-label="${t("installT")}">
    <img src="/ai/icons/icon-192.png" alt="">
    <div><b>${t("installT")}</b><p class="note">${t("installS")}</p></div>
    <button class="x" data-act="installhide" aria-label="${t("close")}">✕</button>
    ${steps}</div>`;
}

// ---------- views ----------
function topbar(showBack) {
  const u = S.me.user;
  const acct = S.me.features.login || u
    ? `<button class="acct${u ? " on" : ""}" data-go="account" aria-label="${u ? esc(t("signedAs")(u.email)) : t("signIn")}">${u ? esc(u.email[0].toUpperCase()) : icons.user}</button>` : "";
  return `<div class="topbar">
    ${showBack ? `<button class="back" data-go="home">← ${t("back")}</button>` : `<div class="brand"><div class="lamp">${icons.engine}</div><h1 class="wordmark">${t("svc")}</h1></div>`}
    <div class="tools"><div class="seg" role="group" aria-label="Language">
      <button data-lang="en" aria-pressed="${S.lang === "en"}">EN</button>
      <button data-lang="ka" aria-pressed="${S.lang === "ka"}">ქა</button>
    </div>${creditPill()}${acct}</div></div>`;
}
const demoBanner = () => S.me.features.live ? "" : `<div class="banner demo">${t("demo")}</div>`;
const footer = () => `<p class="foot">${t("disclaimerFoot")} · <a href="/ai/privacy.html${S.lang === "ka" ? "#ka" : ""}">${t("privacy")}</a>${canInstall() ? ` · <button class="link" data-act="install" style="padding:0;font-size:inherit">${t("installLink")}</button>` : ""}</p>`;

function viewHome() {
  const list = S.history;
  return `${topbar(false)}<p class="tag">${t("tagline")}</p>
  ${installBanner()}
  ${demoBanner()}
  <div class="stack">
  ${list.length ? `<div class="label">${t("recent")}</div>` + list.map((h, i) => `<button class="panel hist" data-open="${i}">
      <span class="dot" style="background:${sevColor(h.d.severity)}"></span>
      <span class="t">${esc(h.d.summary)}</span>
      <span class="s">${esc([h.req.year, h.req.make, h.req.model, h.req.code].filter(Boolean).join(" · "))}</span>
    </button>`).join("")
    : `<div class="panel empty"><div class="lamp" style="width:48px;height:48px;margin:0 auto">${icons.engine}</div><h2>${t("emptyT")}</h2><p class="note">${t("emptyS")}</p></div>`}
  ${creditCard()}
  </div>${footer()}
  <button class="fab" data-go="new">${icons.wrench} ${t("newd")}</button>`;
}

function viewNew() {
  const f = S.form, dc = decodeCode(f.code);
  return `${topbar(true)}<h2 style="font-size:24px;font-weight:800;margin-bottom:18px">${t("newd")}</h2>
  <div class="stack">
    <div class="label">${t("car")}</div>
    <div class="row">
      <div class="field"><label for="make">${t("make")}</label><input id="make" data-f="make" autocomplete="off" placeholder="${t("makePh")}" value="${esc(f.make)}"></div>
      <div class="field"><label for="model">${t("model")}</label><input id="model" data-f="model" autocomplete="off" placeholder="${t("modelPh")}" value="${esc(f.model)}"></div>
    </div>
    <div class="row yr">
      <div class="field"><label for="year">${t("year")}</label><input id="year" data-f="year" inputmode="numeric" maxlength="4" placeholder="${t("yearPh")}" value="${esc(f.year)}"></div>
      <div class="field"><label for="engine">${t("engine")}</label><input id="engine" data-f="engine" autocomplete="off" placeholder="${t("enginePh")}" value="${esc(f.engine)}"></div>
    </div>
    <div class="label" style="margin-top:14px">${t("what")}</div>
    <p class="note" style="margin-top:-6px">${t("what_hint")}</p>

    <div class="panel"><div class="sec-h">${icons.code} ${t("code")}</div>
      <div class="field"><input id="code" class="code-in" data-f="code" maxlength="10" autocomplete="off" autocapitalize="characters" placeholder="${t("codeHint")}" value="${esc(f.code)}" aria-label="${t("code")}"></div>
      <div id="anatomy">${anatomy(dc)}</div>
      <div class="scan-row">
        ${S.me.user ? `<label class="btn-o" for="scanIn">${icons.scan} ${t("scan")}</label><input id="scanIn" type="file" accept="image/*" hidden>`
          : `<button class="btn-o" data-act="scanlogin">${icons.scan} ${t("scan")}</button>`}
      </div>
      <p class="hint">${S.scan.busy ? t("scanning") : esc(S.scan.msg || t("scanHint"))}</p>
      ${S.scan.codes && S.scan.codes.length > 1 ? `<div class="found">${S.scan.codes.map(c => `<button class="chip" data-pick="${esc(c)}" aria-pressed="${decodeCode(S.form.code)?.c === c}">${esc(c)}</button>`).join("")}</div>` : ""}
    </div>

    <div class="panel"><div class="sec-h">${icons.cam} ${t("photo")}</div>
      ${f.photoUrl ? `<div class="preview"><img src="${f.photoUrl}" alt=""><button data-act="rmphoto" aria-label="Remove photo">✕</button></div>`
        : `<label class="btn-o" for="photo">${icons.cam} ${t("takePhoto")}</label><input id="photo" type="file" accept="image/*" hidden>`}
    </div>

    <div class="panel"><div class="sec-h">${icons.wave} ${t("sound")}</div>
      <p class="note" style="margin-bottom:6px">${t("soundType")}</p>
      <div class="chips">${Object.entries(t("sounds")).map(([k, v]) => `<button class="chip" data-sound="${k}" aria-pressed="${f.sound === k}">${v}</button>`).join("")}</div>
      ${f.sound ? `<p class="note" style="margin:12px 0 6px">${t("soundWhen")}</p>
      <div class="chips">${Object.entries(t("whens")).map(([k, v]) => `<button class="chip" data-when="${k}" aria-pressed="${f.when.includes(k)}">${v}</button>`).join("")}</div>` : ""}
    </div>

    <div class="panel"><div class="sec-h">${icons.text} ${t("describe")}</div>
      <div class="field"><textarea id="text" data-f="text" placeholder="${t("textHint")}" aria-label="${t("describe")}">${esc(f.text)}</textarea></div>
    </div>

    ${S.error ? `<p class="err" role="alert">${esc(S.error)}</p>` : ""}
    <button class="primary" data-act="diagnose">${t("diagnose")}</button>
    <div class="cost-line"><span>${esc(creditLine())}</span>${cr().unlimited ? "" : S.me.user ? `<button class="btn-o" data-go="credits">${icons.bolt} ${t("buyCredits")}</button>` : S.me.features.login ? `<button class="btn-o" data-act="buy-start">${t("signIn")}</button>` : ""}</div>
  </div>`;
}

function anatomy(dc) {
  if (!dc) return "";
  return `<div class="anatomy"><span><b>${dc.base[0]}</b> ${esc(dc.sys)}</span><span><b>${dc.base[1]}</b> ${dc.generic ? t("generic") : t("maker")}</span><span><b>${dc.base.slice(2)}</b> ${t("fault")}</span>${dc.ftb ? `<span><b>${dc.ftb}</b> · ${esc(ftbText(dc.ftb))}</span>` : ""}</div>`;
}

function viewThinking() {
  return `<div class="thinking"><div>
    <svg class="gauge" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60a50 50 0 0 1 100 0" fill="none" stroke="var(--line)" stroke-width="8" stroke-linecap="round"/><path d="M85 17a50 50 0 0 1 25 43" fill="none" stroke="var(--accent)" stroke-width="8" stroke-linecap="round"/><line class="needle" x1="60" y1="60" x2="60" y2="18" stroke="var(--fg)" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="60" r="6" fill="var(--fg)"/></svg>
    <h2 style="font-size:22px;margin-top:14px">${t("thinking")}</h2><p class="note">${t("thinkingSub")}</p></div></div>`;
}

// "Code explained" panel: the AI's code_details, falling back to the parsed code_info + local tables.
function codeExplained(d) {
  const info = d.code_info, cd = d.code_details;
  const dc = decodeCode(info?.code || cd?.code);
  if (!dc) return "";
  const row = (k, v) => v ? `<div class="cx-row"><span class="k">${t(k)}</span><span class="v">${esc(v)}</span></div>` : "";
  const title = cd?.title || info?.meaning || "";
  const look = cd?.where_to_look?.length ? `<div class="cx-look"><div class="label">${t("cxLook")}</div><ul class="list">${cd.where_to_look.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : "";
  return `<div class="h3">${t("codeExplained")}${cd?.confidence === "low" ? `<span class="unsure">${t("unsure")}</span>` : ""}</div>
  <div class="panel">
    <div class="cx-code">${esc(dc.base)}${dc.ftb ? `<span>-${esc(dc.ftb)}</span>` : ""}</div>
    ${row("cxSystem", dc.sys)}${row("cxKind", dc.generic ? t("generic") : t("maker"))}${row("cxTitle", title)}${row("cxModule", cd?.module)}${row("cxComponent", cd?.component)}
    ${dc.ftb ? `<div class="cx-ftb"><b>-${esc(dc.ftb)}</b> · ${esc(ftbText(dc.ftb))}${cd?.failure_type ? `<p>${esc(cd.failure_type)}</p>` : ""}</div>` : ""}
    ${cd?.what_it_means ? `<p class="cx-what">${esc(cd.what_it_means)}</p>` : ""}
    ${look}
  </div>`;
}

const tierBadge = tier => tier ? `<span class="tier${tier.startsWith("official") ? " off" : ""}">${esc(TIER_LABEL[S.lang][tier] || tier)}</span>` : "";
const hostOf = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (_) { return u; } };
const srcLink = (u, label) => /^https?:\/\//i.test(u || "") ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(label || hostOf(u))}</a>` : "";

// Exact code breakdown from step "basic" (no AI).
function codeBreakdown(code) {
  if (!code) return "";
  const row = (k, v) => v ? `<div class="cx-row"><span class="k">${t(k)}</span><span class="v">${esc(v)}</span></div>` : "";
  const kind = { generic: t("generic"), manufacturer: t("maker"), reserved: t("reserved") }[code.scope] || code.scope;
  const ft = code.failure_type;
  const ftMeaning = ft ? (FTB[ft.byte] ? ftbText(ft.byte) : ftbCat(ft.byte)) : "";
  return `<div class="h3">${t("codeExplained")}</div>
  <div class="panel">
    <div class="cx-code">${esc(code.base)}${ft ? `<span>-${esc(ft.byte)}</span>` : ""}</div>
    ${row("cxSystem", t("sys")[code.base[0]])}${row("cxKind", kind)}${row("cxSub", code.subsystem ? (t("subs")[code.subsystem] || code.subsystem) : "")}
    ${ft ? `<div class="cx-ftb"><b>-${esc(ft.byte)}</b> · ${esc(ftMeaning)}<p class="note">${esc(ftbCat(ft.byte))} · ${esc(ft.standard)}</p></div>` : ""}
  </div>`;
}

function recallsBlock(n) {
  if (!n || !n.available) return "";
  const list = n.recalls.length ? `<ul class="list">${n.recalls.map(r => `<li><b>${esc(r.component)}</b> ${esc(r.summary)}${r.url ? `<span class="src">${srcLink(r.url, r.campaign)} ${esc(r.date || "")}</span>` : ""}</li>`).join("")}</ul>` : `<p class="note">${t("noRecalls")}</p>`;
  return `<div class="h3">${t("recalls")}</div><div class="panel">${list}${n.complaints_with_code?.length ? `<p class="note" style="margin-top:10px">${t("complaints")(n.complaints_with_code.length)}</p>` : ""}</div>`;
}

function viewResearch() {
  const cur = S.current, d = cur.d, b = cur.basic || {};
  let top = "", body = "";
  const offer = cur.canExtend && cur.form ? `<div class="panel notfound"><b>${t("extendT")}</b><p class="note" style="margin:6px 0 12px">${t("extendS")}${cur.extendIncluded ? ` <b>${t("extendIncluded")}</b>` : ""}</p><button class="primary" data-act="extend">${t("extendBtn")}</button></div>` : "";
  if (cur.status === "loading" || cur.status === "extending") {
    const ext = cur.status === "extending";
    top = `<div class="panel searching" role="status"><svg class="gauge" viewBox="0 0 120 66" aria-hidden="true"><path d="M10 60a50 50 0 0 1 100 0" fill="none" stroke="var(--line)" stroke-width="8" stroke-linecap="round"/><line class="needle" x1="60" y1="60" x2="60" y2="18" stroke="var(--fg)" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="60" r="6" fill="var(--fg)"/></svg><div><b>${t(ext ? "extending" : "searching")}</b><p class="note">${t(ext ? "extendingSub" : "searchingSub")}</p></div></div>`;
  } else if (cur.status === "out") {
    top = `<div class="panel credit-card"><div><b>${esc(S.me.user ? t("lowCredits")(cr().balance) : t("giftT")(gift()))}</b><p class="note">${t("researchOut")}</p></div><button class="primary" data-act="buy-start">${S.me.user ? t("buyCredits") : t("signIn")}</button></div>`;
  } else if (cur.status === "error") {
    top = `<p class="err" role="alert">${esc(cur.err)}</p>${offer || `<button class="btn-o" data-act="retry" style="align-self:flex-start">${t("retry")}</button>`}`;
  } else if (d) {
    const c = sevColor(d.severity), sIcon = { yes: icons.check, short_distance: icons.warn }[d.safe_to_drive] || icons.stop, rc = d.repair_cost, def = d.definition || {};
    top = `<div class="verdict" style="--c:${c}">
      <div class="sev">● ${t("sev_" + d.severity) || esc(d.severity)} ${t("severity")}</div>
      <h2>${esc(d.summary)}</h2>
      <div class="safe"><span style="color:${c}">${sIcon}</span><div><b>${t("safe_" + d.safe_to_drive) || esc(d.safe_to_drive)}</b><div>${esc(d.safety_note)}</div></div></div>
    </div>${offer}`;
    const groups = TIER_ORDER.map(tier => [tier, (d.sources || []).filter(s => s.tier === tier)]).filter(([, l]) => l.length);
    body = `<div class="h3">${t("definition")} ${def.found ? tierBadge(def.tier) : ""}</div>
    ${def.found ? `<div class="panel"><p style="margin:0">${esc(def.text)}</p><span class="src">${t("source")}: ${srcLink(def.source_url)}</span></div>`
      : `<div class="panel notfound" role="note"><p style="margin:0">${t("defNotFound")}</p></div>`}
    <p class="note" style="margin-top:8px">${t("confidence")}: <b>${t("conf_" + d.confidence) || esc(d.confidence)}</b>${cur.cached ? ` · ${esc(t("cached")(new Date(cur.researchedAt || cur.at).toLocaleDateString(S.lang)))}` : ""}</p>
    ${d.causes?.length ? `<div class="h3">${t("causes")}</div>
    <div class="panel">${d.causes.map(x => { const p = Math.round(Math.max(0, Math.min(1, Number(x.likelihood) || 0)) * 100); return `<div class="cause"><div class="top"><span>${esc(x.name)}</span><span class="pct">${p}%</span></div><div class="bar"><i style="width:${p}%"></i></div><p>${esc(x.explanation)}</p>${x.source_urls?.length ? `<span class="src">${x.source_urls.map(u => srcLink(u)).join(" · ")}</span>` : ""}</div>`; }).join("")}</div>` : ""}
    ${d.bulletins?.length ? `<div class="h3">${t("bulletins")}</div><ul class="list">${d.bulletins.map(x => `<li>${esc(x.id ? x.id + " · " : "")}${srcLink(x.url, x.title)}</li>`).join("")}</ul>` : ""}
    ${rc && rc.low != null ? `<div class="h3">${t("cost")}</div><div class="cost"><small>${esc(rc.currency || "USD")}</small>${Math.round(rc.low)}–${Math.round(rc.high)}</div><p class="note">${esc(rc.note)}</p>` : ""}
    ${d.diy_checks?.length ? `<div class="h3">${t("checks")}</div><ul class="list">${d.diy_checks.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    ${d.questions?.length ? `<div class="h3">${t("questions")}</div><ul class="list">${d.questions.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    ${groups.length ? `<div class="h3">${t("sources")}</div><div class="panel srcs">${groups.map(([tier, l]) => `<div>${tierBadge(tier)}<ul class="list">${l.map(s => `<li>${srcLink(s.url, s.title || hostOf(s.url))} <span class="note">${esc(hostOf(s.url))}</span></li>`).join("")}</ul></div>`).join("")}</div>` : ""}`;
  }
  return `${topbar(true)}<div class="stack">${top}</div>
  ${codeBreakdown(b.code)}
  ${body}
  ${recallsBlock(b.nhtsa)}
  ${callUs()}
  <p class="disc">${esc(creditLine())}<br>${t("disclaimerFoot")}</p>${footer()}`;
}

function callUs() {
  const code = S.current?.req?.code || S.current?.dc?.c || "";
  const msg = t("waMsg") + (code ? `\n${t("waCode")}: ${code}` : "");
  return `<div class="panel callus"><h3>${t("callT")}</h3><p>${t("callS")}</p><div class="acts">
    <a class="tel2" href="tel:+995596518518">${t("callBtn")}</a>
    <a class="wa" href="https://wa.me/995596518518?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${t("waBtn")}</a></div></div>`;
}

function viewResult() {
  if (S.current.kind === "research") return viewResearch();
  const d = S.current.d, c = sevColor(d.severity);
  const sIcon = { yes: icons.check, short_distance: icons.warn }[d.safe_to_drive] || icons.stop;
  const rc = d.repair_cost;
  return `${topbar(true)}
  ${S.current.demo ? demoBanner() : ""}
  <div class="verdict" style="--c:${c}">
    <div class="sev">● ${t("sev_" + d.severity) || esc(d.severity)} ${t("severity")}</div>
    <h2>${esc(d.summary)}</h2>
    <div class="safe"><span style="color:${c}">${sIcon}</span><div><b>${t("safe_" + d.safe_to_drive) || esc(d.safe_to_drive)}</b><div>${esc(d.safety_note)}</div></div></div>
  </div>
  ${codeExplained(d)}
  <div class="h3">${t("causes")}</div>
  <div class="panel">${(d.causes || []).map(x => { const p = Math.round(Math.max(0, Math.min(1, Number(x.likelihood) || 0)) * 100); return `<div class="cause"><div class="top"><span>${esc(x.name)}</span><span class="pct">${p}%</span></div><div class="bar"><i style="width:${p}%"></i></div><p>${esc(x.explanation)}</p></div>`; }).join("")}</div>
  ${rc && rc.low != null ? `<div class="h3">${t("cost")}</div><div class="cost"><small>${esc(rc.currency || "USD")}</small>${Math.round(rc.low)}–${Math.round(rc.high)}</div><p class="note">${esc(rc.note)}</p>` : ""}
  ${d.diy_checks?.length ? `<div class="h3">${t("checks")}</div><ul class="list">${d.diy_checks.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
  ${d.questions?.length ? `<div class="h3">${t("questions")}</div><ul class="list">${d.questions.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
  ${callUs()}
  <p class="disc">${esc(creditLine())}<br>${esc(d.disclaimer)}</p>${footer()}`;
}

function viewCredits() {
  const fmt = (n, cur) => cur === "GEL" ? `${Number(n).toFixed(Number.isInteger(n) ? 0 : 2)} ₾` : `${Number(n).toFixed(2)} ${cur}`;
  const packs = S.me.packs || [];
  return `${topbar(true)}<div class="pw">
    <h2>${t("creditsT")}</h2><p class="note" style="margin:8px 0 18px">${t("creditsS")}</p>
    ${S.notice ? `<div class="banner" role="status">${esc(S.notice)}</div>` : ""}
    ${S.me.user && !cr().unlimited ? `<p style="margin:0 0 16px">${t("balanceLabel")}: <b>${cr().balance}</b> ${t("creditsWord")(cr().balance)}</p>` : ""}
    ${!S.me.user ? creditCard() : ""}
    <div class="packs">${packs.map(p => `<div class="pack${p.popular ? " pop" : ""}">
      ${p.popular ? `<span class="badge">${t("popular")}</span>` : ""}
      <div class="n">${p.credits}<small>${t("creditsWord")(p.credits)}</small></div>
      <div class="p">${p.price != null ? fmt(p.price, p.currency) : "—"}</div>
      <div class="per">${p.price != null ? t("perCredit")(fmt(p.price / p.credits, p.currency)) : ""}</div>
      <button class="primary" data-buy="${esc(p.id)}" ${p.buyable && !S.buying ? "" : "disabled"}>${p.buyable ? `${icons.bolt} ${t("buy")}` : t("soon")}</button>
    </div>`).join("")}</div>
  </div>${footer()}`;
}

function viewAccount() {
  const u = S.me.user, a = S.auth;
  if (u) return `${topbar(true)}<h2 style="font-size:24px;font-weight:800;margin-bottom:18px">${t("signInT")}</h2>
    <div class="stack"><div class="panel"><b>${esc(t("signedAs")(u.email))}</b><p class="note" style="margin-top:4px">${esc(creditLine())}</p></div>
    ${cr().unlimited ? "" : `<button class="primary" data-go="credits">${icons.bolt} ${t("buyCredits")}</button>`}
    <button class="btn-o" data-act="logout" style="align-self:flex-start">${t("signOut")}</button></div>${footer()}`;
  if (!S.me.features.login) return `${topbar(true)}<p>${t("loginOff")}</p>`;
  return `${topbar(true)}<h2 style="font-size:24px;font-weight:800;margin-bottom:10px">${t("signInT")}</h2>
  <p class="note" style="margin-bottom:18px">${t("signInS")}</p>
  ${S.notice ? `<div class="banner" role="status">${esc(S.notice)}</div>` : ""}
  ${a.sent ? `<div class="stack"><div class="ok-box" role="status">${esc(t("checkMail")(a.email))}</div>
      ${a.devLink ? `<a class="btn-o" href="${esc(a.devLink)}" style="align-self:flex-start">${t("devLink")}</a>` : ""}
      <button class="link" data-act="authreset" style="align-self:flex-start;padding-left:0">${t("useOther")}</button></div>`
  : `<form class="stack" data-form="auth" novalidate>
      <div class="field"><label for="aemail">${t("email")}</label><input id="aemail" type="email" autocomplete="email" required value="${esc(a.email)}"></div>
      ${a.err ? `<p class="err" role="alert">${esc(a.err)}</p>` : ""}
      <button class="primary" type="submit" ${a.busy ? "disabled" : ""}>${t("sendLink")}</button>
    </form>`}${footer()}`;
}

const app = document.getElementById("app");
const SITE_HOME = { ka: "/", en: "/en", ru: "/ru" };
function siteChrome() {
  const home = SITE_HOME[LS.get("rg-site", "")] || SITE_HOME[S.lang] || "/";
  document.getElementById("siteHome").href = home;
  document.getElementById("nav").innerHTML = [["services", "navServices"], ["prices", "navPrices"], ["lights", "navLights"], ["faq", "navFaq"]]
    .map(([id, k]) => `<a href="${home}#${id}">${t(k)}</a>`).join("") + `<a href="/ai" aria-current="page">${t("svc")}</a>`;
  document.getElementById("theme").setAttribute("aria-label", t("theme"));
  document.getElementById("menu").setAttribute("aria-label", t("menu"));
}
function render(keepScroll) {
  document.documentElement.lang = S.lang;
  siteChrome();
  app.innerHTML = { home: viewHome, new: viewNew, thinking: viewThinking, result: viewResult, credits: viewCredits, account: viewAccount }[S.view]();
  if (!keepScroll) window.scrollTo(0, 0);
}
function go(view) { S.view = view; S.error = ""; if (view !== "credits" && view !== "account") S.notice = ""; render(); }

// ---------- actions ----------
async function scanCode(file) {
  if (!S.me.user) { S.notice = t("scanLogin"); S.view = "account"; render(); return; }
  S.scan = { busy: true, codes: null, msg: "" }; render(true);
  let image;
  try { image = await compressImage(file); } catch (_) { S.scan = { busy: false, codes: null, msg: t("errors").photoBad }; render(true); return; }
  const r = await api("/api/scan-code", { image });
  if (!r.ok) {
    if (r.data.error === "login_required") { S.scan.busy = false; S.notice = t("scanLogin"); S.view = "account"; render(); return; }
    S.scan = { busy: false, codes: null, msg: r.status === 0 ? t("errors").network : t("errors").scan_failed }; render(true); return;
  }
  const codes = (r.data.codes || []).map(c => c.code).filter(Boolean);
  if (!codes.length) { S.scan = { busy: false, codes: null, msg: t("scanNone") }; render(true); return; }
  S.form.code = codes[0];
  S.scan = { busy: false, codes, msg: codes.length > 1 ? t("scanFound") : t("scanGot")(codes[0]) };
  render(true);
}

// A code without photo or sound: exact breakdown at once (free), then live research (one check).
async function codeCheck(f, dc) {
  LS.set("ecl-car", { make: f.make, model: f.model, year: f.year, engine: f.engine });
  S.error = ""; S.view = "thinking"; render();
  const b = await diagnoseBasic(f, dc);
  if (!b.ok) {
    S.view = "new";
    S.error = b.status === 0 ? t("errors").network : { invalid_code: t("badCode"), need_code_or_text: t("needInput") }[b.data.error] || t("errors").failed;
    render(); return;
  }
  const cur = { kind: "research", status: "loading", form: { ...f, photo: null, photoUrl: null }, dc, basic: { code: b.data.code, nhtsa: b.data.nhtsa },
    req: { make: f.make, model: f.model, year: f.year, code: dc.c } };
  S.current = cur; S.view = "result";
  // keep the car for next time, clear the symptoms
  S.form = { ...blankForm(), make: f.make, model: f.model, year: f.year, engine: f.engine };
  S.scan = { busy: false, codes: null, msg: "" };
  render();
  await runResearch(cur);
}

// Shared error handling for the quick and the extended search. Returns true when handled.
function researchError(cur, r, show) {
  if (r.data.error === "no_credits") { cur.status = "out"; if (S.current === cur) goBuy(); return; }
  if (r.data.error === "invalid_code" || r.data.error === "need_code_or_text") { S.form = cur.form; S.view = "new"; S.error = r.data.error === "invalid_code" ? t("badCode") : t("needInput"); render(); return; }
  cur.status = "error";
  cur.err = r.status === 0 ? t("errors").network : t("rerrors")[r.data.error] || t("rerrors").research_failed;
  show();
}

async function runResearch(cur) {
  const show = () => { if (S.current === cur && S.view === "result") render(true); };
  if (!canCheck()) { cur.status = "out"; show(); return; }
  cur.status = "loading"; cur.canExtend = false; cur.extendIncluded = false; show();
  const r = await diagnoseResearch(cur.form, cur.dc);
  setCredits(r.data.credits);
  if (!r.ok) { cur.canExtend = Boolean(r.data.can_extend); researchError(cur, r, show); return; }
  Object.assign(cur, { status: "done", d: r.data.diagnosis, cached: Boolean(r.data.cached), researchedAt: r.data.researched_at, basic: { code: r.data.code || cur.basic.code, nhtsa: r.data.nhtsa || cur.basic.nhtsa } });
  // No confirmed definition: show what was found, offer the extended search, keep it out of Recent.
  if (r.data.can_extend) { cur.canExtend = true; cur.extendIncluded = Boolean(r.data.extend_included); show(); return; }
  finishResearch(cur, r.data.item);
}

// Extended search: background job on the server, polled every 4 seconds.
async function extendResearch(cur) {
  const show = () => { if (S.current === cur && S.view === "result") render(true); };
  if (!cur.extendIncluded && !canCheck()) { cur.status = "out"; show(); return; }
  cur.status = "extending"; cur.canExtend = false; show();
  let r = await diagnoseExtended(cur.form, cur.dc);
  setCredits(r.data.credits);
  if (r.status === 202) {
    const id = r.data.jobId, until = Date.now() + 17 * 60_000;
    let misses = 0;
    for (;;) {
      await new Promise(res => setTimeout(res, 4000));
      r = await pollJob(id);
      if (r.status === 0 && ++misses < 5 && Date.now() < until) continue; // brief connection loss: keep polling
      if (!r.ok || r.data.status === "done" || r.data.status === "failed" || Date.now() > until) break;
    }
    setCredits(r.data.credits);
    if (r.ok && r.data.status === "failed") r = { ok: false, status: 502, data: { error: r.data.error } };
    else if (r.ok && r.data.status !== "done") r = { ok: false, status: 504, data: { error: "research_failed" } };
  }
  if (!r.ok) { cur.canExtend = true; researchError(cur, r, show); return; }
  const prevBasic = cur.basic;
  Object.assign(cur, { status: "done", d: r.data.diagnosis, cached: Boolean(r.data.cached), researchedAt: r.data.researched_at,
    basic: { code: r.data.code || prevBasic.code, nhtsa: r.data.nhtsa || prevBasic.nhtsa } });
  finishResearch(cur, r.data.item);
}

function finishResearch(cur, item) {
  item = item || {};
  const entry = { id: item.id, at: item.at || Date.now(), req: item.req || cur.req, kind: "research", d: cur.d, basic: cur.basic, cached: cur.cached, researchedAt: cur.researchedAt };
  Object.assign(cur, { id: entry.id, at: entry.at });
  S.history.unshift(entry);
  if (!S.me.user) LS.set("ecl-history", S.history.slice(0, 20));
  if (S.current === cur) S.current = entry;
  if (S.view === "result" && S.current === entry) render(true);
}

// The server's bad_input message is English and technical: show our own text in the chosen language.
const badInputText = m => /code/i.test(m || "") ? t("badCode") : /image|photo/i.test(m || "") ? t("errors").photoBad : t("needInput");

async function diagnose() {
  const f = S.form, dc = decodeCode(f.code);
  if (f.code.trim() && !dc) { S.error = t("badCode"); render(true); return; }
  if (!dc && !f.text.trim() && !f.sound && !f.photo) { S.error = t("needInput"); render(true); return; }
  if (dc && !f.sound && !f.photo) { codeCheck(f, dc); return; }
  if (!canCheck()) { goBuy(); return; }
  LS.set("ecl-car", { make: f.make, model: f.model, year: f.year, engine: f.engine });
  S.error = ""; S.view = "thinking"; render();

  const body = { lang: S.lang, car: { make: f.make, model: f.model, year: f.year ? Number(f.year) : undefined, engine: f.engine } };
  if (dc) body.code = dc.c;
  if (f.sound) body.sound = { type: f.sound, when: f.when };
  if (f.text.trim()) body.text = f.text.trim();
  if (f.photo) {
    try { body.image = await compressImage(f.photo); } catch (_) { S.view = "new"; S.error = t("errors").photoBad; render(); return; }
  }
  const r = await api("/api/diagnose", body);
  if (!r.ok) {
    setCredits(r.data.credits);
    if (r.data.error === "no_credits") { goBuy(); return; }
    S.view = "new";
    S.error = r.status === 0 ? t("errors").network : r.data.error === "bad_input" ? badInputText(r.data.message) : t("errors").failed;
    render(); return;
  }
  const { item, meta, ...d } = r.data;
  setCredits(meta?.credits);
  const entry = { id: item.id, at: item.at, req: item.req, d };
  S.history.unshift(entry);
  if (!S.me.user) LS.set("ecl-history", S.history.slice(0, 20));
  S.current = { ...entry, demo: !meta?.live };
  // keep the car for next time, clear the symptoms
  S.form = { ...blankForm(), make: f.make, model: f.model, year: f.year, engine: f.engine };
  if (f.photoUrl) URL.revokeObjectURL(f.photoUrl);
  S.scan = { busy: false, codes: null, msg: "" };
  S.view = "result"; render();
}

// Buy a pack: the server returns the payment page; credits arrive after the payment is confirmed.
async function buyPack(id) {
  if (!S.me.user) { goBuy(); return; }
  S.buying = true; S.notice = ""; render(true);
  const r = await api("/api/credits/checkout", { packId: id });
  S.buying = false;
  if (r.ok && r.data.url) { location.href = r.data.url; return; }
  if (r.data.error === "login_required") { goBuy(); return; }
  S.notice = r.data.error === "payments_unavailable" || r.data.error === "pack_unavailable" ? t("payUnavailable") : r.status === 0 ? t("errors").network : t("checkoutFailed");
  render(true);
}

async function startAuth(email) {
  S.auth = { ...S.auth, email, busy: true, err: "" }; render(true);
  const r = await api("/api/auth/start", { email, lang: S.lang });
  S.auth.busy = false;
  if (r.ok) { S.auth.sent = true; S.auth.devLink = r.data.devLink || ""; }
  else S.auth.err = { bad_email: t("badEmail"), too_many: t("tooMany"), login_unavailable: t("loginOff"), network: t("errors").network }[r.data.error] || t("errors").network;
  render(true);
}

async function joinWaitlist(email) {
  S.wait = { ...S.wait, email, busy: true, err: "" }; render(true);
  const r = await api("/api/waitlist", { email, lang: S.lang, plan: S.yearly ? "yearly" : "monthly" });
  S.wait.busy = false;
  if (r.ok) S.wait.done = true;
  else S.wait.err = { bad_email: t("badEmail"), too_many: t("tooMany"), network: t("errors").network }[r.data.error] || t("errors").network;
  render(true);
}

app.addEventListener("click", async e => {
  const el = e.target.closest("button, [data-go]");
  if (!el || (el.type === "submit" && el.form)) return;
  if (el.dataset.lang) { S.lang = el.dataset.lang; LS.set("ecl-lang", S.lang); LS.set("rg-site", S.lang); render(true); return; }
  if (el.dataset.go) {
    go(el.dataset.go); return;
  }
  if (el.dataset.open != null) { S.current = S.history[+el.dataset.open]; go("result"); return; }
  if (el.dataset.sound) { S.form.sound = S.form.sound === el.dataset.sound ? null : el.dataset.sound; if (!S.form.sound) S.form.when = []; render(true); return; }
  if (el.dataset.when) { const w = el.dataset.when, a = S.form.when; S.form.when = a.includes(w) ? a.filter(x => x !== w) : [...a, w]; render(true); return; }
  if (el.dataset.buy) { buyPack(el.dataset.buy); return; }
  if (el.dataset.pick) { S.form.code = el.dataset.pick; render(true); return; }
  const act = el.dataset.act;
  if (act === "rmphoto") { if (S.form.photoUrl) URL.revokeObjectURL(S.form.photoUrl); S.form.photo = null; S.form.photoUrl = null; render(true); return; }
  if (act === "diagnose") { diagnose(); return; }
  if (act === "retry" && S.current?.kind === "research" && S.current.form) { runResearch(S.current); return; }
  if (act === "extend" && S.current?.kind === "research" && S.current.form) { extendResearch(S.current); return; }
  if (act === "install") { installApp(); return; }
  if (act === "installhide") { S.install = { hidden: true, help: false }; LS.set("ecl-install-hidden", true); render(true); return; }
  if (act === "scanlogin") { S.notice = t("scanLogin"); S.view = "account"; render(); return; }
  if (act === "buy-start") { goBuy(); return; }
  if (act === "authreset") { S.auth = { email: S.auth.email, sent: false, devLink: "", busy: false, err: "" }; render(true); return; }
  if (act === "logout") {
    await api("/api/auth/logout", {});
    S.history = LS.get("ecl-history", []);
    await loadMe(); go("home"); return;
  }
});
app.addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target.dataset.form;
  if (form === "auth") startAuth(document.getElementById("aemail").value.trim());
  if (form === "wait") joinWaitlist(document.getElementById("wemail").value.trim());
});
app.addEventListener("input", e => {
  const k = e.target.dataset.f; if (!k) return;
  S.form[k] = e.target.value;
  if (k === "code") document.getElementById("anatomy").innerHTML = anatomy(decodeCode(e.target.value));
});
app.addEventListener("change", e => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  if (e.target.id === "scanIn") { scanCode(file); return; }
  if (e.target.id === "photo") {
    if (S.form.photoUrl) URL.revokeObjectURL(S.form.photoUrl);
    S.form.photo = file; S.form.photoUrl = URL.createObjectURL(file); render(true);
  }
});

(async () => {
  const p = new URLSearchParams(location.search);
  const login = p.get("login");
  const lang = p.get("lang");
  if (lang && SITE_HOME[lang]) { LS.set("rg-site", lang); S.lang = lang === "ka" ? "ka" : "en"; LS.set("ecl-lang", S.lang); }
  const qCode = (p.get("code") || "").trim().toUpperCase().slice(0, 10), qText = (p.get("text") || "").trim().slice(0, 1000);
  if (qCode || qText) S.form = { ...S.form, code: qCode, text: qText };
  if (login || lang || p.has("code") || p.has("text")) history.replaceState(null, "", location.pathname);
  await loadMe();
  S.loading = false;
  render();
  if (qCode || qText) { S.view = "new"; render(); diagnose(); }
  if (login === "ok" && S.me.user) toast(t("loginOk"));
  if (login === "expired") { S.view = "account"; render(); toast(t("loginBad")); }
})();

document.getElementById("menu").onclick = () => document.getElementById("menu").setAttribute("aria-expanded", document.getElementById("nav").classList.toggle("open"));
document.getElementById("nav").onclick = () => { document.getElementById("nav").classList.remove("open"); document.getElementById("menu").setAttribute("aria-expanded", false); };
document.getElementById("theme").onclick = () => {
  const root = document.documentElement;
  root.dataset.mode = root.dataset.mode === "dark" ? "light" : "dark";
  try { localStorage.setItem("rg-mode", root.dataset.mode); } catch (_) {}
};

// localhost too, so the install button can be tested with npm run dev.
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) navigator.serviceWorker.register("/ai/sw.js", { scope: "/ai" }).catch(() => {});
