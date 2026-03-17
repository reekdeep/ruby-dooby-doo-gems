# Sapphire & Stone - YouTube Channel Website

A modern, responsive website for a sapphire mining YouTube channel based in Queensland, Australia. Built with clean HTML, CSS, and JavaScript—perfect for GitHub Pages hosting.

## Features

✨ **Modern & Responsive**
- Mobile-first responsive design
- Smooth scrolling navigation
- Touch-friendly on all devices

🎬 **Video Integration**
- Embedded YouTube videos throughout
- Featured latest video section
- Gallery grid with category filtering
- Responsive video embeds

🎨 **Authentic Design**
- Earthy, rugged color palette inspired by the Queensland gemfields
- Neutral, professional aesthetic
- Clear typography and excellent contrast
- Subtle animations and hover effects

⚡ **Performance**
- Plain HTML, CSS, and JavaScript (no heavy frameworks)
- Fast load times
- Optimized for GitHub Pages
- SEO-ready with meta tags

🛠️ **Easy to Customize**
- Simple structure with clear comments
- Easy-to-edit placeholder content
- Reusable components
- Well-organized codebase

## Quick Setup

### 1. Clone or Download Files

```bash
git clone https://github.com/yourusername/sapphire-stone-website.git
cd sapphire-stone-website
```

Or download the files and extract them locally.

### 2. Edit Content

Replace placeholder content in `index.html`:

- **Channel Name**: Search for "Sapphire & Stone" and replace with your channel name
- **Channel Links**: Replace `YOUR_CHANNEL_NAME` (YouTube URLs) with your actual channel name
- **Featured Video**: Replace `VIDEO_ID` in the featured section with your latest YouTube video ID
- **Video Gallery**: Replace `VIDEO_ID_1`, `VIDEO_ID_2`, etc. with actual YouTube video IDs
- **About Text**: Update the About section with your channel's story
- **Contact Info**: Replace `hello@sapphireandstone.com` with your email
- **Form**: Update the Formspree form ID (see below)

### 3. Get Your YouTube Video IDs

YouTube video URLs look like: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`

The video ID is the part after `v=` → `dQw4w9WgXcQ`

Replace placeholder IDs in the embed URLs: `https://www.youtube.com/embed/dQw4w9WgXcQ`

### 4. Setup Contact Form (Optional)

The contact form is pre-configured for Formspree, a free service that handles form submissions.

