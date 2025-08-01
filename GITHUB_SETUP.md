# GitHub Setup Guide for VonStueben-CTATracker

## Prerequisites

1. **Install Git** (if not already installed):
   - Download from: https://git-scm.com/download/win
   - Or use: `winget install --id Git.Git -e --source winget`

2. **Create GitHub Account** (if you don't have one):
   - Go to: https://github.com
   - Sign up for a free account

## Step-by-Step Setup

### 1. Initialize Git Repository

Open Command Prompt or PowerShell in your project folder and run:

```bash
# Initialize git repository
git init

# Add all files to staging
git add .

# Create initial commit
git commit -m "Initial commit: Von Steuben CTA Tracker Dashboard"
```

### 2. Create GitHub Repository

1. Go to https://github.com
2. Click the "+" icon in the top right
3. Select "New repository"
4. Fill in the details:
   - **Repository name**: `VonStueben-CTATracker`
   - **Description**: `Real-time CTA bus tracking dashboard for Von Steuben Metropolitan Science Center`
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README (we already have one)
5. Click "Create repository"

### 3. Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Run these in your project folder:

```bash
# Add the remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/VonStueben-CTATracker.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 4. Verify Setup

1. Go to your GitHub repository URL
2. You should see all your files:
   - `index.html`
   - `admin.html`
   - `styles.css`
   - `admin-styles.css`
   - `script.js`
   - `admin.js`
   - `README.md`
   - `LICENSE`
   - `.gitignore`

## Project Files Overview

Your repository now contains:

### Core Files
- **`index.html`** - Main dashboard page
- **`admin.html`** - Admin console page
- **`styles.css`** - Main dashboard styling
- **`admin-styles.css`** - Admin console styling
- **`script.js`** - Main dashboard JavaScript
- **`admin.js`** - Admin console JavaScript

### Documentation
- **`README.md`** - Comprehensive project documentation
- **`LICENSE`** - MIT License
- **`.gitignore`** - Git ignore rules
- **`GITHUB_SETUP.md`** - This setup guide

## Features Included

✅ **7 Bus Routes**: All directions for routes 82, 92, 93, and Brown Line  
✅ **Real-time Weather**: OpenWeather API integration  
✅ **Admin Console**: Secure configuration interface  
✅ **Responsive Design**: Optimized for all screen sizes  
✅ **Error Handling**: Graceful fallbacks to demo data  
✅ **Documentation**: Comprehensive README and setup guides  

## Next Steps

1. **Test the Dashboard**:
   ```bash
   # Start a local server
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

2. **Customize**:
   - Update API keys in `script.js`
   - Modify colors in `styles.css`
   - Add new routes in `script.js`

3. **Deploy**:
   - Consider GitHub Pages for free hosting
   - Or deploy to any web server

## GitHub Pages Deployment (Optional)

To make your dashboard live on the web:

1. Go to your repository on GitHub
2. Click "Settings"
3. Scroll down to "Pages"
4. Select "Deploy from a branch"
5. Choose "main" branch
6. Click "Save"

Your dashboard will be available at: `https://YOUR_USERNAME.github.io/VonStueben-CTATracker`

## Support

If you encounter any issues:
1. Check the README.md for troubleshooting
2. Create an issue in the GitHub repository
3. Contact the development team

---

**🎉 Congratulations! Your Von Steuben CTA Tracker is now on GitHub!** 