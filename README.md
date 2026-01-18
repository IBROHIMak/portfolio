# Personal IT Portfolio Website

A clean, professional portfolio website built with vanilla HTML, CSS, and JavaScript using Vite as the build tool.

## ✨ Features

- **100% Frontend Only** - No backend, APIs, or databases required
- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Clean & Professional** - Minimal design with neutral colors
- **PWA Support** - Progressive Web App with offline functionality
- **SEO Optimized** - Meta tags, sitemap, robots.txt for better search visibility
- **Loading Animation** - Smooth loading experience
- **Analytics Ready** - Google Analytics integration
- **Easy to Customize** - Projects data stored in JavaScript array for easy editing
- **Fast Performance** - Optimized for quick loading

## 🚀 New Features Added

### 1. Loading Animation
- Beautiful loading screen with progress bar
- Smooth fade-out transition
- Professional branding display

### 2. PWA (Progressive Web App)
- Service Worker for offline functionality
- App manifest for mobile installation
- Cacheable resources for faster loading
- Works offline after first visit

### 3. SEO Optimization
- Complete meta tags (Open Graph, Twitter Cards)
- Structured data markup
- Sitemap.xml for search engines
- Robots.txt for crawler instructions
- Semantic HTML structure

### 4. Analytics Integration
- Google Analytics 4 ready
- Event tracking for user interactions
- Page view tracking
- Contact link click tracking
- Project view tracking

## Sections

1. **Home** - Introduction with name and title
2. **Projects** - Showcase of completed projects with live links
3. **About** - Personal information and skills
4. **Contact** - Simple contact links (Email, Telegram, GitHub)

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- pnpm (recommended) or npm

### Installation

1. Clone or download this project
2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Start development server:
   ```bash
   pnpm dev
   ```

4. Open http://localhost:5173 in your browser

### Building for Production

```bash
pnpm build
```

The built files will be in the `dist` folder, ready for deployment.

## Customization

### Adding/Editing Projects

Edit the `projects` array in `src/main.js`:

```javascript
const projects = [
    {
        name: "Your Project Name",
        description: "Project description here",
        technologies: ["HTML", "CSS", "JavaScript"],
        liveUrl: "https://your-project-url.com"
    },
    // Add more projects...
];
```

### Personal Information

Update the following in `index.html`:
- Name in the `<h1>` tag
- Title in the `<h2>` tag  
- Introduction paragraph
- Contact links (email, Telegram, GitHub)
- Skills list in the About section

### Styling

Modify `src/style.css` to change:
- Colors and theme
- Typography
- Layout and spacing
- Animations and effects

## Deployment

This website can be deployed to any static hosting service:

- **Vercel** (recommended)
- Netlify
- GitHub Pages
- Firebase Hosting

For Vercel deployment:
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

## 🔐 Admin Panel

Sizga maxsus admin panel yaratildi! Faqat siz loyihalarni boshqarishingiz mumkin:

### Admin Panel'ga kirish:

**Yashirin usul:**
1. Header'dagi **"IA"** logosini 5 soniya ichida **5 marta** bosing
2. Admin panel avtomatik ochiladi
3. Parolni kiriting: `ibrohim2024` (o'zgartirib qo'ying!)
4. Loyihalarni boshqaring

**Xavfsizlik:**
- Hech kim "IA" logosi admin button ekanligini bilmaydi
- Oddiy click bilan bosh sahifaga o'tadi
- Faqat 5 marta tez bosish admin panel'ni ochadi

### Admin Panel Funksiyalari:
- **Loyiha qo'shish** - Yangi loyihalar qo'shish
- **Loyiha tahrirlash** - Mavjud loyihalarni o'zgartirish  
- **Loyiha o'chirish** - Keraksiz loyihalarni o'chirish
- **Parol himoyasi** - Faqat siz kirish imkoniyatiga ega

### Xavfsizlik:
- "IA" logosi yashirin admin button
- Hech kim admin panel borligini bilmaydi
- Parolni `src/admin.js` faylida o'zgartiring
- Boshqa odamlar faqat oddiy portfolio ko'radi
- Barcha ma'lumotlar brauzer xotirasida saqlanadi
- Vercel'ga deploy qilganda ham xavfsiz ishlaydi

### Parolni o'zgartirish:
`src/admin.js` faylida `adminPassword` ni o'zgartiring:
```javascript
this.adminPassword = 'yangi_parol_2024';
```

## 🔧 PWA Setup

The website is PWA-ready! Users can:
- Install it on their mobile devices
- Use it offline after first visit
- Get app-like experience

To customize PWA:
1. Update `public/manifest.json` with your details
2. Add your own app icons (72x72 to 512x512 px)
3. Modify `public/sw.js` for custom caching strategy

## 🎯 SEO Features

- **Meta Tags**: Complete Open Graph and Twitter Cards
- **Sitemap**: Auto-generated sitemap.xml
- **Robots.txt**: Search engine crawler instructions
- **Structured Data**: Schema markup ready
- **Performance**: Optimized loading and Core Web Vitals

## 📱 Installation as App

Users can install your portfolio as a mobile app:
1. Visit the website on mobile
2. Tap "Add to Home Screen" (Chrome/Safari)
3. Use like a native app with offline support