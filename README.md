# Incredible India – Tourism Website

A multi-page, static travel website about India, built for a Web Technologies (WT) project with plain HTML, CSS and JavaScript. It showcases 40 destinations, Indian culture, a photo gallery and a "find your destination" quiz. There is no backend, framework or build step, so you can open it straight in a browser.

## Features

- **Home page** with a hero banner, an "About India" section and a grid of 40 destination cards
- **Live search** that filters destination cards as you type, with a "no results" message
- **Destination quiz** with 5 questions (experience, climate, activities, transport, travel companions) that recommends one of 10 destinations
- **Destination detail pages** covering history, architecture or nature, cultural significance, visiting information (timings, fees, best time, how to get there), tips and facts, with links to official tourism sites
- **Culture page** covering 11 topics: dance and arts, festivals, cuisine, music, clothing, architecture, languages, yoga and spirituality, cinema, literature and sports
- **Gallery** of 42 images with a click-to-enlarge lightbox and captions
- **About page** with the mission, vision and core values
- **Contact page** with client-side form validation (name, email format, message)
- **Dark mode** toggle that remembers your choice (saved in `localStorage`) and follows your system theme by default
- **Responsive layout** with breakpoints for tablets and phones
- A downloadable PDF, `Incredible_India_Tourist_Guide_Schedule.pdf`

## Tech stack

| Area | Technology |
|------|------------|
| Markup | HTML5 |
| Styling | CSS3 (`css/style.css`, plus page-level `<style>` blocks) |
| Scripting | Vanilla JavaScript (search, quiz, gallery lightbox, form validation, theme toggle) |
| Storage | Browser `localStorage` (theme preference only) |

## Project structure

```
WT-PROJECT/
├── index.html            Home: hero, about, destination grid, search, quiz
├── about.html            About India, mission, vision, values
├── culture.html          Indian culture topics
├── gallery.html          Image gallery with lightbox
├── contact.html          Contact form with validation
├── <Destination>.html    One page per destination (Taj.html, goa.html, Hampi.html, ...)
├── css/style.css         Shared stylesheet (layout, dark mode, responsive rules)
├── theme.js              Shared dark-mode logic, loaded by most pages
├── js/script.js          Empty placeholder
├── images/               Destination, culture and gallery photos
├── Incredible_India_Tourist_Guide_Schedule.pdf
├── destination.html      Early draft page (not used by the site)
├── arrobj.html           JavaScript array/object practice page (not part of the site)
└── .vscode/settings.json Live Server port (5501)
```

## Getting started

**Option 1: open directly**

Double-click `index.html`, or drag it into your browser.

**Option 2: VS Code Live Server (recommended)**

1. Open the `WT-PROJECT` folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**. The project is preconfigured to use port `5501`.

**Option 3: any static server**

```bash
cd WT-PROJECT
python3 -m http.server 8000
# then visit http://localhost:8000
```

## How it works

- **Search:** every destination card on the home page is matched against your text (case-insensitive). Cards that don't match are hidden.
- **Quiz:** answers are tallied across the five questions, and the highest-scoring destination is shown with an image and a link to its page.
- **Dark mode:** `theme.js` adds a `dark-mode` class to `<body>`. It uses the saved choice if there is one, otherwise your system setting.
- **Contact form:** validation runs in the browser only. The form's `action` is `#`, so messages are **not sent anywhere**.

## Known issues

1. **Link and file name case mismatch.** The home page links to `HawaMahal.html`, `lotus.html` and `meenakshi.html`, but the files are named `Hawamahal.html`, `Lotus.html` and `Meenakshi.html`. The same applies to the image `images/GOA.jpg` (the file is `Goa.jpg`). This works on Windows and macOS but breaks on case-sensitive hosts such as Linux servers and GitHub Pages. Rename the files or fix the links.
2. **External images.** Some pages load images from a Google Cloud Storage URL rather than the local `images/` folder. If those links expire, the images will disappear. Download them into `images/` and update the paths.
3. **Contact form has no backend.** Connect it to a service (for example Formspree or EmailJS) or a server endpoint to receive messages.
4. **Unused files.** `destination.html` links to a non-existent `destinations.html`, `arrobj.html` is a coding exercise, and `js/script.js` is empty. Remove or finish them before publishing.
5. **Duplicated styles.** Dark mode and quiz styles are defined in both `css/style.css` and inline in `index.html`. Consolidating them would be easier to maintain.
6. **Large images.** The `images/` folder is about 45 MB, and several photos are over 2 MB. Compress them for faster loading.

## Deployment

Because the site is fully static, you can host it for free on GitHub Pages, Netlify or Vercel by uploading the folder as-is. Fix the file-name case issue above first if you deploy to a Linux-based host.

## Credits

- Destination information links to official sources such as the Archaeological Survey of India, state tourism boards and monument websites.
- Photos are used for educational purposes. Check licensing before any public or commercial use.
