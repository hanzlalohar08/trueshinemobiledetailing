export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  features: string[];
  estimatedTime: string;
  startingPrice: number;
  icon: string;
  slug: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  avatar?: string;
  verified: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ServiceArea {
  id: string;
  city: string;
  state: string;
  zipCodes: string[];
  population: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "interior" | "exterior" | "before-after" | "ceramic" | "engine";
  title: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  vehicleType: string;
  message: string;
}
