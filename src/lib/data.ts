export type Lang = "de" | "en";
export type Severity = "ok" | "fair" | "poor";
export type PersonaId = "anna" | "markus" | "jonas";
export type CategoryStatus = "ok" | "warn" | "over";
export type Priority = "critical" | "high" | "recommended";
export type Difficulty = "easy" | "moderate" | "harder";

export interface Persona {
  name: string;
  fullName: string;
  age: number;
  city: string;
  profession: string;
  income: number;
  spending: number;
  balance: number;
  savingsRate: number;
  score: number;
  severity: Severity;
  goal: string;
  goalLabel: { de: string; en: string };
  goalTarget: number;
  goalCurrent: number;
  goalDate: string;
  accounts: number;
  verdictDe: { headline: string; paragraphs: string[] };
  verdictEn: { headline: string; paragraphs: string[] };
}

export interface Category {
  id: string;
  de: string;
  en: string;
  amount: number;
  budget: number;
  status: CategoryStatus;
  icon: string;
}

export interface Action {
  id: number;
  priority: Priority;
  diff: Difficulty;
  impact: number;
  titleDe: string;
  titleEn: string;
  whyDe: string;
  whyEn: string;
}

export const PERSONAS: Record<PersonaId, Persona> = {
  anna: {
    name: "Anna",
    fullName: "Anna Berger",
    age: 29,
    city: "Berlin",
    profession: "Senior Marketing Manager",
    income: 3920,
    spending: 3210,
    balance: 14842.5,
    savingsRate: 0.181,
    score: 58,
    severity: "fair",
    goal: "apartment",
    goalLabel: { de: "Eigentumswohnung kaufen", en: "Buy an apartment" },
    goalTarget: 80000,
    goalCurrent: 21400,
    goalDate: "2031-06",
    accounts: 2,
    verdictDe: {
      headline: "Du gibst zu viel für Lifestyle aus.",
      paragraphs: [
        "Dein Sparquote liegt bei 18%. Für deine 80.000 € Eigenkapital bis 35 brauchst du 24%. Die Lücke: 340 € pro Monat.",
        "Restaurants und Lieferdienste fressen 412 € im Monat — 67% über deinem 3-Monats-Durchschnitt. Diese eine Kategorie erklärt fast den gesamten Sparrückstand.",
        "Deine Fixkosten sind im Griff. Miete, Versicherungen, Abos: alles im grünen Bereich. Das Problem ist variabel, nicht strukturell.",
        "Ein Lichtblick: dein Notgroschen deckt 4,2 Monate. Das ist solide. Du musst nicht panisch sparen — nur gezielt.",
      ],
    },
    verdictEn: {
      headline: "You're spending too much on lifestyle.",
      paragraphs: [
        "Your savings rate is 18%. For €80,000 equity by 35, you need 24%. The gap: €340 per month.",
        "Restaurants and delivery cost €412/month — 67% above your 3-month average. This one category explains almost the entire savings shortfall.",
        "Your fixed costs are under control. Rent, insurance, subscriptions: all green. The problem is variable, not structural.",
        "One bright spot: your emergency fund covers 4.2 months. That is solid. You do not need to panic-save — just aim better.",
      ],
    },
  },
  markus: {
    name: "Markus",
    fullName: "Markus Wagner",
    age: 34,
    city: "München",
    profession: "Lead Engineer",
    income: 5840,
    spending: 3680,
    balance: 38210.1,
    savingsRate: 0.37,
    score: 84,
    severity: "ok",
    goal: "apartment",
    goalLabel: { de: "Haus auf dem Land", en: "House in the countryside" },
    goalTarget: 120000,
    goalCurrent: 86400,
    goalDate: "2029-09",
    accounts: 3,
    verdictDe: {
      headline: "Du bist auf Kurs. Eine Kategorie ist die Bremse.",
      paragraphs: [
        "Sparquote: 37%. Für dein Hausziel reichen 30% — du liegst 7 Punkte über Plan. Wenn nichts Unerwartetes passiert, erreichst du dein Eigenkapital 11 Monate früher.",
        "Eine Sache fällt auf: deine Ausgaben für Elektronik sind in den letzten 3 Monaten um 84% gestiegen. Wenn das ein einmaliger Setup ist — fine. Wenn nicht: das könnte deinen Vorsprung kosten.",
        "Dein Notgroschen ist mit 9 Monaten Puffer fast schon zu groß. Überschüssiges Geld auf dem Girokonto verliert real 3% pro Jahr durch Inflation.",
        "Empfehlung: 15.000 € aus dem Puffer in einen Tagesgeld- oder Geldmarktfonds verschieben. Risikofrei, aber 4% mehr Rendite.",
      ],
    },
    verdictEn: {
      headline: "You are on track. One category is the brake.",
      paragraphs: [
        "Savings rate: 37%. Your house goal needs 30% — you are 7 points ahead of plan. If nothing unexpected happens, you reach your equity target 11 months early.",
        "One thing stands out: your electronics spending has risen 84% over the last 3 months. If this is a one-off setup — fine. If not: it could cost you your lead.",
        "Your emergency fund is almost too large at 9 months of buffer. Excess cash in checking loses 3% real value per year to inflation.",
        "Recommendation: move €15,000 from buffer into a savings or money-market account. Risk-free, but 4% more yield.",
      ],
    },
  },
  jonas: {
    name: "Jonas",
    fullName: "Jonas Klein",
    age: 26,
    city: "Köln",
    profession: "Junior Designer",
    income: 2640,
    spending: 2710,
    balance: 1842.2,
    savingsRate: -0.026,
    score: 31,
    severity: "poor",
    goal: "buffer",
    goalLabel: { de: "3 Monate Notgroschen", en: "3-month emergency fund" },
    goalTarget: 8100,
    goalCurrent: 1842,
    goalDate: "2027-08",
    accounts: 1,
    verdictDe: {
      headline: "Du lebst über deinen Verhältnissen.",
      paragraphs: [
        "Dieser Monat: −70 €. Letzter Monat: −120 €. Du gibst seit 5 Monaten mehr aus als du verdienst. Dein Polster reicht noch knapp 8 Wochen.",
        "Drei Posten machen 78% der Lücke aus: Restaurants (340 €), Abos (89 €, davon 4 ungenutzt), Impulskäufe Online (210 €). Das sind 639 € — mehr als deine Miete.",
        "Das ist nicht moralisch. Du verdienst 2.640 € netto in Köln — das ist eng. Aber bei diesem Kurs hast du in 12 Monaten 0 € und keine Reserve.",
        "Gute Nachricht: 4 Abos sofort kündigen spart 67 €/Monat ohne jeden Lifestyle-Schmerz. Das ist Schritt eins.",
      ],
    },
    verdictEn: {
      headline: "You are living beyond your means.",
      paragraphs: [
        "This month: −€70. Last month: −€120. You have been outspending your income for 5 months. Your cushion lasts about 8 more weeks.",
        "Three line items make up 78% of the gap: restaurants (€340), subscriptions (€89, four of them unused), online impulse buys (€210). That is €639 — more than your rent.",
        "This is not moral. You earn €2,640 net in Köln — that is tight. But on this trajectory, you have €0 in 12 months and no reserve.",
        "Good news: cancel 4 subscriptions today and save €67/month with zero lifestyle cost. That is step one.",
      ],
    },
  },
};

