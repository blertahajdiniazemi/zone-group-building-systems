/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP BUILDING SYSTEMS — SKEDARI I PËRMBAJTJES
   ---------------------------------------------------------------------
   This is the only file you need to edit to change the website.
   Phone numbers, e-mail, every visible sentence, and every system
   block live here. Structure, styling and motion live elsewhere.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. CONTACT — change these to your real details
   --------------------------------------------------------------------- */
const CONTACT = {
  displayPhone: "+383 49 588 211",
  callPhone:    "+38349588211",   // digits only, with country code
  whatsapp:     "38349588211",    // digits only, no + and no spaces
  email:        "info@zonegroup-ks.com",
  website:      "https://building-systems.zonegroup-ks.com/",
  city:         "Prishtinë & Mitrovicë, Kosovë",
  coverage:     "Kosovë dhe rajon",
  hours:        "E hënë – E shtunë, 09:00 – 18:00",
  updated:      "Gusht 2026"
};

/* ---------------------------------------------------------------------
   2. TEXT — interface labels used across the whole site
   --------------------------------------------------------------------- */
const TEXT = {
  brandTop:    "ZONE",
  brandBottom: "BUILDING SYSTEMS",
  brandGroup:  "Pjesë e Zone Group",

  navQuote:    "Kërko ofertë",
  navCall:     "Telefono",
  menuOpen:    "Hap menynë",
  menuClose:   "Mbyll menynë",

  filterAll:   "Të gjitha",
  cardOpen:    "Detajet",
  cardAsk:     "Kërko ofertë",
  detailClose: "Mbyll",
  detailWhat:  "Çfarë përfshihet",
  detailWhere: "Ku aplikohet",
  detailCta:   "Kërko ofertë për këtë sistem",
  detailNote:  "Konfigurimi përfundimtar përcaktohet pas vlerësimit të objektit.",

  systemsCount: "sisteme",
  systemCount:  "sistem",

  statusPending:  "Pritje",
  statusApproved: "E autorizuar",
  statusOpen:     "Hapur",

  formSent:    "Kërkesa u përgatit",
  formCopy:    "Kopjo kërkesën",
  formCopied:  "U kopjua",
  formAgain:   "Plotëso një kërkesë të re"
};

/* ---------------------------------------------------------------------
   3. HERO
   --------------------------------------------------------------------- */
const HERO = {
  eyebrow: "Sisteme teknike për ndërtesa",
  titleA:  "Kontroll inteligjent",
  titleB:  "për çdo hyrje.",
  tagline: "Dyer automatike, kontroll i qasjes, parking, barriera, porta dhe turnstile — të projektuara dhe të integruara si një sistem i vetëm për ndërtesa moderne.",
  ctaPrimary:   "Kërko ofertë",
  ctaSecondary: "Shiko sistemet",
  facts: [
    { label: "Fusha",    value: "9 sisteme hyrjeje" },
    { label: "Objekte",  value: "Banim · Biznes · Publike" },
    { label: "Pas instalimit", value: "Mirëmbajtje dhe servis" }
  ],
  ticker: [
    "Dyer automatike", "Kontroll i qasjes", "Parking", "Barriera",
    "Porta automatike", "Turnstile", "Interfon", "Sisteme për vizitorë",
    "Mirëmbajtje"
  ]
};

/* ---------------------------------------------------------------------
   4. SYSTEMS — the cards in "Sistemet tona"
   ---------------------------------------------------------------------
   cat: "njerez" | "automjete" | "menaxhim"  (drives the filter buttons)
   --------------------------------------------------------------------- */
