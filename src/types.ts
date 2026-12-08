export interface PortfolioImage {
  id: string;
  url: string;
  title?: string;
  caption?: string;
  type?: 'image' | 'video';
  videoUrl?: string;
}

export interface PortfolioFolder {
  id: string;
  title: string;
  category: string;
  description: string;
  coverImage: string;
  layoutStyle: 'grid' | 'masonry' | 'carousel' | 'showcase';
  images: PortfolioImage[];
  createdAt?: string;
  isCustom?: boolean;
  driveUrl?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  image: string;
  techStack: string[];
  metrics: string;
  client: string;
  link?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  expertise: string[];
  linkedin?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  image: string;
  quote: string;
  videoUrl?: string;
  stats?: string;
}

export interface SocialReel {
  id: string;
  title: string;
  thumbnailUrl: string;
  image?: string;
  views: string;
  reelUrl: string;
  instagramUrl?: string;
  isFeatured?: boolean;
  videoUrl?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface EstimatorOptions {
  projectType: 'prebuilt' | 'custom' | 'mobile';
  pagesCount: number;
  hasAuth: boolean;
  hasPayment: boolean;
  hasAdminPanel: boolean;
  hasAIIntegration: boolean;
  deliverySpeed: 'standard' | 'express';
}

