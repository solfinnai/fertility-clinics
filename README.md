# FertilityFinder

A comprehensive directory of fertility clinics across the United States, helping individuals and couples find the right fertility clinic for their family building journey.

## Features

- **Comprehensive Directory**: 80+ fertility clinics across 20+ US states
- **Success Rate Data**: IVF success rates by age group
- **Patient Reviews**: Real ratings and reviews from thousands of patients
- **Advanced Search**: Filter by location, specialty, insurance acceptance, and services
- **State Pages**: Dedicated pages for each state with local clinic listings
- **Mobile Responsive**: Optimized for all device sizes
- **SEO Optimized**: AI-friendly content structure with JSON-LD markup

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS 4
- **Language**: TypeScript
- **Fonts**: Inter (sans-serif) + Playfair Display (serif)
- **Deployment**: Static export ready for Vercel, Netlify, etc.

## Brand Colors

- **Primary Purple**: #7c5cbf
- **Accent Rose**: #c4637e  
- **Background Cream**: #faf7f2

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── clinics/           # Clinic directory and detail pages
│   ├── states/            # State-specific clinic listings
│   ├── about/             # About page
│   ├── layout.tsx         # Root layout with navigation
│   ├── page.tsx           # Homepage
│   ├── sitemap.ts         # XML sitemap generation
│   ├── robots.ts          # Robots.txt generation
│   └── globals.css        # Global styles
├── components/            # Reusable React components
│   ├── ClinicCard.tsx     # Clinic listing card
│   ├── SearchBar.tsx      # Search functionality
│   ├── FilterPanel.tsx    # Search filters
│   ├── RatingStars.tsx    # Star rating display
│   ├── Badge.tsx          # Clinic type badges
│   └── ...
└── data/                  # Static data files
    ├── clinics.ts         # Clinic database
    └── states.ts          # US states data
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

## Data Structure

### Clinic Interface
```typescript
interface Clinic {
  id: string;
  name: string;
  state: string;
  city: string;
  lat: number;
  lng: number;
  type: 'fertility_clinic' | 'reproductive_endocrinology' | 'ivf_center' | 'sperm_bank';
  accepts_insurance: boolean;
  payment_options: string[];
  website: string | null;
  phone: string;
  description: string;
  services: string[];
  specialties: string[];
  rating: number;
  review_count: number;
  success_rates: {
    ivf_under_35?: number;
    ivf_35_37?: number;
    ivf_38_40?: number;
    ivf_over_40?: number;
  };
  established_year: number;
  doctors_count: number;
  locations: number;
}
```

## SEO Features

- **JSON-LD Structured Data**: Rich snippets for clinics, ratings, and locations
- **Dynamic Sitemap**: Auto-generated XML sitemap for all pages
- **Meta Tags**: Optimized title and description tags for all pages
- **Open Graph**: Social media optimization
- **AI-Friendly**: llms.txt file for AI system optimization
- **Static Generation**: All pages pre-rendered for fast loading

## Deployment

The site is configured for static export and can be deployed to:

- **Vercel**: `npm run build` → automatic deployment
- **Netlify**: `npm run build` → upload `out/` folder
- **GitHub Pages**: `npm run build` → deploy `out/` folder

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Contact

Built with 🌸 by FertilityFinder