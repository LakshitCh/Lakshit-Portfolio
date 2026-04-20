<div align="center">
  <br />
  <h1>Portfolio</h1>
  <p>
    <strong>A high-performance, cinematic, interactive portfolio built with Next.js 16, Framer Motion, and Supabase.</strong>
  </p>
  <p>
    <a href="https://lakshit-portfolio-pi.vercel.app" target="_blank"><strong>View Live Deployment ↗</strong></a>
  </p>
  <br />
</div>

## ✨ Overview

This repository contains the source code for my personal portfolio. Designed to deliver a high-end, storytelling-driven web experience, it shifts away from standard grid portfolios by integrating interactive physics, custom 3D integrations via Spline, and buttery-smooth micro-animations.

The project features a full **Content Management System (CMS)** powered by Supabase and protected by Next.js Server-Side Middleware, allowing me to update my projects, skills, and bio directly from an embedded `/admin` dashboard without redeploying the codebase.

## 🚀 Key Features

- **Cinematic Dark Mode**: High-contrast `#050505` motif combined with subtle SVG noise overlays for an editorial, film-like grain texture.
- **Interactive Physics Engine**: A custom built, highly performant HTML5 `<canvas>` particle constellation that actively repels from the user's cursor.
- **Spline 3D Integration**: Seamlessly embeds interactive 3D assets into the hero section with complex `mix-blend-mode` contrasting.
- **Magnetic Interface**: Custom cursor logic with spring physics, where CTAs and social icons dynamically pull toward the user's mouse.
- **Secure Admin Dashboard**: Full CRUD functionality to manage portfolio data on the fly.
- **Email Integration**: Direct email integration via Web3Forms, styled with raw, transparent boundaries to emphasize typography over boxed forms.

## 🛠️ Technology Stack

**Frontend & Visuals**
* **Next.js 16 (App Router)** - React framework for production
* **Tailwind CSS (v4)** - Utility-first styling
* **Framer Motion** - Kinematic animations, micro-interactions, and scroll events
* **@splinetool/react-spline** - 3D scene rendering

**Backend & Auth**
* **Supabase** - PostgreSQL database, Authentication (RLS protected)
* **Next.js Middleware** - Server-side route protection
* **Web3Forms** - Contact API

## ⚙️ Running Locally

Want to run this locally? Make sure you have Node installed.

1. **Clone the repository**
   ```bash
   git clone https://github.com/LakshitCh/Lakshit-Portfolio.git
   cd Lakshit-Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**
   Create a `.env.local` file in the root directory and add your keys:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_key
   ```
   *(Note: The app will run dynamically without Supabase keys by using fallback placeholder data, but the `/admin` dashboard will redirect to login).*

4. **Start the development server**
   ```bash
   npm run dev
   ```
   *Visit `http://localhost:3000` to view the app.*

## 🔒 Database Architecture (Supabase SQL)

The backend utilizes strict **Row Level Security (RLS)**. All public operations (`SELECT`) are permitted, while all mutation operations (`INSERT`, `UPDATE`, `DELETE`) require a validated JWT issued by Supabase matching an `authenticated` Admin role. 

The initial database schema, including RLS rules and starter injection, can be fully inspected in the source code at `src/lib/supabase/schema.sql`.

## 📄 License & Credits

Designed, engineered, and maintained by **[Lakshit Choudhary](https://github.com/LakshitCh)**.

*Feel free to explore the codebase for educational purposes or to draw inspiration for your own animations!*
