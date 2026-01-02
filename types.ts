
export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  style: 'Minimal' | 'Classic' | 'Symbol' | 'Typography';
  description: string;
  concept: string;
  colors: string[];
  imageUrl: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  duration: string;
  revisions: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  industry: string;
  comment: string;
  rating: number;
}
