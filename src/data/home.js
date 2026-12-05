// Homepage content. Edit here; the page rebuilds from this file.

export const nav = {
  desktop: [
    { label: "Product design", href: "/product-design" },
    { label: "Playground", href: "/playground" },
    { label: "Film", href: "/film" },
    { label: "AI project", href: "https://aaalistarx1.github.io/AIProjectTree/", external: true },
    { label: "About", href: "/#about" },
  ],
  compact: [
    { label: "Product design", href: "/product-design" },
    { label: "Something fun", href: "/playground" },
    { label: "Film", href: "/film" },
  ],
};

// Film photos used by the hero light trail (desktop) and contact sheet (tablet/phone).
// Order matches Framer, including the repeated 04.
export const film = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "04", "13", "14"].map(
  (n) => `/assets/film/${n}.jpg`
);

export const work = {
  heading: "Selected work",
  filters: ["Product", "XR", "Physical"],
  cta: { label: "All projects ↗", href: "/product-design" },
  items: [
    { title: "Homi", role: "AI product design", org: "Cal Hacks 12.0", category: "Product", ratio: "4 / 3", href: "/homi", img: "/assets/work/homi.jpg" },
    { title: "Tencent Video", role: "Experience design intern", category: "Product", ratio: "4 / 3", href: "/tencent", img: "/assets/work/tencent.jpg" },
    { title: "Moomoo", role: "Financial product design intern", category: "Product", ratio: "4 / 3", href: "/moomoo", img: "/assets/work/moomoo.gif" },
    // Still served from Framer: the GIF was too large to pull through the tools. Swap in a local copy when you have it.
    { title: "AR Sephora Shopping", role: "AR glasses experience", category: "XR", ratio: "6 / 5", href: "/ar-sephora", img: "https://framerusercontent.com/images/eC5W5idqiWYQEArkXpp9zbu1hrQ.gif" },
    { title: "Story Bricks", role: "XR product design", org: "Stanford XR 2026", category: "XR", ratio: "6 / 5", href: "/story-bricks", img: "/assets/work/story-bricks.jpg" },
    { title: "Poetree", role: "Human-plant interaction", category: "Physical", ratio: "6 / 5", href: "/poetree", img: "/assets/work/poetree.jpg" },
    { title: "PocketPal", role: "Kids' finance", category: "Product", ratio: "6 / 5", href: "/pocketpal", img: "/assets/work/pocketpal.gif" },
  ],
};

export const garden = {
  title: "AI Project Garden",
  line: "Small tools and experiments I built with AI",
  cta: "Visit the garden ↗",
  url: "https://aaalistarx1.github.io/AIProjectTree/",
};

export const skills = [
  { group: "Design", items: ["UX/UI design", "Interaction design", "AI product design", "Data visualization", "Typography"] },
  { group: "Prototype", items: ["AR/VR prototyping", "Physical computing", "Electronics", "Creative coding", "AI-assisted prototyping"] },
  { group: "Tools", items: ["Figma", "Framer", "Unity & Lens Studio", "Arduino & ESP32", "TouchDesigner", "Blender"] },
  { group: "Make", items: ["3D printing", "Laser cutting", "Bio-materials"] },
];

export const contact = {
  email: "alistar_xiao@berkeley.edu",
  linkedin: "https://www.linkedin.com/in/alistar-xiao-99697522b",
};
