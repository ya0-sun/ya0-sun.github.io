// Everything that describes you in one place. Edit here; every page reads from it.
export const site = {
  name: "Yao Sun",
  title: "Dr.-Ing. Yao Sun",
  url: "https://ya0-sun.github.io",
  // DRAFT top line — replace once you have chosen yours.
  topLine: "Reading cities from space, for faster and fairer disaster response.",
  intro:
    "I am a remote sensing scientist at the German Aerospace Center (DLR). I build AI that turns satellite and street-level imagery into knowledge about buildings, and I work on making that AI trustworthy enough to use when disasters strike.",
  role: "Research Scientist, Earth Observation Center, German Aerospace Center (DLR)",
  location: { name: "Oberpfaffenhofen", lat: "48.08° N", lon: "11.28° E" },
  email: "yao.sun@dlr.de",
  links: [
    { label: "Google Scholar", href: "https://scholar.google.com/citations?user=VGHLoF0AAAAJ" },
    { label: "ORCID", href: "https://orcid.org/0000-0003-2757-1527" },
    { label: "GitHub", href: "https://github.com/ya0-sun" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sun-yao" },
  ],
  nav: [
    { label: "Research", href: "/research/" },
    { label: "Writing", href: "/writing/" },
    { label: "Publications", href: "/publications/" },
    { label: "Mentoring", href: "/mentoring/" },
    { label: "Activities", href: "/activities/" },
    { label: "Log", href: "/log/" },
    { label: "About", href: "/about/" },
  ],
};

// The three research lines. Each uses one of the three cartographic symbol types,
// so the symbol itself tells the reader which line a project or paper belongs to.
export const lines = {
  cities: {
    name: "Cities in 3D from Earth observation",
    symbol: "area",
    color: "var(--brick)",
    tint: "var(--brick-tint)",
    summary:
      "Building footprints, heights and 3D models from a single SAR or optical image, so that every city can have a 3D model, not only the ones that were surveyed.",
  },
  street: {
    name: "Buildings seen from the street",
    symbol: "line",
    color: "var(--amber)",
    tint: "var(--amber-tint)",
    summary:
      "Street-level and crowdsourced imagery, OpenStreetMap and vision-language models, to learn what satellites cannot see: floors, age, use and structural type.",
  },
  risk: {
    name: "Disaster risk and responsible AI",
    symbol: "point",
    color: "var(--water)",
    tint: "var(--water-tint)",
    summary:
      "Damage mapping, exposure models, and the standards and governance that AI for Earth observation needs before it is used in real disasters.",
  },
} as const;
export type LineKey = keyof typeof lines;
