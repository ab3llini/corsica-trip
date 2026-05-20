# Corsica Road Trip — Aug 1–7, 2026

Interactive road trip website. View it locally by opening `index.html` in a browser.

## Deploy to GitHub Pages

```bash
# 1. Create a new repo on GitHub (name it: corsica-trip)
# 2. Push this folder
git remote add origin https://github.com/YOUR_USERNAME/corsica-trip.git
git push -u origin main

# 3. Go to repo Settings → Pages → Source: Deploy from branch → main → / (root)
# 4. Your site will be live at: https://YOUR_USERNAME.github.io/corsica-trip
```

## File structure

```
index.html   — HTML structure
style.css    — All styles (dark theme, responsive)
data.js      — Trip data: days, beaches, budget, tips
app.js       — Map init (Leaflet), scroll-spy, GSAP animations
.nojekyll    — Disables Jekyll processing on GitHub Pages
```
