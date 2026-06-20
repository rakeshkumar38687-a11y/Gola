export interface Trainer {
  id: string;
  name: string;
  role: string;
  specialization: string[];
  experience: string;
  image: string;
  rating: number;
  certifications: string[];
  socials: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  popular: boolean;
  description: string;
  features: string[];
  buttonText: string;
  badge?: string;
}

export interface Facility {
  id: string;
  name: string;
  iconName: string;
  image: string;
  description: string;
  amenities: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'interior' | 'cardio' | 'weights' | 'crossfit' | 'members';
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Workout' | 'Diet' | 'Supplements' | 'Motivation';
  author: string;
  date: string;
  readTime: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
}

export interface TransformationStory {
  id: string;
  name: string;
  age: number;
  goal: string;
  duration: string;
  beforeWeight: string;
  afterWeight: string;
  story: string;
  beforeImage: string;
  afterImage: string;
}
