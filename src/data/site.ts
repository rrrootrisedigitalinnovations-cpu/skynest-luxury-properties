import prop1 from "@/assets/prop-1.jpg";
import prop2 from "@/assets/prop-2.jpg";
import prop3 from "@/assets/prop-3.jpg";
import prop4 from "@/assets/prop-4.jpg";
import prop5 from "@/assets/prop-5.jpg";
import prop6 from "@/assets/prop-6.jpg";
import agent1 from "@/assets/agent-1.jpg";
import agent2 from "@/assets/agent-2.jpg";
import agent3 from "@/assets/agent-3.jpg";

export const BRAND = {
  name: "SkyNest Luxury Properties",
  short: "SkyNest",
  tagline: "Where Luxury Finds Home.",
  cities: ["Dubai", "Chennai", "Coimbatore"],
  phone: "+971 4 000 8899",
  whatsapp: "971400088999",
  email: "private.office@skynest.com",
};

export type PropertyCategory = "villa" | "apartment" | "commercial";

export interface Property {
  slug: string;
  title: string;
  location: string;
  city: string;
  price: string;
  priceValue: number;
  beds: number;
  baths: number;
  area: string;
  category: PropertyCategory;
  image: string;
  gallery: string[];
  status: string;
  summary: string;
  description: string;
  amenities: string[];
  nearby: { name: string; distance: string }[];
}

