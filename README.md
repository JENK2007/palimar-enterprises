# Palimar Enterprises — Premium Corporate Landing Page

A dark luxury corporate landing page built with **React + Vite + Tailwind CSS + Framer Motion**.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build for Production

```bash
npm run build
npm run preview   # preview production build locally
```

## 🌐 Deploy to Vercel

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Vercel auto-detects Vite — click **Deploy**
5. Connect your custom domain in **Project Settings → Domains**

## 🗂️ Project Structure

```
palimar-enterprises/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Glassmorphism navbar + mobile menu
│   │   ├── Hero.jsx            # Animated cinematic hero section
│   │   ├── TrustBanner.jsx     # Stats / trust pillars
│   │   ├── Services.jsx        # 6 premium service cards
│   │   ├── Reviews.jsx         # Client testimonial carousel
│   │   ├── Contact.jsx         # Inquiry form + WhatsApp integration
│   │   ├── SuccessModal.jsx    # Animated success popup
│   │   ├── Footer.jsx          # Full footer with links & hours
│   │   ├── WhatsAppFloat.jsx   # Floating WhatsApp CTA button
│   │   ├── Logo.jsx            # PE logo component
│   │   ├── SectionHeader.jsx   # Reusable section title
│   │   └── useReveal.js        # Scroll-reveal intersection hook
│   ├── styles/
│   │   └── globals.css         # Tailwind + custom CSS utilities
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## ✅ Features

- **Dark luxury theme** with gold gradients and glassmorphism
- **Fully responsive** — mobile, tablet, desktop
- **Animated hero** with floating particles and cinematic overlays
- **6 premium service cards** with hover animations
- **Testimonial carousel** with auto-play
- **Inquiry form** with WhatsApp auto-fill on submit
- **Animated success modal** with auto-close
- **Floating WhatsApp button** with tooltip
- **Scroll-reveal animations** on all sections
- **Smooth scroll navigation**
- **Premium navbar** with hamburger mobile menu

## 📞 Contact Actions

| Action | Target |
|--------|--------|
| WhatsApp | https://wa.me/917019397459 |
| Call | tel:+917019397459 |
| Email | palimarenterprises@gmail.com |
| Maps | https://maps.google.com/?q=Palimar+Enterprises+Peenya+Bengaluru |

## 🔧 Customization

- Update contact details in `Contact.jsx` and `Footer.jsx`
- Add real Google Reviews via the API in `Reviews.jsx`
- Swap logo text in `Logo.jsx`
- Adjust colors in `tailwind.config.js` and `globals.css`
