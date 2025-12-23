# Design Guidelines: Modern React Application

## Design Approach
**Selected Framework:** Design System Hybrid (Material Design principles + Modern SaaS aesthetics)

**Inspiration References:** Linear (typography clarity), Vercel (minimalist layouts), Stripe (sophisticated restraint)

**Core Principles:**
- Information hierarchy through typography scale and spacing
- Clean, functional layouts with purposeful whitespace
- Professional aesthetic suitable for business applications
- Responsive-first mobile experience

---

## Typography System

**Font Stack:**
- Primary: Inter (Google Fonts) - all UI text, headings, body
- Monospace: JetBrains Mono - code snippets, technical data

**Scale:**
- Hero/Display: text-5xl to text-6xl, font-bold
- Page Headings: text-3xl to text-4xl, font-semibold
- Section Headers: text-2xl, font-semibold
- Subsections: text-xl, font-medium
- Body: text-base, font-normal
- Small/Meta: text-sm, font-normal
- Micro/Labels: text-xs, font-medium uppercase tracking-wide

**Line Heights:** Leading-tight for headings, leading-relaxed for body text

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 8, 12, 16, 24
- Component padding: p-4, p-6, p-8
- Section spacing: py-12, py-16, py-24
- Element gaps: gap-2, gap-4, gap-8

**Container Strategy:**
- Maximum width: max-w-7xl
- Content areas: max-w-4xl
- Text content: max-w-2xl
- Consistent horizontal padding: px-4 md:px-6 lg:px-8

**Grid System:**
- Feature grids: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Content layouts: grid-cols-1 lg:grid-cols-2
- Always stack to single column on mobile

---

## Component Library

**Navigation:**
- Fixed header with backdrop blur effect (backdrop-blur-sm)
- Logo left, primary nav center/right
- Mobile: Hamburger menu with slide-out drawer
- Height: h-16 on mobile, h-20 on desktop

**Buttons:**
- Primary: Solid with rounded-lg, px-6 py-3, font-medium
- Secondary: Border outline with rounded-lg, px-6 py-3
- Sizes: text-sm for compact, text-base for standard

**Cards:**
- Border style with rounded-xl
- Padding: p-6
- Shadow: subtle drop shadow
- Hover: slight lift transform and shadow increase

**Forms:**
- Input fields: rounded-lg, border, px-4 py-3
- Labels: text-sm font-medium, mb-2
- Form groups: space-y-4
- Full-width inputs on mobile, controlled width on desktop

**Data Display:**
- Tables: Striped rows, sticky headers for long lists
- Lists: Divided with borders, adequate padding between items
- Stats/Metrics: Large numbers (text-4xl font-bold) with small labels below

---

## Page Layouts

**Hero Section:**
- Height: min-h-screen with pt-32 pb-20
- Two-column layout on desktop (60/40 split)
- Left: Headline (text-5xl font-bold), subheading (text-xl), CTA buttons
- Right: Hero image or illustration
- Single column stack on mobile

**Content Sections:**
- Vertical padding: py-20
- Alternating content-image layouts
- Background variations: plain, subtle gradient

**Footer:**
- Multi-column grid: 4 columns on desktop, stack on mobile
- Links, social icons, newsletter signup
- Copyright and legal links at bottom
- Padding: py-12

---

## Images

**Hero Image:**
- Large feature image in hero section (right side on desktop, below headline on mobile)
- Dimensions: 600x800px minimum, aspect-ratio-4/5
- Style: Modern product screenshot, abstract illustration, or professional photography

**Supporting Images:**
- Feature section images: 500x400px, aspect-ratio-5/4
- Team photos: 300x300px square headshots
- Icon illustrations: 80x80px for feature cards

**Implementation:**
- Use object-cover for consistency
- Rounded corners: rounded-xl for featured images
- Lazy loading for performance

---

## Interactions

**Micro-interactions:**
- Button hover: subtle scale (hover:scale-105) and shadow increase
- Card hover: transform translateY(-2px)
- Link underlines: Animated from center outward
- Focus states: Ring with offset for accessibility

**Transitions:**
- Standard duration: duration-200
- Easing: ease-in-out
- Apply to transform, shadow, opacity properties only

---

## Responsive Behavior

**Breakpoints:**
- Mobile-first approach
- md: 768px (tablet)
- lg: 1024px (desktop)
- xl: 1280px (wide desktop)

**Key Adaptations:**
- Navigation: Hamburger below md
- Grids: Stack to single column on mobile
- Typography: Reduce heading sizes by 1-2 steps on mobile
- Spacing: Reduce section padding to py-12 on mobile
- Images: Full-width on mobile, constrained on desktop

---

This design system provides a professional, scalable foundation for a modern React application with clean aesthetics and excellent user experience across all devices.