export const properties: Property[] = [
  {
    slug: "villa-mareterra-palm-jumeirah",
    title: "Villa Mareterra",
    location: "Palm Jumeirah, Frond G",
    city: "Dubai",
    price: "AED 74,500,000",
    priceValue: 74500000,
    beds: 6,
    baths: 8,
    area: "12,400 sq.ft",
    category: "villa",
    image: prop1,
    gallery: [prop1, prop4, prop5],
    status: "Signature Collection",
    summary: "A beachfront sculpture in white stone with private sand frontage and horizon pool.",
    description:
      "Set on 120 feet of private beach, Villa Mareterra was conceived as a study in restraint — travertine, oak and glass arranged around a shaded central court. Living volumes open completely to the sea, while a subterranean level houses a wellness suite, cinema and eight-car gallery.",
    amenities: [
      "Private beach frontage",
      "Infinity horizon pool",
      "Wellness suite & hammam",
      "Private cinema",
      "Staff quarters",
      "Smart home by Crestron",
    ],
    nearby: [
      { name: "Nakheel Mall", distance: "6 min" },
      { name: "Atlantis The Royal", distance: "9 min" },
      { name: "DIFC", distance: "24 min" },
      { name: "DXB International", distance: "31 min" },
    ],
  },
  {
    slug: "sky-residence-downtown-dubai",
    title: "The Sky Residence",
    location: "Downtown, Boulevard Point",
    city: "Dubai",
    price: "AED 38,900,000",
    priceValue: 38900000,
    beds: 4,
    baths: 5,
    area: "6,180 sq.ft",
    category: "apartment",
    image: prop2,
    gallery: [prop2, prop4, prop6],
    status: "Penthouse",
    summary: "Full-floor penthouse framing the Burj Khalifa across a 60-foot glass wall.",
    description:
      "Occupying the crown of Boulevard Point, this full-floor residence is oriented entirely toward the fountain and the Burj. A private lift lobby opens to a gallery hall in book-matched marble, leading to reception rooms that dissolve into a wraparound terrace.",
    amenities: [
      "Private lift lobby",
      "Wraparound sky terrace",
      "Chef's kitchen by Boffi",
      "Temperature-controlled cellar",
      "Concierge & valet",
      "Residents' sky lounge",
    ],
    nearby: [
      { name: "Dubai Mall", distance: "4 min" },
      { name: "Opera District", distance: "5 min" },
      { name: "DIFC", distance: "11 min" },
      { name: "DXB International", distance: "17 min" },
    ],
  },
  {
    slug: "the-greens-manor-dubai-hills",
    title: "The Greens Manor",
    location: "Dubai Hills Estate",
    city: "Dubai",
    price: "AED 52,000,000",
    priceValue: 52000000,
    beds: 7,
    baths: 9,
    area: "15,700 sq.ft",
    category: "villa",
    image: prop3,
    gallery: [prop3, prop4, prop1],
    status: "Golf Frontage",
    summary: "A stone-and-glass manor on the 9th fairway with uninterrupted skyline views.",
    description:
      "Positioned on a rare double plot with direct fairway frontage, the manor pairs quarried limestone with structural glass. A 25-metre lap pool anchors the garden, and the upper terrace captures both the golf course and the distant Downtown skyline.",
    amenities: [
      "Direct golf frontage",
      "25m lap pool",
      "Landscaped 1.1-acre plot",
      "Guest annexe",
      "Home gym & spa",
      "Solar & smart climate",
    ],
    nearby: [
      { name: "Dubai Hills Golf Club", distance: "2 min" },
      { name: "Dubai Hills Mall", distance: "7 min" },
      { name: "GEMS Schools", distance: "9 min" },
      { name: "DXB International", distance: "26 min" },
    ],
  },
  {
    slug: "the-atrium-residence-chennai",
    title: "The Atrium Residence",
    location: "Boat Club Road, Chennai",
    city: "Chennai",
    price: "₹ 42,00,00,000",
    priceValue: 420000000,
    beds: 5,
    baths: 6,
    area: "9,250 sq.ft",
    category: "apartment",
    image: prop4,
    gallery: [prop4, prop6, prop2],
    status: "Private Collection",
    summary: "A double-height gallery apartment in Chennai's most protected address.",
    description:
      "Behind a canopy of rain trees, The Atrium Residence offers only four homes. Interiors are arranged around a double-height gallery in Italian marble, with a private garden terrace and separate service circulation throughout.",
    amenities: [
      "Double-height gallery",
      "Private garden terrace",
      "Four-car covered parking",
      "Service circulation",
      "Backup power & water",
      "24/7 manned security",
    ],
    nearby: [
      { name: "Madras Club", distance: "5 min" },
      { name: "Marina Beach", distance: "12 min" },
      { name: "Guindy Business Park", distance: "16 min" },
      { name: "MAA International", distance: "22 min" },
    ],
  },
  {
    slug: "harbour-house-marina",
    title: "Harbour House",
    location: "Dubai Marina, Berth 14",
    city: "Dubai",
    price: "AED 61,250,000",
    priceValue: 61250000,
    beds: 5,
    baths: 6,
    area: "10,900 sq.ft",
    category: "villa",
    image: prop5,
    gallery: [prop5, prop1, prop4],
    status: "Waterfront",
    summary: "Waterfront residence with a private 40-metre yacht berth at the door.",
    description:
      "Harbour House was designed for owners who arrive by water. Three cascading terraces step down to a private berth, while the interior palette of smoked oak and bronze keeps focus on the marina beyond.",
    amenities: [
      "Private 40m yacht berth",
      "Cascading terraces",
      "Bronze & smoked oak interiors",
      "Outdoor kitchen",
      "Crew quarters",
      "Direct promenade access",
    ],
    nearby: [
      { name: "Marina Yacht Club", distance: "1 min" },
      { name: "Bluewaters Island", distance: "8 min" },
      { name: "Palm Jumeirah", distance: "14 min" },
      { name: "DXB International", distance: "34 min" },
    ],
  },
  {
    slug: "meridian-tower-coimbatore",
    title: "Meridian Tower",
    location: "Avinashi Road, Coimbatore",
    city: "Coimbatore",
    price: "₹ 88,00,00,000",
    priceValue: 880000000,
    beds: 0,
    baths: 12,
    area: "64,000 sq.ft",
    category: "commercial",
    image: prop6,
    gallery: [prop6, prop2, prop4],
    status: "Grade A+ Commercial",
    summary: "A LEED Platinum office tower with a stone-clad triple-height lobby.",
    description:
      "Meridian Tower delivers institutional-grade floor plates behind a low-iron glass curtain wall. The triple-height lobby, executive club floor and structured parking make it the definitive corporate address in the region.",
    amenities: [
      "LEED Platinum certified",
      "Triple-height lobby",
      "Column-free floor plates",
      "Executive club floor",
      "EV-ready structured parking",
      "Full redundancy power",
    ],
    nearby: [
      { name: "Race Course", distance: "6 min" },
      { name: "Tidel Park", distance: "10 min" },
      { name: "Central Business District", distance: "8 min" },
      { name: "CJB International", distance: "13 min" },
    ],
  },
];