export const CATEGORIES: Record<PersonaId, Category[]> = {
  anna: [
    { id: "rent", de: "Miete & Nebenkosten", en: "Rent & utilities", amount: 1180, budget: 1200, status: "ok", icon: "Home" },
    { id: "food", de: "Lebensmittel", en: "Groceries", amount: 340, budget: 420, status: "ok", icon: "ShoppingCart" },
    { id: "dining", de: "Restaurants & Lieferung", en: "Dining & delivery", amount: 412, budget: 250, status: "over", icon: "Utensils" },
    { id: "transport", de: "Mobilität", en: "Transport", amount: 168, budget: 200, status: "ok", icon: "Bus" },
    { id: "subs", de: "Abonnements", en: "Subscriptions", amount: 94, budget: 80, status: "warn", icon: "RefreshCw" },
    { id: "shopping", de: "Shopping", en: "Shopping", amount: 287, budget: 200, status: "warn", icon: "ShoppingBag" },
    { id: "leisure", de: "Freizeit", en: "Leisure", amount: 142, budget: 180, status: "ok", icon: "Ticket" },
    { id: "health", de: "Gesundheit", en: "Health", amount: 38, budget: 100, status: "ok", icon: "Heart" },
  ],
  markus: [
    { id: "rent", de: "Miete & Nebenkosten", en: "Rent & utilities", amount: 1680, budget: 1700, status: "ok", icon: "Home" },
    { id: "food", de: "Lebensmittel", en: "Groceries", amount: 480, budget: 500, status: "ok", icon: "ShoppingCart" },
    { id: "dining", de: "Restaurants & Lieferung", en: "Dining & delivery", amount: 280, budget: 350, status: "ok", icon: "Utensils" },
    { id: "transport", de: "Mobilität", en: "Transport", amount: 95, budget: 200, status: "ok", icon: "Bus" },
    { id: "subs", de: "Abonnements", en: "Subscriptions", amount: 76, budget: 80, status: "ok", icon: "RefreshCw" },
    { id: "electronics", de: "Elektronik", en: "Electronics", amount: 720, budget: 200, status: "over", icon: "Cpu" },
    { id: "leisure", de: "Freizeit", en: "Leisure", amount: 210, budget: 250, status: "ok", icon: "Ticket" },
    { id: "health", de: "Gesundheit", en: "Health", amount: 139, budget: 150, status: "ok", icon: "Heart" },
  ],
  jonas: [
    { id: "rent", de: "Miete & Nebenkosten", en: "Rent & utilities", amount: 720, budget: 720, status: "ok", icon: "Home" },
    { id: "food", de: "Lebensmittel", en: "Groceries", amount: 230, budget: 280, status: "ok", icon: "ShoppingCart" },
    { id: "dining", de: "Restaurants & Lieferung", en: "Dining & delivery", amount: 340, budget: 150, status: "over", icon: "Utensils" },
    { id: "transport", de: "Mobilität", en: "Transport", amount: 88, budget: 100, status: "ok", icon: "Bus" },
    { id: "subs", de: "Abonnements", en: "Subscriptions", amount: 89, budget: 30, status: "over", icon: "RefreshCw" },
    { id: "shopping", de: "Shopping", en: "Shopping", amount: 210, budget: 80, status: "over", icon: "ShoppingBag" },
    { id: "leisure", de: "Freizeit", en: "Leisure", amount: 96, budget: 100, status: "ok", icon: "Ticket" },
    { id: "health", de: "Gesundheit", en: "Health", amount: 22, budget: 80, status: "ok", icon: "Heart" },
  ],
};

