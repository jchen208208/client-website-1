export const site = {
  name: "Hit with Luke",
  instagram: "https://instagram.com/", // TODO: Luke's handle
  youtube: "", // TODO
  tiktok: "", // TODO
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#in-action", label: "Luke in Action" },
  { href: "#rates", label: "Session Rates" },
  { href: "#book", label: "Book a Hit" },
  { href: "#testimonials", label: "Testimonials" },
];

export const quickFacts = [
  {
    label: "Experience",
    value: "3+ years of club coaching & private high-performance hitting",
  },
  { label: "Certification", value: "Tennis Canada Certified" },
  {
    label: "Focus",
    value: "All ages & skill levels (juniors to competitive adults)",
  },
];

export const highlights = [
  {
    category: "Men’s Rankings",
    items: ["Top 15 BC Singles", "Top 5 BC Doubles"],
  },
  {
    category: "Junior Rankings",
    items: ["#1 BC Doubles", "#4 BC Singles"],
  },
  {
    category: "National & International",
    items: [
      "Canadian National Finalist (Fischer U18)",
      "ITF Junior Doubles Champion",
    ],
  },
  {
    category: "Provincial",
    items: [
      "BC U18 Doubles Champion (Singles 3rd)",
      "Multi-year BC National Team Representative (U14–U18)",
    ],
  },
];

// TODO: swap the placeholders for Luke's photos — add `src` (e.g. "/images/trophy.jpg") and `alt`.
// The polaroids are 3:4 portrait; other shapes get centre-cropped.
export const aboutPhotos: { label: string; src?: string; alt?: string }[] = [
  { label: "Portrait / action photo" },
  { label: "Trophy / award photo" },
  { label: "Team BC photo" },
  { label: "Fourth photo" },
];

export const singleSession = {
  title: "Single Session (1 Hour)",
  price: 70,
  features: [
    {
      title: "Custom Training Plan",
      body: "Tailored entirely to your goals—consistent baseline rallying, point play simulations, target drills, or serve & return practice.",
    },
    {
      title: "College-Level Pace",
      body: "Heavy groundstrokes, deep ball placement, and real match-speed intensity with zero downtime.",
    },
    {
      title: "Match Scenarios",
      body: "Live tiebreaks, pattern practice, and situational set play with immediate tactical feedback.",
    },
    {
      title: "Flexible for All Levels",
      body: "Adjusted to fit your needs, from ambitious juniors to competitive adults.",
    },
  ],
};
