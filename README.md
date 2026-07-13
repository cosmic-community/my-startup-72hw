# My Startup

![App Preview](https://imgix.cosmicjs.com/c3858490-7e8a-11f1-a3cf-2f9ee2d50481-autopilot-photo-1454165804606-c3d57bc86b40-1783926987602.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, and fully responsive company website built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com). Showcase your services, team members, case studies, testimonials, features, pricing, and blog posts—all managed through your Cosmic bucket.

## Features

- 🏠 **Dynamic Homepage** — Hero, features, services, testimonials, pricing, and featured case studies
- 🛠️ **Services** — Browse all services with detailed pages
- 👥 **Team Members** — Meet the team with roles, bios, and social links
- 📁 **Case Studies** — Client success stories with challenge/solution/results
- 💬 **Testimonials** — Customer quotes with avatars, roles, and companies
- 💰 **Pricing Tiers** — Clean pricing cards with highlighted plans
- 📝 **Blog** — Full blog listing and individual article pages
- ⭐ **Features** — Highlight product/company capabilities
- 📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop
- ⚡ **Server Components** — Fast, SEO-friendly server-side rendering

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a54903f67f2f6a3f805ef4f&clone_repository=6a5491a767f2f6a3f805efac)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a startup product website with features, pricing tiers, team members, blog posts, and customer testimonials.
>
> User instructions: A company website with services, team members, case studies, and testimonials"

### Code Generation Prompt

> Build a Next.js application for a company website called "My Startup". The content is managed in Cosmic CMS with the following object types: features, pricing-tiers, team-members, blog-posts, testimonials, services, case-studies. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A company website with services, team members, case studies, and testimonials

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with a bucket containing the object types listed above

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set your environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Run the development server:
   ```bash
   bun dev
   ```
5. Open [http://localhost:3000](http://localhost:3000)

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all services with depth for connected objects
const response = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

const services = response.objects

// Fetch a single blog post by slug
const { object: post } = await cosmic.objects
  .findOne({ type: 'blog-posts', slug: 'my-post' })
  .depth(1)
```

## Cosmic CMS Integration

This app uses the following object types from your Cosmic bucket:

- **features** — title, description, icon, image
- **pricing-tiers** — name, price, billing_period, description, features_included, highlighted, button_label
- **team-members** — name, role, bio, photo, linkedin_url, twitter_url
- **blog-posts** — title, excerpt, content, featured_image, author, publish_date
- **testimonials** — name, role, company, quote, avatar
- **services** — title, short_description, icon, details, image
- **case-studies** — title, client_name, challenge, solution, results, hero_image

All data is fetched server-side using the [Cosmic SDK](https://www.cosmicjs.com/docs). Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel
1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables: `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`
4. Deploy

### Netlify
1. Push your code to GitHub
2. Import the project in [Netlify](https://netlify.com)
3. Add the same environment variables
4. Deploy
<!-- README_END -->