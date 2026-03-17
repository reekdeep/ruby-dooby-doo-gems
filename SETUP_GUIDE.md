# SETUP & DEPLOYMENT GUIDE
## Sapphire & Stone - YouTube Channel Website

### ⚡ Quick Start (5 minutes)

#### Step 1: Edit Core Content
Open `index.html` and search-replace:
- `@yourchannelname` → your actual YouTube channel handle
- `/f/YOUR_FORM_ID` → your Formspree form ID
- `hello@sapphireandstone.com` → your email
- `Sapphire & Stone` → your channel name (appears 3 times)

#### Step 2: Update Video IDs
Replace YouTube video IDs:
- Featured section: Change `VIDEO_ID` to your latest video's ID
- Gallery: Change `VIDEO_ID_1` through `VIDEO_ID_6` to your video IDs

YouTube video ID from: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
Extract: `dQw4w9WgXcQ`

#### Step 3: Deploy to GitHub Pages

**Option A - Quickest (GitHub.com only):**
1. Go to https://github.com/new
2. Create repo named `yourusername.github.io`
3. Upload files (index.html, style.css, script.js)
4. Done! Site lives at `https://yourusername.github.io`

**Option B - Using Git Command Line:**
```bash
# Navigate to your project folder
cd path/to/sapphire-stone-website

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Deploy Sapphire & Stone website"

# Rename branch to main
git branch -M main

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_USERNAME.github.io.git

# Push to GitHub
git push -u origin main
```

5. Your site will be live in ~5 minutes at `https://yourusername.github.io`

---

## 📝 CONTENT EDITING CHECKLIST

### Channel Information
- [ ] Channel name (appears in header and hero section)
- [ ] YouTube channel URL (in buttons and footer)
- [ ] Email address (contact section)
- [ ] About section text
- [ ] Story section descriptions

### Videos
- [ ] Featured video ID
- [ ] 6 gallery video IDs
- [ ] Video titles and descriptions
- [ ] Categories for filtering

### Contact & Social
- [ ] Formspree form ID (if using contact form)
- [ ] Email link
- [ ] Social media links

### SEO & Metadata
- [ ] Page title
- [ ] Meta description
- [ ] Open Graph image URL (optional)

### Colors & Branding (Optional)
- [ ] Primary color (currently deep sapphire blue)
- [ ] Logo/channel name styling
- [ ] Any custom images

---

## 🎬 GETTING YOUR YOUTUBE VIDEO IDS

### Method 1: From Video URL
1. Go to your YouTube video
2. Copy URL: `https://www.youtube.com/watch?v=VIDEO_ID`
3. Extract the ID after `v=`

Example:
```
Full URL: https://www.youtube.com/watch?v=dQw4w9WgXcQ
Video ID: dQw4w9WgXcQ
```

### Method 2: From Share Link
1. Click "Share" on any YouTube video
2. Click "Copy" on the short link
3. Extract ID from: `https://youtu.be/VIDEO_ID`

### Method 3: From Channel
1. Go to your channel
2. Click "Videos" tab
3. Click a video, grab the ID from the URL

### Method 4: YouTube Studio
1. Go to YouTube Studio (studio.youtube.com)
2. Click a video
3. Copy from URL or details

---

## 📧 SETUP FORMSPREE (CONTACT FORM)

### Free Form Service Setup
1. Go to **https://formspree.io**
2. Click "Sign Up"
3. Enter email and create password
4. Verify email
5. Click "Create New Form"
6. Name it "Sapphire & Stone"
7. Get your form ID (looks like: `YOUR_FORM_ID`)

### Add to Website
1. Open `index.html`
2. Find line with `action="https://formspree.io/f/YOUR_FORM_ID"`
3. Replace `YOUR_FORM_ID` with your actual ID
4. Save file and deploy
5. Test by submitting form on your website

### What Happens
- Visitor fills out contact form
- Formspree receives it
- Email sent to your verified address
- Visitor gets confirmation

---

## 🖼️ ADDING IMAGES

### Create Images Folder
```bash
mkdir images
```

### Upload Images
1. Add images to `images/` folder
2. Commit and push to GitHub

