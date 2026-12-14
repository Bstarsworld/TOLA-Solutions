export interface BoardMember {
  name: string;
  role: string;
  bio: string[];
  image?: string;
  imagePosition?: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  highlights?: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: string;
  readTime: string;
  content: string[];
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  affiliation?: string;
}

export type PageRoute = 'home' | 'about' | 'programs' | 'get-involved' | 'contact' | 'donation' | 'blogs' | 'thank-you' | 'privacy';

export type ModalType = 'volunteer' | 'partner' | 'contact' | 'donate' | 'google-form' | 'apply' | 'workspace';

