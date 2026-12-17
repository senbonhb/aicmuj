// Shared site data. Names, numbers and contact details are placeholders
// taken from the Figma design and still need to be confirmed by AIC.

export const media = {
  team: "/media/team.jpg",
  hardware: "/media/hardware.jpg",
  pitch: "/media/pitch.jpg",
  printer: "/media/printer.jpg",
  mentor: "/media/mentor.jpg",
  cowork: "/media/cowork.jpg",
  drone: "/media/drone.jpg",
  campus: "/media/campus.jpg",
} as const;

export type NavItem = { label: string; href: string; description?: string };

export const programmesMenu: NavItem[] = [
  { label: "Pre-incubation", href: "/programmes#pre-incubation", description: "Turn an idea into a working prototype" },
  { label: "Incubation", href: "/programmes#incubation", description: "Grow an MVP into a company" },
  { label: "Internships", href: "/programmes#internships", description: "Work alongside founders at AIC" },
];

export const aboutMenu: NavItem[] = [
  { label: "About AIC", href: "/about", description: "Who we are and how we work" },
  { label: "Team", href: "/team", description: "The people who run the centre" },
  { label: "Partners", href: "/partners", description: "AIM, NITI Aayog and MUJ" },
  { label: "Contact", href: "/contact", description: "Visit us or get in touch" },
];

export const mainLinks: NavItem[] = [
  { label: "Startups", href: "/startups" },
  { label: "Team", href: "/team" },
  { label: "Facilities", href: "/facilities" },
  { label: "Events", href: "/events" },
];

export const contact = {
  address: "Atal Incubation Centre, Manipal University Jaipur, Dehmi Kalan, Jaipur 302007",
  phone: "+91 141 399 9100",
  phoneHref: "tel:+911413999100",
  mapsEmbed: "https://www.google.com/maps?q=Manipal+University+Jaipur&output=embed",
};

export const sectors = [
  "AI and deep tech",
  "Climate and EV",
  "HealthTech",
  "AR and VR",
  "Hardware",
  "Environment",
] as const;

export const leadership = [
  { name: "Dr. Sandeep Joshi", role: "Chief Executive Officer", initials: "SJ", tone: "accent" },
  { name: "Arihant Bothra", role: "Executive, Admin", initials: "AB", tone: "sky" },
  { name: "Prachi Chandrawat", role: "Executive", initials: "PC", tone: "mustard" },
  { name: "Lakshit Soni", role: "Executive", initials: "LS", tone: "navy" },
] as const;

export type Tone = "sky" | "navy" | "white" | "accent" | "mustard";

export const toneClasses: Record<Tone, { bg: string; text: string; chip: string; border?: string }> = {
  sky: { bg: "bg-sky", text: "text-ink", chip: "border-ink/70" },
  navy: { bg: "bg-navy", text: "text-white", chip: "border-white/70" },
  white: { bg: "bg-white", text: "text-ink", chip: "border-ink/70", border: "ring-1 ring-ink/80" },
  accent: { bg: "bg-accent", text: "text-white", chip: "border-white/70" },
  mustard: { bg: "bg-mustard", text: "text-ink", chip: "border-ink/70" },
};