export const ACTIONS: Record<PersonaId, Action[]> = {
  anna: [
    { id: 1, priority: "critical", diff: "moderate", impact: 180, titleDe: "Restaurants & Lieferung um 180 €/Monat reduzieren", titleEn: "Reduce dining & delivery by €180/month", whyDe: "Schließt 53% deiner Sparrückstand-Lücke ohne Lifestyle-Aufgabe.", whyEn: "Closes 53% of your savings gap without giving up your lifestyle." },
    { id: 2, priority: "high", diff: "easy", impact: 67, titleDe: "3 ungenutzte Abos kündigen", titleEn: "Cancel 3 unused subscriptions", whyDe: "DAZN, AppleArcade, Adobe Lightroom — keins davon in 60 Tagen geöffnet.", whyEn: "DAZN, AppleArcade, Adobe Lightroom — none opened in 60 days." },
    { id: 3, priority: "high", diff: "easy", impact: 240, titleDe: "Automatischer Sparauftrag: 240 € am 1. des Monats", titleEn: "Automatic transfer: €240 on the 1st of each month", whyDe: "Geld weg, bevor du es ausgibst. Macht Sparen zur Standardeinstellung.", whyEn: "Money out before you spend it. Makes saving the default." },
    { id: 4, priority: "recommended", diff: "moderate", impact: 38, titleDe: "Stromanbieter wechseln", titleEn: "Switch electricity provider", whyDe: "Dein Tarif liegt 18% über Marktdurchschnitt. Wechsel dauert 15 Minuten.", whyEn: "Your rate is 18% above market average. Switching takes 15 minutes." },
    { id: 5, priority: "recommended", diff: "easy", impact: 24, titleDe: "BahnCard 25 statt einzelner Fahrten", titleEn: "BahnCard 25 instead of single tickets", whyDe: "Bei deinem Reisemuster rechnet sie sich nach 4 Monaten.", whyEn: "At your travel pattern, it pays off in 4 months." },
  ],
  markus: [
    { id: 1, priority: "high", diff: "easy", impact: 50, titleDe: "15.000 € aus Girokonto in Tagesgeld verschieben", titleEn: "Move €15,000 from checking to savings account", whyDe: "Notgroschen ist 9 Monate stark — überschüssig. 4% Zinsen sind 50 €/Monat real.", whyEn: "Emergency fund is 9 months strong — excess. 4% interest = €50/month real." },
    { id: 2, priority: "recommended", diff: "moderate", impact: 120, titleDe: "Elektronik-Ausgaben prüfen: Setup oder Pattern?", titleEn: "Review electronics: setup or pattern?", whyDe: "Wenn die letzten 3 Monate ein neues Homeoffice waren — fertig. Sonst eingrenzen.", whyEn: "If the last 3 months were a new home office — done. Otherwise contain." },
    { id: 3, priority: "recommended", diff: "harder", impact: 200, titleDe: "ETF-Sparplan erhöhen auf 800 €/Monat", titleEn: "Increase ETF plan to €800/month", whyDe: "Du sparst über Plan. Langfristige Verzinsung > Bargeld auf Konto.", whyEn: "You are saving above plan. Long-term yield > cash in account." },
  ],
  jonas: [
    { id: 1, priority: "critical", diff: "easy", impact: 67, titleDe: "4 ungenutzte Abos sofort kündigen", titleEn: "Cancel 4 unused subscriptions today", whyDe: "Spotify Family, Audible, NYT, Patreon (3×) — keins in 90 Tagen genutzt.", whyEn: "Spotify Family, Audible, NYT, Patreon (3×) — none used in 90 days." },
    { id: 2, priority: "critical", diff: "moderate", impact: 200, titleDe: "Restaurants auf 150 €/Monat begrenzen", titleEn: "Cap restaurants at €150/month", whyDe: "Aktuell 340 €. 150 € reichen für 2× ausgehen pro Woche. Hard limit.", whyEn: "Currently €340. €150 covers 2 outings/week. Hard limit." },
    { id: 3, priority: "high", diff: "moderate", impact: 150, titleDe: "Online-Shopping: 48h Cooldown-Regel", titleEn: "Online shopping: 48h cool-down rule", whyDe: "Warenkorb 48h liegen lassen vor dem Kauf. Reduziert Impulskäufe um ~70%.", whyEn: "Leave cart for 48h before checkout. Reduces impulse buys by ~70%." },
    { id: 4, priority: "high", diff: "harder", impact: 0, titleDe: "Gespräch mit Vorgesetztem: Gehaltsgespräch in Q3", titleEn: "Talk to your manager: salary review in Q3", whyDe: "Bei deinem Lohn in Köln ist Sparen mathematisch hart. Mehr verdienen ist Hebel.", whyEn: "At your salary in Köln, saving is mathematically hard. Earning more is the lever." },
  ],
};

