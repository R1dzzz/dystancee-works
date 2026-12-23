/**
 * Central, editable content for DYSTANCEE WORKS.
 * Change values here — no need to touch the components.
 */

export const SITE = {
  name: "DYSTANCEE WORKS",
  short: "DYSTANCEE",
  tagline: "A Vision Beyond Imagination.",
  slogan: "Build by Passion, Powered by Games.",
  established: "2021",
  establishedFull: "October 19, 2021",
  formerly: "Rogue Logic Creations (RLC)",
};

/** Set an ISO date (e.g. "2027-06-01T00:00:00+07:00") to turn the COMING SOON
 *  scrambler into a real countdown. Leave null while the date is undecided. */
export const LAUNCH_DATE: string | null = null;

/** Contact channels. Leave `href` empty until a channel is official. */
export const CONTACTS = [
  { label: "Official Email", value: "hello.dystancee@gmail.com", href: "mailto:hello.dystancee@gmail.com" },
  { label: "Instagram", value: "To be announced", href: "" },
  { label: "YouTube", value: "To be announced", href: "" },
  { label: "GitHub", value: "github.com/R1dzzz", href: "https://github.com/R1dzzz" },
];

export const GREETINGS = [
  { text: "Selamat Datang", lang: "Bahasa Indonesia" },
  { text: "Welcome", lang: "English" },
  { text: "ようこそ", lang: "日本語" },
  { text: "Bienvenue", lang: "Français" },
  { text: "欢迎光临", lang: "中文" },
  { text: "Willkommen", lang: "Deutsch" },
  { text: "환영합니다", lang: "한국어" },
  { text: "Bienvenido", lang: "Español" },
  { text: "مرحبا بك", lang: "العربية" },
  { text: "Добро пожаловать", lang: "Русский" },
  { text: "स्वागत है", lang: "हिन्दी" },
  { text: "Sugeng Rawuh", lang: "Basa Jawa" },
];

export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "direction", label: "Direction" },
  { id: "principles", label: "Principles" },
  { id: "journey", label: "Journey" },
  { id: "team", label: "Team" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// Header and footer order: home sections, then separate pages, then contact.
export const LINKS = [
  ...NAV.slice(0, -1).map((n) => ({ ...n, href: `/#${n.id}` })),
  { id: "news", label: "News", href: "/news" },
  { id: "tools", label: "Tools", href: "/tools" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export const TOOLS = [
  {
    name: "PingTest by RLC",
    text: "An internet speed and quality test that runs in your browser: download, upload, latency, jitter and estimated bufferbloat, measured against Cloudflare's network. Also available as an Android app.",
    tags: ["Web", "Android", "ID / EN"],
    image: "/tools/pingtest.webp",
    href: "https://pingtest-rlc.vercel.app",
    action: "Open PingTest",
  },
];

export const PERSONALITY = [
  "Ambitious",
  "Cinematic",
  "Innovative",
  "Mysterious",
  "Sophisticated",
  "Creative",
  "Professional",
  "Futuristic",
];

export const MISSION = [
  "Create original games with distinctive identities and meaningful experiences.",
  "Develop immersive worlds supported by compelling storytelling and engaging gameplay.",
  "Combine technology, artistic creativity, and innovative game design.",
  "Continuously explore new possibilities in interactive entertainment.",
  "Build a studio that values passion, creativity, and long-term growth.",
];

export const DIRECTION = [
  {
    title: "Narrative-Driven Games",
    text: "Story-rich experiences with emotional depth, memorable characters, and cinematic presentation.",
  },
  {
    title: "Open-World Experiences",
    text: "Expansive environments designed for exploration, discovery, and player freedom.",
  },
  {
    title: "Action & Adventure",
    text: "Engaging gameplay, dynamic combat, and immersive progression systems.",
  },
  {
    title: "Original IP Development",
    text: "Creating original universes, characters, stories, and game franchises.",
  },
];

export const IDENTITY = [
  ["Studio Name", "DYSTANCEE WORKS"],
  ["Previous Name", "Rogue Logic Creations (RLC)"],
  ["Established", "2021"],
  ["Industry", "Game Development"],
  ["Studio Type", "Independent Game Studio"],
  ["Main Focus", "Original Games & Interactive Experiences"],
  ["Philosophy", "Creativity, Innovation, Quality"],
];

export const PHILOSOPHY = [
  {
    n: "01",
    title: "Creativity",
    text: "Original ideas, distinctive identities and meaningful creative expression. We pursue concepts that feel authentic and unforgettable rather than following fleeting trends.",
  },
  {
    n: "02",
    title: "Innovation",
    text: "Technical exploration and thoughtful implementation. We treat engineering as a creative tool that unlocks new worlds and elevates every interaction.",
  },
  {
    n: "03",
    title: "Quality",
    text: "Every decision is measured by the emotion, tension, and wonder it leaves with the player. Games that are not simply played, but experienced and remembered.",
  },
];

export const PROJECTS = [
  {
    id: 0,
    status: "In Development",
    category: "development",
    code: "PROJECT 01",
    title: "Unannounced Title",
    genre: "Original IP — Genre Classified",
    text: "Our first original universe is taking shape behind closed doors. Details, artwork and media will be revealed when the world is ready to be seen.",
  },
  {
    id: 1,
    status: "Prototype",
    category: "prototype",
    code: "PROJECT 02",
    title: "Prototype Archive",
    genre: "Gameplay Prototype",
    text: "Vertical slices and mechanics tests that shape how our future worlds feel in the player's hands.",
  },
  {
    id: 2,
    status: "Experimental",
    category: "experimental",
    code: "PROJECT 03",
    title: "Experimental Lab",
    genre: "Visual & Technical R&D",
    text: "Shader studies, art-direction experiments and creative technology explorations that push the studio's identity forward.",
  },
];

export const JOURNEY = [
  {
    when: "October 19, 2021",
    title: "The Beginning",
    text: "The journey begins as Rogue Logic Creations (RLC) — a small, community-driven project built on pure passion for games and the desire to craft something original from the ground up.",
  },
  {
    when: "A New Chapter",
    title: "The Evolution",
    text: "RLC evolves into DYSTANCEE WORKS — more than a rebranding. It represents growth, ambition, and a commitment to building original intellectual properties and memorable interactive experiences.",
  },
  {
    when: "Ongoing",
    title: "The Future",
    text: "To build extraordinary gaming experiences and original worlds that players around the world can explore, experience, and remember.",
  },
];

export const TEAM = [
  {
    name: "Farid Alfiyansah",
    role: "Founder",
    since: "Since 2021",
    initials: "FA",
    note: "Started Rogue Logic Creations and shapes the DYSTANCEE vision.",
  },
  {
    name: "Halim",
    role: "Founder",
    since: "Since 2021",
    initials: "H",
    note: "Built the studio from the very first chapter, back when it was RLC.",
  },
  {
    name: "Fauzan Yusuf Pratama",
    role: "Founder",
    since: "Since 2021",
    initials: "FY",
    note: "One of the first members of RLC, carrying its ambition forward.",
  },
  {
    name: "Eka Ardiansyah",
    role: "Core Team",
    since: "Joined 2026",
    initials: "EA",
    note: "Joined in 2026 to help build the studio's next chapter.",
  },
];
