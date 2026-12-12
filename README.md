# Velocity Gear Playground

> **Role:** Act as a Senior Creative Frontend Developer, UI/UX Designer, and WebGL/Three.js Specialist.
> **Objective:** Build a vibrant, colorful, high-energy, frontend-only **3D scroll-based sports e-commerce web application** selling **sports shoes, sports accessories, and athletic equipment**.
> **Tech Stack:**
> * **Framework:** React (Vite or Next.js) with TypeScript
> * **Styling:** Tailwind CSS + Framer Motion (for smooth UI transitions, hover effects, and micro-interactions)
> * **3D & Smooth Scroll Engine:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), GSAP (`gsap` + `ScrollTrigger`), and Lenis (`@studio-freight/lenis`) for ultra-smooth inertial scrolling.
> * **State Management:** Zustand (persisted in `localStorage` so Cart, Wishlist, Compare, and Admin edits work seamlessly without a backend).
> * **Icons & Charts:** Lucide React + Recharts (for Admin/User analytics).
> 
> 
> **Visual & Design Direction:**
> * **Color Palette & Vibe:** Bold, energetic, and colorful athletic aesthetic. Use a deep midnight-navy/charcoal base (`#0B0F19`) contrasted with vibrant, dynamic gradient meshes (Electric Cyan `#00F5D4`, Hyper Coral `#FF3366`, Volt Yellow `#FEE440`, and Neon Purple `#9B5DE5`) using glassmorphism (`backdrop-blur-md`) cards.
> * **Smooth Scrolling:** Implement Lenis smooth scroll globally so scrolling feels fluid, responsive, and effortless.
> 
> 
> **Product Catalog Requirements (Minimum 15 Real Products):**
> Create a comprehensive mock database (`products.ts`) containing **at least 15 real-world sports products** across 3 categories (**Sports Shoes**, **Sports Accessories**, **Sports Gear**). Use real product names, realistic pricing, specs (weight, material, sport type, rating), multiple color variants, and **real, valid, high-resolution Unsplash image URLs** (no broken links or placeholder boxes).
> * *Examples to include:* Nike Air Zoom Pegasus 41, Adidas Ultraboost Light, Hoka Clifton 9, Under Armour Curry 11, Wilson Evolution Basketball, Adidas Al Rihla Pro Soccer Ball, Yonex Astrox 99 Badminton Racket, Garmin Forerunner 265 Smartwatch, Bose Sport Earbuds, Theragun Prime Massage Gun, Manduka PRO Yoga Mat, Yeti Rambler 26oz Bottle, Nike Elite Crew Socks, Oakley Radar EV Path Sunglasses, Bowflex SelectTech Dumbbells.
> 
> 
> **Required Pages & Interactive Features:**
> 1. **Home Page (3D Scroll-Driven Experience):**
> * **Hero Section:** Full-screen interactive 3D stage featuring a detailed 3D sports sneaker or basketball/accessory floating over a vibrant, animated gradient aura.
> * **Scroll-Linked Reveals:** As the user smoothly scrolls down, GSAP ScrollTrigger rotates, zooms, and repositions the 3D model while sequentially revealing floating glassmorphic feature callouts (e.g., *"Ultra-Light Carbon Plate"*, *"360° Breathable Mesh"*, *"Explosive Energy Return"*), followed by trending category portals, featured products carousel, and brand highlights.
> 
> 
> 2. **Shop Page:**
> * Interactive sidebar/top filter bar (filter by Category, Brand, Price Range slider, Rating, and Sort by Price/Popularity).
> * Real-time search bar, grid/list view toggle, and colorful product cards with quick actions: *Add to Cart*, *Add to Wishlist (Heart)*, and *Add to Compare*.
> 
> 
> 3. **Product Details Page (`/product/:id`):**
> * Interactive gallery (switching between high-res product photos and an interactive 3D/360° preview inspect mode), size/color selector, detailed technical specs table, customer reviews section, and "Related Gear" recommendations.
> 
> 
> 4. **Wishlist & Compare Page:**
> * **Tab 1 (Wishlist):** Saved items grid with one-click *"Move to Cart"* or *"Remove"*.
> * **Tab 2 (Side-by-Side Compare):** Compare up to 3 selected products in a clean, colorful comparison matrix highlighting Price, Weight, Material, Rating, Sport Category, and Key Features.
> 
> 
> 5. **Cart & Checkout Drawer/Page:**
> * Slide-over cart drawer + full Cart page with quantity steppers, promo code input (e.g., `SPORT20` for 20% off), live subtotal/tax calculation, and a multi-step mock checkout flow with order confirmation animation.
> 
> 
> 6. **User Dashboard:**
> * Profile overview, Order History with visual status trackers (Processing, Shipped, Delivered), Saved Addresses, and personalized gear recommendations.
> 
> 
> 7. **Admin Dashboard:**
> * Interactive analytics cards (Total Revenue, Orders, Active Users, Sales Chart).
> * **Full Frontend CRUD Inventory Manager:** A searchable table of all 15+ products where the admin can **Add a New Product**, **Edit existing prices/stock**, or **Delete products**—with changes immediately updating the live Shop page via Zustand state.
> 
> 
> 
> 
> **Code Quality Rules:**
> * Ensure the 3D canvas uses clean procedural/primitive Three.js geometry or reliable open-source `.glb` fallbacks with custom PBR shaders/materials so the 3D scene **never crashes or shows a blank screen** if an external model URL fails.
> * Make the entire UI 100% mobile-responsive with a sleek floating navigation bar showing live badge counts for Cart, Wishlist, and Compare.
> 
> 
> **Execution Step 1:** Start by generating the project folder structure, the `products.ts` file with all 15+ real products and valid Unsplash image URLs, the Zustand store, and the complete **3D Scroll-Based Home Page**.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/289a2e2a-a702-4ada-be45-d9074abf5532).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
