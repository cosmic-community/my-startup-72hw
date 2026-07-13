export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface Feature extends CosmicObject {
  type: 'features';
  metadata: {
    title?: string;
    description?: string;
    icon?: string;
    image?: CosmicImage;
  };
}

export interface PricingTier extends CosmicObject {
  type: 'pricing-tiers';
  metadata: {
    name?: string;
    price?: string;
    billing_period?: string;
    description?: string;
    features_included?: string;
    highlighted?: boolean;
    button_label?: string;
  };
}

export interface TeamMember extends CosmicObject {
  type: 'team-members';
  metadata: {
    name?: string;
    role?: string;
    bio?: string;
    photo?: CosmicImage;
    linkedin_url?: string;
    twitter_url?: string;
  };
}

export interface BlogPost extends CosmicObject {
  type: 'blog-posts';
  metadata: {
    title?: string;
    excerpt?: string;
    content?: string;
    featured_image?: CosmicImage;
    author?: TeamMember;
    publish_date?: string;
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    name?: string;
    role?: string;
    company?: string;
    quote?: string;
    avatar?: CosmicImage;
  };
}

export interface Service extends CosmicObject {
  type: 'services';
  metadata: {
    title?: string;
    short_description?: string;
    icon?: string;
    details?: string;
    image?: CosmicImage;
  };
}

export interface CaseStudy extends CosmicObject {
  type: 'case-studies';
  metadata: {
    title?: string;
    client_name?: string;
    challenge?: string;
    solution?: string;
    results?: string;
    hero_image?: CosmicImage;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}