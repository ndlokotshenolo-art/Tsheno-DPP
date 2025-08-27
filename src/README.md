# PropStock - Property Co-Investment Platform

A modern fintech platform that democratizes property investment in South Africa through transparent co-investment opportunities.

## 🏢 About PropStock

PropStock is a comprehensive property co-investment platform designed to make real estate investment accessible to everyday South Africans. Our platform features a clean, modern design with a professional blue/green color palette and provides a complete user journey from browsing properties to making investments.

## ✨ Features

- **Property Marketplace**: Browse curated investment opportunities
- **Investment Tracking**: Monitor your portfolio performance
- **Transparent Financials**: Detailed property analytics and projections
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Modern UI**: Built with React, TypeScript, and Tailwind CSS

## 🚀 Technology Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom design system with shadcn/ui
- **Icons**: Lucide React
- **Charts**: Recharts
- **Build Tool**: Vite
- **Animations**: Motion (Framer Motion)
- **Deployment**: Netlify

## 🎨 Design System

### Color Palette
- Primary Blue: `#003399`
- Accent Green: `#2ECC71`
- Supporting neutrals and semantic colors

### Typography
- Headings: Montserrat-inspired weights
- Body text: Open Sans-inspired system fonts
- Base font size: 14px

## 📱 Pages

- **Home**: Landing page with hero section and key features
- **Opportunities**: Property investment marketplace
- **How It Works**: Platform explanation and process
- **Insights**: Market analysis and educational content
- **Pricing**: Platform fees and pricing structure
- **About**: Company information and leadership team
- **Contact**: Get in touch forms and information
- **Dashboard**: Investment portfolio tracking

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/ndlokotshenolo-art/UIX-DPP.git
cd UIX-DPP
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 🚀 Deployment

This project is optimized for deployment on **Netlify** with automatic deployments from GitHub.

### Deploy to Netlify:

#### Option 1: Netlify Dashboard (Recommended)
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) and sign up/login
3. Click "New site from Git"
4. Connect to GitHub and select your `UIX-DPP` repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: `18`
6. Click "Deploy site"

#### Option 2: Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize and deploy
netlify init
netlify deploy --prod
```

#### Option 3: Deploy Button
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/ndlokotshenolo-art/UIX-DPP)

### Automatic Deployments
Once connected, every push to your `main` branch automatically triggers a new deployment.

### Custom Domain
1. In Netlify dashboard, go to Site settings → Domain management
2. Add your custom domain
3. Configure DNS as instructed
4. SSL certificate is automatically provisioned

## 📊 Sample Properties

The platform includes sample data for three featured properties:
- **Braamfontein Student Lofts**: R2.5M investment opportunity
- **Rosebank Mixed-Use Tower**: R5.2M premium investment
- **Cape Waterfront Suites**: R3.8M coastal property

## 👥 Leadership Team

- **Lwazi Mkhonto** - Head of UIX
- **Dhashiel Maharaj** - Head of Strategy  
- **Tshenolo Ndlokovane** - Head of Marketing

## 🏗️ Architecture

### File Structure
```
UIX-DPP/
├── components/          # React components
│   ├── ui/             # shadcn/ui components
│   └── figma/          # Figma-specific components
├── styles/             # Global CSS and design tokens
├── guidelines/         # Design system documentation
├── public/            # Static assets
├── netlify.toml       # Netlify configuration
└── package.json       # Dependencies and scripts
```

### Key Features
- **Client-side routing** with proper history API support
- **Responsive design** with mobile-first approach
- **Performance optimized** with code splitting and lazy loading
- **SEO ready** with proper meta tags and structure
- **PWA ready** with service worker support

## 🔧 Configuration Files

- `netlify.toml` - Netlify deployment configuration
- `vite.config.ts` - Vite build configuration
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.js` - Tailwind CSS configuration

## 🤝 Contributing

This is a prototype/demo project. For contributions or inquiries, please reach out through the contact information provided.

## 📄 License

This project is for educational and demonstration purposes.

## 🔗 Links

- [Live Demo](https://propstock-platform.netlify.app) *(Will be available after deployment)*
- [GitHub Repository](https://github.com/ndlokotshenolo-art/UIX-DPP)
- [Design System Documentation](./guidelines/Guidelines.md)

## 📈 Performance

The platform is optimized for:
- **Core Web Vitals** compliance
- **Lighthouse** scores of 90+
- **Fast loading** with CDN distribution
- **Mobile performance** optimization

---

Built with ❤️ for the South African fintech ecosystem.