export const site = {
  name: "Gear Lawn Care",
  shortName: "Gear Lawn Care",
  phone: "(910) 555-0100", // TODO: real phone number needed — none found on Facebook page
  phoneHref: "tel:+19105550100", // TODO: real phone number needed
  email: "info@gearlawncare.com", // placeholder — confirm with client
  address: "Fayetteville, NC", // mobile lawn care, no storefront/street address
  mapsHref: "https://maps.google.com/?q=Fayetteville,+NC",
  hours: "Call ahead to confirm today's hours",
  tagline: "Fayetteville's reliable lawn care — mowing, cleanup & seasonal care done right.",
  serving: "Mowing, edging, fertilization & seasonal lawn care for Fayetteville, NC",
  city: "Fayetteville",
  region: "Cumberland County", // broader service region, used in narrative copy
  license: "", // leave blank if not applicable, shows nowhere if empty

  // ── Logo ──────────────────────────────────────────────────────────────
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Reliable Lawn Care · Fair Prices",
  },

  // ── Header green strip ───────────────────────────────────────────────
  headerTag: "Fayetteville's reliable lawn care crew — mowing, cleanup & seasonal care",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "Reliable mowing, edging, fertilization, aeration and seasonal cleanup for homeowners across Fayetteville and Cumberland County — a local crew that shows up on schedule and leaves your lawn looking sharp.",
  footerVisitLine: "Mobile crew — we come to you, no storefront visit needed",
  footerAreaSuffix: "and surrounding Cumberland County, North Carolina communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Ready for a lawn you don't have to think about?",
  ctaHeadingAccent: "Let's get you on the schedule.",
  ctaSub:
    "Call, text, or send a message — we'll walk your property, quote it fair, and get you set up on recurring service.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "wrench" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to Gear Lawn Care. What can we help you with?",
    quick: [
      { key: "quote", label: "💵 Get a quote" },
      { key: "recurring", label: "🔁 Set up recurring service" },
      { key: "services", label: "🌱 See our services" },
      { key: "areas", label: "📍 Do you serve my area?" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      quote: "Get a quote",
      recurring: "Set up recurring service",
      services: "See our services",
      human: "General question",
    } as Record<string, string>,
    detailPrompt:
      "Got it. Briefly, what does your yard need — a one-time cleanup, weekly/bi-weekly mowing, or something seasonal like aeration or fertilization?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Gear Lawn Care | Mowing, Edging & Seasonal Lawn Care in Fayetteville, NC",
      description:
        "Gear Lawn Care is Fayetteville, NC's reliable lawn crew: mowing, edging, fertilization, aeration and seasonal cleanup for homeowners across Cumberland County. Get a free quote today.",
      keywords: [
        "lawn care Fayetteville NC",
        "lawn mowing Fayetteville",
        "lawn fertilization Cumberland County",
        "aeration Fayetteville NC",
        "seasonal cleanup Fayetteville",
        "yard maintenance Fayetteville NC",
        "recurring lawn service Fayetteville",
        "edging and trimming Fayetteville NC",
      ],
    },
    services: {
      title: "Services | Gear Lawn Care — Mowing, Edging & Seasonal Care in Fayetteville, NC",
      description:
        "Mowing, edging, fertilization, aeration and seasonal cleanup — Gear Lawn Care keeps Fayetteville, NC lawns looking sharp all year. Get a free quote.",
    },
    contact: {
      title: "Contact | Gear Lawn Care — Fayetteville, NC",
      description:
        "Reach Gear Lawn Care for a free quote on mowing, edging, fertilization and seasonal lawn care across Fayetteville, NC and Cumberland County.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/61560065757683", icon: "facebook" },
  { label: "Google", href: "https://maps.google.com/?q=Fayetteville,+NC", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Mowing & Edging",
  "Fertilization",
  "Aeration & Overseeding",
  "Seasonal Cleanup",
  "Recurring Service",
  "One-Time Service",
  "Something Else",
];
export const contactFormButtonLabel = "Get My Free Quote";

