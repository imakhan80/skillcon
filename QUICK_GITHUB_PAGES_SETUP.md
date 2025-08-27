# 🚀 Quick GitHub Pages Setup for Pakistan Skill Connect

## Prerequisites
- GitHub account
- Git installed
- Your code pushed to a GitHub repository

## Quick Setup (3 Steps)

### Step 1: Update Configuration
Replace `YOUR-USERNAME` and `YOUR-REPO-NAME` in these files:

**package.json:**
```json
"homepage": "https://YOUR-USERNAME.github.io/YOUR-REPO-NAME"
```

**vite.config.ts:**
```typescript
base: process.env.NODE_ENV === 'production' ? '/YOUR-REPO-NAME/' : '/'
```

### Step 2: Deploy
Run the automated deployment script:
```bash
npm run deploy:github
```

Or manually:
```bash
npm run deploy
```

### Step 3: Configure GitHub Repository
1. Go to your GitHub repository
2. Click **Settings** → **Pages**
3. Set source to **"Deploy from a branch"**
4. Select **"gh-pages"** branch
5. Click **Save**

## Your Live URL
```
https://YOUR-USERNAME.github.io/YOUR-REPO-NAME
```

## Update Your Site
To update your live site:
```bash
git add .
git commit -m "Update site"
git push origin main
npm run deploy
```

## Troubleshooting
- **Blank page?** Check the homepage URL in package.json
- **404 on refresh?** The 404.html file should handle this
- **Assets not loading?** Verify the base path in vite.config.ts

## Files Added/Modified
- ✅ `gh-pages` package installed
- ✅ `package.json` updated with homepage and deploy scripts
- ✅ `vite.config.ts` updated with base path
- ✅ `public/404.html` created for SPA routing
- ✅ `index.html` updated with routing script
- ✅ `deploy-github-pages.js` automated deployment script

For detailed instructions, see `GITHUB_PAGES_DEPLOYMENT.md`