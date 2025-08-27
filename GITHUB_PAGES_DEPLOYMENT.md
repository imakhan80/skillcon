# 🚀 GitHub Pages Deployment Guide for Pakistan Skill Connect

This guide will help you deploy your Pakistan Skill Connect React application to GitHub Pages for free hosting.

## Prerequisites

- GitHub account
- Git installed on your computer
- Your React app code pushed to a GitHub repository
- Node.js and npm installed

## Step 1: Install GitHub Pages Package

First, install the `gh-pages` package as a development dependency:

```bash
npm install --save-dev gh-pages
```

## Step 2: Configure package.json

Add the following configurations to your `package.json` file:

### Add Homepage URL
Add this line at the top level of your `package.json` (replace `your-username` and `your-repo-name`):

```json
{
  "homepage": "https://your-username.github.io/your-repo-name",
  // ... rest of your package.json
}
```

### Add Deployment Scripts
Add these scripts to the `scripts` section of your `package.json`:

```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist",
    // ... your existing scripts
  }
}
```

**Note**: We use `dist` instead of `build` because this project uses Vite, which outputs to the `dist` folder.

## Step 3: Configure Vite for GitHub Pages

Update your `vite.config.ts` to include the base path for GitHub Pages:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/', // Add this line with your actual repo name
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

## Step 4: Handle React Router (Important!)

Since GitHub Pages doesn't support client-side routing by default, you have two options:

### Option A: Add 404.html for SPA Support
Create a `404.html` file in your `public` folder:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Pakistan Skill Connect</title>
    <script type="text/javascript">
      // Single Page Apps for GitHub Pages
      var pathSegmentsToKeep = 1;
      var l = window.location;
      l.replace(
        l.protocol + '//' + l.hostname + (l.port ? ':' + l.port : '') +
        l.pathname.split('/').slice(0, 1 + pathSegmentsToKeep).join('/') + '/?/' +
        l.pathname.slice(1).split('/').slice(pathSegmentsToKeep).join('/').replace(/&/g, '~and~') +
        (l.search ? '&' + l.search.slice(1).replace(/&/g, '~and~') : '') +
        l.hash
      );
    </script>
  </head>
  <body>
  </body>
</html>
```

### Option B: Use Hash Router
Alternatively, modify your routing to use hash-based routing instead of browser history.

## Step 5: Deploy to GitHub Pages

### Initial Setup
1. Make sure your code is committed and pushed to GitHub:
```bash
git add .
git commit -m "Prepare for GitHub Pages deployment"
git push origin main
```

### Deploy
Run the deployment command:
```bash
npm run deploy
```

This command will:
1. Build your React app (`npm run build`)
2. Create a `gh-pages` branch (if it doesn't exist)
3. Push the built files to the `gh-pages` branch

## Step 6: Configure GitHub Repository Settings

1. Go to your GitHub repository
2. Click on **Settings** tab
3. Scroll down to **Pages** section
4. Under **Source**, select "Deploy from a branch"
5. Select **gh-pages** branch and **/ (root)** folder
6. Click **Save**

## Step 7: Access Your Live Site

After a few minutes, your site will be available at:
```
https://your-username.github.io/your-repo-name
```

## Updating Your Deployment

To update your live site with new changes:

1. Make your changes
2. Commit and push to main branch:
```bash
git add .
git commit -m "Your update message"
git push origin main
```
3. Deploy the updates:
```bash
npm run deploy
```

## Important Notes for Pakistan Skill Connect

### Supabase Configuration
- Your Supabase backend will work with GitHub Pages
- Make sure your Supabase project allows requests from your GitHub Pages domain
- Add your GitHub Pages URL to Supabase's allowed origins if needed

### Environment Variables
- GitHub Pages only serves static files, so environment variables must be built into the app
- Make sure all necessary API keys and configurations are properly set during build time

### Custom Domain (Optional)
To use a custom domain:
1. Add a `CNAME` file to your `public` folder with your domain name
2. Configure your domain's DNS to point to GitHub Pages
3. Update the `homepage` field in `package.json` to your custom domain

## Troubleshooting

### Blank Page
- Check that the `homepage` field in `package.json` is correct
- Verify the `base` path in `vite.config.ts` matches your repository name
- Check browser console for errors

### 404 on Page Refresh
- Implement the 404.html solution mentioned above
- Or switch to hash-based routing

### Build Errors
- Run `npm run build` locally to check for build issues
- Fix any TypeScript or linting errors before deploying

### Assets Not Loading
- Ensure all asset paths are relative or use the correct base path
- Check that file names match exactly (case-sensitive)

## Example Complete package.json Configuration

```json
{
  "name": "pakistan-skill-connect",
  "homepage": "https://your-username.github.io/pakistan-skill-connect",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist",
    "preview": "vite preview"
  },
  // ... rest of your configuration
}
```

That's it! Your Pakistan Skill Connect app should now be live on GitHub Pages. 🎉