1. Go to [formspree.io](https://formspree.io/)
2. Sign up with your email
3. Create a new form and get your form ID
4. In `index.html`, find the line:
   ```html
   <form class="contact-form" id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
5. Replace `YOUR_FORM_ID` with your actual form ID from Formspree

Alternatively, you can use:
- Netlify Forms (if hosting on Netlify)
- Basin.io
- Or remove the form and just provide an email link

### 5. Deploy to GitHub Pages

#### Option A: Using Git (Recommended)

1. Create a new GitHub repository named `yourusername.github.io`

2. Push your files to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial website commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/yourusername.github.io.git
   git push -u origin main
   ```

3. Your site will be live at `https://yourusername.github.io` within a few minutes

#### Option B: Manual Upload

1. Create a GitHub repository (can be named anything)
2. Upload HTML, CSS, and JS files to the repository
3. Go to Settings → Pages → Choose Main branch as source
4. Your site will be live at `https://yourusername.github.io/repository-name`

#### Option C: Use GitHub Desktop

1. Clone the repository locally with GitHub Desktop
2. Make edits on your computer
3. Commit and sync changes
4. Enable Pages in repository settings

## File Structure

```
sapphire-stone-website/
├── index.html          # Main website file (all content here)
├── style.css           # All styling
├── script.js           # Interactive features
├── README.md           # This file
└── .gitignore          # Git ignore rules
```

## Customization Guide

### Change Colors

Edit the CSS custom properties in `style.css` (lines 8-28):

```css
:root {
    --color-primary: #1e3a8a;           /* Deep sapphire blue */
    --color-bg: #f5f3f0;                /* Soft off-white background */
    --color-ochre: #8b7355;             /* Muted ochre */
    /* ... more colors ... */
}
```

### Update Channel Name

Search `index.html` for "Sapphire & Stone" and replace with your channel name. Update:
- Line 33: `<h1 class="channel-name">Sapphire & Stone</h1>`
- Line 83: `<h2 class="hero-title">Sapphire & Stone</h2>`
- Line 229: Footer section

### Add/Remove Video Gallery Items

In `index.html`, find the `<!-- Video Grid -->` section (around line 155).

Each video card looks like:
```html
<div class="video-card" data-category="mining">
    <div class="video-embed">
        <iframe 
            width="100%" 
            height="220" 
            src="https://www.youtube.com/embed/VIDEO_ID_1" 
            title="Video 1" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen>
        </iframe>
    </div>
    <div class="video-card-content">
        <span class="video-category">Sapphire Mining</span>
        <h3 class="video-title">Basic sapphire mining techniques</h3>
        <p class="video-description">A beginner's guide to finding and extracting sapphires</p>
    </div>
</div>
```

**To add a video:**
1. Copy a video card block
2. Paste it in the `.video-grid` section
3. Replace `VIDEO_ID_X` with your YouTube video ID
4. Update `data-category` to match a filter category (or create a new one)
5. Update title and description

**Categories available:**
- `mining` - Sapphire Mining
- `fieldtrips` - Field Trips
- `equipment` - Equipment
- `finds` - Finds
- Create new ones by adding both a filter button and updating the `data-category`

### Update About Section

Replace the placeholder text in the About section (around line 238):

```html
<div class="about-text">
    <h2 class="section-title">About Sapphire & Stone</h2>
    <p>
        Your story here...
    </p>
    <!-- ... more paragraphs ... -->
</div>
```

### Change Social Links

Search `index.html` for YouTube and email links:
- `https://www.youtube.com/@yourchannelname` → Update with your channel
- `hello@sapphireandstone.com` → Update with your email

### Add Your Images

To add images:
1. Create an `images/` folder in your repository
2. Upload image files there
3. Add `<img>` tags to `index.html` with paths like `images/filename.jpg`

For Open Graph images (social sharing):
1. Upload an image (1200x630px recommended) to your `images/` folder
2. Update the OG image URL in `index.html` (line 14):
   ```html
   <meta property="og:image" content="https://yourusername.github.io/images/og-image.jpg">
   ```

## SEO & Meta Information

Key areas to update for search engines:

1. **Page Title** (line 19):
   ```html
   <title>Sapphire Mining Queensland - YouTube Channel</title>
   ```

2. **Meta Description** (line 7):
   ```html
   <meta name="description" content="Your channel description here">
   ```

3. **Social Media Links** (lines 24-28):
   Update Open Graph and Twitter meta tags

4. **Structured Data** (Optional):
   Add JSON-LD structured data for rich snippets

## Features Breakdown

### Mobile Navigation
- Hamburger menu appears on screens under 768px
- Smooth toggle animation
- Auto-closes when a link is clicked

### Video Gallery Filtering
- Click filter buttons to show/hide videos by category
- "All Videos" shows everything
- Smooth filtering without page reload

### Scroll Animations
- Elements fade in as you scroll
- Smooth scroll behavior on all internal links
- Back to top button appears after scrolling 300px

### Form Submission
- Pre-configured for Formspree
- Form validates required fields
- Smooth submission without leaving the page

### Responsive Design
- Desktop: Full layout with all sections visible
- Tablet (768px): Adjusted spacing and grid columns
- Mobile (480px): Single column, touch-friendly buttons

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

1. **Optimize YouTube Embeds**: YouTube embeds are hosted on YouTube's servers, so they're already optimized
2. **Compress Images**: Use tools like TinyPNG or ImageOptim before uploading
3. **Cache**: GitHub Pages automatically caches assets
4. **Testing**: Test on real devices before publishing

## Troubleshooting

### Videos not showing?
- Double-check YouTube video IDs (they're case-sensitive)
- Ensure videos are set to public on YouTube
- Test the embed URL directly in a browser

### Form not working?
- Make sure you've added your Formspree form ID
- Check that your email is verified in Formspree
- Test form submission

### Styling looks wrong?
- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- Try a different browser
- Check that `style.css` is in the same folder as `index.html`

### Navigation not working?
- Ensure `script.js` is in the same folder
- Check browser console for JavaScript errors (F12 → Console tab)

## Future Enhancements

Consider adding:
- Blog posts about fossicking tips
- Photo gallery with gemstone pictures
- Email newsletter signup
- Testimonials from viewers
- Equipment recommendations with affiliate links
- Map showing famous gemfield locations
- Video categories/playlists

## License

This template is free to use and modify for personal projects.

## Support

For issues or questions:
1. Check this README
2. Review GitHub Issues (if any)
3. Contact the channel directly

---

**Happy gems hunting! 💎**

Built for creators by creators. Authentic. Fast. Simple.
