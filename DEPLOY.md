# 🚀 Quick Deployment Guide

## One-Click Deployment Steps

### 1. Create GitHub Repository
Go to https://github.com/new and create a new repository named `shadow-self-portfolio`

### 2. Initialize Git and Push
```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial Shadow-Self portfolio with AI features"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/shadow-self-portfolio.git

# Push to GitHub
git push -u origin main
```

### 3. Deploy to GitHub Pages
```bash
# This will build and deploy automatically
npm run deploy
```

### 4. Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", select **gh-pages** branch
4. Click **Save**

### 5. Your Site is Live! 🎉
Visit: `https://YOUR_USERNAME.github.io/shadow-self-portfolio/`

---

## Troubleshooting

### If deployment fails:
```bash
# Clean and rebuild
rm -rf dist node_modules
npm install
npm run build
npm run deploy
```

### If you need to update:
```bash
# Make your changes, then:
git add .
git commit -m "Updated portfolio"
git push
npm run deploy
```

---

## Features Ready to Use

✅ Voice Tone Analysis  
✅ Camera Access & Detection  
✅ Real-time System Monitoring  
✅ Elegant AI-themed Design  
✅ Responsive Layout  

---

Need help? Check README.md for detailed instructions!
