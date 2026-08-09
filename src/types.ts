export interface Property {
  id: string;
  title: string;
  type: 'Residential' | 'Commercial' | 'Plot';
  category: string;
  location: string;
  pricePlaceholder: string;
  image: string;
  description: string;
  bedrooms?: number;
  bathrooms?: number;
  area?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // We'll map string to Lucide icon in component
}
