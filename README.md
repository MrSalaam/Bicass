# Biccas - Landing Page & Authentication

A modern, responsive landing page with JWT-based authentication built with Next.js 14+, TypeScript, and Tailwind CSS.

##  Live Demo

**Deployment URL:** [https://bicass-ten.vercel.app](https://bicass-ten.vercel.app)


##  Project Overview

This project is a technical assessment demonstrating:
- Pixel-perfect, responsive UI implementation from Figma design
- Secure JWT-based authentication with automatic token refresh
- Clean, maintainable code architecture using Next.js App Router
- Production-ready deployment

##  Features

### Landing Page
-  Fully responsive design (mobile, tablet, desktop)
-  Hero section with CTA
- Logo strip showcasing partners
- Support section with ratings
- Features showcase
- Benefits overview
- Pricing plans
- Comprehensive footer with newsletter signup

### Authentication
- JWT-based login with Platzi Fake API
- Secure token storage
- Protected profile page
- Automatic token refresh using Axios interceptors
- Logout functionality

## Tech Stack

- **Framework:** Next.js 16.0.6 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **State Management:** Zustand
- **HTTP Client:** Axios
- **Icons:** Lucide React
- **Deployment:** Vercel

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/MrSalaam/Bicass.git
   cd biccas
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_API_URL=https://fakeapi.platzi.com
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   
   Navigate to [http://localhost:3000](http://localhost:3000)



## Authentication Flow

### Test Credentials
Use any valid credentials from the [Platzi Fake API](https://fakeapi.platzi.com/en/rest/auth-jwt/):

```
Email: john@mail.com
Password: changeme
```

### How It Works
1. User enters credentials on `/login` page
2. App sends POST request to `/auth/login`
3. Receives `access_token` and `refresh_token`
4. Tokens stored securely in localStorage
5. Protected routes require valid access token
6. Axios interceptor automatically refreshes expired tokens
7. User can view profile at `/profile` with authenticated data

## Project Structure

```
biccas/
├── app/
│   ├── page.tsx              # Landing page
│   ├── login/
│   │   └── page.tsx          # Login page
│   ├── profile/
│   │   └── page.tsx          # Protected profile page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── landing/              # Landing page components
│   │   ├── Hero.tsx
│   │   ├── LogoStrip.tsx
│   │   ├── Support.tsx
│   │   ├── Features.tsx
│   │   ├── Benefits.tsx
│   │   ├── Pricing.tsx
│   │   └── Footer.tsx
│   ├── auth/
│   │   └── LoginForm.tsx     # Login form component
│   ├── profile/
│   │   └── ProfileCard.tsx   # Profile display component
│   └── common/
│       ├── Button.tsx
│       └── Navbar.tsx
├── lib/
│   ├── axios.ts              # Axios instance with interceptors
│   └── auth.ts               # Auth utilities
├── store/
│   └── authStore.ts          # Zustand auth store
├── types/
│   └── index.ts              # TypeScript type definitions
└── hooks/
    └── useAuth.ts            # Auth hook
```

##  Design Implementation

The UI is implemented based on the [Figma design](https://www.figma.com/design/3UaDyCW4c1AaQ3NU46tEEj/Landing-Pages---Task) with:
- Pixel-perfect accuracy
- Responsive breakpoints: 375px (mobile), 768px (tablet), 1440px+ (desktop)
- Smooth animations and hover states
- Accessible color contrast and typography

## Deployment

### Deploy to Vercel

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Follow the prompts** and your app will be live!

Alternatively, deploy via [Vercel Dashboard](https://vercel.com/new):
1. Import your GitHub repository
2. Vercel auto-detects Next.js configuration
3. Add environment variables if needed
4. Deploy!

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

##  Security Considerations

- Tokens stored in localStorage (consider httpOnly cookies for production)
- Axios interceptors handle token refresh automatically
- Protected routes redirect to login if unauthenticated
- CORS handled by Next.js API configuration

##  Responsive Design

The application is fully responsive with breakpoints:
- **Mobile:** 320px - 767px (single column layouts, compact spacing)
- **Tablet:** 768px - 1023px (2-column grids, medium spacing)
- **Desktop:** 1024px+ (full multi-column layouts, generous spacing)

All components adapt seamlessly across device sizes with no horizontal scrolling.

## Contributing

This is a technical assessment project. For questions or feedback, please contact the development team.

## License
This project is created for educational and assessment purposes.

---
