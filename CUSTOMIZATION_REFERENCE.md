# CUSTOMIZATION REFERENCE
## Where to Make Changes in Your Website

This file shows every location in the code where you'll want to customize content for your channel.

---

## 🎯 SEARCH & REPLACE QUICK REFERENCE

Use **Ctrl+H** (or **Cmd+H** on Mac) to "Find and Replace" in your code editor.

### Channel/Brand Name
```
FIND:    Sapphire & Stone
REPLACE: Your Channel Name
COUNT:   Appears 6 times total
```

Location: Throughout `index.html` and `style.css`

### YouTube Channel
```
FIND:    @yourchannelname
REPLACE: @your_actual_channel
COUNT:   Appears 4 times
```

Locations in `index.html`:
- Line 85: "Watch on YouTube" button
- Line 89: "Subscribe" button  
- Line 375: Contact info section
- Line 455: Footer social links

### Email Address
```
FIND:    hello@sapphireandstone.com
REPLACE: your.email@example.com
COUNT:   Appears 3 times
```

Locations in `index.html`:
- Line 374: Contact info section - Email heading
- Line 375: Contact info section - Email link
- Line 454: Footer social links

---

## 🎬 VIDEO IDs TO REPLACE

### Featured Video (Your Latest Upload)
**File:** `index.html`
**Line:** ~122

```html
<!-- BEFORE -->
<iframe src="https://www.youtube.com/embed/VIDEO_ID" ...>

<!-- AFTER -->
<iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" ...>
```

### Gallery Videos (6 Videos)

| Card | Line | Video ID |
|------|------|----------|
| 1 | ~164 | VIDEO_ID_1 |
| 2 | ~191 | VIDEO_ID_2 |
| 3 | ~218 | VIDEO_ID_3 |
| 4 | ~245 | VIDEO_ID_4 |
| 5 | ~272 | VIDEO_ID_5 |
| 6 | ~299 | VIDEO_ID_6 |

Each line looks like:
```html
<iframe src="https://www.youtube.com/embed/VIDEO_ID_1" ...>
```

Replace `VIDEO_ID_1`, etc. with actual IDs.

---

## 💬 TEXT CONTENT TO CUSTOMIZE

### Hero Section (First Thing Visitors See)

**File:** `index.html` | **Lines:** 82-95

- **Channel Title** (Line 83)
  ```html
  <h2 class="hero-title">Sapphire & Stone</h2>
  ```

- **Tagline** (Line 84)
  ```html
  <p class="hero-tagline">Mining sapphires in the Queensland gemfields</p>
  ```

- **Introduction** (Lines 85-89)
  ```html
  <p class="hero-intro">
      Follow our journey fossicking and mining gemstones in regional Queensland. 
      Real techniques, real finds, and the honest adventure of Australia's sapphire country.
  </p>
  ```

### Featured Video Info

**File:** `index.html` | **Lines:** 128-137

- **Badge Text** (Line 128)
  ```html
  <span class="video-badge">Latest Upload</span>
  ```

- **Video Title** (Line 129)
  ```html
  <h3 class="featured-title">Finding sapphires in Rubyvale: A day in the field</h3>
  ```

- **Description** (Lines 130-135)
  ```html
  <p class="featured-description">
      Join us for a full day of fossicking in the Rubyvale gemfields...
  </p>
  ```

- **Meta Info** (Line 136)
  ```html
  <p class="featured-meta">Published recently • Queensland gemfields</p>
  ```

### Gallery Video Cards

Each video card has:
- **Title** - What the video is about
- **Description** - Brief summary
- **Category** - Filter category (mining, fieldtrips, equipment, finds)

Example (Line ~173):
```html
<div class="video-card" data-category="mining">
    <!-- ... embed ... -->
    <span class="video-category">Sapphire Mining</span>
    <h3 class="video-title">Basic sapphire mining techniques</h3>
    <p class="video-description">A beginner's guide to finding and extracting sapphires</p>
</div>
```

### About Section

**File:** `index.html` | **Lines:** 340-358

Main section paragraphs explaining your channel, experience, and story. Replace all three paragraphs with your own content.

Example (Line ~342):
```html
<p>
    We're a couple passionate about discovering and sharing the beauty of Queensland's sapphire gemfields...
</p>
```

### About Stats Box

**File:** `index.html` | **Lines:** 365-375

Three stat blocks. Update the first line and second line:

```html
<div class="stat">
    <span class="stat-number">Queensland</span>
    <span class="stat-label">Based in the gemfields</span>
</div>
```

### Story Section (The Sapphire Mining Life)

**File:** `index.html` | **Lines:** 385-428

Four story blocks with:
- Icon (emoji)
- Title (h3)
- Description paragraph

Each block is 12 lines. Update text only, keep structure.

### Contact Section Text

**File:** `index.html` | **Lines:** 441-460

- **Heading** (Line 441)
- **Form labels** (Lines 457-464)
- **Contact info boxes** (Lines 471-485)

---

## 🔗 FORM & INTEGRATION

### Contact Form Setup

**File:** `index.html` | **Line:** 455

