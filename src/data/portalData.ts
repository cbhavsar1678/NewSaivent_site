import type {
  BlogPost,
  BuyProperty,
  FaqItem,
  GalleryItem,
  LocalityClusterSummary,
  LocalityInfo,
  PortfolioProject,
  PropertyDossier,
  RentalProperty,
  TestimonialItem,
} from '../types';

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/Saiven_Logo_64c287bc.png',
  heroSkyline: '/src/assets/images/hero_gift_city_skyline_1796652181719.jpg',
  skyResidences: '/src/assets/images/luxury_sky_residences_1796652183433.jpg',
  palmVillas: '/src/assets/images/aura_palm_villas_1796652184389.jpg',
  commercialTower: '/src/assets/images/gift_city_commercial_tower_1796652184467.jpg',
  penthouseInterior: '/src/assets/images/executive_penthouse_interior_1796652192531.jpg',
  plottedEstate: '/src/assets/images/emerald_meadows_plotted_1796652185970.jpg',
};

export const COMPANY_INFO = {
  name: 'Saiven Realty',
  founded: '2012',
  address: '308-311, Siddhraj Z Square, Kudasan, Gandhinagar - 382419, Gujarat, India',
  phoneDisplay: '+91 99040 33396',
  phoneHref: 'tel:+919904033396',
  whatsappNumber: '919904033396',
  email: 'saivenrealty@gmail.com',
  hours: 'Mon – Sat, 10:00 AM – 7:00 PM',
  sundayHours: 'By Prior Appointment Only',
  website: 'https://www.saivenrealty.in/',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export const TRACK_RECORD_STATS = [
  { value: '2012', label: 'Established In Gandhinagar' },
  { value: '250+', label: 'Curated Portfolio Listings' },
  { value: '18', label: 'Completed Project Landmarks' },
  { value: '100%', label: 'RERA & Title Diligence Focus' },
];

export const LOCALITY_CLUSTERS: LocalityClusterSummary[] = [
  {
    id: 'core',
    title: 'Kudasan, Randesan & Sargasan',
    description:
      'Established residential neighborhoods offering everyday retail, schools, and practical road connectivity toward central Gandhinagar and the Ahmedabad–Gandhinagar corridor. Well suited to families seeking active social infrastructure.',
  },
  {
    id: 'gift',
    title: 'GIFT City, Raysan & Koba',
    description:
      'Growth and commercial-linked corridors shaped by GIFT City business activity, highway access, and newer residential/commercial developments. Buyers and tenants should verify zone rules, commute times, and project delivery timelines carefully.',
  },
  {
    id: 'corridor',
    title: 'PDPU, GNLU, Vavol, Pethapur & Randheja',
    description:
      'Institutional, northern, and corridor pockets with varying mixes of apartments, plots, and semi-urban or developing surroundings. Check road widths, town-planning status, and daily travel times before committing.',
  },
];

export const MICRO_MARKETS: LocalityInfo[] = [
  {
    name: 'Kudasan',
    cluster: 'core',
    clusterLabel: 'Kudasan · Randesan · Sargasan',
    note: 'Established family residential hub near Siddhraj Z Square.',
  },
  {
    name: 'Randesan',
    cluster: 'core',
    clusterLabel: 'Kudasan · Randesan · Sargasan',
    note: 'Residential apartments and corridor connectivity.',
  },
  {
    name: 'Sargasan',
    cluster: 'core',
    clusterLabel: 'Kudasan · Randesan · Sargasan',
    note: 'Developed housing pocket with highway access.',
  },
  {
    name: 'GIFT City',
    cluster: 'gift',
    clusterLabel: 'GIFT City · Raysan · Koba',
    note: 'Financial & commercial hub with evolving residences.',
  },
  {
    name: 'Raysan',
    cluster: 'gift',
    clusterLabel: 'GIFT City · Raysan · Koba',
    note: 'Growing residential pocket near GIFT & road links.',
  },
  {
    name: 'Koba',
    cluster: 'gift',
    clusterLabel: 'GIFT City · Raysan · Koba',
    note: 'Corridor area linking Gandhinagar and Ahmedabad routes.',
  },
  {
    name: 'PDPU',
    cluster: 'corridor',
    clusterLabel: 'PDPU · GNLU · Vavol · Pethapur · Randheja',
    note: 'Institutional surroundings with housing & rental demand.',
  },
  {
    name: 'GNLU',
    cluster: 'corridor',
    clusterLabel: 'PDPU · GNLU · Vavol · Pethapur · Randheja',
    note: 'Academic & residential pocket on the eastern side.',
  },
  {
    name: 'Vavol',
    cluster: 'corridor',
    clusterLabel: 'PDPU · GNLU · Vavol · Pethapur · Randheja',
    note: 'Northern access corridor with mixed housing options.',
  },
  {
    name: 'Pethapur',
    cluster: 'corridor',
    clusterLabel: 'PDPU · GNLU · Vavol · Pethapur · Randheja',
    note: 'Northern Gandhinagar pocket; verify local approvals.',
  },
  {
    name: 'Randheja',
    cluster: 'corridor',
    clusterLabel: 'PDPU · GNLU · Vavol · Pethapur · Randheja',
    note: 'Outer corridor pocket; check connectivity & land status.',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-horizon-sky',
    title: 'The Horizon Sky Residences',
    location: 'GIFT City Road · Raysan',
    microMarket: 'Raysan',
    category: 'Luxury Residences',
    status: 'Under Construction',
    approval: 'GujRERA Registered',
    description:
      'Ultra-luxury 4 BHK apartments with continuous wraparound decks, VRV climate control, high-speed automated elevators, and direct GIFT City corridor transit.',
    specs: [
      { label: 'Carpet', value: '2,450 sq.ft' },
      { label: 'Config', value: '4 BHK + Servant' },
      { label: 'Possession', value: 'Q4 2027' },
      { label: 'Floors', value: 'G + 22' },
    ],
    price: '₹2.45 Cr onwards',
    ctaLabel: 'View Dossier',
    image: BRAND_ASSETS.skyResidences,
    gallery: [
      BRAND_ASSETS.skyResidences,
      BRAND_ASSETS.penthouseInterior,
      BRAND_ASSETS.heroSkyline,
    ],
  },
  {
    id: 'proj-siddhraj-haven',
    title: 'Siddhraj Haven Estates',
    location: 'Kudasan · Gandhinagar',
    microMarket: 'Kudasan',
    category: 'Luxury Residences',
    status: 'Ready to Move',
    approval: 'BU Permission Received',
    description:
      'Completed premium 3 and 4 BHK residential enclave in prime Kudasan with landscaped podium gardens, indoor sports facilities, and double-height entrance lobbies.',
    specs: [
      { label: 'Carpet', value: '1,480 – 1,920 sq.ft' },
      { label: 'Status', value: 'Ready Occupancy' },
      { label: 'Parking', value: '2 Basement' },
      { label: 'Units', value: 'Exclusive 72' },
    ],
    price: '₹1.15 Cr onwards',
    ctaLabel: 'View Dossier',
    image: BRAND_ASSETS.penthouseInterior,
    gallery: [
      BRAND_ASSETS.penthouseInterior,
      BRAND_ASSETS.skyResidences,
      BRAND_ASSETS.heroSkyline,
    ],
  },
  {
    id: 'proj-capital-one',
    title: 'Capital One Financial Towers',
    location: 'GIFT City IFSC Zone',
    microMarket: 'GIFT City',
    category: 'GIFT City Commercial',
    status: 'Commercial Landmark',
    approval: 'SEZ & DTA Options',
    description:
      'Next-generation corporate headquarters tower with central district cooling, dual-source redundant power, and LEED Platinum sustainability benchmark.',
    specs: [
      { label: 'Floor Plates', value: '8,000 – 25,000 sq.ft' },
      { label: 'Zoning', value: 'IFSC / SEZ / DTA' },
      { label: 'Handover', value: 'Phased 2026–27' },
      { label: 'Efficiency', value: '78% Floor Usability' },
    ],
    price: 'Price on Application',
    ctaLabel: 'Inquire Space',
    image: BRAND_ASSETS.commercialTower,
    gallery: [
      BRAND_ASSETS.commercialTower,
      BRAND_ASSETS.heroSkyline,
      BRAND_ASSETS.penthouseInterior,
    ],
  },
  {
    id: 'proj-aura-palm',
    title: 'Aura Palm Luxury Villas',
    location: 'Randesan · Riverfront Belt',
    microMarket: 'Randesan',
    category: 'Villas & Penthouses',
    status: 'Exclusive Gated Enclave',
    approval: 'NA Approved',
    description:
      'Bespoke 4 and 5 BHK private villas with landscaped personal courtyards, private elevators, double-height living spaces, and 24/7 biometric perimeter security.',
    specs: [
      { label: 'Plot Size', value: '350 – 600 sq.yds' },
      { label: 'Built Area', value: '4,200 sq.ft' },
      { label: 'Possession', value: 'Ready & Ongoing' },
      { label: 'Density', value: '36 Villas Only' },
    ],
    price: '₹3.85 Cr onwards',
    ctaLabel: 'View Dossier',
    image: BRAND_ASSETS.palmVillas,
    gallery: [
      BRAND_ASSETS.palmVillas,
      BRAND_ASSETS.penthouseInterior,
      BRAND_ASSETS.plottedEstate,
    ],
  },
  {
    id: 'proj-emerald-meadows',
    title: 'Emerald Meadows Plotted Enclave',
    location: 'Koba Highway Corridor',
    microMarket: 'Koba',
    category: 'Residential NA Plots',
    status: 'Residential Land',
    approval: 'TP Sanctioned',
    description:
      'Clear-title residential Non-Agricultural (NA) plots with wide internal paved roads, underground cabling, stormwater drainage, and clubhouse amenities.',
    specs: [
      { label: 'Plot Dimensions', value: '250 – 500 sq.yds' },
      { label: 'Approval', value: 'Final TP Scheme' },
      { label: 'Title', value: 'Freehold Clear' },
      { label: 'Immediate', value: 'Construction Ready' },
    ],
    price: '₹65,000 / sq.yd',
    ctaLabel: 'View Layout',
    image: BRAND_ASSETS.plottedEstate,
    gallery: [
      BRAND_ASSETS.plottedEstate,
      BRAND_ASSETS.palmVillas,
      BRAND_ASSETS.heroSkyline,
    ],
  },
  {
    id: 'proj-urban-crest',
    title: 'The Urban Crest Residences',
    location: 'Sargasan · Gandhinagar',
    microMarket: 'Sargasan',
    category: 'Luxury Residences',
    status: 'Modern High-Rise',
    approval: 'Under Construction',
    description:
      'Thoughtfully planned 3 BHK family residences offering maximum natural ventilation, Vastu-compliant layouts, and seamless road connectivity to SG Highway.',
    specs: [
      { label: 'Carpet', value: '1,320 sq.ft' },
      { label: 'Config', value: '3 BHK + Balcony' },
      { label: 'Possession', value: 'Mid 2027' },
      { label: 'Tower', value: '14 Storeys' },
    ],
    price: '₹88 Lakh onwards',
    ctaLabel: 'View Dossier',
    image: BRAND_ASSETS.heroSkyline,
    gallery: [
      BRAND_ASSETS.heroSkyline,
      BRAND_ASSETS.skyResidences,
      BRAND_ASSETS.penthouseInterior,
    ],
  },
];

export const BUY_PROPERTIES: BuyProperty[] = [
  {
    id: 'prop-kudasan-3bhk',
    title: 'Sample 3 BHK Apartment in Kudasan',
    type: '3 & 4 BHK Flats',
    market: 'Kudasan',
    stage: 'Ready-to-Move',
    areaNote: 'RERA Carpet Area: ~1,180–1,350 sq. ft.',
    priceNote: 'Indicative Price: Confirm live quote',
    reraNote: 'RERA / BU Status: Check official records',
    summary:
      'Family apartment profile near Siddhraj Z Square and daily retail in Kudasan. Confirm floor availability, parking, and BU status.',
    image: BRAND_ASSETS.penthouseInterior,
  },
  {
    id: 'prop-randesan-4bhk',
    title: 'Sample 4 BHK Residence in Randesan',
    type: '3 & 4 BHK Flats',
    market: 'Randesan',
    stage: 'Under-Construction / Ready',
    areaNote: 'RERA Carpet Area: ~1,750–2,100 sq. ft.',
    priceNote: 'Indicative Price: Confirm live quote',
    reraNote: 'RERA Status: Verify on GujRERA',
    summary:
      'Spacious multi-bedroom apartment option along the Randesan corridor with access to Gandhinagar and highway routes.',
    image: BRAND_ASSETS.skyResidences,
  },
  {
    id: 'prop-sargasan-3bhk',
    title: 'Sample 3 BHK Flat Near Sargasan',
    type: '3 & 4 BHK Flats',
    market: 'Sargasan',
    stage: 'Ready-to-Move',
    areaNote: 'RERA Carpet Area: ~1,220–1,420 sq. ft.',
    priceNote: 'Indicative Price: Confirm live quote',
    reraNote: 'RERA / BU Status: Verify on site/portal',
    summary:
      'Residential apartment profile in Sargasan suited to families looking for established neighborhood roads and connectivity.',
    image: BRAND_ASSETS.heroSkyline,
  },
  {
    id: 'prop-raysan-villa',
    title: 'Sample Villa / Penthouse Profile in Raysan',
    type: 'Villas & Penthouses',
    market: 'Raysan',
    stage: 'Select Availability',
    areaNote: 'Plot / Carpet Area: Confirm specs',
    priceNote: 'Indicative Price: Confirm live quote',
    reraNote: 'Approvals: Verify RERA & NA/BU',
    summary:
      'Larger-format residence option in Raysan; verify private open-space rights, society bylaws, and commute times.',
    image: BRAND_ASSETS.palmVillas,
  },
  {
    id: 'prop-gift-city-corridor',
    title: 'Sample GIFT City & Corridor Residence',
    type: 'GIFT City & Corridor',
    market: 'GIFT City',
    stage: 'Phase-Dependent',
    areaNote: 'Carpet Area: Verify unit schedule',
    priceNote: 'Indicative Price: Confirm live quote',
    reraNote: 'Zone & RERA: Verify applicable rules',
    summary:
      'Residential/mixed-corridor option linked to GIFT City proximity. Verify zone classification, completion stage, and terms.',
    image: BRAND_ASSETS.commercialTower,
  },
  {
    id: 'prop-koba-plot',
    title: 'Sample Residential Plot in Koba',
    type: 'Residential Plots',
    market: 'Koba',
    stage: 'NA / TP Check Required',
    areaNote: 'Plot Size: Confirm demarcation',
    priceNote: 'Indicative Price: Confirm live quote',
    reraNote: 'Title / NA / TP: Advocate check',
    summary:
      'Land parcel profile in Koba along the Gandhinagar–Ahmedabad link. Verify NA order, TP scheme status, and clear title chain.',
    image: BRAND_ASSETS.plottedEstate,
  },
  {
    id: 'prop-pdpu-raysan',
    title: 'Sample Apartment Near PDPU Corridor',
    type: '3 & 4 BHK Flats',
    market: 'PDPU',
    stage: 'Ready / Ongoing',
    areaNote: 'RERA Carpet Area: Confirm layout',
    priceNote: 'Indicative Price: Confirm live quote',
    reraNote: 'RERA Status: Verify on GujRERA',
    summary:
      'Residential apartment option near the PDPU corridor; evaluate commute routes, surrounding growth, and society norms.',
    image: BRAND_ASSETS.skyResidences,
  },
  {
    id: 'prop-gnlu-koba',
    title: 'Sample Villa / Plot Option Near GNLU',
    type: 'Villas & Penthouses',
    market: 'GNLU',
    stage: 'Confirm Availability',
    areaNote: 'Area: Confirm plot & carpet specs',
    priceNote: 'Indicative Price: Confirm live quote',
    reraNote: 'Approvals: Verify title & NA/BU',
    summary:
      'Low-density housing profile near the GNLU side of Gandhinagar; verify road width, utilities, and approvals.',
    image: BRAND_ASSETS.palmVillas,
  },
  {
    id: 'prop-vavol-pethapur-randheja',
    title: 'Sample Corridor Plot in Vavol / Pethapur / Randheja',
    type: 'Residential Plots',
    market: 'Vavol',
    stage: 'Verify Local Zoning',
    areaNote: 'Plot / Corridor Specs: Confirm',
    priceNote: 'Indicative Price: Confirm live quote',
    reraNote: 'Title / NA / TP: Advocate check',
    summary:
      'Corridor land profile covering Vavol, Pethapur, and Randheja pockets; verify town planning, NA status, and access roads.',
    image: BRAND_ASSETS.plottedEstate,
  },
  {
    id: 'prop-pethapur-sample',
    title: 'Sample Residential Option in Pethapur',
    type: 'Residential Plots',
    market: 'Pethapur',
    stage: 'Verify Local Approvals',
    areaNote: 'Area: Confirm parcel/unit specs',
    priceNote: 'Indicative Price: Confirm live quote',
    reraNote: 'Records: Verify title, NA & TP',
    summary:
      'Northern Gandhinagar pocket profile; verify civic connectivity, land records, and local approvals before proceeding.',
    image: BRAND_ASSETS.plottedEstate,
  },
  {
    id: 'prop-randheja-sample',
    title: 'Sample Corridor Property in Randheja',
    type: 'GIFT City & Corridor',
    market: 'Randheja',
    stage: 'Confirm Availability',
    areaNote: 'Area: Confirm carpet/plot area',
    priceNote: 'Indicative Price: Confirm live quote',
    reraNote: 'Records: Verify title & approvals',
    summary:
      'Corridor property profile in Randheja; check road connectivity, surrounding development, and documentation.',
    image: BRAND_ASSETS.heroSkyline,
  },
];

export const RENTAL_PROPERTIES: RentalProperty[] = [
  {
    id: 'rent-gift-suite',
    title: 'Furnished Corporate Suite near GIFT City',
    locationLabel: 'GIFT City Corridor · Gandhinagar',
    localityKey: 'gift-city',
    formatKey: '3bhk',
    tagType: 'Executive 3 BHK',
    status: 'Available Now',
    furnishingKey: 'fully',
    furnishingLabel: 'Fully Furnished',
    monthlyRent: 42000,
    priceFormatted: '₹42,000',
    budgetKey: '35-60k',
    categoryTag: 'GIFT City Corporate Suites',
    description:
      'Turnkey 3 BHK residence with premium modular kitchen, split ACs, dedicated basement parking, and clubhouse access for corporate executives.',
    specs: [
      { label: 'Carpet', value: '1,350 sq.ft' },
      { label: 'Furnishing', value: 'Fully' },
      { label: 'Floor', value: '11th' },
    ],
    image: BRAND_ASSETS.penthouseInterior,
  },
  {
    id: 'rent-kudasan-3bhk',
    title: 'Premium Residential Apartment in Kudasan',
    locationLabel: 'Kudasan · Gandhinagar',
    localityKey: 'kudasan',
    formatKey: '3bhk',
    tagType: 'Family 3 BHK',
    status: 'Available',
    furnishingKey: 'semi',
    furnishingLabel: 'Semi-Furnished',
    monthlyRent: 28000,
    priceFormatted: '₹28,000',
    budgetKey: '20-35k',
    categoryTag: 'Kudasan Family Homes',
    description:
      'Well-ventilated semi-furnished flat in a peaceful gated community with 24/7 security, landscaped gardens, and immediate access to schools and supermarkets.',
    specs: [
      { label: 'Carpet', value: '1,220 sq.ft' },
      { label: 'Furnishing', value: 'Semi' },
      { label: 'Floor', value: '6th' },
    ],
    image: BRAND_ASSETS.skyResidences,
  },
  {
    id: 'rent-gift-office',
    title: 'Grade-A Office Space in GIFT City',
    locationLabel: 'GIFT City Zone · Gandhinagar',
    localityKey: 'gift-city',
    formatKey: 'commercial',
    tagType: 'Commercial Office',
    status: 'Immediate Lease',
    furnishingKey: 'fully',
    furnishingLabel: 'Fitted / Warm-Shell',
    monthlyRent: 145000,
    priceFormatted: '₹1,45,000',
    budgetKey: '60k+',
    categoryTag: 'Commercial Office Spaces',
    description:
      'Warm-shell and fully-fitted office options suitable for fintech, IT/ITeS, and consulting firms with central district cooling and high-speed transit links.',
    specs: [
      { label: 'Area', value: '2,400 sq.ft' },
      { label: 'Power', value: '100% DG' },
      { label: 'Parking', value: '4 Reserved' },
    ],
    image: BRAND_ASSETS.commercialTower,
  },
  {
    id: 'rent-randesan-penthouse',
    title: 'Penthouse with Private Terrace in Randesan',
    locationLabel: 'Randesan · Gandhinagar',
    localityKey: 'randesan',
    formatKey: '4bhk',
    tagType: 'Luxury 4 BHK',
    status: 'Available',
    furnishingKey: 'fully',
    furnishingLabel: 'Fully Furnished',
    monthlyRent: 65000,
    priceFormatted: '₹65,000',
    budgetKey: '60k+',
    categoryTag: 'Furnished Executive Apartments',
    description:
      'Panoramic river and corridor views, designer woodwork, servant quarters, and multi-car parking in a top-tier gated residential tower.',
    specs: [
      { label: 'Carpet', value: '2,350 sq.ft' },
      { label: 'Furnishing', value: 'Fully' },
      { label: 'Floor', value: 'Top' },
    ],
    image: BRAND_ASSETS.palmVillas,
  },
  {
    id: 'rent-pdpu-2bhk',
    title: 'Modern 2 BHK Apartment for Faculty / Professionals',
    locationLabel: 'PDPU Road · Raysan',
    localityKey: 'pdpu',
    formatKey: '2bhk',
    tagType: 'Compact 2 BHK',
    status: 'Available',
    furnishingKey: 'semi',
    furnishingLabel: 'Semi-Furnished',
    monthlyRent: 21000,
    priceFormatted: '₹21,000',
    budgetKey: '20-35k',
    categoryTag: 'Randesan 3 BHK',
    description:
      'Conveniently located near institutional hubs with modular kitchen, piped gas connection, elevator backup, and peaceful neighborhood ambiance.',
    specs: [
      { label: 'Carpet', value: '880 sq.ft' },
      { label: 'Furnishing', value: 'Semi' },
      { label: 'Floor', value: '4th' },
    ],
    image: BRAND_ASSETS.heroSkyline,
  },
  {
    id: 'rent-sargasan-3bhk',
    title: 'Spacious 3 BHK Home near SG Highway',
    locationLabel: 'Sargasan · Gandhinagar',
    localityKey: 'sargasan',
    formatKey: '3bhk',
    tagType: '3 BHK Flat',
    status: 'Available',
    furnishingKey: 'semi',
    furnishingLabel: 'Semi-Furnished',
    monthlyRent: 26000,
    priceFormatted: '₹26,000',
    budgetKey: '20-35k',
    categoryTag: 'Kudasan Family Homes',
    description:
      'Excellent connectivity to both Ahmedabad and Gandhinagar Sachivalaya with modern society amenities, gym, and children’s play area.',
    specs: [
      { label: 'Carpet', value: '1,180 sq.ft' },
      { label: 'Furnishing', value: 'Semi' },
      { label: 'Floor', value: '8th' },
    ],
    image: BRAND_ASSETS.plottedEstate,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-skyline',
    title: 'GIFT City & Gandhinagar Twilight Panorama',
    location: 'GIFT City Corridor · Gujarat',
    category: 'Commercial',
    caption:
      'Elevated dusk perspective of Gandhinagar’s international financial district and adjacent high-rise luxury residential enclaves.',
    specs: 'IFSC Zone · Central District Cooling · Direct Expressway',
    image: BRAND_ASSETS.heroSkyline,
  },
  {
    id: 'gal-horizon',
    title: 'The Horizon Sky Residences Facade',
    location: 'GIFT City Road · Raysan',
    category: 'Residences',
    caption:
      'Cantilevered wraparound sky decks with warm evening cove lighting, bronze accents, and landscaped podium terraces.',
    specs: 'G + 22 Storeys · 2,450 sq.ft RERA Carpet · GujRERA Registered',
    image: BRAND_ASSETS.skyResidences,
  },
  {
    id: 'gal-aura-villa',
    title: 'Aura Palm Courtyard Villa Elevation',
    location: 'Randesan · Riverfront Belt',
    category: 'Villas',
    caption:
      'Natural travertine and teakwood private villa architecture with double-height living glass and serene tropical courtyard gardens.',
    specs: '350 – 600 sq.yds · 36 Exclusive Villas · NA Approved',
    image: BRAND_ASSETS.palmVillas,
  },
  {
    id: 'gal-capital-one',
    title: 'Capital One Financial Towers Plaza',
    location: 'GIFT City IFSC Zone',
    category: 'Commercial',
    caption:
      'LEED Platinum corporate headquarters entrance with floor-to-ceiling bronze-mullioned curtain glass and shaded stone plaza.',
    specs: '8,000 – 25,000 sq.ft Floor Plates · SEZ & DTA Zones',
    image: BRAND_ASSETS.commercialTower,
  },
  {
    id: 'gal-penthouse-interior',
    title: 'Siddhraj Haven Turnkey Penthouse Lounge',
    location: 'Kudasan · Gandhinagar',
    category: 'Interiors',
    caption:
      'Italian honed travertine floors, walnut millwork, brushed champagne brass fixtures, and uninterrupted twilight skyline vistas.',
    specs: 'Ready Occupancy · 4 BHK Penthouse · BU Permission Received',
    image: BRAND_ASSETS.penthouseInterior,
  },
  {
    id: 'gal-emerald-meadows',
    title: 'Emerald Meadows Clubhouse & Plotted Avenues',
    location: 'Koba Highway Corridor',
    category: 'Plotted Estates',
    caption:
      'Tree-lined paved boulevards, underground utilities, and a contemporary limestone clubhouse overlooking manicured central lawns.',
    specs: '250 – 500 sq.yds · Final TP Scheme · Freehold Clear Title',
    image: BRAND_ASSETS.plottedEstate,
  },
];

export const BUYING_GUIDE_STEPS = [
  {
    num: '01',
    title: 'Micro-Market Alignment & Budget Optimization',
    description:
      'Determine your primary acquisition objective: self-use family residence, rental yield in GIFT City, or long-term capital appreciation in plotted land corridors. Plan an all-inclusive capital budget that accounts for statutory charges, GST, society maintenance funds, and interior provisioning beyond the base sale consideration.',
    checklist: [
      'Compare daily transit times to GIFT City, Gandhinagar Secretariat, and SG Highway',
      'Evaluate municipal water supply, road widths, and social infrastructure',
      'Factor in 10%–15% additional out-of-pocket budget for statutory registration costs',
    ],
  },
  {
    num: '02',
    title: 'Gujarat RERA Project & Promoter Due Diligence',
    description:
      'Under the Real Estate (Regulation and Development) Act, any commercial or residential project with more than 8 apartments or land exceeding 500 square meters must be registered with GujRERA. Inspect the project profile on gujrera.gujarat.gov.in before signing any booking token.',
    checklist: [
      'Verify the GujRERA Registration Number and phase-specific validity',
      'Cross-examine sanctioned architectural layout drawings against sales brochures',
      'Review the statutory RERA quarterly progress reports (QPR) and completion timeline',
    ],
  },
  {
    num: '03',
    title: 'Title Verification, Revenue Records & Town Planning Approvals',
    description:
      'Engage an independent legal advocate specializing in Gujarat real estate law to investigate the 30-year search report of the land parcel. Confirm that agricultural land has received formal Non-Agricultural (NA) residential clearance and aligns with the sanctioned Town Planning (TP) scheme.',
    checklist: [
      'Examine 7/12, 8A, and Property Card records for encumbrance or lien entries',
      'Verify NA (Non-Agricultural) order issued by District Collector / Competent Authority',
      'Check sanctioned Town Planning (TP) scheme boundaries (F-Form & T-Form)',
    ],
  },
  {
    num: '04',
    title: 'RERA Carpet Area Audit vs Built-Up Area',
    description:
      'Ensure your agreement strictly defines the pricing mechanism per square foot of RERA Carpet Area. Be cautious of vague terms like "usable area" or arbitrary 40% super built-up loadings that inflate per-square-foot comparisons.',
    checklist: [
      'Insist on receiving the exact RERA Carpet Area measurement in writing',
      'Audit exclusive balcony, utility, and terrace dimensions separately',
      'Examine common lobby, staircase, and club loading proportions',
    ],
  },
  {
    num: '05',
    title: 'Stamp Duty, Registration & Jantri Valuation Assessment',
    description:
      'In Gujarat, property transfer instruments must be stamped and registered at the local Sub-Registrar office. Total statutory dues are computed on either the agreed consideration or the government Jantri valuation rate (whichever is higher).',
    checklist: [
      'Calculate 4.9% Total Stamp Duty (3.5% Basic + 1.4% Surcharge)',
      'Budget 1.0% Registration Charge (Exempted for sole female transferees)',
      'Verify current local Jantri rates via the Gujarat Government GARVI portal',
    ],
  },
  {
    num: '06',
    title: 'Snagging Audit, BU Permission & Possession Handover',
    description:
      'Never take physical keys or sign final possession discharge documents without conducting a comprehensive snagging inspection and confirming that the developer holds a valid Building Use (BU) Permission issued by the municipal corporation (GMC / GUDA).',
    checklist: [
      'Verify valid Building Use (BU) Permission before electric meter transfer',
      'Execute a room-by-room snag list covering plumbing, tiling, hardware, and electrical lines',
      'Collect society handover documents, share certificates, and maintenance ledger receipts',
    ],
  },
];

export const STATUTORY_COSTS = [
  {
    component: 'Stamp Duty',
    rate: '4.9% Total (3.5% Basic + 1.4% Surcharge)',
    notes: 'Assessed on higher of transaction value or Jantri rate.',
  },
  {
    component: 'Registration Fee',
    rate: '1.0% of consideration / Jantri',
    notes: '100% Exemption for sole female property purchasers.',
  },
  {
    component: 'GST (Goods & Services Tax)',
    rate: '5% (Standard) / 1% (Affordable)',
    notes: 'Applicable only to under-construction projects. Zero for ready homes with BU.',
  },
  {
    component: 'TDS on Property Purchase',
    rate: '1.0% under Section 194-IA',
    notes: 'Mandatory withholding if consideration exceeds ₹50 Lakhs.',
  },
  {
    component: 'Legal / Search Charges',
    rate: 'Nominal professional fees',
    notes: 'Essential for 30-year title search and advocate title clearance certificate.',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'How do I check Gujarat RERA registration for projects in Gandhinagar?',
    answer:
      'Visit the official Gujarat RERA portal (gujrera.gujarat.gov.in) and look up the project by registered name, promoter, or RERA registration number. Review the approved layout plans, sanctioned RERA carpet area, construction completion milestones, and quarterly compliance filings before booking.',
  },
  {
    question: 'What is the difference between investing in GIFT City versus central Gandhinagar?',
    answer:
      'GIFT City features SEZ and Domestic Tariff Area (DTA) zones tailored for international financial services, multinational offices, and corporate rentals with institutional infrastructure. In contrast, residential sectors and micro-markets like Kudasan, Randesan, and Sargasan cater primarily to long-term family living, private bungalows, established schools, and suburban community amenities.',
  },
  {
    question: 'What documents should I verify before buying residential land or NA plots in Gujarat?',
    answer:
      'Before purchasing land or plots in Gujarat, inspect the 7/12 and 8A revenue records, Non-Agricultural (NA) permission order (residential/commercial), Town Planning (TP) scheme reservation status, final demarcation plan, Index-2 register entry, and a 30-year title search certificate through an independent property advocate.',
  },
  {
    question: 'How are stamp duty and registration charges calculated in Gujarat?',
    answer:
      'In Gujarat, property stamp duty is typically 4.9% (3.5% basic duty + 1.4% surcharge) and registration is 1% of the property value, calculated on whichever is higher between the registered sale agreement amount and the government Jantri rate. Sole female owners generally receive an exemption on the 1% registration fee.',
  },
  {
    question: 'Does Saiven Realty assist with NRI property acquisitions and remote documentation?',
    answer:
      'Yes, Saiven Realty assists Non-Resident Indian (NRI) clients with live video walkthroughs, developer verification coordination, Power of Attorney (PoA) guidance, and local tenancy administration. We coordinate all administrative workflows while advising clients to verify tax and legal deeds through independent professionals.',
  },
  {
    question: 'Where is Saiven Realty located, and can I visit for an in-person consultation?',
    answer:
      'Our advisory office is located at 308-311, Siddhraj Z Square, Kudasan, Gandhinagar - 382419, Gujarat. We welcome clients for in-person consultations Monday through Saturday between 10:00 AM and 7:00 PM.',
  },
];

export const PORTFOLIO_FAQS: FaqItem[] = [
  {
    question: "What types of real estate projects are featured in Saiven Realty's portfolio?",
    answer:
      'Our portfolio encompasses luxury apartments and penthouses, gated villa communities, commercial IT/ITeS corporate towers in GIFT City, and sanctioned Non-Agricultural (NA) residential land parcels along the Gandhinagar–Ahmedabad corridor.',
  },
  {
    question: 'Are all under-construction projects in the portfolio RERA registered?',
    answer:
      'Yes. We advise solely on projects registered under the Gujarat Real Estate Regulatory Authority (GujRERA) where applicable, ensuring prospective buyers have direct access to sanctioned floor plans, title disclosures, and delivery schedules.',
  },
  {
    question: 'What is the distinction between advisory listings and completed developer projects?',
    answer:
      'Saiven Realty operates as both a boutique advisory consultancy—curating premier third-party developer projects and resale estates—and a project developer with 18 completed projects across Gujarat since 2012.',
  },
  {
    question: 'How can an investor or buyer arrange a private site visit for a portfolio project?',
    answer:
      'Private walkthroughs and site visits can be arranged by contacting our corporate advisory office at Siddhraj Z Square, Kudasan via +91 99040 33396 or saivenrealty@gmail.com.',
  },
];

export const RENT_FAQS: FaqItem[] = [
  {
    question: 'What is the typical security deposit and agreement term for rentals?',
    answer:
      'Residential rentals in Gandhinagar typically require a 1 to 2 months refundable security deposit with an 11-month registered leave and license agreement. Commercial spaces in GIFT City or major corridor hubs may require 3 to 6 months deposit with a 3 to 5 year lease term and scheduled escalation clauses.',
  },
  {
    question: 'Are society maintenance charges included in the quoted rent?',
    answer:
      'Generally, society maintenance charges are specified separately from the base rent. It is essential to clarify whether the tenant or landlord pays monthly or quarterly society maintenance and utility charges in the agreement.',
  },
  {
    question: 'Can corporate professionals and companies rent executive suites in GIFT City?',
    answer:
      'Yes. Saiven Realty assists domestic and multinational corporations, expatriates, and financial professionals with corporate leases, furnished executive homes, and serviced residences in and around GIFT City and Kudasan.',
  },
  {
    question: 'How does Saiven Realty assist property owners looking to rent out their homes?',
    answer:
      'We provide tenant screening, document coordination, inventory condition recording, and assistance with formal lease registration, helping owners secure reliable tenants with transparent rental terms.',
  },
  {
    question: "Where is Saiven Realty's advisory office located?",
    answer:
      'Our office is located at 308-311, Siddhraj Z Square, Kudasan, Gandhinagar - 382419, Gujarat, India. Feel free to visit or call us at +91 99040 33396 Monday through Saturday from 10:00 AM to 7:00 PM.',
  },
];

export const BUYING_GUIDE_FAQS: FaqItem[] = [
  {
    question: 'How can I verify a real estate project on the Gujarat RERA portal?',
    answer:
      'Visit gujrera.gujarat.gov.in and search by project name, promoter name, or GujRERA registration number. Review the registered sanctioned layout, building plans, proposed possession quarter, encumbrance certificates, and quarterly compliance reports before signing any agreement.',
  },
  {
    question: 'What is the legal difference between RERA carpet area, built-up area, and super built-up area?',
    answer:
      'RERA carpet area is the net usable floor area of an apartment inside the walls, excluding external walls, service shafts, and open balconies. Built-up area includes the carpet area plus inner/outer wall thickness and balconies. Super built-up area adds a proportionate share of common areas such as corridors, lobbies, and staircases. Under RERA law, developers must quote and sell based on carpet area.',
  },
  {
    question: 'How are stamp duty and registration charges calculated in Gujarat?',
    answer:
      'In Gujarat, property stamp duty is 4.9% (3.5% basic duty + 1.4% surcharge), and registration charge is typically 1%, computed on the higher of the actual transaction value or the government Jantri rate. Qualifying sole female property buyers enjoy a full exemption on the 1% registration fee (though stamp duty remains applicable).',
  },
  {
    question: 'What documents must be examined before purchasing residential or NA land?',
    answer:
      'Ensure you verify the 30-year title search report, 7/12 and 8A revenue extracts, Non-Agricultural (NA) order (e.g., NA for residential purposes), sanctioned Town Planning (TP) scheme layout (F-form and T-form), and ensure no pending revenue or legal litigation is attached to the survey parcel.',
  },
  {
    question: 'Does Saiven Realty assist with physical snagging and document reviews?',
    answer:
      'Yes. Our team assists clients with physical snagging inspections (checking plumbing, electrical, and finish parameters before possession), and coordinates all seller/developer documentation dossiers for review with your independent legal counsel.',
  },
];

export const ABOUT_FAQS: FaqItem[] = [
  {
    question: 'When was Saiven Realty established and where is the corporate office?',
    answer:
      'Saiven Realty was established in 2012. Our corporate advisory office is located at 308-311, Siddhraj Z Square, Kudasan, Gandhinagar - 382419, Gujarat, India.',
  },
  {
    question: "What is Saiven Realty's core area of expertise?",
    answer:
      'We specialize in residential luxury sales (3 & 4 BHK apartments, penthouses, villas), commercial office leasing in GIFT City, clear-title residential NA land parcels, and comprehensive RERA title due diligence across Gandhinagar and the Ahmedabad corridor.',
  },
  {
    question: 'Does Saiven Realty operate as a developer or a real estate consultancy?',
    answer:
      'Saiven Realty operates primarily as a boutique advisory and transaction consultancy, curating verified residential and commercial properties. We also bring a track record of 18 completed landmark developments in Gujarat.',
  },
  {
    question: 'Does Saiven Realty offer direct legal or tax representation?',
    answer:
      'No. Saiven Realty provides property scouting, developer coordination, physical snagging, and document collation. We always recommend that buyers and sellers engage an independent legal advocate and chartered accountant for binding title verification and tax structuring.',
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: "Where is Saiven Realty's office located in Gandhinagar?",
    answer:
      'Our office is located at 308-311, Siddhraj Z Square, Kudasan, Gandhinagar - 382419, Gujarat, India. It is easily accessible from SG Highway, GIFT City road, and central Gandhinagar.',
  },
  {
    question: 'How can I schedule a physical site visit or private consultation?',
    answer:
      'You can schedule a site visit by calling us at +91 99040 33396, emailing saivenrealty@gmail.com, or submitting the inquiry form on this page. Our team coordinates convenient walkthrough schedules across Gandhinagar and GIFT City.',
  },
  {
    question: 'What are your office consultation hours?',
    answer:
      'Our corporate advisory office is open Monday through Saturday from 10:00 AM to 7:00 PM. Weekend and evening site inspections can be arranged by prior appointment.',
  },
  {
    question: 'Does Saiven Realty assist NRI and outstation clients remotely?',
    answer:
      'Yes. We offer virtual walkthroughs, high-resolution video tours, digital documentation sharing, and video consultations for NRI and outstation buyers and corporate tenants.',
  },
];

const BUY_GALLERY_MAP: Record<BuyProperty['type'], string[]> = {
  '3 & 4 BHK Flats': [
    BRAND_ASSETS.skyResidences,
    BRAND_ASSETS.penthouseInterior,
    BRAND_ASSETS.heroSkyline,
  ],
  'Villas & Penthouses': [
    BRAND_ASSETS.palmVillas,
    BRAND_ASSETS.penthouseInterior,
    BRAND_ASSETS.plottedEstate,
  ],
  'Residential Plots': [
    BRAND_ASSETS.plottedEstate,
    BRAND_ASSETS.palmVillas,
    BRAND_ASSETS.heroSkyline,
  ],
  'GIFT City & Corridor': [
    BRAND_ASSETS.commercialTower,
    BRAND_ASSETS.heroSkyline,
    BRAND_ASSETS.skyResidences,
  ],
};

function parseEstimateLakhs(priceText: string): number | undefined {
  const crMatch = priceText.match(/₹\s*([\d.]+)\s*Cr/i);
  if (crMatch) return Math.round(parseFloat(crMatch[1]) * 100);
  const lakhMatch = priceText.match(/₹\s*([\d.]+)\s*Lakh/i);
  if (lakhMatch) return Math.round(parseFloat(lakhMatch[1]));
  const sqYdMatch = priceText.match(/₹\s*([\d,]+)\s*\/\s*sq\.yd/i);
  if (sqYdMatch) {
    const rate = parseFloat(sqYdMatch[1].replace(/,/g, ''));
    if (Number.isFinite(rate)) return Math.round((rate * 300) / 100000);
  }
  return undefined;
}

function uniqueImages(primary: string, extras: string[]): string[] {
  return Array.from(new Set([primary, ...extras]));
}

export function buyPropertyToDossier(prop: BuyProperty): PropertyDossier {
  return {
    id: prop.id,
    title: prop.title,
    location: `${prop.market} · Gandhinagar`,
    microMarket: prop.market,
    category: prop.type,
    status: prop.stage,
    approval: prop.reraNote,
    price: prop.priceNote,
    numericEstimateLakhs: parseEstimateLakhs(prop.priceNote),
    summary: prop.summary,
    specs: [
      { label: 'Area / Format', value: prop.areaNote },
      { label: 'Micro-Market', value: prop.market },
      { label: 'Stage', value: prop.stage },
      { label: 'Compliance', value: prop.reraNote },
    ],
    images: uniqueImages(prop.image, BUY_GALLERY_MAP[prop.type] || []),
    kind: 'buy',
  };
}

export function rentalPropertyToDossier(prop: RentalProperty): PropertyDossier {
  const matchedMarket =
    MICRO_MARKETS.find((m) =>
      prop.locationLabel.toLowerCase().includes(m.name.toLowerCase())
    )?.name || 'Gandhinagar';
  return {
    id: prop.id,
    title: prop.title,
    location: prop.locationLabel,
    microMarket: matchedMarket,
    category: prop.tagType,
    status: prop.status,
    approval: prop.furnishingLabel,
    price: `${prop.priceFormatted} / month`,
    summary: prop.description,
    specs: [
      ...prop.specs,
      { label: 'Lease Type', value: prop.categoryTag },
    ],
    images: uniqueImages(prop.image, [
      BRAND_ASSETS.penthouseInterior,
      BRAND_ASSETS.skyResidences,
      BRAND_ASSETS.heroSkyline,
    ]),
    kind: 'rent',
  };
}

export function portfolioProjectToDossier(
  project: PortfolioProject
): PropertyDossier {
  return {
    id: project.id,
    title: project.title,
    location: project.location,
    microMarket: project.microMarket,
    category: project.category,
    status: project.status,
    approval: project.approval,
    price: project.price,
    numericEstimateLakhs: parseEstimateLakhs(project.price),
    summary: project.description,
    specs: project.specs,
    images: uniqueImages(project.image, project.gallery),
    kind: 'portfolio',
  };
}

export const CLIENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-kudasan-family',
    quote:
      'Instead of pushing brochures, the Kudasan desk walked us through actual RERA carpet areas, Building Use (BU) status, and total stamp duty outlays before we shortlisted three apartments. That clarity saved us weeks of guesswork.',
    clientName: 'Prakash & Meena Patel',
    role: 'Homebuyers · Relocated from Ahmedabad',
    locality: 'Kudasan, Gandhinagar',
    serviceType: '3 BHK Ready Residence',
    outcome: 'Verified BU & RERA carpet audit before agreement',
  },
  {
    id: 'test-gift-exec',
    quote:
      'Relocating for a financial services role in GIFT City meant needing a turnkey home within ten days. Saiven Realty lined up five inspected apartments along the corridor and handled the 11-month leave and license and inventory handover cleanly.',
    clientName: 'Ananya Deshmukh',
    role: 'VP Operations · IFSC Financial Firm',
    locality: 'GIFT City Corridor',
    serviceType: 'Corporate Executive Lease',
    outcome: 'Move-in completed within 9 days with full inventory sheet',
  },
  {
    id: 'test-koba-plot',
    quote:
      'Evaluating residential NA plots along the Koba corridor can be daunting. Their team collated the 7/12 extracts, NA order, and TP scheme drawings upfront so our independent advocate could finish title clearance without delays.',
    clientName: 'Harshadbhai Mehta',
    role: 'Business Owner & Land Investor',
    locality: 'Koba Highway Corridor',
    serviceType: 'Residential NA Plot Advisory',
    outcome: 'Complete 7/12, NA & TP dossier ready for advocate review',
  },
  {
    id: 'test-nri-raysan',
    quote:
      'Buying from abroad usually feels opaque, especially during construction stages. Saiven Realty arranged live video walkthroughs, shared GujRERA quarterly progress filings, and coordinated smoothly with our local family representatives.',
    clientName: 'Dr. Siddharth & Nidhi Shah',
    role: 'NRI Investors · London, UK',
    locality: 'Raysan · GIFT City Road',
    serviceType: 'NRI Acquisition & Remote Coordination',
    outcome: 'End-to-end remote walkthroughs & developer document collation',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-gujarat-stamp-duty-jantri',
    slug: 'gujarat-stamp-duty-registration-jantri-guide',
    title:
      'Gujarat Stamp Duty, Registration & Jantri Valuation: Complete Cost Guide for Gandhinagar Buyers',
    category: 'Buying & Legal',
    publishedDate: 'March 2026',
    readTime: '6 min read',
    author: 'Saiven Realty Advisory Desk',
    excerpt:
      'Understand how Gujarat’s 4.9% stamp duty, 1% registration fee, sole female purchaser exemption, higher-of-agreement-or-Jantri rule, GST, and Section 194-IA TDS determine your true all-inclusive budget.',
    image: BRAND_ASSETS.skyResidences,
    keyTakeaways: [
      'Gujarat stamp duty is 4.9% total (3.5% basic duty + 1.4% surcharge), assessed on the higher of sale agreement value or government Jantri value.',
      'Standard registration fee is 1.0%, with a 100% exemption on the registration fee for qualifying sole female property purchasers.',
      'Ready-to-move properties with valid Building Use (BU) permission attract 0% GST; under-construction homes attract 5% (standard) or 1% (affordable).',
      'Properties valued at ₹50 Lakhs or above require mandatory 1% TDS withholding under Income Tax Section 194-IA.',
    ],
    sections: [
      {
        heading: 'Why Base Price Never Equals Total Acquisition Cost',
        paragraphs: [
          'One of the most frequent budgeting mistakes among Gandhinagar and GIFT City homebuyers is treating the developer or seller base quote as the final cash outlay. Beyond the agreement consideration, statutory charges, applicable taxes, society deposits, and independent legal verification add 7% to 12% to your effective budget.',
          'Planning these line items before issuing a booking token keeps your home loan down payment and liquid reserves aligned through registration day.',
        ],
      },
      {
        heading: 'How Gujarat Computes Stamp Duty & Jantri Valuation',
        paragraphs: [
          'Under Gujarat registration practice, stamp duty is typically 4.9% (comprising 3.5% basic stamp duty plus 1.4% surcharge) and registration is 1.0%. Crucially, both charges are calculated on whichever figure is higher between your registered sale agreement consideration and the official Gujarat Government Jantri rate for that survey number or locality.',
          'You can cross-check prevailing local Jantri valuations via the official GARVI Gujarat portal (garvi.gujarat.gov.in) and confirm exact deed stamp calculations with your property advocate prior to execution.',
        ],
        bullets: [
          'Stamp Duty: 4.9% total (3.5% basic + 1.4% surcharge)',
          'Registration Fee: 1.0% for standard or joint registration',
          'Sole Female Exemption: 0% registration fee for qualifying sole female owners (4.9% stamp duty still applies)',
        ],
      },
      {
        heading: 'GST on Under-Construction vs. Ready Homes & Section 194-IA TDS',
        paragraphs: [
          'Goods & Services Tax (GST) applies only to under-construction residences—5% for standard residential units and 1% for qualifying affordable housing. Once a project receives its official Building Use (BU) permission and completion documentation, ready-to-move purchases carry 0% GST.',
          'Separately, for any property transaction of ₹50 Lakhs or above, buyers must deduct 1% Tax Deducted at Source (TDS) under Section 194-IA from the seller’s consideration and remit it to the Government via Form 26QB. Always consult a chartered accountant to verify current tax compliance before disbursement.',
        ],
      },
    ],
    relatedRoute: '/buying-guide',
    relatedRouteLabel: 'Open Mortgage & Stamp Duty Calculator',
  },
  {
    id: 'blog-gift-city-vs-gandhinagar-localities',
    slug: 'gift-city-vs-kudasan-randesan-sargasan-locality-guide',
    title:
      'GIFT City vs. Kudasan, Randesan & Sargasan: Comparing Gandhinagar’s 11 Micro-Markets',
    category: 'Localities',
    publishedDate: 'March 2026',
    readTime: '7 min read',
    author: 'Saiven Realty Advisory Desk',
    excerpt:
      'A practical breakdown of how established residential pockets, GIFT City’s SEZ/DTA business ecosystem, and institutional northern corridors compare for families, tenants, and investors.',
    image: BRAND_ASSETS.heroSkyline,
    keyTakeaways: [
      'Kudasan, Randesan, and Sargasan offer active social infrastructure, schools, retail, and practical road links suited to long-term family living.',
      'GIFT City features SEZ and Domestic Tariff Area (DTA) zones oriented toward financial services, multinational offices, and corporate rentals.',
      'Raysan and Koba act as growth links between GIFT City, central Gandhinagar, and Ahmedabad routes.',
      'PDPU, GNLU, Vavol, Pethapur, and Randheja combine institutional demand and corridor plots—always verify road widths, TP status, and NA orders.',
    ],
    sections: [
      {
        heading: 'Cluster 1: Kudasan, Randesan & Sargasan (Established Residential Core)',
        paragraphs: [
          'Families relocating to Gandhinagar for everyday convenience typically focus first on Kudasan, Randesan, and Sargasan. These established residential neighborhoods already feature active retail streets, schools, healthcare clinics, and practical road connectivity toward central Gandhinagar and the Ahmedabad–Gandhinagar highway.',
          'When comparing 3 and 4 BHK apartments or larger family formats here, pay close attention to society maintenance standards, basement parking ratios, elevator capacity, and usable RERA carpet area.',
        ],
      },
      {
        heading: 'Cluster 2: GIFT City, Raysan & Koba (Growth & Commercial Corridor)',
        paragraphs: [
          'GIFT City stands apart due to its dedicated Special Economic Zone (SEZ) and Domestic Tariff Area (DTA) zoning tailored for international financial services, global capability centers, and institutional infrastructure. Adjacent Raysan and Koba benefit from highway access and newer residential and commercial developments.',
          'Before committing capital in this belt, verify exact zone rules, construction completion milestones on GujRERA, and peak-hour commute times across the Sabarmati bridge and highway links.',
        ],
      },
      {
        heading: 'Cluster 3: PDPU, GNLU, Vavol, Pethapur & Randheja',
        paragraphs: [
          'Institutional pockets around PDPU and GNLU sustain consistent residential and rental demand from faculty, students, and corridor professionals. Meanwhile, northern and outer pockets such as Vavol, Pethapur, and Randheja offer a wider mix of housing formats and land parcels.',
          'In outer or developing pockets, thorough verification of Non-Agricultural (NA) orders, Town Planning (TP) scheme reservations, road widths, and municipal utilities is indispensable before paying token money.',
        ],
      },
    ],
    relatedRoute: '/locality-insights',
    relatedRouteLabel: 'Explore All 11 Localities',
  },
  {
    id: 'blog-gujrera-na-tp-title-verification',
    slug: 'verify-gujrera-na-order-tp-scheme-land-records-gujarat',
    title:
      'How to Verify GujRERA Registration, 7/12 Extracts, NA Orders & TP Schemes in Gujarat',
    category: 'Buying & Legal',
    publishedDate: 'February 2026',
    readTime: '6 min read',
    author: 'Saiven Realty Advisory Desk',
    excerpt:
      'A step-by-step due diligence checklist for inspecting official Gujarat RERA disclosures, revenue records, Non-Agricultural orders, and Building Use permissions before paying any booking amount.',
    image: BRAND_ASSETS.plottedEstate,
    keyTakeaways: [
      'Any residential or commercial project with more than 8 apartments or land over 500 sq. meters must be registered on gujrera.gujarat.gov.in.',
      'For residential plots and land, inspect 7/12 and 8A revenue extracts, NA residential permission orders, and TP scheme F-Form & T-Form boundaries.',
      'Commission an independent 30-year title search certificate through a qualified Gujarat property advocate.',
      'Never accept final flat possession without verifying valid Building Use (BU) permission issued by GMC or GUDA.',
    ],
    sections: [
      {
        heading: 'Checking Official Gujarat RERA Disclosures Online',
        paragraphs: [
          'Brochures and verbal sales assurances are never a substitute for official statutory filings. Visit gujrera.gujarat.gov.in and look up any ongoing project by project name, promoter name, or GujRERA registration number.',
          'Review the sanctioned architectural plans, approved RERA carpet area per unit type, encumbrance disclosures, and quarterly progress reports (QPR) to verify whether construction matches the stated possession timeline.',
        ],
      },
      {
        heading: 'Essential Land & Plot Records in Gujarat',
        paragraphs: [
          'Purchasing residential land or NA plots along Koba, Raysan, Vavol, Pethapur, or Randheja demands strict revenue and town planning checks. Engage an independent real estate advocate to examine the complete 30-year chain of title.',
        ],
        bullets: [
          '7/12 (Satbara) and 8A extracts plus Property Card records to verify ownership and absence of liens',
          'Formal Non-Agricultural (NA) conversion order for residential or commercial use from the District Collector / Competent Authority',
          'Sanctioned Town Planning (TP) scheme F-Form and T-Form confirming final plot boundaries and road deductions',
          'Index-2 register entries and final physical demarcation on site',
        ],
      },
      {
        heading: 'Building Use (BU) Permission & Possession Handover',
        paragraphs: [
          'For ready-to-move apartments and villas, verify that the developer holds valid Building Use (BU) permission from the Gandhinagar Municipal Corporation (GMC) or GUDA before transferring electricity meters or signing final discharge documents. Pair this with a room-by-room physical snagging audit covering plumbing, tiling, electrical lines, and fixtures.',
        ],
      },
    ],
    relatedRoute: '/buying-guide',
    relatedRouteLabel: 'Read the 6-Step Buying Guide',
  },
  {
    id: 'blog-rera-carpet-vs-super-built-up',
    slug: 'rera-carpet-area-vs-built-up-super-built-up-guide',
    title:
      'RERA Carpet Area vs. Built-Up & Super Built-Up Area: Comparing Flats Accurately',
    category: 'Buying & Legal',
    publishedDate: 'February 2026',
    readTime: '5 min read',
    author: 'Saiven Realty Advisory Desk',
    excerpt:
      'Learn why super built-up square footage can distort flat price comparisons across Gandhinagar and how auditing RERA carpet area protects your usable living space.',
    image: BRAND_ASSETS.penthouseInterior,
    keyTakeaways: [
      'RERA carpet area is the net usable internal floor area inside the apartment walls, excluding external walls, service shafts, and open balconies.',
      'Built-up area adds internal/external wall thickness and exclusive balconies or terraces.',
      'Super built-up area adds a proportionate share of common corridors, lobbies, staircases, and club amenities (loading).',
      'Always evaluate per-square-foot pricing and room dimensions strictly on written RERA carpet area.',
    ],
    sections: [
      {
        heading: 'Decoding the Three Area Measurements',
        paragraphs: [
          'Two 3 BHK flats in Gandhinagar advertised at the exact same super built-up area can feel dramatically different in person if one carries 32% loading while another carries 44% loading. Under the Real Estate (Regulation and Development) Act, developers are required to quote and register units based on RERA carpet area.',
          'RERA carpet area counts only the net usable floor area inside the walls of the apartment (including internal partition walls), leaving out exterior walls, open balconies, verandas, and shared lobbies.',
        ],
      },
      {
        heading: 'How to Compare Shortlisted Apartments Side by Side',
        paragraphs: [
          'When touring sample flats or ready residences across Kudasan, Randesan, Sargasan, or Raysan, ask for the sanctioned RERA floor plan showing exact room-by-room dimensions in meters and feet.',
        ],
        bullets: [
          'Divide the all-inclusive price by RERA carpet area to get the true rate per usable square foot',
          'Audit exclusive balcony, utility wash-yard, and foyer space separately from bedroom dimensions',
          'Inspect natural ventilation, daylight orientation, elevator capacity, and basement parking clearance on site',
        ],
      },
    ],
    relatedRoute: '/buy',
    relatedRouteLabel: 'Compare Sample Purchase Profiles',
  },
  {
    id: 'blog-gift-city-corporate-leasing-checklist',
    slug: 'gift-city-gandhinagar-rental-corporate-leasing-checklist',
    title:
      'Renting in GIFT City & Gandhinagar: Lease Terms, Deposits & Checklist for Tenants and Landlords',
    category: 'GIFT City & Leasing',
    publishedDate: 'January 2026',
    readTime: '5 min read',
    author: 'Saiven Realty Advisory Desk',
    excerpt:
      'What corporate professionals, relocating families, and property owners should confirm regarding security deposits, 11-month agreements, society maintenance, and handover inventories.',
    image: BRAND_ASSETS.commercialTower,
    keyTakeaways: [
      'Residential leases in Gandhinagar typically use an 11-month registered leave and license agreement with 1 to 2 months refundable security deposit.',
      'Commercial office leases in GIFT City generally involve 3 to 6 months deposit, 3 to 5 year tenures, and scheduled escalation clauses.',
      'Clarify in writing whether monthly/quarterly society maintenance and utility bills are included in or separate from base rent.',
      'Complete police KYC verification and a signed fixture/meter handover inventory prior to move-in.',
    ],
    sections: [
      {
        heading: 'Residential vs. Commercial Lease Benchmarks',
        paragraphs: [
          'Residential leasing across Kudasan, GIFT City corridor, Randesan, Sargasan, and PDPU typically follows an 11-month registered leave and license framework with a refundable security deposit equal to 1 to 2 months of rent. Furnished executive suites around GIFT City are favored by relocating financial and IT professionals seeking minimal setup time.',
          'For Grade-A commercial offices in GIFT City (warm-shell or fully fitted), lease structures generally span 3 to 5 years with a 3 to 6 months security deposit, lock-in clauses, and defined annual or triennial rent escalations.',
        ],
      },
      {
        heading: 'Protecting Both Tenants and Landlords at Handover',
        paragraphs: [
          'Most lease friction stems from unwritten assumptions around maintenance charges, appliance servicing, or notice periods. A structured pre-handover checklist eliminates ambiguity for both parties.',
        ],
        bullets: [
          'Confirm explicitly who pays monthly/quarterly society maintenance, piped gas, and electricity charges',
          'Record electricity/gas meter readings and photograph all appliances, ACs, and furniture in a signed condition sheet',
          'Complete mandatory local police tenant KYC verification and establish direct bank transfers for monthly rent',
          'Document clear notice period, lock-in duration, and security deposit refund timelines in the registered deed',
        ],
      },
    ],
    relatedRoute: '/rent',
    relatedRouteLabel: 'Browse Verified Rentals',
  },
  {
    id: 'blog-nri-property-guide-gandhinagar',
    slug: 'nri-property-acquisition-remote-management-gandhinagar',
    title:
      'NRI Real Estate Guide for Gandhinagar & GIFT City: Remote Walkthroughs, PoA & Advisory Support',
    category: 'NRI Advisory',
    publishedDate: 'January 2026',
    readTime: '5 min read',
    author: 'Saiven Realty Advisory Desk',
    excerpt:
      'How Non-Resident Indian buyers and investors can evaluate residences, plots, and corporate rentals in Gujarat transparently from overseas.',
    image: BRAND_ASSETS.palmVillas,
    keyTakeaways: [
      'Saiven Realty supports NRI clients with live video walkthroughs, developer verification coordination, and local tenancy administration.',
      'Always combine brokerage coordination with independent advocate title verification and chartered accountant tax/FEMA review.',
      'Power of Attorney (PoA) execution and banking channels should be verified with legal and tax advisors well before registration dates.',
    ],
    sections: [
      {
        heading: 'Evaluating Properties Remotely Without Compromise',
        paragraphs: [
          'Non-Resident Indian families and global professionals investing in Gandhinagar and GIFT City often face time-zone and travel constraints. Conducting unedited live video walkthroughs—covering approach roads, surrounding neighborhood maturity, sunlight, water pressure, and lobby finishes—bridges that distance before committing funds.',
          'From our Kudasan desk at Siddhraj Z Square, our team collates official developer brochures, GujRERA registration excerpts, sanctioned layout drawings, and seller documentation for seamless digital sharing with you and your family representatives.',
        ],
      },
      {
        heading: 'Independent Legal, PoA & Tenancy Coordination',
        paragraphs: [
          'While Saiven Realty coordinates site visits, developer follow-ups, physical snagging checks before possession, and post-handover corporate or family tenancy management, every NRI buyer should engage an independent Indian property advocate and chartered accountant to validate Power of Attorney (PoA) formats, title clearance, TDS withholding, and repatriation rules.',
        ],
      },
    ],
    relatedRoute: '/contact',
    relatedRouteLabel: 'Schedule an NRI Video Consultation',
  },
];


