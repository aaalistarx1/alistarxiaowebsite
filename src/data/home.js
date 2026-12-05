const B = import.meta.env.BASE_URL.replace(/\/$/, "");
export const url = (p) => (p.startsWith("/") ? B + p : p);

// Homepage content. Edit here; the page rebuilds from this file.

export const nav = {
  desktop: [
    { label: "Product design", href: url("/product-design") },
    { label: "Playground", href: url("/playground") },
    { label: "Film", href: url("/film") },
    { label: "AI project", href: "https://aaalistarx1.github.io/AIProjectTree/", external: true },
    { label: "About", href: url("/#about") },
  ],
  compact: [
    { label: "Product design", href: url("/product-design") },
    { label: "Something fun", href: url("/playground") },
    { label: "Film", href: url("/film") },
  ],
};

// Film photos used by the hero light trail (desktop) and contact sheet (tablet/phone).
// Order matches Framer, including the repeated 04.
export const film = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "04", "13", "14"].map(
  (n) => url(`/assets/film/${n}.jpg`)
);

export const work = {
  heading: "Selected work",
  filters: ["Product", "XR", "Physical"],
  cta: { label: "All projects ↗", href: url("/product-design") },
  items: [
    { title: "Homi", role: "AI product design", org: "Cal Hacks 12.0", category: "Product", ratio: "4 / 3", href: url("/homi"), img: url("/assets/work/homi.jpg") },
    { title: "Tencent Video", role: "Experience design intern", category: "Product", ratio: "4 / 3", href: url("/tencent"), img: url("/assets/work/tencent.jpg") },
    { title: "Moomoo", role: "Financial product design intern", category: "Product", ratio: "4 / 3", href: url("/moomoo"), img: url("/assets/work/moomoo.gif") },
    // Still served from Framer: the GIF was too large to pull through the tools. Swap in a local copy when you have it.
    { title: "AR Sephora Shopping", role: "AR glasses experience", category: "XR", ratio: "6 / 5", href: url("/ar-sephora"), img: "https://framerusercontent.com/images/eC5W5idqiWYQEArkXpp9zbu1hrQ.gif" },
    { title: "Story Bricks", role: "XR product design", org: "Stanford XR 2026", category: "XR", ratio: "6 / 5", href: url("/story-bricks"), img: url("/assets/work/story-bricks.jpg") },
    { title: "Poetree", role: "Human-plant interaction", category: "Physical", ratio: "6 / 5", href: url("/poetree"), img: url("/assets/work/poetree.jpg") },
    { title: "PocketPal", role: "Kids' finance", category: "Product", ratio: "6 / 5", href: url("/pocketpal"), img: url("/assets/work/pocketpal.gif") },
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

// Product Design page (/product-design), in Framer's order.
const byTitle = (t) => work.items.find((i) => i.title === t);
export const productDesign = {
  title: "Product Design",
  line: "Apps and experiences I designed at internships, hackathons and school.",
  items: ["Tencent Video", "AR Sephora Shopping", "Story Bricks", "Homi", "Moomoo", "PocketPal"].map(byTitle),
};

// Playground page (/playground), in Framer's order.
export const playground = {
  title: "Playground",
  line: "Playground is a collection of the side projects that make me curious, excited, and sometimes a little chaotic in the best way",
  items: [
    { title: "Poetree", role: "Human-plant interaction", ratio: "4 / 3", href: url("/poetree"), img: url("/assets/work/poetree-play.webp") },
    { title: "Listen to Nature", role: "Audio visualization", ratio: "6 / 5", href: url("/listen-to-nature"), img: url("/assets/work/listen-to-nature.webp") },
    { title: "AR Simon Says", role: "AR game in Unity", ratio: "6 / 5", href: url("/ar-simonsays"), img: url("/assets/work/ar-simon-says.webp") },
    { title: "Instagram AR Effects", role: "AR effects", org: "170k+ users", ratio: "4 / 3", href: url("/ar-effects"), img: url("/assets/work/ar-effects.gif") },
    { title: "Milk Plastic", role: "Bio-material pet toy", ratio: "4 / 3", href: url("/milk-plastic"), img: url("/assets/work/milk-plastic.webp") },
    { title: "Echoverse", role: "VR rhythm game", ratio: "6 / 5", href: url("/echoverse"), img: url("/assets/work/echoverse.webp") },
  ],
};
