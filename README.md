# Sasidaran G — Portfolio

A modern, dark-themed portfolio built with **React 19 + Vite 6**.

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📦 Build for Production

```bash
npm run build
npm run preview
```

## 🌐 Deploy

### Vercel (Recommended)
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Click Deploy — done!

### Netlify
1. Run `npm run build`
2. Drag the `dist/` folder to [netlify.com/drop](https://app.netlify.com/drop)

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx / .module.css
│   ├── Hero.jsx / .module.css        ← Your photo + typewriter effect
│   ├── Skills.jsx / .module.css      ← Animated skill cards
│   ├── Experience.jsx / .module.css  ← Timeline layout
│   ├── Projects.jsx / .module.css    ← Project cards
│   └── Contact.jsx / .module.css     ← Contact + certification
├── App.jsx
├── main.jsx
└── index.css
public/
└── sasidaran.jpg                      ← Your profile photo
```

## 🎨 Customisation

- **Colors**: Edit CSS variables in `src/index.css` (`:root`)
- **Content**: Update data directly in each component file
- **Photo**: Replace `public/sasidaran.jpg` with any photo
- **Resume PDF**: Drop your PDF in `public/` and update the href in `Navbar.jsx`
