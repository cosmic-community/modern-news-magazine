# Modern News Magazine

![App Preview](https://imgix.cosmicjs.com/91af57d0-d128-11f0-b20e-1d251587b0cd-photo-1677442136019-21780ecad995-1764863261976.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A sophisticated news magazine platform built with Next.js 16 and Cosmic CMS. Features beautiful article layouts, author profiles, and category-based navigation for a premium reading experience.

## ✨ Features

- **Featured Articles** - Hero section with latest articles and stunning imagery
- **Category Navigation** - Browse content by Technology, Business, and Lifestyle categories
- **Author Profiles** - Detailed author pages with bios, photos, and article collections
- **Rich Content Display** - Full markdown rendering with custom styling and typography
- **Responsive Design** - Mobile-first layout optimized for all devices
- **Server-Side Rendering** - Fast page loads with Next.js 16 App Router
- **Optimized Images** - Automatic image optimization using imgix parameters
- **TypeScript** - Full type safety throughout the application

## 🚀 Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6931acaf3584465d0a2f7401&clone_repository=6931ae0d3584465d0a2f742f)

## 📝 Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a news magazine with articles, authors with bios, and categories"

### Code Generation Prompt

> Based on the content model I created for "Create a news magazine with articles, authors with bios, and categories", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic SDK** - Content management integration
- **React Markdown** - Markdown content rendering
- **Remark GFM** - GitHub Flavored Markdown support

## 📋 Prerequisites

- Node.js 18+ or Bun runtime
- A Cosmic account with the news magazine content model
- Basic knowledge of Next.js and React

## 🚀 Getting Started

### Installation

1. Clone this repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📚 Cosmic SDK Examples

### Fetching Articles with Related Data

```typescript
import { cosmic } from '@/lib/cosmic'

// Get articles with author and category data
const { objects: articles } = await cosmic.objects
  .find({ type: 'articles' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1) // Include related author and category objects

// Manual sorting by published date (newest first)
const sortedArticles = articles.sort((a, b) => {
  const dateA = new Date(a.metadata?.published_date || '').getTime()
  const dateB = new Date(b.metadata?.published_date || '').getTime()
  return dateB - dateA
})
```

### Getting a Single Article

```typescript
// Find article by slug with full content
const response = await cosmic.objects.findOne({
  type: 'articles',
  slug: articleSlug
}).depth(1)

const article = response.object
```

### Filtering by Category

```typescript
// Get articles in a specific category
const { objects: articles } = await cosmic.objects
  .find({
    type: 'articles',
    'metadata.category': categoryId // Query by category ID
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## 🎨 Cosmic CMS Integration

This application uses three main content types from your Cosmic bucket:

### Articles
- **Headline** - Article title
- **Subheading** - Brief description
- **Content** - Full markdown content
- **Featured Image** - Hero image for the article
- **Author** - Related author object
- **Category** - Related category object
- **Published Date** - Publication date

### Authors
- **Name** - Author's full name
- **Bio** - Author biography
- **Photo** - Author profile picture
- **Email** - Contact email
- **Twitter Handle** - Social media handle

### Categories
- **Name** - Category name
- **Description** - Category description

All content is fetched server-side for optimal performance and SEO.

## 🌐 Deployment

### Deploy to Vercel

The easiest way to deploy this Next.js app:

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Add your environment variables in the Vercel dashboard:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
4. Deploy!

Vercel will automatically detect Next.js and configure the build settings.

### Environment Variables

Make sure to set these in your deployment platform:

- `COSMIC_BUCKET_SLUG` - Your Cosmic bucket slug
- `COSMIC_READ_KEY` - Your Cosmic read key
- `COSMIC_WRITE_KEY` - Your Cosmic write key (if needed for future features)

## 📖 Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with navigation
│   ├── page.tsx           # Homepage with featured articles
│   ├── articles/          # Article pages
│   ├── authors/           # Author profile pages
│   └── categories/        # Category listing pages
├── components/            # React components
│   ├── ArticleCard.tsx   # Article preview card
│   ├── AuthorCard.tsx    # Author profile card
│   ├── CategoryBadge.tsx # Category label
│   ├── Header.tsx        # Site header/navigation
│   ├── Footer.tsx        # Site footer
│   └── CosmicBadge.tsx   # "Built with Cosmic" badge
├── lib/                   # Utility functions
│   └── cosmic.ts         # Cosmic SDK configuration
├── types.ts              # TypeScript type definitions
└── public/               # Static assets
```

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 📄 License

MIT License - feel free to use this project for your own news magazine!

<!-- README_END -->