export const stats = [
  { value: 250, suffix: "+", label: "Luxury Properties" },
  { value: 18, suffix: "+", label: "Years Experience" },
  { value: 500, suffix: "+", label: "Happy Clients" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

export const communities = [
  { name: "Beach Villas", note: "Palm Jumeirah · Jumeirah Bay", image: prop1 },
  { name: "Skyline Apartments", note: "Downtown · Business Bay", image: prop2 },
  { name: "Golf Communities", note: "Dubai Hills · Emirates Hills", image: prop3 },
  { name: "Waterfront Residences", note: "Marina · Creek Harbour", image: prop5 },
  { name: "Smart Homes", note: "Tilal Al Ghaf · Chennai OMR", image: prop4 },
];

export const lifestyle = [
  {
    title: "Luxury Living",
    copy: "Curated service, private staff and members-only access as standard.",
  },
  {
    title: "Interior Design",
    copy: "In-house atelier working with Boffi, Minotti and Poliform.",
  },
  {
    title: "Architecture",
    copy: "Commissions with award-winning studios across the Gulf and India.",
  },
  { title: "Private Pools", copy: "Horizon, lap and vanishing-edge, engineered on site." },
  { title: "Smart Technology", copy: "Crestron and Lutron ecosystems, discreetly integrated." },
];

export const agents = [
  {
    slug: "layla-al-mansouri",
    name: "Layla Al Mansouri",
    role: "Head of Private Client, Dubai",
    image: agent1,
    experience: "14 years",
    languages: "Arabic · English · French",
    awards: "Emaar Broker of the Year 2024",
  },
  {
    slug: "arjun-raghavan",
    name: "Arjun Raghavan",
    role: "Director, South India",
    image: agent2,
    experience: "17 years",
    languages: "English · Tamil · Hindi",
    awards: "Top 1% Advisor, 2019–2025",
  },
  {
    slug: "meera-krishnan",
    name: "Meera Krishnan",
    role: "Senior Advisor, Residential",
    image: agent3,
    experience: "11 years",
    languages: "English · Tamil · Malayalam",
    awards: "Luxury Sales Excellence Award",
  },
];

export const testimonials = [
  {
    quote:
      "SkyNest handled a nine-figure acquisition with the discretion of a private bank. Not once did I have to chase them.",
    name: "H. Al Suwaidi",
    detail: "Principal, Family Office · Abu Dhabi",
  },
  {
    quote:
      "We bought from London, sight unseen. Their virtual tour and reporting were so precise the handover held no surprises.",
    name: "Charlotte Beaumont",
    detail: "International Buyer · United Kingdom",
  },
  {
    quote:
      "Eighteen months of patient advice before the right villa appeared. That restraint is why we now use them exclusively.",
    name: "Dr. S. Venkatesh",
    detail: "Collector & Investor · Chennai",
  },
  {
    quote:
      "The commercial team modelled three yield scenarios in a weekend. Institutional quality, boutique attention.",
    name: "Marcus Lindqvist",
    detail: "Managing Partner · Singapore",
  },
];

export const posts = [
  {
    slug: "dubai-prime-market-2026",
    category: "Market Trends",
    title: "The Quiet Repricing of Dubai's Prime Beachfront",
    excerpt:
      "Why frond-facing plots on the Palm are behaving less like property and more like scarce art.",
    date: "12 June 2026",
    read: "6 min",
    image: prop1,
  },
  {
    slug: "investment-guide-india-luxury",
    category: "Investment Guide",
    title: "A Buyer's Framework for South India's Luxury Tier",
    excerpt: "Yield, liquidity and succession — the three questions we ask before every purchase.",
    date: "28 May 2026",
    read: "9 min",
    image: prop3,
  },
  {
    slug: "quiet-luxury-interiors",
    category: "Interior Design",
    title: "Quiet Luxury: Material Choices That Age Well",
    excerpt: "Travertine, unlacquered brass and smoked oak — surfaces that improve with a decade.",
    date: "9 May 2026",
    read: "5 min",
    image: prop4,
  },
  {
    slug: "glass-architecture-gulf",
    category: "Architecture",
    title: "Glass in the Gulf: Engineering Light Without Heat",
    excerpt: "How low-iron units and deep shading make full-height glazing viable at 46°C.",
    date: "21 April 2026",
    read: "7 min",
    image: prop6,
  },
  {
    slug: "living-the-marina-year",
    category: "Luxury Living",
    title: "A Year on the Water: Life at Berth Level",
    excerpt: "Owners at Harbour House on tenders, sunsets and the logistics of a private berth.",
    date: "3 April 2026",
    read: "4 min",
    image: prop5,
  },
];