### Add to HTML
```html
<!-- Add image anywhere -->
<img src="images/filename.jpg" alt="Description">

<!-- For Open Graph (social sharing) -->
<meta property="og:image" content="https://yourusername.github.io/images/og-image.jpg">
```

### Directory Structure
```
your-repo/
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
└── images/
    ├── og-image.jpg      (required: 1200x630px)
    └── other-images.jpg
```

---

## 🔧 CUSTOMIZING COLORS

### Where to Edit
File: `style.css` - Lines 8-28

### Color Palette
```css
:root {
    --color-primary: #1e3a8a;           /* Sapphire blue (buttons) */
    --color-bg: #f5f3f0;                /* Off-white background */
    --color-fg: #2c2c2c;                /* Dark text */
    --color-sandstone: #c9a961;         /* Warm sandy tone */
    --color-ochre: #8b7355;             /* Muted bronze/ochre */
    /* ... more colors ... */
}
```

### How to Change
1. Open `style.css`
2. Find `:root { }`
3. Change hex color values
4. Save and preview in browser
5. Refresh to see changes (might need Ctrl+Shift+Delete to clear cache)

### Color Recommendations
- **Primary** (buttons, accents): Blue, teal, or warm copper
- **Background**: Light cream, off-white, or very light sand
- **Text**: Dark gray or charcoal for readability
- **Accent**: Earthy tones that complement your primary

---

## 🚀 DEPLOYING UPDATES

### Using Command Line
```bash
# After editing files locally
git add .
git commit -m "Update videos and content"
git push
```

### Using GitHub Web Interface
1. Go to your repository
2. Click "Add file" → "Upload files"
3. Drag files here
4. Commit changes
5. Site updates automatically (in ~1-2 min)

### Using GitHub Desktop
1. Make changes locally
2. GitHub Desktop shows changed files
3. Write commit message
4. Click "Commit to main"
5. Click "Push origin"

---

## ✅ TESTING CHECKLIST

### Before Publishing
- [ ] All video IDs correct (test embeds load)
- [ ] Channel name appears correctly
- [ ] Contact form works (submit test message)
- [ ] YouTube links open in new tab
- [ ] Navigation scrolls smoothly
- [ ] Mobile responsive (test on phone)
- [ ] Text has no typos

### After Publishing
- [ ] Visit live site URL
- [ ] Open in different browsers
- [ ] Open on mobile device
- [ ] Click all buttons and links
- [ ] Test contact form submission
- [ ] Test video filtering

---

## 🐛 TROUBLESHOOTING

### Videos Not Showing?
- ✅ Check YouTube video ID is correct
- ✅ Ensure video is public (not private/unlisted)
- ✅ Try pasting embed URL in browser address bar
- ✅ Clear browser cache

### Site Not Updating?
- ✅ Wait 2-5 minutes after pushing
- ✅ Clear browser cache (Cmd+Shift+Delete on Mac)
- ✅ Check push was successful on GitHub
- ✅ Try in incognito/private browser window

### Links Not Working?
- ✅ Check anchor links start with `#`
- ✅ Check section IDs match (e.g., `id="gallery"`)
- ✅ Test links on mobile

### Form Not Working?
- ✅ Verify Formspree form ID is correct
- ✅ Check email is verified in Formspree
- ✅ Test submission on live site
- ✅ Check Formspree inbox

### Layout Broken?
- ✅ Clear cache
- ✅ Check if `style.css` was uploaded
- ✅ Verify CSS file path is correct
- ✅ Try different browser

---

## 📞 SUPPORT RESOURCES

- **GitHub Docs**: https://docs.github.com/en/pages
- **Formspree Docs**: https://formspree.io/help
- **YouTube Embedding**: https://support.google.com/youtube/answer/171780
- **SEO Tips**: https://developers.google.com/search

---

## 🎉 YOU'RE READY!

Your website is now published and live on the web. Update it anytime by editing files and pushing to GitHub.

**Next Steps:**
1. Share your website link everywhere
2. Embed link in YouTube channel description
3. Add to social media bios
4. Keep content updated

Happy gems hunting! 💎
