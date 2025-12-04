# 🦁 Korlie Website

> **Building a Future Where Everyone Is Included**

A modern, responsive corporate website for Korlie Limited - a technology company providing innovative digital solutions in software development, payment services, IT consulting, cyber security, and IT management.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.14-blue)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Navigation Structure](#navigation-structure)
- [Page Documentation](#page-documentation)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Contact](#contact)

---

## 🌟 Overview

Korlie Website is a fully responsive, modern web application built with React, TypeScript, and Tailwind CSS. The website showcases Korlie Limited's services, projects, team, and provides multiple ways for clients to get in touch.

**Live Development Server:** `http://localhost:5000`

---

## ✨ Features

- 🎨 **Modern UI/UX** - Premium design with smooth animations and transitions
- 📱 **Fully Responsive** - Optimized for all devices (mobile, tablet, desktop)
- ⚡ **Fast Performance** - Built with Vite for optimal loading speeds
- 🎭 **Smooth Animations** - Framer Motion for engaging user interactions
- 🌐 **SEO Optimized** - Proper meta tags and semantic HTML
- ♿ **Accessible** - WCAG compliant with proper ARIA labels
- 🎯 **Type Safe** - Full TypeScript implementation

---

## 🛠️ Tech Stack

### Core
- **React 19.2.0** - UI library
- **TypeScript 5.6.3** - Type safety
- **Vite 7.1.9** - Build tool
- **Wouter** - Lightweight routing

### Styling
- **Tailwind CSS 4.1.14** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

### UI Components
- **Radix UI** - Accessible component primitives
- **shadcn/ui** - Re-usable components

### Additional Tools
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **date-fns** - Date utilities
- **Recharts** - Data visualization

---

## 🧭 Navigation Structure

### Main Navigation Bar

#### **Company Dropdown**
- **About Us** - Company story and mission
- **Our Team** - Leadership and team members
- ~~**Careers**~~ *(Temporarily Hidden)* - Join Korlie

#### **Services Dropdown**
- **Software Development** - Custom apps & platforms
- **Payment Services** - Secure transactions
- **IT Consulting** - Strategic guidance
- **Cyber Security** - Protection & compliance
- **IT Management** - Infrastructure support

#### ~~Marketing & Events~~ *(Temporarily Hidden)*
- ~~Events Gallery~~ - Browse our work
- ~~Testimonials~~ - Client success stories

#### **Gov Tech Solution Dropdown**
- **WanGov** - Government services portal
- **GovPay** - Government payment platform

#### **Project Dropdown**
- **Tenkipay** - Payment solutions (External)
- **Adrehs** - Mobile services (External)
- ~~**Solutions**~~ *(Temporarily Hidden)* - Technology solutions

#### **Contact**
- Direct link to contact page

---

## 📄 Page Documentation

### 🏠 **Home** (`/`)
**Purpose:** Landing page and company introduction

**Sections:**
- **Hero Section** - Main value proposition with CTA buttons
- **Core Services Preview** - Showcases 3 main services (Software Development, Payment Services, IT Consulting)
- **Statistics/Impact** - Key metrics (4+ Years Experience, 20+ Enterprise Clients)
- **Why Choose Us** - Four key differentiators with visual content
- **CTA Section** - Call-to-action for business transformation

**Key Features:**
- Animated background with particles
- Parallax image effects
- Smooth scroll animations
- Responsive grid layouts

---

### 👥 **About** (`/about`)
**Purpose:** Company story, mission, and values

**Content:**
- Company background and history
- Mission statement
- Core values and principles
- Company culture
- What sets Korlie apart

**Design Elements:**
- Rich visual storytelling
- Team imagery
- Timeline or milestone sections

---

### 👨‍💼 **Team** (`/team`)
**Purpose:** Showcase leadership and team members

**Content:**
- Team member cards (without job titles/roles)
- Professional photos
- Social media links for each member
- Modern, professional layout

**Features:**
- Hover animations
- Responsive grid (adjusts for mobile, tablet, desktop)
- Social media integration

---

### 💼 **Careers** (`/careers`)
**Purpose:** Current job opportunities and company culture

**Content:**
- Why work at Korlie
- Company benefits
- Open positions
- Application process
- Company culture highlights

**Status:** ⚠️ *Currently hidden from navigation*

---

### 🛠️ **Services** (`/services`)
**Purpose:** Overview of all service offerings

**Services Listed:**
1. **Software Development**
2. **Payment Services**
3. **IT Consulting**
4. **Cyber Security**
5. **IT Management**

**Features:**
- Service cards with icons
- Detailed descriptions
- Links to individual service pages
- Call-to-action buttons

---

### 📋 **Service Detail Pages**
**Purpose:** In-depth information about each service

**Routes:**
- `/services/software-development`
- `/services/payment-services`
- `/services/it-consulting`
- `/services/cyber-security`
- `/services/it-management`

**Content:**
- Service overview
- Key features and benefits
- Technologies used
- Case studies or examples
- Contact form or CTA

---

### 💡 **Solutions** (`/solutions`)
**Purpose:** Technology solutions and innovations

**Content:**
- Custom solution offerings
- Technology stack
- Integration capabilities
- Industry-specific solutions
- Background: Korlie logo watermark

**Status:** ⚠️ *Currently hidden from navigation*

---

### 📸 **Marketing Event Gallery** (`/marketing-event/gallery`)
**Purpose:** Visual showcase of past events and marketing activities

**Content:**
- Event photo galleries
- Event categories
- Professional event photography
- Responsive image grid

**Features:**
- Image lightbox/modal
- Filtering by event type
- Lazy loading images

**Status:** ⚠️ *Currently hidden from navigation*

---

### 💬 **Marketing Event Testimonials** (`/marketing-event/testimonials`)
**Purpose:** Client testimonials and success stories

**Content:**
- Client testimonials
- Team member testimonials
- Photo testimonials
- Video testimonials (if applicable)

**Features:**
- Star ratings
- Client logos
- Animated cards
- Carousel/slider

**Status:** ⚠️ *Currently hidden from navigation*

---

### 📞 **Contact** (`/contact`)
**Purpose:** Get in touch with Korlie

**Contact Methods:**
- ✉️ **Email:** info@korlie.com *(Enhanced, prominent display)*
- ~~📱 **Phone:**~~ *(Temporarily disabled)*
- 📍 **Address:** 59 Old Railway Line Wilberforce, Freetown, Sierra Leone
- 🕐 **Business Hours:** Mon-Fri: 9:00 AM - 5:00 PM, Sat: 10:00 AM - 2:00 PM

**Social Media:**
- LinkedIn
- Twitter
- Facebook
- Instagram

**Features:**
- Google Maps integration (interactive)
- One-click directions
- Enhanced email card design
- Social media links
- Beautiful gradient background

---

### ⚖️ **Legal** (`/legal`)
**Purpose:** Legal information and policies

**Content:**
- Terms of Service
- Privacy Policy
- Cookie Policy
- Data Protection
- Disclaimer

---

### 🌟 **Testimonials** (`/testimonials`)
**Purpose:** General client testimonials and reviews

**Content:**
- Client success stories
- Star ratings
- Client logos
- Industry-specific testimonials

**Features:**
- Filterable testimonials
- Animated cards
- Video testimonials support

---

### 🚫 **404 Not Found** (`/404`)
**Purpose:** Error page for invalid routes

**Content:**
- Friendly error message
- Navigation links back to main pages
- Search functionality (optional)

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/korlie-website.git
   cd korlie-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5000
   ```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 📁 Project Structure

```
korlie-website/
├── client/
│   ├── src/
│   │   ├── assets/              # Images, logos, generated images
│   │   │   ├── generated_images/
│   │   │   └── logo/
│   │   ├── components/          # React components
│   │   │   ├── layout/         # Layout components (Navbar, Footer)
│   │   │   └── ui/             # UI components (buttons, cards, etc.)
│   │   ├── context/            # React context providers
│   │   ├── hooks/              # Custom React hooks
│   │   ├── lib/                # Utility functions
│   │   ├── pages/              # Page components
│   │   │   ├── home.tsx
│   │   │   ├── about.tsx
│   │   │   ├── team.tsx
│   │   │   ├── careers.tsx
│   │   │   ├── services.tsx
│   │   │   ├── service-detail.tsx
│   │   │   ├── solutions.tsx
│   │   │   ├── contact.tsx
│   │   │   ├── marketing-event-gallery.tsx
│   │   │   ├── marketing-event-testimonials.tsx
│   │   │   ├── testimonials.tsx
│   │   │   ├── legal.tsx
│   │   │   └── not-found.tsx
│   │   ├── App.tsx             # Main app component with routing
│   │   ├── main.tsx            # Application entry point
│   │   └── index.css           # Global styles
│   └── public/                 # Static assets
├── package.json                # Dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── vite.config.ts             # Vite configuration
└── README.md                  # This file
```

---

## 🎨 Design Philosophy

### Colors
- **Primary Blue:** Modern, trustworthy, professional
- **Gradient Accents:** Blue to cyan for visual interest
- **Dark Backgrounds:** Premium feel with white text
- **Light Sections:** Clean, white backgrounds with dark text

### Typography
- **Headings:** Bold, large, attention-grabbing
- **Body Text:** Readable, comfortable spacing
- **Responsive Sizes:** Scales beautifully across devices

### Animations
- **Framer Motion:** Smooth page transitions
- **Hover Effects:** Interactive feedback
- **Scroll Animations:** Elements appear as you scroll
- **Particle Effects:** Dynamic backgrounds

---

## 🔄 Current Status

### Active Pages
✅ Home  
✅ About  
✅ Team  
✅ Services (all 5 service pages)  
✅ Contact  
✅ Legal  
✅ Testimonials  
✅ Gov Tech Solutions (external links)  
✅ Projects (Tenkipay, Adrehs - external)  

### Temporarily Hidden
⚠️ Careers (code preserved, commented out)  
⚠️ Marketing & Events section (code preserved, commented out)  
⚠️ Solutions (code preserved, commented out)  

### Disabled Features
⚠️ Phone number on Contact page (code preserved, commented out)

---

## 📱 Responsive Breakpoints

- **Mobile:** < 640px (sm)
- **Tablet:** 640px - 1024px (md - lg)
- **Desktop:** 1024px - 1280px (lg - xl)
- **Large Desktop:** > 1280px (xl - 2xl)

---

## 📧 Contact

**Korlie Limited**

- 📍 **Address:** 59 Old Railway Line Wilberforce, Freetown, Sierra Leone
- ✉️ **Email:** info@korlie.com
- 🌐 **Website:** [korlie.com](https://korlie.com)

### Social Media
- [LinkedIn](https://www.linkedin.com/company/korlie-limited)
- [Twitter](https://twitter.com/korlielimited)
- [Facebook](https://www.facebook.com/korlielimited)
- [Instagram](https://www.instagram.com/korlielimited)

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- **Radix UI** - Accessible component primitives
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide** - Beautiful icon set

---

<div align="center">
  <p><strong>Built with ❤️ by Korlie Limited</strong></p>
  <p><em>Building a Future Where Everyone Is Included</em></p>
</div>