// Green icon strip directly under the hero
export const serviceStrip = [
  { label: "Weekly & Bi-Weekly Mowing", icon: "wrench" },
  { label: "Edging & Trimming", icon: "showerhead" },
  { label: "Fertilization Programs", icon: "gauge" },
  { label: "Seasonal Cleanup", icon: "droplets" },
];

// "Tired of…" pain points
export const painPoints = [
  "Crews that no-show and never call",
  "A different guy showing up every visit",
  "Grass left uneven, edges never touched",
  "Surprise charges after the work's done",
  "Weeds and clippings left all over the driveway",
  "A lawn that only looks good right after mowing",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "Same Reliable Crew, Every Visit",
    desc: "You'll know who's showing up and when — a consistent schedule, not a rotating cast of strangers.",
  },
  {
    icon: "handshake",
    title: "Upfront Pricing, No Surprises",
    desc: "One clear quote before we start. Recurring service or a one-time job, you'll always know the price.",
  },
  {
    icon: "store",
    title: "Full-Service Lawn Care",
    desc: "Mowing, edging, fertilization, aeration and cleanup — one call handles the whole yard, not just the grass.",
  },
  {
    icon: "warehouse",
    title: "Local & Detail-Focused",
    desc: "A Fayetteville crew that cares about the little things — clean edges, blown-off walkways, a lawn that actually looks finished.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Consistent weekly or bi-weekly mowing schedule",
  "Upfront pricing before any work begins",
  "Edging, trimming and cleanup on every visit",
  "Seasonal fertilization and aeration programs",
  "Residential lawns of every size, done right",
];

// Honest trust strip
export const trustBadges = [
  "Reliable Scheduling",
  "Upfront Pricing",
  "Fully Insured",
  "Recurring Service",
  "Residential Lawn Care",
  "Local & Family-Run",
];

// What We Do (image cards)
export const services = [
  {
    title: "Mowing & Edging",
    desc: "Clean, even cuts and crisp edges on a consistent weekly or bi-weekly schedule — no missed visits, no uneven stripes.",
    img: "/images/repair-plumber.jpg",
  },
  {
    title: "Fertilization Programs",
    desc: "Season-long fertilization built for our local soil and climate, so your lawn stays thick, green and weed-resistant.",
    img: "/images/pipes.jpg",
  },
  {
    title: "Aeration & Overseeding",
    desc: "Core aeration breaks up compacted soil so water, air and nutrients actually reach the roots — paired with overseeding for a fuller lawn.",
    img: "/images/fixtures.jpg",
  },
  {
    title: "Seasonal Cleanup",
    desc: "Spring and fall cleanups — leaves, debris and dead growth cleared out so your yard starts and ends the season looking sharp.",
    img: "/images/tools.jpg",
  },
  {
    title: "Landscape Bed Maintenance",
    desc: "Mulch, edging and weed control for garden beds and borders, keeping the whole property looking finished, not just the grass.",
    img: "/images/fittings.jpg",
  },
  {
    title: "Recurring Service Plans",
    desc: "Set it and forget it — a standing schedule tailored to your yard's needs, billed simply, with the same reliable crew every time.",
    img: "/images/faucet.jpg",
  },
];

export const reasons = [
  {
    title: "Reliable, On-Schedule Service",
    desc: "We show up when we say we will — a consistent crew and schedule you can actually count on.",
  },
  {
    title: "Upfront Pricing on Every Job",
    desc: "You'll know the price before we start. No surprise charges once the work is done.",
  },
  {
    title: "Detail-Focused Every Visit",
    desc: "Clean edges, cleared walkways and no clippings left behind — every single time we're out.",
  },
  {
    title: "Hometown, Not a Franchise",
    desc: "A local Fayetteville crew that knows the area's grass, soil and seasons — straight answers, fair prices.",
  },
];

