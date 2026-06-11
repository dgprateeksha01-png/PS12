export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Episodes", href: "#episodes" },
  { label: "Memories", href: "#memories" },
  { label: "About", href: "#about" },
] as const;

export const EPISODES = [
  {
    number: 1,
    title: "The Beginning",
    description: "Every great story begins with a little boy — born 12 June 1994.",
    runtime: "7 min",
    path: "/episode/1",
  },
  {
    number: 2,
    title: "How We Met",
    description: "Our story — a journey written by destiny, from the first glimpse to forever.",
    runtime: "12 min",
    path: "/episode/2",
  },
  {
    number: 3,
    title: "Engineer Mode",
    description: "Precision, passion, and the mind of someone who builds the future.",
    runtime: "15 min",
    path: "/episode/3",
  },
  {
    number: 4,
    title: "Things I Admire",
    description: "The qualities that make Sameer truly one of a kind.",
    runtime: "10 min",
    path: "/episode/4",
  },
  {
    number: 5,
    title: "Letter To Sameer",
    description: "Words written from the heart, sealed with admiration.",
    runtime: "14 min",
    path: "/episode/5",
  },
  {
    number: 6,
    title: "Happy Birthday",
    description: "The finale. A celebration worth every second.",
    runtime: "22 min",
    path: "/episode/6",
  },
] as const;

export const TOP_PICKS = [
  {
    id: "chemical",
    title: "THE MAN I'M PROUD OF",
    subtitle: "Strength & Resilience",
    icon: "flask" as const,
    gradient: "from-amber-900/80 via-sam-surface to-sam-bg",
  },
  {
    id: "mechanical",
    title: "THE ONE I PRAY FOR",
    subtitle: "Always In My Prayers",
    icon: "heart" as const,
    gradient: "from-indigo-900/80 via-sam-surface to-sam-bg",
  },
  {
    id: "special",
    title: "Someone Special",
    subtitle: "Irreplaceable",
    icon: "heart" as const,
    gradient: "from-red-950/80 via-sam-surface to-sam-bg",
  },
] as const;

export const MEMORIES = [
  {
    title: "First Conversation",
    date: "Chapter One",
    preview: "The moment everything changed, quietly and completely.",
    hue: "from-violet-900/60",
  },
  {
    title: "Late Night Talks",
    date: "Archive 02",
    preview: "Hours that felt like minutes. Stories that never ended.",
    hue: "from-blue-900/60",
  },
  {
    title: "Engineering Dreams",
    date: "Archive 03",
    preview: "Ambition measured in blueprints and breakthroughs.",
    hue: "from-teal-900/60",
  },
  {
    title: "Shared Laughter",
    date: "Archive 04",
    preview: "The kind of joy that stays with you long after.",
    hue: "from-amber-900/60",
  },
  {
    title: "Quiet Admiration",
    date: "Archive 05",
    preview: "Some feelings are too deep for words — until now.",
    hue: "from-rose-900/60",
  },
  {
    title: "Birthday Eve",
    date: "Tonight",
    preview: "The calm before the most beautiful celebration.",
    hue: "from-red-900/60",
  },
] as const;

/** Birthday target — June 4, 2026 at midnight local */
export const BIRTHDAY_TARGET = new Date(2026, 5, 4, 0, 0, 0, 0);