export const STRINGS = {
  de: {
    appName: "Klartext",
    tagline: "Dein Geld, ehrlich erklärt.",
    nav: { home: "Übersicht", verdict: "Klartext", forecast: "Prognose", actions: "To-do", settings: "Mehr" },
    greeting: { morning: "Guten Morgen", day: "Hallo", evening: "Guten Abend" },
    home: {
      availableBalance: "Verfügbar",
      thisMonth: "Diesen Monat",
      vsLastMonth: "vs. Vormonat",
      acrossAccounts: (n: number) => `Über ${n} Konten`,
      income: "Einnahmen",
      spent: "Ausgaben",
      saved: "Gespart",
      verdictLabel: "Dein Klartext",
      seeFullVerdict: "Vollständige Analyse",
      whatToDo: "Was diese Woche zu tun ist",
      seeAll: "Alle ansehen",
      categories: "Wohin dein Geld floss",
      forecastSnap: "Wo das hinführt",
      recent: "Letzte Buchungen",
    },
    verdict: {
      eyebrow: "KLARTEXT",
      asOf: (m: string) => `Dein Finanzstatus per ${m}`,
      score: "Score",
      severity: { ok: "Stark", fair: "Solide, aber", poor: "Auf Kollisionskurs" },
      numbersBehind: "Die Zahlen dahinter",
      vs: "vs. Plan",
      bench: "Im Vergleich",
      benchBody: (avg: string, you: string, cat: string) =>
        `Menschen deines Alters in deinem Einkommensbereich geben durchschnittlich ${avg} für ${cat} aus. Du gibst ${you} aus.`,
      seeActions: "Action-Items ansehen",
      adjustGoals: "Ziele anpassen",
    },
    forecast: {
      title: "Wo das hinführt",
      current: "Aktueller Kurs",
      target: "Zielkurs",
      withActions: "Mit Aktionen",
      whatif: "Was wäre wenn …",
      diningCut: "Restaurants reduzieren um",
      extraSave: "Zusätzlich sparen",
      raise: "Einkommen steigt um",
      reset: "Zurücksetzen",
      reachLine: (months: number) => `Du erreichst dein Ziel ${months} Monate früher.`,
      reachLineLate: (months: number) => `Du erreichst dein Ziel ${months} Monate später.`,
      atCurrent: "Bei diesem Kurs",
      withChanges: "Mit Anpassungen",
      perMonth: "/Monat",
    },
    actions: {
      title: "Was zu tun ist",
      subtitle: (n: number, t: string) => `${n} Aktionen — mögliche Ersparnis: ${t}/Monat`,
      filters: { all: "Alle", quick: "Quick Wins", high: "Hohe Wirkung", done: "Erledigt" },
      priority: { critical: "KRITISCH", high: "HOCH", recommended: "EMPFOHLEN" },
      diff: { easy: "Einfach", moderate: "Mittel", harder: "Härter" },
      impact: (n: string) => `Spart ${n}/Monat`,
      noImpact: "Mittelbarer Hebel",
      start: "Aktion starten",
      markDone: "Erledigt",
      completed: "erledigt",
      showCompleted: (n: number) => `${n} erledigte Aktionen anzeigen`,
    },
    settings: {
      title: "Mehr",
      profile: "Profil",
      appearance: "Darstellung",
      language: "Sprache",
      accounts: "Verbundene Konten",
      notifications: "Benachrichtigungen",
      goals: "Finanzielle Ziele",
      subscription: "Klartext Pro",
      privacy: "Privatsphäre & Daten",
      about: "Über die App",
      light: "Hell",
      dark: "Dunkel",
      system: "System",
      upgradeCta: "Auf Pro upgraden — 7,99 €/Monat",
      footer: "Gebaut von Next Aether Cloud",
    },
    common: {
      monthsShort: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
      months: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
      currency: "€",
      mo: "/Mo",
    },
  },
  en: {
    appName: "Klartext",
    tagline: "Your money, explained honestly.",
    nav: { home: "Home", verdict: "Verdict", forecast: "Forecast", actions: "Actions", settings: "More" },
    greeting: { morning: "Good morning", day: "Hi", evening: "Good evening" },
    home: {
      availableBalance: "Available",
      thisMonth: "This month",
      vsLastMonth: "vs. last month",
      acrossAccounts: (n: number) => `Across ${n} accounts`,
      income: "Income",
      spent: "Spent",
      saved: "Saved",
      verdictLabel: "Your verdict",
      seeFullVerdict: "See full analysis",
      whatToDo: "What to do this week",
      seeAll: "See all",
      categories: "Where your money went",
      forecastSnap: "Where this leads",
      recent: "Recent",
    },
    verdict: {
      eyebrow: "VERDICT",
      asOf: (m: string) => `Your financial position as of ${m}`,
      score: "Score",
      severity: { ok: "Strong", fair: "Solid, but", poor: "On a collision course" },
      numbersBehind: "The numbers behind it",
      vs: "vs. plan",
      bench: "For comparison",
      benchBody: (avg: string, you: string, cat: string) =>
        `People your age in your income bracket spend ${avg} on ${cat} on average. You spend ${you}.`,
      seeActions: "See action items",
      adjustGoals: "Adjust my goals",
    },
    forecast: {
      title: "Where this leads",
      current: "Current trajectory",
      target: "Target trajectory",
      withActions: "With action items",
      whatif: "What if …",
      diningCut: "I cut dining by",
      extraSave: "I save extra",
      raise: "My income rises by",
      reset: "Reset",
      reachLine: (months: number) => `You reach your goal ${months} months earlier.`,
      reachLineLate: (months: number) => `You reach your goal ${months} months later.`,
      atCurrent: "At current rate",
      withChanges: "With adjustments",
      perMonth: "/month",
    },
    actions: {
      title: "What to do",
      subtitle: (n: number, t: string) => `${n} actions — potential saving: ${t}/month`,
      filters: { all: "All", quick: "Quick wins", high: "High impact", done: "Done" },
      priority: { critical: "CRITICAL", high: "HIGH", recommended: "RECOMMENDED" },
      diff: { easy: "Easy", moderate: "Moderate", harder: "Harder" },
      impact: (n: string) => `Saves ${n}/month`,
      noImpact: "Indirect lever",
      start: "Start action",
      markDone: "Done",
      completed: "completed",
      showCompleted: (n: number) => `Show ${n} completed actions`,
    },
    settings: {
      title: "More",
      profile: "Profile",
      appearance: "Appearance",
      language: "Language",
      accounts: "Connected accounts",
      notifications: "Notifications",
      goals: "Financial goals",
      subscription: "Klartext Pro",
      privacy: "Privacy & data",
      about: "About",
      light: "Light",
      dark: "Dark",
      system: "System",
      upgradeCta: "Upgrade to Pro — €7.99/mo",
      footer: "Built by Next Aether Cloud",
    },
    common: {
      monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      currency: "€",
      mo: "/mo",
    },
  },
} as const;

export type Strings = typeof STRINGS;

export function fmtCurrency(n: number, lang: Lang = "de", opts: { decimals?: number } = {}): string {
  const sign = n < 0 ? "−" : "";
  const abs = Math.abs(n);
  const decimals = opts.decimals !== undefined ? opts.decimals : abs >= 1000 ? 0 : 2;
  const formatted = abs.toLocaleString(lang === "de" ? "de-DE" : "en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${sign}${formatted} €`;
}

export function fmtCompact(n: number, lang: Lang = "de"): string {
  const abs = Math.abs(n);
  if (abs >= 1000)
    return (n / 1000).toLocaleString(lang === "de" ? "de-DE" : "en-US", { maximumFractionDigits: 1 }) + "k €";
  return fmtCurrency(n, lang, { decimals: 0 });
}
