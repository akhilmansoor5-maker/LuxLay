export const site = {
  name: "LUXLAY",
  email: "teamluxlay@gmail.com",
  instagram: "https://www.instagram.com/luxlay.in/",
  instagramHandle: "@luxlay.in",
  whatsapp: "918921581057",
};

export const contacts = [
  {
    name: "Dhanish",
    phone: "+91 89215 81057",
    tel: "+918921581057",
    whatsapp: "918921581057",
    note: "Call or WhatsApp. Site enquiries from this website open a chat with Dhanish.",
  },
  {
    name: "Shameem",
    phone: "+91 95396 11230",
    tel: "+919539611230",
    whatsapp: "919539611230",
    note: "Call or WhatsApp.",
  },
] as const;

export function whatsappHref(message: string, number = site.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/#who", label: "Who we are" },
  { href: "/#services", label: "What we do" },
  { href: "/#brands", label: "Brands" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

export const systems = [
  { href: "/adhesives", label: "Tile adhesives" },
  { href: "/waterproofing", label: "Waterproofing" },
  { href: "/epoxy", label: "Epoxy and grout" },
  { href: "/marble", label: "Marble and stone" },
] as const;

export const brandLinks = [
  { href: "/brands/livora", label: "Livora", role: "Our brand" },
  { href: "/brands/kerakoll", label: "Kerakoll", role: "Authorised distributor" },
  { href: "/brands/emwite", label: "Emwite", role: "Authorised distributor" },
  { href: "/brands/sika", label: "Sika", role: "Dealer" },
] as const;

export const warehouses = ["Manjeri", "Kottakkal", "Calicut"] as const;

export const districts = [
  "Malappuram",
  "Calicut",
  "Wayanad",
  "Kannur",
  "Palakkad",
  "Thrissur",
  "Ernakulam",
] as const;

export const marquee = [
  "Ceramic tiles",
  "Vitrified tiles",
  "Italian marble",
  "Large-format slabs",
  "Waterproofing",
  "Epoxy grout",
  "Swimming pools",
  "Facades",
] as const;

export const principles = [
  {
    title: "Guidance first",
    body: "We recommend by need, so the advice fits the project.",
  },
  {
    title: "The right system",
    body: "The correct adhesive, waterproofing and chemical for each tile, stone and area.",
  },
  {
    title: "Present on site",
    body: "Personal site visits, so questions are settled before they become problems.",
  },
  {
    title: "Built to last",
    body: "Systems chosen for long-term performance, from brands we trust.",
  },
] as const;

export const audience = [
  "Architects",
  "Engineers",
  "Contractors",
  "Builders",
  "Tile layers",
  "Site owners",
] as const;

export const services = [
  {
    num: "01",
    title: "Tile adhesives",
    href: "/adhesives",
    body: "Adhesives for every tile type and size, from Kerakoll, Emwite and Livora. For large slabs and large-format tiles we recommend C2 grade with S1 characteristic.",
  },
  {
    num: "02",
    title: "Waterproofing chemicals",
    href: "/waterproofing",
    body: "Systems for terraces, bathrooms, sunken slabs, tanks and basements, selected for the structure, the exposure and the budget.",
  },
  {
    num: "03",
    title: "Construction chemicals",
    href: "/adhesives#chemicals",
    body: "Complementary construction chemicals from our partner brands, supplied with the adhesives and waterproofing so one supplier serves the whole site.",
  },
  {
    num: "04",
    title: "Waterproofing services",
    href: "/waterproofing#services",
    body: "Product selection, site inspection and application by expert applicators we work with, for terraces, bathrooms, sunken slabs, tanks, basements and more.",
  },
] as const;

export const grades = [
  {
    label: "Cementitious, standard",
    items: ["C1", "C1T", "C1TE"],
  },
  {
    label: "Cementitious, improved",
    items: ["C2", "C2T", "C2TE", "C2TES1", "C2TES2"],
  },
  {
    label: "Reactive",
    items: ["R2", "R2T"],
  },
  {
    label: "Classified by type",
    items: ["Type 1", "Type 2", "Type 3", "Type 4", "Type 5"],
  },
] as const;

export const flexibleGrades = new Set(["C2TES1", "C2TES2"]);

export const gradeKey =
  "C cementitious · R reactive · 1 standard · 2 improved · T reduced slip · E extended open time · S1 flexible · S2 highly flexible.";

export const coverage = [
  { label: "Materials", value: "Ceramic tiles, vitrified tiles, natural stone and marble, engineered tiles and stone" },
  { label: "Areas", value: "Interior, exterior, dry areas, wet areas" },
  { label: "Surfaces", value: "Metal, glass, wood, dry boards and more" },
  { label: "Demanding conditions", value: "Facades, swimming pools, vibrating areas and more" },
  { label: "Sizes", value: "Small, medium and large tiles and slabs" },
] as const;

export const chooseFactors = ["Tile type", "Tile size", "Wet or dry area", "Budget"] as const;

export type ProjectCategory =
  | "Residences"
  | "Apartments"
  | "Commercial"
  | "Hospitality"
  | "Institutions"
  | "Specialist";

export type Project = {
  title: string;
  place: string;
  system: string;
  size: string;
  category: ProjectCategory;
};

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "Residences",
  "Apartments",
  "Commercial",
  "Hospitality",
  "Institutions",
  "Specialist",
];

export const projects: Project[] = [
  {
    title: "Premium homes",
    place: "Across Kerala",
    system: "Homes supplied from 1,000+ sq ft, including many premium homes of 3,000 sq ft and above",
    size: "Up to 25,000+ sq ft",
    category: "Residences",
  },
  {
    title: "Apartment flooring",
    place: "Kerala",
    system: "Tile adhesives for apartment projects",
    size: "20,000+ and 30,000+ sq ft",
    category: "Apartments",
  },
  {
    title: "Luxury apartment",
    place: "Kochi",
    system: "Italian marble flooring",
    size: "Luxury residence",
    category: "Apartments",
  },
  {
    title: "Large apartment",
    place: "Manjeri",
    system: "PU adhesive",
    size: "1 lakh+ sq ft",
    category: "Apartments",
  },
  {
    title: "Wedding centre",
    place: "Kerala",
    system: "Tile adhesive for 8 ft × 4 ft tiles, and tile epoxy",
    size: "50,000+ sq ft",
    category: "Commercial",
  },
  {
    title: "Commercial building",
    place: "Manjeri",
    system: "Tile adhesive",
    size: "30,000+ sq ft",
    category: "Commercial",
  },
  {
    title: "Four-star hotel",
    place: "Near Calicut Airport",
    system: "Italian marble flooring",
    size: "30,000+ sq ft",
    category: "Hospitality",
  },
  {
    title: "Cinema",
    place: "Manjeri",
    system: "Materials supplied for the project",
    size: "20,000+ sq ft",
    category: "Hospitality",
  },
  {
    title: "School stadium",
    place: "Kerala",
    system: "Materials supplied for the project",
    size: "30,000+ sq ft",
    category: "Institutions",
  },
  {
    title: "Institute",
    place: "Malappuram",
    system: "Materials supplied for the project",
    size: "40,000+ sq ft",
    category: "Institutions",
  },
  {
    title: "Institute work",
    place: "Kerala",
    system: "An auditorium, four institute renovations, and further institutes and schools",
    size: "Multiple sites",
    category: "Institutions",
  },
  {
    title: "Luxury restaurant",
    place: "Calicut",
    system: "8 ft × 4 ft tiles",
    size: "Nearly 10,000 sq ft",
    category: "Specialist",
  },
  {
    title: "Hospitals",
    place: "Kottakkal and Pandikkad",
    system: "Epoxy grout",
    size: "Healthcare",
    category: "Specialist",
  },
];

export const method = [
  {
    title: "Understand",
    body: "Tile type and size, wet or dry areas, and the budget.",
  },
  {
    title: "Recommend",
    body: "The right brand and grade for each area, explained in plain terms.",
  },
  {
    title: "Deliver",
    body: "Ready stock in Manjeri, Kottakkal and Calicut, delivered to the site.",
  },
  {
    title: "Support",
    body: "Personal site visits and expert waterproofing application.",
  },
] as const;

export const waterproofAreas = [
  {
    title: "Terrace and roof",
    body: "Cementitious and liquid-applied systems, crack treatment and detailing, and a protective finish.",
  },
  {
    title: "Bathrooms and wet areas",
    body: "Bathrooms, toilets, showers, balconies and utility spaces. Waterproofing beneath tiles, with pipe and corner detailing.",
  },
  {
    title: "Water tanks",
    body: "Cement-based systems suitable for tanks, with surface preparation and detailing chosen for water contact.",
  },
  {
    title: "Basements and foundations",
    body: "Basement and retaining walls, foundation areas, ground moisture, and water-ingress treatment by site condition.",
  },
  {
    title: "Cracks and leakage",
    body: "Leakage diagnosis, non-structural cracks, joint and corner treatment, and repair systems matched to the crack.",
  },
] as const;

export const waterproofSteps = [
  {
    title: "Site assessment",
    body: "Understand the source of leakage, the substrate and the site requirements.",
  },
  {
    title: "Solution selection",
    body: "Select the system that suits the application and the site condition.",
  },
  {
    title: "Application guidance",
    body: "Advise on preparation, sequence, detailing and installation.",
  },
  {
    title: "Protection and performance",
    body: "System compatibility, workmanship and long-term performance.",
  },
] as const;

export const epoxyFeatures = [
  "Excellent stain resistance",
  "Low water absorption",
  "Durable, long-lasting joints",
  "Easier cleaning and better hygiene",
  "Resistance to selected chemicals",
  "Premium colour and finish",
] as const;

export const epoxyUses = [
  "Bathrooms",
  "Kitchens",
  "Swimming pools",
  "Premium residences",
  "Commercial spaces",
  "Selected industrial environments",
] as const;

export const kerakollProducts = [
  {
    name: "H40 Gel",
    kind: "Gel adhesive",
    grade: "Multipurpose",
    pack: "20 kg · white and grey",
    image: "/products/h40.jpg",
    alt: "Two bags of Kerakoll H40 Gel adhesive, one white and one grey",
    summary:
      "Structural, flexible, thixotropic gel adhesive for ceramic, porcelain and natural stone of all types and formats. Used on facades, in swimming pools and in heavy foot traffic.",
  },
  {
    name: "Bioflex",
    kind: "Flexible mineral adhesive",
    grade: "C2TE",
    pack: "Floors and walls",
    image: "/products/bioflex.jpg",
    alt: "Bag of Kerakoll Bioflex flexible mineral adhesive",
    summary:
      "Polymer-modified adhesive for vitrified tiles and natural stone. Indoor and outdoor, glass mosaic and wet areas, with a bed up to 15 mm.",
  },
  {
    name: "Biofix",
    kind: "Mineral adhesive",
    grade: "C2TE",
    pack: "Floors and walls",
    image: "/products/biofix.jpg",
    alt: "Bag of Kerakoll Biofix mineral adhesive",
    summary:
      "For ceramic, vitrified tiles and stone on floors and walls. Very low VOC, suited to wet areas, with a bed up to 15 mm.",
  },
  {
    name: "Biotile",
    kind: "Tile adhesive",
    grade: "C1T",
    pack: "30 kg",
    image: "/products/biotile.jpg",
    alt: "Bag of Kerakoll Biotile adhesive",
    summary:
      "For fixing tiles indoors and outdoors, on floors and walls. Prolonged workability, non-sag, with a bed up to 10 mm.",
  },
  {
    name: "Superflex",
    kind: "Elastic organic mineral adhesive",
    grade: "R2T",
    pack: "4 kg",
    image: "/products/superflex.jpg",
    alt: "Tub of Kerakoll Superflex elastic adhesive",
    summary:
      "High-performance fixing with no vertical slip on deformable surfaces. For porcelain, ceramic tiles and natural stone.",
  },
  {
    name: "Biocem",
    kind: "Screed binder",
    grade: "Mineral binder",
    pack: "Wet-on-wet screeds",
    image: "/products/biocem.jpg",
    alt: "Bag of Kerakoll Biocem mineral binder",
    summary:
      "Mineral binder for screeds used to fix porcelain tiles and natural stone with the wet-on-wet technique. Prolonged workability and rapid drying.",
  },
  {
    name: "Fugalite Color",
    kind: "Epoxy grout",
    grade: "RG · R2",
    pack: "4 kg",
    image: "/products/fugalite.jpg",
    alt: "Two tubs of Kerakoll Fugalite Color epoxy grout",
    summary:
      "Waterproof decorative resin for grouting and bonding ceramic tiles, mosaics and natural stone. Stain-resistant, including in swimming pools.",
  },
  {
    name: "Fuga-Shock",
    kind: "Epoxy cleaner",
    grade: "Ready to use",
    pack: "1 L",
    image: "/products/fuga-shock.jpg",
    alt: "Bottle of Kerakoll Fuga-Shock epoxy residue cleaner",
    summary: "Ready-to-use cleaner for residues and streaks of epoxy resin after grouting.",
  },
] as const;

export const livoraGrades = [
  {
    name: "LIVO-FIX",
    grade: "Type 2T · C2TE",
    body: "Polymer-modified cementitious adhesive for high bond strength and extended open time.",
  },
  {
    name: "LIVO-SET",
    grade: "Type 2T · C2T",
    body: "Improved cementitious adhesive with reduced slip, for dependable floor and wall fixing.",
  },
  {
    name: "LIVO-FLEX",
    grade: "Type 3T · C2TE S1",
    body: "Deformable grade for large-format porcelain and substrates that move.",
  },
] as const;

export const livoraLines = [
  {
    title: "Waterproofing",
    body: "Systems specified with the adhesive, so the wet area and the tile bed come from one technical source.",
  },
  {
    title: "Tile epoxy",
    body: "Joint finishing where stain resistance, hygiene and a precise colour matter.",
  },
  {
    title: "Stone and marble",
    body: "Bonding and protection chosen for delicate natural stone, including imported marble.",
  },
] as const;
