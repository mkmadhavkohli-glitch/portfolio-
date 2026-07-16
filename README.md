# Madhav Kohli — Portfolio

A single-page portfolio site: `index.html` + `style.css` + `script.js`.

## Run locally in VS Code

1. Open this folder in VS Code (`File → Open Folder`).
2. Install the **Live Server** extension (search it in the Extensions panel).
3. Right-click `index.html` → **Open with Live Server**.
   - Or just double-click `index.html` to open it directly in your browser — it'll work too, just without live-reload.

## Push to GitHub

```bash
cd portfolio-site
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploy with GitHub Pages (free)

1. On GitHub, go to your repo → **Settings → Pages**.
2. Under "Build and deployment", set **Source** to `Deploy from a branch`.
3. Set **Branch** to `main` and folder to `/ (root)`, then **Save**.
4. Wait a minute, then your site will be live at:
   `https://<your-username>.github.io/<your-repo>/`

## Before you deploy — things to update

- **Photo**: replace the `.photo-circle` initials in `index.html` with a real `<img>` tag once you have a photo.
- **LinkedIn / LeetCode links**: currently placeholders (`href="#"`) in both the hero and contact sections — swap in your real URLs.
- **Resume**: the "Download Resume" button has no file attached yet. Add your PDF to the folder (e.g. `resume.pdf`) and set `href="resume.pdf"` on that button.
- **Contact form**: it's static — it shows a confirmation alert but doesn't send anywhere. To make it functional without a backend, connect it to a free service like [Formspree](https://formspree.io).
