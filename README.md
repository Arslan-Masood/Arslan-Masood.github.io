# Arslan Masood — Academic CV Website

A clean, modular, zero-build static academic CV website designed for **GitHub Pages**.

## Folder Structure

```text
Github_pages/
├── index.html                 # Main academic CV page
├── pharma-symposia.html       # Dedicated Pharma & Symposia tab
├── .nojekyll                  # Ensures GitHub Pages serves static files directly
├── README.md                  # This guide
├── data/                      # <-- Edit these files to update your site
│   ├── profile.js             # Bio, title, photo, email, CV PDF, links, interests
│   ├── events.js              # News, talks, conferences, milestones, awards
│   ├── research.js            # Research focus cards
│   ├── publications.js        # Papers, preprints, thesis & BibTeX
│   ├── talks.js               # Invited talks, seminars & conference presentations
│   ├── experience.js          # Academic & industry positions
│   ├── education.js           # Degrees, thesis & fellowships
│   ├── software.js            # Open-source repositories
│   └── pharma-symposia.js     # J&J collaboration + 6 MSCA-AIDD symposia summaries
└── assets/
    ├── css/styles.css         # Typography, colors, light/dark themes, print CSS
    ├── js/app.js              # Main CV renderer
    ├── js/pharma-symposia.js  # Pharma & Symposia tab renderer
    ├── images/profile.jpg     # Your headshot (web-optimized JPEG)
    └── files/                 # Optional: place cv.pdf here
```

## How to Add Events or Update Content

### Add a new Talk, Conference, Award, or Milestone
Open **`data/events.js`** and paste a new entry at the top of `window.SITE_DATA.events`:

```js
  {
    date: "Mar 2027",
    category: "talk", // "talk" | "conference" | "publication" | "milestone" | "award"
    title: "Invited talk at ...",
    location: "Helsinki, Finland",
    description: "Short 1-sentence summary.",
    links: [{ label: "Slides", url: "https://..." }]
  },
```

### Add a new Publication
Open **`data/publications.js`** and add a new object at the top of `window.SITE_DATA.publications` (`type`: `"journal"`, `"conference"`, `"preprint"`, or `"thesis"`).

### Add Your Email or Downloadable PDF CV
- Drop your CV PDF into `assets/files/cv.pdf` and uncomment `cvPdf: "assets/files/cv.pdf"` in **`data/profile.js`**.
- Uncomment `email: "..."` in **`data/profile.js`** to show an Email button in the header links.

## Preview Locally

```bash
cd /Users/amasood/Github_pages
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

## Deploy to GitHub Pages

1. Create a public repository on GitHub named **`Arslan-Masood.github.io`**.
2. Push this folder:

```bash
cd /Users/amasood/Github_pages
git init
git add .
git commit -m "Initial academic CV website"
git branch -M main
git remote add origin https://github.com/Arslan-Masood/Arslan-Masood.github.io.git
git push -u origin main
```

3. On GitHub, open **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
   - Click **Save**.

Your site will be live at **`https://arslan-masood.github.io`**.
