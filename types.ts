// TypeScript interfaces for Cosmic CMS content

export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Product extends CosmicObject {
  type: 'products';
  metadata: {
    model_name: string;
    tagline?: string;
    description?: string;
    chip?: string;
    display_size?: string;
    memory_options?: string;
    storage_options?: string;
    battery_life?: string;
    starting_price?: string;
    product_images?: Array<{
      url: string;
      imgix_url: string;
    }>;
    hero_image?: {
      url: string;
      imgix_url: string;
    };
    color_options?: Array<{
      name: string;
      hex: string;
    }>;
    technical_specs?: {
      dimensions?: string;
      weight?: string;
      ports?: string[];
      wireless?: string[];
      camera?: string;
      audio?: string;
    };
    featured?: boolean;
  };
}

export interface HeroSection extends CosmicObject {
  type: 'hero-sections';
  metadata: {
    headline: string;
    subheadline?: string;
    cta_text?: string;
    cta_link?: string;
    background_image?: {
      url: string;
      imgix_url: string;
    };
    background_video?: {
      url: string;
    } | null;
    text_color?: string;
    active?: boolean;
    display_order?: number;
  };
}

export interface Feature extends CosmicObject {
  type: 'features';
  metadata: {
    feature_title: string;
    description?: string;
    feature_icon?: {
      url: string;
      imgix_url: string;
    };
    feature_image?: {
      url: string;
      imgix_url: string;
    };
    category?: {
      key: string;
      value: string;
    };
    display_order?: number;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
}

// Type guard functions
export function isProduct(obj: CosmicObject): obj is Product {
  return obj.type === 'products';
}

export function isHeroSection(obj: CosmicObject): obj is HeroSection {
  return obj.type === 'hero-sections';
}

export function isFeature(obj: CosmicObject): obj is Feature {
  return obj.type === 'features';
}