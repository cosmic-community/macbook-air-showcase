# MacBook Air Showcase

![MacBook Air Showcase](https://imgix.cosmicjs.com/8a9b7a10-b494-11f0-96ec-67710e5c8440-photo-1517336714731-489689fd1ca8-1761721037439.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A premium, professionally designed website showcasing the MacBook Air with stunning 3D animations, smooth scrolling effects, and an immersive user experience. Built with Next.js 16 and powered by Cosmic CMS.

## ✨ Features

- **Immersive Hero Sections** - Dynamic hero banners with background images and custom styling
- **Product Showcase** - Beautiful product galleries with detailed specifications
- **Feature Highlights** - Categorized feature sections with imagery and descriptions
- **Smooth Animations** - Premium CSS animations and scroll effects
- **Responsive Design** - Optimized for all screen sizes and devices
- **CMS-Powered** - All content managed through Cosmic CMS
- **TypeScript** - Fully typed for enhanced developer experience
- **Modern Stack** - Built with Next.js 16, React 19, and Tailwind CSS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6901ba1c271316ad9f4cbc02&clone_repository=6901bbe3271316ad9f4cbc2f)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Build a 3d animated website for Apple macbook air with Professional and attractive interface and ui with all the working features"

### Code Generation Prompt

> "Based on the content model I created for 'Build a 3d animated website for Apple macbook air with Professional and attractive interface and ui with all the working features', now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🚀 Technologies Used

- **Next.js 16** - React framework with App Router
- **React 19** - Latest React with Server Components
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic CMS** - Headless CMS for content management
- **Framer Motion** - Animation library (optional enhancement)

## 📋 Prerequisites

- Node.js 18+ or Bun runtime
- A Cosmic account with the MacBook Air content model
- Git for version control

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd macbook-air-showcase
```

2. **Install dependencies**
```bash
bun install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
```

4. **Run the development server**
```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📚 Cosmic SDK Examples

### Fetching Products
```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Hero Sections
```typescript
const { objects: heroSections } = await cosmic.objects
  .find({ 
    type: 'hero-sections',
    'metadata.active': true 
  })
  .props(['id', 'title', 'metadata'])
  .depth(1)
```

### Fetching Features by Category
```typescript
const { objects: features } = await cosmic.objects
  .find({ 
    type: 'features',
    'metadata.category.key': 'performance'
  })
  .props(['id', 'title', 'metadata'])
  .depth(1)
```

## 🎨 Cosmic CMS Integration

This application uses three main content types from your Cosmic bucket:

### Products
- Model specifications (chip, display, memory, storage)
- Pricing and battery life information
- Product images and hero images
- Color options and technical specifications
- Featured product flags

### Hero Sections
- Dynamic headlines and subheadlines
- CTA text and links
- Background images or videos
- Custom text colors
- Active/inactive states
- Display order

### Features
- Feature titles and descriptions
- Feature icons and images
- Category organization (Performance, Design, Display, Battery, Connectivity)
- Display order

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
4. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository in Netlify
3. Add environment variables in Site Settings
4. Deploy!

## 📝 Environment Variables

Required environment variables:

- `COSMIC_BUCKET_SLUG` - Your Cosmic bucket slug
- `COSMIC_READ_KEY` - Your Cosmic read key

These are automatically provided when using Cosmic's deployment features.

## 🎯 Key Features Explained

### Hero Sections
The application displays active hero sections in order, featuring:
- Full-width background images with parallax effects
- Custom text colors for optimal contrast
- Call-to-action buttons linking to product pages
- Smooth scroll animations

### Product Showcase
Products are displayed with:
- High-resolution product images using imgix optimization
- Detailed specifications and pricing
- Color variant selectors
- Technical specifications in an organized format

### Feature Highlights
Features are organized by category:
- Performance features (M2 chip capabilities)
- Design features (thin, lightweight construction)
- Display features (Liquid Retina displays)
- Battery features (all-day battery life)
- Connectivity features (camera, audio, ports)

## 🔧 Customization

### Styling
The application uses Tailwind CSS with a custom configuration. Modify `tailwind.config.js` to customize:
- Color schemes
- Typography
- Spacing and layout
- Animation timing

### Content
All content is managed through Cosmic CMS. To update:
1. Log in to your Cosmic dashboard
2. Edit Products, Hero Sections, or Features
3. Changes appear immediately on the site

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Support

For issues or questions:
- Check the [Cosmic documentation](https://www.cosmicjs.com/docs)
- Visit the [Next.js documentation](https://nextjs.org/docs)
- Review the code comments for implementation details

<!-- README_END -->