const SYSTEMS = [
  {
    code: "S-01",
    cat: "njerez",
    title: "Dyer automatike",
    headline: "Hyrje automatike. Lëvizje më e lehtë.",
    summary: "Dyer rrëshqitëse dhe me krah me operatorë profesionalë, sensorë sigurie dhe hapje emergjente për hyrje me qarkullim të lartë.",
    image: "images/dyer-automatike.svg",
    details: "Dera kryesore është pajisja që përdoret më shpesh në një ndërtesë dhe njëkohësisht ajo që vërehet më së shumti kur nuk funksionon. Ne përcaktojmë tipin e derës sipas gjerësisë së hyrjes, fluksit të njerëzve dhe kushteve të fasadës, pastaj e konfigurojmë operatorin, sensorët dhe skenarët e hapjes — përfshirë modin e natës, hapjen e pjesshme dhe hapjen automatike në rast alarmi.",
    points: [
      "Dyer rrëshqitëse automatike, njëkrahëshe dhe dykrahëshe",
      "Dyer me krah me operator elektromekanik",
      "Sensorë prezence dhe sensorë sigurie anësore",
      "Mod nate, hapje e pjesshme dhe hapje emergjente",
      "Integrim me kontroll qasjeje dhe interfon",
      "Profile dhe xhama sipas kërkesave të fasadës"
    ],
    applications: ["Hotele", "Zyra", "Qendra tregtare", "Spitale", "Farmaci", "Dyqane", "Objekte publike"]
  },
  {
    code: "S-02",
    cat: "menaxhim",
    title: "Kontroll i qasjes",
    headline: "Qasje vetëm për personat e autorizuar.",
    summary: "Kartela, RFID, PIN, QR dhe kredenciale në telefon, me menaxhim qendror të përdoruesve, zonave dhe orareve.",
    image: "images/kontroll-qasjes.svg",
    details: "Kontrolli i qasjes nuk është vetëm një lexues në mur. Është rregulli që përcakton kush hyn, ku hyn dhe kur hyn. Ne e konfigurojmë sistemin sipas strukturës reale të objektit — zonat, rolet dhe oraret — dhe e lidhim me dyert, turnstile-t, ashensorët dhe hyrjet e automjeteve, në mënyrë që i njëjti autorizim të vlejë kudo.",
    points: [
      "Kartela, fob dhe kredenciale RFID",
      "PIN, QR dhe kredenciale në telefon",
      "Biometri aty ku është e përshtatshme për objektin",
      "Kontrollues dere, elektro-brava dhe brava magnetike",
      "Menaxhim qendror i përdoruesve dhe zonave",
      "Regjistrim i hyrjeve dhe raporte të qasjes"
    ],
    applications: ["Ndërtesa banimi", "Zyra", "Hotele", "Spitale", "Institucione", "Depo", "Objekte industriale"]
  },
  {
    code: "S-03",
    cat: "automjete",
    title: "Sisteme parkingu",
    headline: "Hyrje, dalje dhe menaxhim më i organizuar i parkingut.",
    summary: "Barriera me bileta ose RFID, njohje e targave, qasje për vizitorë dhe softuer për menaxhimin e vendeve.",
    image: "images/parking.svg",
    details: "Një parking funksionon mirë kur hyrja dhe dalja nuk krijojnë radhë. Ne e projektojmë qarkullimin së pari — ku hyhet, ku dilet, sa gjerë është rampa, sa automjete priten në orët e pikut — dhe pastaj përcaktojmë pajisjet. Sistemi mund të punojë me bileta, me abonim mujor, me RFID për banorë ose me njohje automatike të targave.",
    points: [
      "Barriera hyrëse dhe dalëse me kontrollues",
      "Njohje automatike e targave (ANPR/LPR)",
      "Qasje me RFID për banorë dhe staf",
      "Bileta, abonime dhe qasje për vizitorë",
      "Softuer për menaxhimin e qasjes dhe raporte",
      "Tregues të vendeve të lira dhe integrim pagese sipas kërkesës"
    ],
    applications: ["Garazhe", "Komplekse rezidenciale", "Qendra biznesi", "Qendra tregtare", "Hotele", "Spitale", "Institucione"]
  },
  {
    code: "S-04",
    cat: "automjete",
    title: "Barriera automatike",
    headline: "Kontroll i hyrjes së automjeteve, i thjeshtë dhe i sigurt.",
    summary: "Barriera me krah për hyrje me frekuencë të lartë, me telekomandë, RFID, ANPR ose kontroll nga telefoni.",
    image: "images/barriera.svg",
    details: "Barriera është zgjidhja më e drejtpërdrejtë kur duhet ndarë hapësira publike nga ajo private pa e ngadalësuar qarkullimin. Zgjedhja e motorit dhe e gjatësisë së krahut bëhet sipas gjerësisë së kalimit dhe numrit të hapjeve në ditë, kurse mënyra e kontrollit sipas asaj se kush e përdor hyrja — banorë, staf, klientë apo furnitorë.",
    points: [
      "Krahë nga 3 deri në 6 metra sipas gjerësisë së kalimit",
      "Motorë për përdorim intensiv me hapje të shpejtë",
      "Telekomandë, kartela RFID dhe kontroll nga telefoni",
      "Njohje e targave për hyrje pa ndalesë",
      "Fotoqeliza dhe sensorë sigurie kundër uljes mbi automjet",
      "Integrim me interfon dhe me sistemin e parkingut"
    ],
    applications: ["Parkingje private", "Ndërtesa banimi", "Biznese", "Hotele", "Objekte industriale", "Institucione", "Garazhe"]
  },
  {
    code: "S-05",
    cat: "automjete",
    title: "Porta automatike",
    headline: "Automatizim i hyrjes për shtëpi, biznese dhe objekte industriale.",
    summary: "Porta rrëshqitëse, me krah dhe industriale me motorë, sensorë sigurie dhe hapje nga distanca.",
    image: "images/porta-automatike.svg",
    details: "Porta e jashtme përcakton kufirin e objektit dhe përdoret çdo ditë, në çdo mot. Ne përcaktojmë tipin sipas hapësirës në dispozicion dhe peshës së portës, e pajisim me sensorë sigurie dhe fotoqeliza, dhe e lidhim me interfonin ose me kontrollin e qasjes në mënyrë që të hapet edhe nga distanca, edhe nga recepsioni.",
    points: [
      "Porta rrëshqitëse dhe me krah për objekte banimi",
      "Porta industriale për depo dhe objekte prodhuese",
      "Porta garazhi seksionale dhe rrotulluese",
      "Motorë, fotoqeliza dhe sensorë sigurie",
      "Telekomandë, kartela dhe integrim me interfon",
      "Mbyllje automatike dhe çlirim manual në emergjencë"
    ],
    applications: ["Shtëpi private", "Komplekse rezidenciale", "Biznese", "Depo", "Objekte industriale", "Institucione"]
  },
  {
    code: "S-06",
    cat: "njerez",
    title: "Turnstile",
    headline: "Menaxhim i kontrolluar i fluksit të njerëzve.",
    summary: "Turnstile tripod, flap barriera dhe speed gate për hyrje ku çdo person duhet identifikuar veç e veç.",
    image: "images/turnstile.svg",
    details: "Kur një derë e vetme hap rrugë për disa persona njëherësh, kontrolli i qasjes humb kuptimin. Turnstile-t lejojnë kalimin e një personi për një autorizim dhe e bëjnë fluksin të matshëm. Për recepsione përfaqësuese përdoren speed gate me xham; për hyrje operative ose stadiume përdoren tripod dhe turnstile me lartësi të plotë.",
    points: [
      "Turnstile tripod për hyrje operative",
      "Flap barriera dhe speed gate me xham për recepsione",
      "Turnstile me lartësi të plotë për zona të jashtme",
      "Kalim i gjerë për qasje me karrocë me rrota",
      "Lexues kartelash, QR, telefoni dhe biometrie",
      "Hapje automatike në rast alarmi zjarri"
    ],
    applications: ["Zyra", "Qendra biznesi", "Stadiume", "Institucione", "Objekte publike", "Zona me qasje të kontrolluar"]
  },
  {
    code: "S-07",
    cat: "njerez",
    title: "Interfon dhe hyrje",
    headline: "Kush troket, shihet dhe verifikohet para se të hyjë.",
    summary: "Interfon audio dhe video, hapje e derës nga distanca dhe verifikim i vizitorëve në recepsion ose në banesë.",
    image: "images/interfon.svg",
    details: "Interfoni është pika ku takohen siguria dhe komoditeti. Për ndërtesa banimi konfigurohet me panele hyrëse dhe monitorë në banesa; për objekte biznesi lidhet me recepsionin dhe me kontrollin e qasjes, në mënyrë që hapja e derës të regjistrohet njësoj si çdo hyrje tjetër.",
    points: [
      "Panele hyrëse audio dhe video",
      "Monitorë në banesa ose në recepsion",
      "Hapje e derës, portës ose barrierës nga distanca",
      "Përgjigje nga telefoni kur banori nuk është në shtëpi",
      "Verifikim pamor i vizitorëve para hyrjes",
      "Lidhje me kontrollin e qasjes dhe me kamerat"
    ],
    applications: ["Ndërtesa banimi", "Komplekse rezidenciale", "Zyra", "Klinika", "Shkolla", "Objekte publike"]
  },
  {
    code: "S-08",
    cat: "menaxhim",
    title: "Sisteme për vizitorë",
    headline: "Qasje e kontrolluar edhe për vizitorët.",
    summary: "Regjistrim i vizitorëve, leje me QR të kufizuara në kohë dhe aprovim nga recepsioni ose nga personi pritës.",
    image: "images/vizitore.svg",
    details: "Vizitorët janë pjesa më e vështirë e kontrollit të qasjes, sepse nuk kanë kartelë dhe nuk duhet të kenë qasje të përhershme. Sistemi për vizitorë e zgjidh këtë me leje të përkohshme: vizitori merr një QR në telefon, ai vlen vetëm për një zonë dhe një interval kohor, dhe skadon vetvetiu.",
    points: [
      "Regjistrim i vizitorit para ose në momentin e ardhjes",
      "Leje QR të kufizuara në kohë dhe në zonë",
      "Aprovim nga recepsioni ose nga personi pritës",
      "Qasje e njëjtë për derë, turnstile, ashensor ose parking",
      "Evidencë e vizitave për raportim",
      "Skadim automatik i lejes pas daljes"
    ],
    applications: ["Zyra", "Qendra biznesi", "Institucione", "Spitale dhe klinika", "Shkolla", "Objekte industriale"]
  },
  {
    code: "S-09",
    cat: "menaxhim",
    title: "Mirëmbajtje dhe servis",
    headline: "Sistemet e hyrjes duhet të funksionojnë çdo ditë, pa komplikime.",
    summary: "Inspektim periodik, diagnostikim, mirëmbajtje preventive dhe zëvendësim komponentësh për sisteme ekzistuese.",
    image: "images/mirembajtje.svg",
    details: "Një derë automatike hapet dhjetëra mijëra herë në vit dhe një barrierë në parking edhe më shumë. Mirëmbajtja preventive kushton shumë më pak sesa një hyrje e bllokuar në orët e pikut. Ne mirëmbajmë sistemet që i instalojmë vetë, por edhe sisteme ekzistuese të instaluara nga të tjerët, përfshirë modernizimin e pajisjeve të vjetruara.",
    points: [
      "Inspektim periodik dhe diagnostikim",
      "Mirëmbajtje preventive sipas planit",
      "Rregullim mekanik dhe elektronik",
      "Ndërrim sensorësh dhe rikonfigurim",
      "Zëvendësim komponentësh dhe modernizim",
      "Mbështetje teknike për sisteme ekzistuese"
    ],
    applications: ["Objekte të reja", "Objekte ekzistuese", "Sisteme të instaluara nga të tjerët", "Kontrata vjetore mirëmbajtjeje"]
  }
];

