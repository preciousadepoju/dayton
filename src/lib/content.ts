/**
 * Centralised, verified company content.
 *
 * Every fact here was taken from the company's existing website
 * (daytonroof.com). Nothing is invented — no fabricated statistics,
 * awards, testimonials or customer names. Where a detail could not be
 * verified it is intentionally omitted or clearly marked representative.
 */

export const COMPANY = {
  name: "Dayton Roof & Remodeling",
  shortName: "Dayton Roof",
  established: 1947,
  phone: "(937) 224-7667",
  phoneHref: "tel:+19372247667",
  email: "chuck@daytonroofing.com", // NOTE: on-site email uses a different domain
  emailHref: "mailto:chuck@daytonroofing.com",
  region: "Dayton & the Miami Valley",
  cityState: "Dayton, Ohio",
  tagline: "Dayton's oldest and most reliable roofing company.",
};

export type NavItem = { label: string; href: string };

export const NAV: NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "About", href: "#history" },
  { label: "Process", href: "#process" },
  { label: "Service Areas", href: "#areas" },
  { label: "FAQ", href: "#faq" },
];

export const CREDENTIALS = [
  {
    k: "Master Applicator",
    v: "CertainTeed Master Shingle Applicator-certified installers.",
  },
  {
    k: "Quality Specialist",
    v: "CertainTeed Shingle Quality Specialist on staff.",
  },
  {
    k: "NRCA Member",
    v: "Member, National Roofing Contractors Association.",
  },
  {
    k: "Accredited",
    v: "BBB-accredited & HomeAdvisor Screened & Approved.",
  },
];

export const SECONDARY_SERVICES = [
  {
    num: "04",
    name: "Siding Repair & Replacement",
    desc: "Protect and refresh your home's exterior with durable siding, repaired or fully replaced to match your home.",
  },
  {
    num: "05",
    name: "Gutters & Gutter Protection",
    desc: "Seamless gutters and gutter-guard systems that move water away from your foundation and off your mind.",
  },
  {
    num: "06",
    name: "Windows & Doors",
    desc: "Energy-efficient replacement windows and entry doors, installed for a clean seal and a better-looking facade.",
  },
  {
    num: "07",
    name: "Commercial Buildings",
    desc: "Dedicated service for property managers and commercial buildings — scheduled, documented and done right.",
  },
];

export const WHY = [
  {
    icon: "wrench",
    h: "Certified craftsmanship",
    p: "Installations are completed by CertainTeed-certified professionals, so the work meets the standard the warranty requires.",
  },
  {
    icon: "shield",
    h: "Reputation you can check",
    p: "More than seventy years in one community, with BBB accreditation and verified reviews across Google, Yelp and HomeAdvisor.",
  },
  {
    icon: "file",
    h: "No-obligation estimates",
    p: "Every project starts with a free written estimate and an on-site consultation. You decide with the facts in hand.",
  },
  {
    icon: "truck",
    h: "White-glove clean-up",
    p: "We leave your property cleaner than we found it — nails, debris and all. Peace of mind is part of the job.",
  },
  {
    icon: "clock",
    h: "Courteous, local service",
    p: "Fully-trained professionals who show up, communicate clearly and respect your time and your home.",
  },
  {
    icon: "wallet",
    h: "Flexible financing",
    p: "Financing options are available to help a roof that can't wait fit a budget that has to. Ask during your estimate.",
  },
];

export const PROCESS = [
  {
    num: "01",
    icon: "file",
    h: "Request an estimate",
    p: "Call or send a request online. We'll schedule a visit at a time that works for you.",
  },
  {
    num: "02",
    icon: "search",
    h: "On-site assessment",
    p: "A specialist inspects your roof or exterior and documents exactly what it needs.",
  },
  {
    num: "03",
    icon: "clipboard",
    h: "Review your options",
    p: "You receive a free written estimate and a clear, no-pressure recommendation.",
  },
  {
    num: "04",
    icon: "wrench",
    h: "Professional install",
    p: "Certified crews complete the work to specification — and clean up thoroughly after.",
  },
  {
    num: "05",
    icon: "shield-check",
    h: "Final inspection",
    p: "We walk the finished job with you to confirm it's done right, start to finish.",
  },
];

export const GALLERY = [
  { src: "/images/g-residential.jpg", label: "Residential Roofing", span: "tall", alt: "Representative photograph of a two-story residential home" },
  { src: "/images/g-reroof.jpg", label: "Re-Roofing", span: "", alt: "Representative aerial photograph of residential rooftops" },
  { src: "/images/g-siding.jpg", label: "Siding", span: "", alt: "Representative photograph of a home exterior and siding" },
  { src: "/images/g-remodel.jpg", label: "Exterior Remodeling", span: "wide", alt: "Representative photograph of a residential property exterior" },
  { src: "/images/g-commercial.jpg", label: "Commercial", span: "", alt: "Representative photograph of a commercial building exterior" },
  { src: "/images/g-windows.jpg", label: "Windows & Doors", span: "", alt: "Representative photograph of windows on a home facade" },
];

// Geographically accurate Miami Valley communities. The exact official
// service list should be confirmed with the company before launch.
export const AREAS = [
  "Dayton", "Kettering", "Centerville", "Beavercreek", "Oakwood",
  "Huber Heights", "Springboro", "Miamisburg", "Vandalia", "Bellbrook",
  "Fairborn", "Englewood", "Tipp City", "Troy", "Xenia",
  "West Carrollton", "Riverside", "Clayton",
];

export const FAQ = [
  {
    q: "What areas does Dayton Roof & Remodeling serve?",
    a: "We serve Dayton, Ohio and communities throughout the Miami Valley. If you're not sure whether you're in our area, give us a call at (937) 224-7667 and we'll let you know.",
  },
  {
    q: "Do you offer free estimates?",
    a: "Yes. Every project begins with a free, no-obligation on-site estimate and a free written assessment so you know exactly what your roof or exterior needs before you commit.",
  },
  {
    q: "What services do you provide?",
    a: "We handle residential and commercial roofing, siding repair and replacement, seamless gutters and gutter protection, and replacement windows and doors — for homeowners, commercial buildings and property managers.",
  },
  {
    q: "Are your installers certified?",
    a: "Yes. Our installers are CertainTeed Master Shingle Applicator-certified, and we have a CertainTeed Shingle Quality Specialist on staff. We're also a member of the National Roofing Contractors Association.",
  },
  {
    q: "Is financing available?",
    a: "Financing options are available to help fit a project into your budget. We'll review what's available with you during your estimate. Specific terms are determined with our financing partners.",
  },
  {
    q: "How long has the company been in business?",
    a: "Since 1947 — more than seventy years. We're the oldest continuously operating roofing company in Dayton.",
  },
];