export const steps = [
  {
    title: "Reach Out",
    desc: "Call, text, or send a message with your address and what your lawn needs — even a photo helps.",
  },
  {
    title: "We Walk Your Property",
    desc: "We take a look at the yard's size and condition and quote it clear — no guessing over the phone.",
  },
  {
    title: "Upfront Price, No Surprises",
    desc: "One number before any work starts, whether it's a one-time cleanup or ongoing recurring service.",
  },
  {
    title: "We Get to Work",
    desc: "Mowing, edging, fertilization, or cleanup — done on schedule, with the details handled every time.",
  },
  {
    title: "A Lawn You're Proud Of",
    desc: "Consistent, reliable care that keeps your yard looking sharp all season — that's the whole point.",
  },
];

export const testimonials = [
  {
    name: "Fayetteville Homeowner (placeholder)",
    area: "Fayetteville, NC",
    text: "Switched to Gear Lawn Care after two other companies flaked on us. They show up on schedule every time and the edging is always crisp. (Placeholder review — real testimonials pending.)",
  },
  {
    name: "Hope Mills Homeowner (placeholder)",
    area: "Hope Mills, NC",
    text: "Our lawn hasn't looked this good in years. Fertilization program actually worked and the crew is easy to reach when we need to adjust anything. (Placeholder review — real testimonials pending.)",
  },
  {
    name: "Spring Lake Homeowner (placeholder)",
    area: "Spring Lake, NC",
    text: "Fair pricing, no surprise charges, and they clean up after every visit. Exactly what we wanted out of a recurring lawn service. (Placeholder review — real testimonials pending.)",
  },
];

export const areas = [
  "Fayetteville",
  "Hope Mills",
  "Spring Lake",
  "Eastover",
  "Hoke County",
  "Raeford",
  "Stedman",
  "Wade",
  "Godwin",
  "Linden",
  "Fort Liberty",
  "Vander",
];

export const faqs = [
  {
    q: "What areas do you serve?",
    a: "We serve Fayetteville, NC and the surrounding Cumberland County area, including Hope Mills, Spring Lake, Eastover and nearby communities. Reach out and we'll confirm we cover your address.",
  },
  {
    q: "Do you offer recurring service or just one-time jobs?",
    a: "Both. Most of our customers are on a weekly or bi-weekly recurring mowing schedule, but we also handle one-time cleanups, aeration and seasonal jobs.",
  },
  {
    q: "Do you give a price before starting the work?",
    a: "Always. We'll quote your property upfront before any recurring plan or one-time job begins — no surprise charges once the work is done.",
  },
  {
    q: "Do you handle fertilization and weed control?",
    a: "Yes — we run season-long fertilization programs built for the local soil and climate, aimed at a thicker, greener, more weed-resistant lawn.",
  },
  {
    q: "What's included in a seasonal cleanup?",
    a: "Leaf removal, clearing dead growth and debris, and getting garden beds and the yard looking sharp for the season ahead — spring and fall both available.",
  },
  {
    q: "Do you carry insurance?",
    a: "Yes, we're fully insured for residential lawn work across our service area.",
  },
  {
    q: "How do I get a quote?",
    a: "Call, text, or send the contact form on this site with your address and what you need. We'll follow up quickly to schedule a look at your property.",
  },
  {
    q: "Do you have a storefront I can visit?",
    a: "No — Gear Lawn Care is a mobile crew that comes to you. We don't have a walk-in location, but we're easy to reach by phone, text or the contact form.",
  },
];

export const gallery = [
  { img: "/images/repair-plumber.jpg", title: "Weekly mowing & edging" },
  { img: "/images/pipes.jpg", title: "Clean, even cuts" },
  { img: "/images/fixtures.jpg", title: "Landscape bed maintenance" },
  { img: "/images/tools.jpg", title: "Seasonal cleanup" },
  { img: "/images/fittings.jpg", title: "Hedge & trim work" },
  { img: "/images/faucet.jpg", title: "Detail-focused mowing" },
  { img: "/images/commercial.jpg", title: "Full-property lawn care" },
  { img: "/images/home.jpg", title: "Every yard, done right" },
];