/* Environments shown under the automatic-doors section */
const ENVIRONMENTS = [
  { name: "Hotele",            text: "Hyrje përfaqësuese me hapje pa kontakt dhe mod nate." },
  { name: "Zyra",              text: "Fluks i lartë në mëngjes, i lidhur me kontrollin e qasjes." },
  { name: "Qendra tregtare",   text: "Dyer të gjera me sensorë për fluks të vazhdueshëm." },
  { name: "Spitale dhe klinika", text: "Hapje pa prekje dhe kalim i lirë për shtretër dhe karroca." },
  { name: "Farmaci dhe dyqane", text: "Hyrje kompakte me hapje të shpejtë dhe konsum të ulët." },
  { name: "Objekte publike",   text: "Qasje e lehtë për të gjithë, me hapje emergjente të garantuar." }
];

/* Filter buttons for the systems grid. The `cat` values must match above. */
const SYSTEM_FILTERS = [
  { cat: "all",       label: "Të gjitha" },
  { cat: "njerez",    label: "Hyrje për njerëz" },
  { cat: "automjete", label: "Qasje për automjete" },
  { cat: "menaxhim",  label: "Menaxhim dhe servis" }
];

/* ---------------------------------------------------------------------
   5. FLOW — "Nga hyrja deri te kontrolli"
   --------------------------------------------------------------------- */
