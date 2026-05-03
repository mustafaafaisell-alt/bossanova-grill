---
Task ID: 2
Agent: main
Task: Upgrade BOSSA NOVA Grill website from "good" to 10/10 sellable demo per client audit

Work Log:
- Updated layout.tsx: Replaced Toaster (shadcn) with Sonner Toaster + ThemeProvider from next-themes (dark/light mode)
- Updated header.tsx: Added sun/moon theme toggle button (CSS-only, no hydration issues), theme-aware nav text colors, added "Find Us" nav link, responsive mobile sheet with theme support
- Updated globals.css: Restored standard shadcn light/dark theme tokens (kept restaurant-themed dark variant), added dark-mode-only custom scrollbar
- Created ambiance-section.tsx: Restaurant interior photo gallery with 4 Unsplash images, masonry grid layout (2+2), hover effects with camera overlay text
- Created location-section.tsx: Google Maps iframe embed of Hohlstrasse 18, Zurich, plus 3 quick-action cards (Call with tel:, Address with directions link, Hours) and "Get Directions" CTA button
- Updated reservation-section.tsx: Replaced inline success state with sonner toast notification ("Demo mode: This request would be sent to BOSSA NOVA Grill via email"), added tel: link for phone number, mailto: for email, Google Maps link for address, "Tap to call on mobile" hint, shadow + translate hover effects on info cards
- Updated highlights-section.tsx: Added glow effect on hover (bg-amber-500/3%), hover:-translate-y-1 lift, hover:shadow-xl with amber shadow, cursor-default
- Updated reviews-section.tsx: Enhanced hover with lift (-translate-y-1), shadow-xl, glow effect, Google Reviews badge now links to actual Google Maps page
- Updated menu-section.tsx: Added hover:-translate-y-0.5 and shadow-xl to menu cards, increased image zoom duration to 700ms, added empty state message for filters, added beverage images
- Updated footer.tsx: Added "Call Now" button with tel: link in CTA banner, tel: and mailto: links on contact info, "Find Us" quick link, Impressum link, hover:text-amber-500 on all footer links
- Updated hero-section.tsx: Added floating particle effects, tel: and Google Maps links on stats, improved button styling with backdrop-blur
- Updated page.tsx: Added AmbianceSection and LocationSection in proper order (after highlights, before reviews; and after reservation respectively)
- Fixed ESLint: Replaced useState+useEffect mounted pattern with CSS-only dark:hidden/hidden dark:inline approach for theme toggle

Stage Summary:
- All 8 audit items addressed: Google Maps embed, phone tel: links, toast notifications, dark/light mode toggle, enhanced hover effects, restaurant photo gallery, more images, complete interactive footer
- Lint passes cleanly, dev server compiles successfully
- Website now meets premium sellable standard with conversion-focused interactive elements
