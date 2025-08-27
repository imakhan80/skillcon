#!/usr/bin/env node

/**
 * GitHub Pages Deployment Script for Pakistan Skill Connect
 * This script automates the deployment process to GitHub Pages
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function checkGitRepository() {
  try {
    execSync('git rev-parse --git-dir', { stdio: 'ignore' });
    return true;
  } catch (error) {
    return false;
  }
}

function getGitRemoteUrl() {
  try {
    const remoteUrl = execSync('git config --get remote.origin.url', { encoding: 'utf8' }).trim();
    return remoteUrl;
  } catch (error) {
    return null;
  }
}

function extractRepoInfo(remoteUrl) {
  if (!remoteUrl) return null;
  
  // Handle both HTTPS and SSH URLs
  const httpsMatch = remoteUrl.match(/https:\/\/github\.com\/([^/]+)\/([^/]+?)(?:\.git)?$/);
  const sshMatch = remoteUrl.match(/git@github\.com:([^/]+)\/([^/]+?)(?:\.git)?$/);
  
  const match = httpsMatch || sshMatch;
  if (match) {
    return {
      username: match[1],
      repoName: match[2]
    };
  }
  return null;
}

function updatePackageJson(username, repoName) {
  const packageJsonPath = path.join(__dirname, 'package.json');
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  
  packageJson.homepage = `https://${username}.github.io/${repoName}`;
  
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
  log(`✅ Updated package.json homepage to: ${packageJson.homepage}`, 'green');
}

function updateViteConfig(repoName) {
  const viteConfigPath = path.join(__dirname, 'vite.config.ts');
  let viteConfig = fs.readFileSync(viteConfigPath, 'utf8');
  
  // Replace the base path
  viteConfig = viteConfig.replace(
    /base: process\.env\.NODE_ENV === 'production' \? '\/YOUR-REPO-NAME\/' : '\/',/,
    `base: process.env.NODE_ENV === 'production' ? '/${repoName}/' : '/',`
  );
  
  fs.writeFileSync(viteConfigPath, viteConfig);
  log(`✅ Updated vite.config.ts base path to: /${repoName}/`, 'green');
}

function deployToGitHubPages() {
  log('🚀 Starting deployment to GitHub Pages...', 'cyan');
  
  try {
    // Build the project
    log('📦 Building the project...', 'yellow');
    execSync('npm run build', { stdio: 'inherit' });
    
    // Deploy to gh-pages
    log('🌐 Deploying to GitHub Pages...', 'yellow');
    execSync('npm run deploy', { stdio: 'inherit' });
    
    log('🎉 Deployment successful!', 'green');
    return true;
  } catch (error) {
    log(`❌ Deployment failed: ${error.message}`, 'red');
    return false;
  }
}

function main() {
  log('🔧 GitHub Pages Deployment Setup for Pakistan Skill Connect', 'bright');
  log('=' .repeat(60), 'blue');
  
  // Check if this is a Git repository
  if (!checkGitRepository()) {
    log('❌ This is not a Git repository. Please initialize Git first:', 'red');
    log('   git init', 'yellow');
    log('   git add .', 'yellow');
    log('   git commit -m "Initial commit"', 'yellow');
    log('   git remote add origin <your-github-repo-url>', 'yellow');
    log('   git push -u origin main', 'yellow');
    process.exit(1);
  }
  
  // Get repository information
  const remoteUrl = getGitRemoteUrl();
  if (!remoteUrl) {
    log('❌ No Git remote origin found. Please add your GitHub repository:', 'red');
    log('   git remote add origin <your-github-repo-url>', 'yellow');
    process.exit(1);
  }
  
  const repoInfo = extractRepoInfo(remoteUrl);
  if (!repoInfo) {
    log('❌ Could not extract repository information from remote URL:', 'red');
    log(`   Remote URL: ${remoteUrl}`, 'yellow');
    log('   Please ensure you\'re using a GitHub repository.', 'yellow');
    process.exit(1);
  }
  
  log(`📁 Repository: ${repoInfo.username}/${repoInfo.repoName}`, 'blue');
  log(`🌐 Future URL: https://${repoInfo.username}.github.io/${repoInfo.repoName}`, 'blue');
  
  // Update configuration files
  log('⚙️  Updating configuration files...', 'yellow');
  updatePackageJson(repoInfo.username, repoInfo.repoName);
  updateViteConfig(repoInfo.repoName);
  
  // Deploy
  const success = deployToGitHubPages();
  
  if (success) {
    log('\n🎊 Deployment Complete!', 'green');
    log('=' .repeat(40), 'green');
    log(`Your app will be available at:`, 'bright');
    log(`https://${repoInfo.username}.github.io/${repoInfo.repoName}`, 'cyan');
    log('\nNote: It may take a few minutes for GitHub Pages to update.', 'yellow');
    log('\nNext steps:', 'bright');
    log('1. Go to your GitHub repository settings', 'blue');
    log('2. Navigate to Pages section', 'blue');
    log('3. Ensure source is set to "gh-pages" branch', 'blue');
  } else {
    log('\n❌ Deployment failed. Please check the errors above.', 'red');
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { main, updatePackageJson, updateViteConfig };