const FLOW = [
  {
    step: "01",
    title: "Përdoruesi ose automjeti",
    text: "Personi i afrohet hyrjes ose automjeti i afrohet rampës. Kjo është e vetmja pjesë e procesit që e vëren vizitori."
  },
  {
    step: "02",
    title: "Identifikimi",
    text: "Kartelë, RFID, PIN, QR, telefon ose njohje e targës. Mënyra zgjidhet sipas objektit, jo anasjelltas."
  },
  {
    step: "03",
    title: "Autorizimi",
    text: "Sistemi kontrollon rolin, zonën dhe orarin e lejuar për atë kredencial. Vendimi merret brenda një fraksioni sekonde."
  },
  {
    step: "04",
    title: "Hyrja hapet",
    text: "Dera, porta, barriera ose turnstile reagon. Nëse autorizimi nuk vlen, hyrja mbetet e mbyllur dhe përpjekja regjistrohet."
  },
  {
    step: "05",
    title: "Regjistrimi dhe menaxhimi",
    text: "Çdo hyrje dhe dalje regjistrohet. Përdoruesit, zonat dhe oraret menaxhohen nga një pikë e vetme."
  }
];

/* ---------------------------------------------------------------------
   6. ACCESS RULES — the access-management table
   --------------------------------------------------------------------- */
