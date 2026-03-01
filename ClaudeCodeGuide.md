# Claude Code Guide for Next.js + Framer Motion

This guide outlines best practices for developing a **Next.js** website with **Framer Motion** using **Claude Code**.

---

## **📌 Project Structure**
```plaintext
galmudugoag-website/
├── public/                  # Static files (images, fonts, etc.)
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── page.tsx       # Homepage
│   │   ├── about/         # About Page
│   │   ├── services/      # Services Page
│   │   ├── reports/       # Reports Page
│   │   ├── contact/       # Contact Page
│   │   └── layout.tsx     # Root Layout
│   ├── components/        # Reusable components
│   ├── styles/            # Global styles
│   └── lib/              # Utility functions
├── tailwind.config.js     # Tailwind CSS config
├── next.config.js         # Next.js config
└── ClaudeCodeGuide.md     # This guide
```

---

## **🚀 Setting Up Framer Motion**
1. **Install Framer Motion**
   ```bash
   npm install framer-motion
   ```

2. **Basic Animation Example**
   ```tsx
   "use client"
   
   import { motion } from "framer-motion"
   
   const fadeIn = {
     hidden: { opacity: 0, y: 20 },
     visible: { opacity: 1, y: 0 },
   }
   
   export default function Home() {
     return (
       <motion.div
         initial="hidden"
         animate="visible"
         variants={fadeIn}
         transition={{ duration: 0.8 }}
       >
         <h1>Welcome to Galmudugoag</h1>
       </motion.div>
     )
   }
   ```

---

## **🎨 Styling with Tailwind CSS**
- Use **Tailwind CSS** for rapid UI development.
- Customize themes in `tailwind.config.js`:
  ```js
  module.exports = {
    theme: {
      extend: {
        colors: {
          indigo: {
            600: "#4F46E5",
            700: "#4338CA",
            900: "#312E81",
          },
        },
      },
    },
  }
  ```

---

## **📂 Adding Images**
1. **Download images** from the original website and place them in `/public/images/`.
2. **Use Next.js Image Component** for optimization:
   ```tsx
   import Image from "next/image"
   
   <Image
     src="/images/galmudug-flag.jpg"
     alt="Galmudug Flag"
     width={500}
     height={300}
     className="rounded-lg"
   />
   ```

---

## **🔗 Routing in Next.js**
- Use **App Router** for navigation:
  ```tsx
  import Link from "next/link"
  
  <Link href="/about" className="text-indigo-600 hover:underline">
    About Us
  </Link>
  ```

---

## **🚀 Deployment to Netlify**
1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/hashitheog/galmudugoag-website.git
   git push -u origin main
   ```

2. **Deploy to Netlify**
   - Go to [Netlify](https://app.netlify.com/) and log in.
   - Click **"Add new site"** → **"Import an existing project"**.
   - Connect your GitHub repository.
   - Set the build command: `npm run build`
   - Set the publish directory: `.next`
   - Click **"Deploy site"**.

---

## **🎯 Best Practices**
1. **Use `"use client"`** for interactive components.
2. **Optimize images** with `next/image`.
3. **Leverage Framer Motion** for animations.
4. **Keep components modular** for reusability.
5. **Test responsiveness** on all devices.

---

## **📝 Next Steps**
- Add a **blog section** for updates.
- Integrate **Google Analytics** for tracking.
- Set up a **newsletter signup** (e.g., Mailchimp).