```html
<!-- BEFORE -->
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">

<!-- AFTER - Get YOUR_FORM_ID from formspree.io -->
<form action="https://formspree.io/f/mzzbqkrn" method="POST">
```

### Formspree Setup Steps
1. Go to https://formspree.io
2. Create account with your email
3. Create new form
4. Copy the form ID
5. Replace `YOUR_FORM_ID` above

---

## 🎨 STYLING CUSTOMIZATION

### Main Colors

**File:** `style.css` | **Lines:** 8-28

```css
:root {
    --color-primary: #1e3a8a;           /* Sapphire blue - buttons */
    --color-bg: #f5f3f0;                /* Off-white background */
    --color-fg: #2c2c2c;                /* Dark text color */
    --color-sandstone: #c9a961;         /* Sandy accent */
    --color-ochre: #8b7355;             /* Bronze/earthy tone */
    /* ... and more ... */
}
```

Change any hex color to customize appearance.

### Fonts

Currently using system fonts (fast, no downloads needed). To change:

Look for `--font-primary` in `style.css` line 21.

### Sizing

Adjust spacing/font sizes by editing the space and font-size variables (lines 30-45) in `style.css`.

---

## 📊 SEO & META INFORMATION

### Page Title

**File:** `index.html` | **Line:** 19

```html
<title>Sapphire Mining Queensland - YouTube Channel</title>
```

This appears in browser tab and search results.

### Meta Description

**File:** `index.html` | **Line:** 7

```html
<meta name="description" content="Join us as we explore the sapphire fields of Queensland...">
```

This appears in search results below title. Keep under 160 characters.

### Open Graph Image

**File:** `index.html` | **Line:** 14

```html
<meta property="og:image" content="https://yourusername.github.io/images/og-image.jpg">
```

Upload an image (1200x630px) to your `images/` folder and update this URL.

---

## 📱 RESPONSIVE DESIGN BREAKPOINTS

**File:** `style.css` | **Lines:** 675-850

Tablet layout changes at **768px**
Mobile layout changes at **480px**

Editing spacing/sizing in these sections affects how site looks on different devices.

---

## 🔍 EASY FIND & EDIT CHECKLIST

### In `index.html` - Search for these to find sections:

- `<!-- HEADER -->` - Navigation area
- `<!-- HERO SECTION -->` - Big welcome banner
- `<!-- FEATURED VIDEO SECTION -->` - Your latest video
- `<!-- VIDEO GALLERY SECTION -->` - Grid of videos
- `<!-- ABOUT SECTION -->` - About your channel
- `<!-- STORY SECTION -->` - Why you mine sapphires
- `<!-- CONTACT SECTION -->` - Contact form & info
- `<!-- FOOTER -->` - Bottom of page

### In `style.css` - Search for these to find styles:

- `:root {` - Main colors
- `.hero` - Banner styling
- `.video-grid` - Gallery layout
- `.about` - About section layout
- `@media (max-width: 768px)` - Tablet responsive styles
- `@media (max-width: 480px)` - Mobile responsive styles

---

## 💾 SAVING & PUBLISHING

### After Making Changes:

1. **Save file** (Ctrl+S or Cmd+S)
2. **Test locally** - Open `index.html` in browser
3. **Commit changes** using Git
4. **Push to GitHub** - Changes live in 1-2 minutes
5. **Clear cache** in browser if needed (Ctrl+Shift+Delete)

### Git Commands:
```bash
git add .
git commit -m "Update videos and content"
git push
```

---

## ✨ SPECIAL FORMATTING NOTES

### Links
```html
<!-- These work and stay on page -->
<a href="#about">About</a>

<!-- These open in new tab -->
<a href="https://youtube.com" target="_blank" rel="noopener noreferrer">YouTube</a>
```

### Line Breaks in Text
```html
<!-- Use <br> for line breaks -->
Line 1<br>
Line 2
```

### Emphasis
```html
<!-- Bold text -->
<strong>Important</strong>

<!-- Italic text -->
<em>Italicized</em>
```

---

## 🆘 COMMON MISTAKES TO AVOID

❌ **DON'T:**
- Delete `class=` or `id=` attributes (breaks styling/functionality)
- Leave YouTube embed URLs as `VIDEO_ID` (replace with actual ID)
- Remove `target="_blank"` from external links
- Change structure of sections (delete opening/closing tags)
- Add spaces in hex color codes (`#1e3a8a` not `#1e3a 8a`)

✅ **DO:**
- Only edit text content
- Keep HTML structure intact
- Test changes in browser before publishing
- Back up important files
- Use version control (Git)

---

## 📚 RESOURCES

- **Color Picker**: https://htmlcolorcodes.com
- **Emoji List**: https://emojipedia.org
- **YouTube Embed Codes**: https://youtube.com/supported_browsers
- **HTML Guide**: https://developer.mozilla.org/en-US/docs/Web/HTML
- **CSS Guide**: https://developer.mozilla.org/en-US/docs/Web/CSS

---

**Need help? Reference the README.md or SETUP_GUIDE.md files!**