const ACCESS_HEAD = ["Përdoruesi", "Zona", "Orari", "Roli", "Statusi"];

const ACCESS_RULES = [
  { user: "Banor",     zone: "Garazh + hyrja kryesore", time: "24/7",           role: "Banor",       state: "ok",   status: "E lejuar" },
  { user: "Punonjës",  zone: "Zyrat, kati 1–3",         time: "07:00 – 20:00",  role: "Staf",        state: "ok",   status: "E lejuar" },
  { user: "Vizitor",   zone: "Recepsion",               time: "09:00 – 17:00",  role: "QR i përkohshëm", state: "ok", status: "E lejuar" },
  { user: "Furnitor",  zone: "Depo, hyrja e pasme",     time: "08:00 – 14:00",  role: "I jashtëm",   state: "warn", status: "E kufizuar" },
  { user: "Teknik",    zone: "Dhoma teknike",           time: "Sipas orarit",   role: "Servis",      state: "ok",   status: "E lejuar" },
  { user: "Kartelë e humbur", zone: "—",                time: "—",              role: "E bllokuar",  state: "no",   status: "E mohuar" }
];

const ACCESS_POINTS = [
  "Qasje sipas personit dhe sipas rolit",
  "Ndarje e objektit në zona me leje të veçanta",
  "Orare të qasjes për ditë dhe për interval",
  "Bllokim i menjëhershëm i kartelave të humbura",
  "Regjistrim i hyrjeve, daljeve dhe përpjekjeve",
  "Të njëjtat rregulla për dyer, turnstile dhe parking"
];

