# Shadow-Self Portfolio 🚀

An elegant AI-powered portfolio website showcasing skills and knowledge with cutting-edge AI technologies.

## ✨ Features

- **Voice Tone Analysis**: Real-time voice emotion detection and analysis
- **Camera Access**: Live camera feed with object detection simulation
- **Real-time Monitoring**: System health, CPU, memory, and network status
- **Elegant Design**: Modern glassmorphism with smooth animations
- **Responsive**: Works seamlessly on all devices

## 🛠️ Tech Stack

- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Vite

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## 📦 Deployment to GitHub Pages

### Step 1: Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial Shadow-Self portfolio"
```

### Step 2: Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click "New repository"
3. Name it (e.g., `shadow-self-portfolio`)
4. Make it public
5. Click "Create repository"

### Step 3: Link Your Repository

```bash
git remote add origin https://github.com/YOUR_USERNAME/shadow-self-portfolio.git
git branch -M main
git push -u origin main
```

### Step 4: Deploy to GitHub Pages

```bash
npm run deploy
```

This will:
1. Build your project
2. Deploy to the `gh-pages` branch automatically

### Step 5: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", select **gh-pages** branch
4. Click **Save**

### Step 6: Access Your Site

Your site will be live at:
```
https://YOUR_USERNAME.github.io/shadow-self-portfolio/
```

## 🎯 Customizing Deployment

By default, the site deploys to the root of the gh-pages branch. If you want to deploy to a subdirectory:

1. Edit `vite.config.ts` and add:
```typescript
base: '/your-repo-name/',
```

2. Update the deploy script in `package.json`:
```json
"deploy": "gh-pages -d dist -b gh-pages"
```

## 📝 Notes

- The voice analysis and camera features use browser APIs and may require HTTPS in production
- Some AI features are simulated for demonstration purposes
- Make sure to replace placeholder content with your actual portfolio information

## 🤝 Contributing

Feel free to fork this project and submit pull requests!

## 📄 License

MIT License

---

Built with ❤️ using AI and modern web technologies
