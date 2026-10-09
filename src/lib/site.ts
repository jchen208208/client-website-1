import type { StaticImageData } from "next/image";
import img2 from "../../assets/img2.jpeg";
import img3 from "../../assets/img3.jpeg";
import img4 from "../../assets/img4.jpeg";
import img5 from "../../assets/img5.jpeg";

export const site = {
  name: "Hit with Luke",
  email: "luke.adrian0826@gmail.com",
  instagram: "https://www.instagram.com/_lukeadrian/",
  instagramHandle: "@_lukeadrian",
  linkedin: "https://www.linkedin.com/in/luke-adrian-990433437/",
  utr: "https://app.utrsports.net/profiles/4677654",
  itf: "https://www.itftennis.com/en/players/luke-adrian/800739971/can/jt/s/overview/",
  youtube: "", // TODO
  tiktok: "", // TODO
};

// Who built the site, credited in small print at the very bottom of the footer
export const credit = {
  name: "Jayden Chen",
  href: "https://www.jaydenchen.dev",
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
  { label: "Certification", value: "Tennis Canada\nCertified" },
  {
    label: "Focus",
    value: "All ages & skills, from juniors to competitive adults",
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
// TODO: proper `alt` text for Luke's photos (falls back to the label for now).
export const aboutPhotos: { label: string; src?: string | StaticImageData; alt?: string }[] = [
  { label: "ITF J30 Doubles Champion", src: img2 },
  { label: "U18 BC Provincial Champion", src: img3 },
  { label: "Canadian Junior Nationals Doubles Finalist", src: img4 },
  { label: "Junior Stanley Open Champion", src: img5 },
];

// Shown one at a time in the Testimonials slider.
// TODO: each client's name to sign their quote (shown beneath it once added)
export const testimonials: { quote: string; name?: string }[] = [
  {
    quote:
      "Every hitting session with Luke is highly valuable. His consistency and control are exceptional. He can place the ball exactly where I needed, allowing me to find my rhythm and focus on improving my strokes.",
  },
  {
    quote:
      "Luke can tailor each session precisely to what you’re looking for. He can produce different types of balls at a high quality: deep or short, with spin or flat, high or low. Even more impressive is his ability to maintain that level of accuracy throughout the entire session.",
  },
  {
    quote:
      "Luke blew me away with his skills and knowledge of tennis. Hitting with Luke has improved my tennis a ton. Definitely worth it and would recommend!",
  },
];

export const singleSession = {
  title: "Single Session (1 Hour)",
  price: 70,
  features: [
    {
      title: "Custom Training Plan",
      body: "Tailored entirely to your goals: consistent baseline rallying, point play simulations, target drills, or serve & return practice.",
    },
    {
      title: "College-Level Pace",
      body: "Heavy groundstrokes, deep ball placement, match-speed intensity, and unreal consistency.",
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