/* ---------------------------------------------------------------------
   7. INTEGRATION
   --------------------------------------------------------------------- */
const INTEGRATION = {
  inputs:  ["Dyer automatike", "Kontroll i qasjes", "Turnstile", "Porta", "Barriera", "Parking", "Interfon"],
  outputs: ["CCTV", "Alarm zjarri", "BMS", "Ashensorë", "Evidencë e orarit", "Sisteme sigurie"],
  note: "Integrimet varen nga pajisjet, protokollet dhe kërkesat e projektit. Mundësia e lidhjes konfirmohet gjatë vlerësimit teknik."
};

/* ---------------------------------------------------------------------
   8. WHY US
   --------------------------------------------------------------------- */
const WHY = [
  { title: "Projektim profesional",   text: "Sistemi projektohet sipas objektit dhe fluksit real, jo sipas katalogut." },
  { title: "Integrim sistemesh",      text: "Dyert, qasja, parkingu dhe turnstile-t punojnë si një i tërë, jo si pajisje të ndara." },
  { title: "Instalime të organizuara",text: "Kabllim i pastër, kabinete të etiketuara dhe dokumentacion i dorëzuar." },
  { title: "Automatizim i besueshëm", text: "Pajisje profesionale të zgjedhura për numrin e hapjeve që kërkon objekti." },
  { title: "Kontroll i centralizuar", text: "Një pikë e vetme për përdoruesit, zonat, oraret dhe raportet." },
  { title: "Zgjidhje sipas objektit", text: "Banim, biznes, shëndetësi ose industri — kërkesat nuk janë të njëjta." },
  { title: "Pajisje profesionale",    text: "Komponentë me disponueshmëri pjesësh rezervë dhe jetëgjatësi të provuar." },
  { title: "Mirëmbajtje dhe servis",  text: "Inspektime periodike dhe ndërhyrje kur diçka ndalon së punuari." },
  { title: "Mbështetje teknike",      text: "Konfigurim, trajnim i stafit dhe ndihmë pas dorëzimit." }
];

/* ---------------------------------------------------------------------
   9. PROCESS
   --------------------------------------------------------------------- */
const PROCESS = [
  { title: "Na kontaktoni",              text: "Na tregoni objektin dhe problemin që doni ta zgjidhni." },
  { title: "Analizojmë objektin",        text: "Vizitojmë objektin dhe identifikojmë të gjitha pikat e hyrjes." },
  { title: "Përcaktojmë kërkesat",       text: "Kush hyn, ku, kur, sa shpesh dhe në cilat orë." },
  { title: "Projektojmë sistemin",       text: "Skema e qasjes, zonat, pikat e kontrollit dhe rrjedha e qarkullimit." },
  { title: "Zgjedhim pajisjet",          text: "Pajisjet dhe integrimet përcaktohen sipas projektit dhe buxhetit." },
  { title: "Instalojmë dhe konfigurojmë",text: "Montim, kabllim, konfigurim i kontrolluesve dhe i përdoruesve." },
  { title: "Testojmë skenarët",          text: "Hyrje, dalje, emergjencë, ndërprerje rryme dhe raste të veçanta." },
  { title: "Mirëmbajmë sistemin",        text: "Trajnim i stafit, dorëzim i dokumentacionit dhe mbështetje e vazhdueshme." }
];

/* ---------------------------------------------------------------------
   10. FACILITIES — object types we cover
   --------------------------------------------------------------------- */
const FACILITIES = [
  "Ndërtesa banimi", "Komplekse rezidenciale", "Zyra", "Hotele",
  "Qendra tregtare", "Garazhe", "Parkingje", "Spitale dhe klinika",
  "Institucione", "Shkolla", "Objekte publike", "Objekte industriale",
  "Depo", "Terminale", "Projekte të reja ndërtimi", "Objekte për modernizim"
];

/* ---------------------------------------------------------------------
   11. QUOTE FORM
   --------------------------------------------------------------------- */
