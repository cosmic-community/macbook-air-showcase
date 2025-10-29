import { createBucketClient } from '@cosmicjs/sdk'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
})

// Helper function for error handling
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Fetch all active hero sections
export async function getHeroSections() {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'hero-sections',
        'metadata.active': true 
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    const sections = response.objects;
    
    // Sort by display_order
    return sections.sort((a: any, b: any) => {
      const orderA = a.metadata?.display_order || 999;
      const orderB = b.metadata?.display_order || 999;
      return orderA - orderB;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch hero sections');
  }
}

// Fetch all products
export async function getProducts() {
  try {
    const response = await cosmic.objects
      .find({ type: 'products' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch products');
  }
}

// Fetch featured products
export async function getFeaturedProducts() {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'products',
        'metadata.featured': true 
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch featured products');
  }
}

// Fetch single product by slug
export async function getProductBySlug(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({ 
        type: 'products',
        slug 
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.object;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch product');
  }
}

// Fetch all features
export async function getFeatures() {
  try {
    const response = await cosmic.objects
      .find({ type: 'features' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    const features = response.objects;
    
    // Sort by display_order
    return features.sort((a: any, b: any) => {
      const orderA = a.metadata?.display_order || 999;
      const orderB = b.metadata?.display_order || 999;
      return orderA - orderB;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch features');
  }
}

// Fetch features by category
export async function getFeaturesByCategory(categoryKey: string) {
  try {
    const allFeatures = await getFeatures();
    return allFeatures.filter((feature: any) => 
      feature.metadata?.category?.key === categoryKey
    );
  } catch (error) {
    throw new Error('Failed to fetch features by category');
  }
}