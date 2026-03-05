<<<<<<< HEAD
# portfolio-website
My portfolio website
=======
# Modern Portfolio Website

A production-quality personal portfolio website built with modern web technologies to showcase software engineering skills and projects.

## 🚀 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: React Three Fiber & Three.js
- **Theme**: next-themes for dark/light mode
- **Icons**: Lucide React

## ✨ Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Dark/Light Theme Toggle**: Seamless theme switching
- **Smooth Animations**: Framer Motion for UI animations
- **3D Interactive Elements**: React Three Fiber for technical creativity
- **SEO Optimized**: Fast loading and search engine friendly
- **Modern UI/UX**: Clean, professional design that impresses recruiters

## 📁 Project Structure

```
portfolio-website/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   └── components/
│       ├── layout/
│       │   └── Navigation.tsx
│       └── sections/
│           ├── Hero.tsx
│           ├── About.tsx
│           ├── Skills.tsx
│           ├── Projects.tsx
│           ├── Interactive3D.tsx
│           ├── Experience.tsx
│           ├── Resume.tsx
│           └── Contact.tsx
├── public/
│   └── images/
│       ├── profile/
│       ├── projects/
│       └── resume/
├── package.json
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📦 Build & Deployment

1. **Build for production**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

## 🚀 Deployment Options

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

### Netlify
1. Build command: `npm run build`
2. Publish directory: `out` (for static export) or `.next` (for SSR)

## 🎨 Customization

### Personal Information
Update the following files with your information:
- `src/components/sections/Hero.tsx` - Name, title, summary
- `src/components/sections/About.tsx` - Professional background
- `src/components/sections/Skills.tsx` - Your skills
- `src/components/sections/Projects.tsx` - Your projects
- `src/components/sections/Experience.tsx` - Work experience
- `src/components/sections/Contact.tsx` - Contact information

### Images
Add your images to `public/images/`:
- Profile photo: `public/images/profile/profile.jpg`
- Project screenshots: `public/images/projects/`
- Resume PDF: `public/resume.pdf`

### Styling
- Colors: Update Tailwind classes in components
- Fonts: Modify `src/app/layout.tsx`
- Animations: Adjust Framer Motion settings

## 📱 Sections Overview

1. **Hero** - Name, title, animated 3D background, CTA buttons
2. **About** - Professional background, skills overview, photo
3. **Skills** - Categorized skills with animated progress bars
4. **Projects** - Showcase projects with hover effects
5. **3D Interactive** - Rotating tech stack visualization
6. **Experience** - Timeline of professional experience
7. **Resume** - Download link and key highlights
8. **Contact** - Contact form and social links

## 🔧 Development

- **Linting**: `npm run lint`
- **Type Checking**: Built into Next.js
- **Code Formatting**: Use your preferred formatter

## 📈 Performance

- Optimized images with Next.js Image component
- Code splitting and lazy loading
- Minimal bundle size with tree shaking
- Fast loading with Next.js optimizations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ by Yashwanth Reddy
>>>>>>> 6180064 (Initial commit: Portfolio website)
