export type PageRoute =
  | '/'
  | '/buy'
  | '/rent'
  | '/portfolio'
  | '/buying-guide'
  | '/locality-insights'
  | '/blogs'
  | '/faq'
  | '/about'
  | '/contact';

export type ModalMode = 'visit' | 'requirement' | 'property';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LocalityInfo {
  name: string;
  cluster: 'core' | 'gift' | 'corridor';
  clusterLabel: string;
  note: string;
}

export interface LocalityClusterSummary {
  id: 'core' | 'gift' | 'corridor';
  title: string;
  description: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  location: string;
  microMarket: string;
  category:
    | 'Luxury Residences'
    | 'GIFT City Commercial'
    | 'Villas & Penthouses'
    | 'Residential NA Plots';
  status: string;
  approval: string;
  description: string;
  specs: { label: string; value: string }[];
  price: string;
  ctaLabel: string;
  image: string;
  gallery: string[];
}

export interface BuyProperty {
  id: string;
  title: string;
  type:
    | '3 & 4 BHK Flats'
    | 'Villas & Penthouses'
    | 'Residential Plots'
    | 'GIFT City & Corridor';
  market: string;
  stage: string;
  areaNote: string;
  priceNote: string;
  reraNote: string;
  summary: string;
  image: string;
}

export interface RentalProperty {
  id: string;
  title: string;
  locationLabel: string;
  localityKey: string;
  formatKey: '2bhk' | '3bhk' | '4bhk' | 'commercial';
  tagType: string;
  status: string;
  furnishingKey: 'fully' | 'semi' | 'unfurnished';
  furnishingLabel: string;
  monthlyRent: number;
  priceFormatted: string;
  budgetKey: '20-35k' | '35-60k' | '60k+';
  categoryTag: string;
  description: string;
  specs: { label: string; value: string }[];
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: 'Residences' | 'Villas' | 'Commercial' | 'Interiors' | 'Plotted Estates';
  caption: string;
  specs: string;
  image: string;
}

export interface ShortlistItem {
  id: string;
  title: string;
  location: string;
  category: string;
  price: string;
  image: string;
}

export interface PropertyDossier {
  id: string;
  title: string;
  location: string;
  microMarket: string;
  category: string;
  status: string;
  approval: string;
  price: string;
  numericEstimateLakhs?: number;
  summary: string;
  specs: { label: string; value: string }[];
  images: string[];
  kind: 'buy' | 'rent' | 'portfolio';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  role: string;
  locality: string;
  serviceType: string;
  outcome: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category:
    | 'Buying & Legal'
    | 'Localities'
    | 'GIFT City & Leasing'
    | 'NRI Advisory';
  publishedDate: string;
  readTime: string;
  author: string;
  excerpt: string;
  image: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  relatedRoute: PageRoute;
  relatedRouteLabel: string;
}

