# Agric website — Deployment guide

This is a static website (HTML/CSS/JS) ready to be hosted.

Below are simple, copy-paste PowerShell steps for the most common hosts: GitHub Pages, Netlify, and Vercel.

---

## 1) Quick checklist

- Choose a host: GitHub Pages (simple) / Netlify (CI + features) / Vercel (fast deploys)
- Initialize a git repo locally and commit these files
- Push to a remote GitHub repo (or connect site on Netlify/Vercel)

---

## GitHub Pages (recommended for static sites)

1. Initialize git, commit, and push to GitHub (replace <YOUR-REPO> and <YOUR-USERNAME>):

```powershell
cd 'C:\Users\VYSHAN\Desktop\Agric website'
git init
git add .
git commit -m "Initial commit: Agric website"
# Create a repository on GitHub manually, or use GitHub CLI:
# gh repo create <YOUR-USERNAME>/<YOUR-REPO> --public --source=. --remote=origin --push
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO>.git
git push -u origin main
```

2. On GitHub, go to repository Settings → Pages and set the source to `main` branch (root) — the site will be published at https://<YOUR-USERNAME>.github.io/<YOUR-REpo>/ or, for a repository named `<your-username>.github.io`, at https://<your-username>.github.io/

3. Wait a couple minutes and open the provided URL.

Notes:
- If assets don't load, check relative paths. For a repo deployed to https://<user>.github.io/<repo>/ you may need to set a base path in JS or use relative links.

---

## Netlify (drag-and-drop or Git-based)

Drag-and-drop:
- Zip the website files or open the folder and drag the `index.html` and others into the Netlify Sites dashboard > "Add new site" → "Deploy manually".

Git-based (recommended):
- Link your GitHub repo to Netlify from the dashboard — Netlify will build and publish automatically on pushes.

Netlify CLI (optional):

```powershell
npm i -g netlify-cli
netlify login
cd 'C:\Users\VYSHAN\Desktop\Agric website'
netlify init    # link or create a site
netlify deploy --prod --dir=.
```

---

## Vercel

1. Install Vercel CLI (optional):

```powershell
npm i -g vercel
vercel login
cd 'C:\Users\VYSHAN\Desktop\Agric website'
vercel   # follow prompts to deploy
```

Or connect the GitHub repo from the Vercel dashboard.

---

## Useful tips

- If you want the site at the root of a domain (custom domain), both Netlify and Vercel make this easy in their site settings; GitHub Pages supports custom domains in the repository Pages settings.
- Add a `.gitignore` to avoid committing system files.
- If you want, I can create the Git repo locally files for you and prepare the exact commands; however I cannot push to your GitHub without your credentials or running commands on your machine.

If you tell me which provider you want (GitHub Pages / Netlify / Vercel), I will give the exact next steps and prepare any small file changes (like a base tag) if required.
