import type { StaticImageData } from "next/image";
import img2 from "../../assets/img2.jpeg";
import img3 from "../../assets/img3.jpeg";
import img4 from "../../assets/img4.jpeg";
import img5 from "../../assets/img5.jpeg";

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

// The polaroids are 3:4 portrait; other shapes get centre-cropped. The label is the
// caption on the polaroid's bottom strip.
// TODO: real captions and `alt` text for Luke's photos (labels are the file names for now).
export const aboutPhotos: { label: string; src?: string | StaticImageData; alt?: string }[] = [
  { label: "img2", src: img2 },
  { label: "img3", src: img3 },
  { label: "img4", src: img4 },
  { label: "img5", src: img5 },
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