const QUOTE = {
  eyebrow: "Kërko ofertë",
  title: "Na tregoni objektin. Ne kthejmë një zgjidhje.",
  text: "Zgjidhni sistemet që ju interesojnë dhe plotësoni të dhënat. Kërkesa hapet e gatshme në WhatsApp ose në e-mail — ju vetëm e dërgoni.",
  systems: [
    "Dyer automatike", "Kontroll i qasjes", "Parking", "Barriera",
    "Porta automatike", "Turnstile", "Interfon", "Sisteme për vizitorë",
    "Integrim sistemesh", "Mirëmbajtje", "Konsultim teknik"
  ],
  facilities: [
    "Ndërtesë banimi", "Kompleks rezidencial", "Zyre", "Hotel",
    "Qendër tregtare", "Garazh ose parking", "Spital ose klinikë",
    "Institucion ose shkollë", "Objekt industrial ose depo", "Tjetër"
  ],
  labels: {
    systems:   "Cilat sisteme ju interesojnë?",
    systemsHint: "Zgjidhni një ose më shumë.",
    name:      "Emri dhe mbiemri",
    phone:     "Numri i telefonit",
    email:     "E-mail (jo i detyrueshëm)",
    facility:  "Lloji i objektit",
    city:      "Qyteti",
    message:   "Përshkrimi i shkurtër",
    messageHint: "Sa hyrje ka objekti, sa persona ose automjete i përdorin, dhe çfarë doni të arrini.",
    submit:    "Dërgo në WhatsApp",
    submitAlt: "Dërgo me e-mail",
    choose:    "Zgjidhni…"
  },
  errors: {
    systems:  "Zgjidhni së paku një sistem.",
    name:     "Shkruani emrin tuaj.",
    phone:    "Shkruani një numër telefoni ku mund t’ju kontaktojmë.",
    phoneBad: "Numri nuk duket i saktë. Kontrolloni edhe një herë.",
    emailBad: "E-mail-i nuk duket i saktë.",
    facility: "Zgjidhni llojin e objektit.",
    message:  "Përshkruani shkurt çfarë ju nevojitet."
  },
  successTitle: "Kërkesa është gati",
  successText:  "Kërkesa u hap në WhatsApp. Nëse dritarja nuk u hap, kopjoni tekstin dhe na e dërgoni në ",
  privacy: "Të dhënat përdoren vetëm për t’ju kthyer përgjigje për këtë kërkesë."
};

/* ---------------------------------------------------------------------
   12. FOOTER
   --------------------------------------------------------------------- */
const FOOTER = {
  line: "Sisteme hyrjeje, qasjeje dhe qarkullimi për ndërtesa — të projektuara, të instaluara dhe të mirëmbajtura.",
  columns: [
    {
      title: "Sistemet",
      links: [
        { label: "Dyer automatike", href: "#sistemet" },
        { label: "Kontroll i qasjes", href: "#qasja" },
        { label: "Parking dhe barriera", href: "#parking" },
        { label: "Turnstile", href: "#turnstile" },
        { label: "Mirëmbajtje", href: "#mirembajtje" }
      ]
    },
    {
      title: "Kompania",
      links: [
        { label: "Si funksionon", href: "#procesi" },
        { label: "Integrimi i sistemeve", href: "#integrimi" },
        { label: "Pse Zone Building Systems", href: "#pse" },
        { label: "Kërko ofertë", href: "#oferta" }
      ]
    }
  ],
  group: "ZONE GROUP",
  groupNote: "Zone Building Systems është pjesë e Zone Group, së bashku me Zone Real Estate.",
  rights: "Të gjitha të drejtat e rezervuara."
};

window.ZBS = {
  CONTACT, TEXT, HERO, SYSTEMS, ENVIRONMENTS, SYSTEM_FILTERS, FLOW,
  ACCESS_HEAD, ACCESS_RULES, ACCESS_POINTS, INTEGRATION,
  WHY, PROCESS, FACILITIES, QUOTE, FOOTER
};
