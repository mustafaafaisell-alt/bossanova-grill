---
Task ID: 1
Agent: main
Task: Build BOSSA NOVA Grill Brazilian Steakhouse website with 3 pages (Home, Menu, Reservation)

Work Log:
- Updated layout.tsx with dark theme (`className="dark"` on html) and restaurant metadata (title, description, OG tags)
- Updated globals.css with warm restaurant-themed dark color palette (oklch with warm hue 60)
- Added custom scrollbar styling and smooth scroll behavior
- Created src/components/restaurant/ directory with 6 component files
- Built Header component with fixed navbar, scroll detection, responsive mobile sheet menu
- Built HeroSection with background image, gradient overlay, animated accent lines, Framer Motion entrance
- Built HighlightsSection with 3 feature cards (Meats, Wine, Live Music) with staggered animations
- Built ReviewsSection with 3 Google review cards, star ratings, Google badge
- Built MenuSection with 3 categories (Meats, Buffet, Beverages), 14 total items, dietary filters (GF/DF/V/Signature), food images, prices
- Built ReservationSection with full booking form (name, email, phone, calendar date picker, guest select, time slots, special requests), loading/success states, contact info sidebar
- Built Footer with CTA banner, 4-column grid (brand, links, hours, contact), social icons
- Assembled all in page.tsx as single-page scrolling site
- Verified: lint passes cleanly, dev server compiles successfully, page returns 200 with full HTML

Stage Summary:
- Complete restaurant website built as a single-page application with smooth scrolling navigation
- All sections are animated with Framer Motion (scroll-triggered entrance animations)
- Menu section includes dietary filter system (GF, DF, Vegan/Vegetarian, Signature)
- Reservation form uses shadcn/ui Calendar date picker, Select components, and form validation
- Responsive design throughout with mobile sheet navigation
- Dark warm restaurant theme with amber accent colors
