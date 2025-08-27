# PropStock Design System Guidelines

## Project Overview
PropStock is a fintech real estate co-investment platform designed to democratize property investment in South Africa. The platform features a clean, modern, credible design system optimized for trust and professionalism.

## Design System Core Principles

### Color Palette
- **Primary Blue**: `#003399` - Used for primary actions, headers, and key branding elements
- **Accent Green**: `#2ECC71` - Used for secondary actions, success states, and call-to-action elements
- **Neutral Colors**: Grayscale from `#0F172A` (darkest) to `#F1F5F9` (lightest)
- **Semantic Colors**: Success (`#22C55E`), Warning (`#F59E0B`), Error (`#EF4444`)

### Typography
- **Base Font Size**: 14px (system default)
- **Headings**: Use system font stack with medium weight (500)
- **Body Text**: Use system font stack with normal weight (400)
- **Font Hierarchy**: H1 (2xl), H2 (xl), H3 (lg), H4 (base)

### Spacing & Layout
- **Base Radius**: 12px (0.75rem)
- **Responsive Breakpoints**: Mobile-first approach
- **Container Max Width**: 6xl (1152px) for most sections
- **Section Padding**: py-20 px-4 for major sections

## Component Guidelines

### Buttons
- **Primary**: Blue background with white text for main actions
- **Secondary**: Green background with white text for supporting actions
- **Outline**: Transparent background with colored border
- **Sizes**: sm, md (default), lg for different contexts

### Cards
- **Property Cards**: Consistent aspect ratios, rounded corners, shadow for elevation
- **Content Cards**: Clean backgrounds, proper spacing, readable typography
- **Interactive Cards**: Hover states with subtle animations

### Navigation
- **Header Navigation**: Sticky positioning, clear hierarchy
- **Mobile Navigation**: Hamburger menu with smooth transitions
- **Active States**: Clear indication of current page

### Forms & Inputs
- **Input Fields**: Consistent styling with focus states
- **Labels**: Clear, medium weight typography
- **Validation**: Inline error messages with error color
- **Buttons**: Consistent with button component guidelines

## Content Guidelines

### Sample Properties
Always use these three sample properties for consistency:
1. **Braamfontein Student Lofts** - R2.5M investment, 12.5% projected ROI
2. **Rosebank Mixed-Use Tower** - R5.2M investment, 14.8% projected ROI  
3. **Cape Waterfront Suites** - R3.8M investment, 11.2% projected ROI

### Leadership Team
- **Lwazi Mkhonto** - Head of UIX
- **Dhashiel Maharaj** - Head of Strategy
- **Tshenolo Ndlokovane** - Head of Marketing

### Company Statistics
- **Total Investments**: R2.8B
- **Active Investors**: 15,000+
- **Properties Funded**: 180+
- **Average ROI**: 14.2%

## Development Guidelines

### React Components
- Use functional components with hooks
- Implement proper TypeScript typing
- Follow single responsibility principle
- Use composition over inheritance

### Styling
- Use Tailwind CSS v4 with custom CSS variables
- Avoid hardcoded colors - use CSS custom properties
- Maintain responsive design principles
- Use semantic HTML elements

### Performance
- Optimize images using ImageWithFallback component
- Lazy load components where appropriate
- Minimize bundle size
- Use proper caching strategies

### Accessibility
- Maintain proper heading hierarchy
- Use semantic HTML elements
- Ensure keyboard navigation works
- Provide alt text for images
- Maintain color contrast ratios

## Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

### Layout Patterns
- **Grid Systems**: Use CSS Grid for complex layouts
- **Flexbox**: Use for component-level layouts
- **Container Queries**: Use for responsive components
- **Mobile-First**: Design and develop mobile-first

## Animation & Interactions

### Hover States
- Subtle scale transforms (scale-105)
- Color transitions (duration-200)
- Shadow enhancements
- Opacity changes

### Loading States
- Skeleton components for content loading
- Spinner components for actions
- Progressive loading for images
- Smooth transitions between states

## File Organization

### Component Structure
```
components/
├── pages/           # Page-level components
├── ui/             # Reusable UI components (shadcn/ui)
├── figma/          # Figma-specific components
└── features/       # Feature-specific components
```

### Import Patterns
- Use relative imports for local components
- Use absolute imports for utilities
- Group imports logically (external, internal, relative)
- Use named exports for components

This design system ensures consistency, maintainability, and scalability for the PropStock platform while maintaining the professional fintech aesthetic required for user trust and engagement.