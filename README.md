# Urja Sha — Cardiac Perfusion Technologist (CPT) Portfolio

Official professional portfolio website for **Urja Sha**, B.Sc. Cardiac Perfusion Technology student at **MNR University / MNR Degree College** (`Sangareddy, Telangana, India`).

- **Live Portfolio:** [https://urja-perfusion-portfolio.vercel.app](https://urja-perfusion-portfolio.vercel.app)
- **LinkedIn Profile:** [https://www.linkedin.com/in/urjasha/](https://www.linkedin.com/in/urjasha/)
- **Contact Email:** `urjasha182@gmail.com`

---

## Folder Structure

```text
├── index.html                  # Main single-page portfolio & Curriculum Vitae modal
├── css/style.css               # Clinical Midnight & Arterial Crimson design system
├── js/main.js                  # ECG telemetry, CPB circuit explorer, BSA calculator, filters & modals
├── assets/images/              # Locally cached profile photo, banner, certificates & event photos (28 files)
├── vercel.json                 # Static site routing & security headers
└── .agents/rules/              # Antigravity workspace instructions for future updates
```

## Key Features

- **Real-Time Telemetry Ticker:** Animated sinus rhythm ECG strip with dynamic BPM/MAP simulation.
- **Hero, About & Academic Profile:** LinkedIn `About` bio, `Experience` (*Student at MNR University, Dec 2026 – Present*), `Education` (*Aug 2025 – Dec 2029*), and verified `Skills`.
- **Interactive CPB Extracorporeal Circuit Explorer:** 6-stage interactive heart-lung machine simulator with perfusion vigilance points.
- **Perfusion Clinical Calculator Sandbox:** Mosteller BSA, temperature-adjusted CPB pump flow rate, and initial Heparin loading dose estimator.
- **Credentials Gallery (`22` Cards) & High-Res Lightbox:** Filterable across *Cardiac & Clinical*, *Conferences & Honors*, *AI & MedTech*, and *Govt of India & Civic*.
- **Filterable LinkedIn Posts & Clinical Essays Feed:** Direct links, hashtags, and reactions from Urja's LinkedIn activity.
- **Print-Ready Curriculum Vitae (CV) Modal:** Hospital/internship-ready CV with `@media print` styling.

---

## How to Update & Redeploy

### Using Antigravity (Recommended for Collaborators)
1. Clone this repository and open the folder in **Antigravity**.
2. Ask your agent:
   > *"Check Urja's LinkedIn (`https://www.linkedin.com/in/urjasha/`) for any new posts, skills, certificates, or profile updates, download new images locally into `assets/images/`, update `index.html`, and deploy."*
3. The workspace rule in `.agents/rules/portfolio-maintainer.md` provides full context automatically.

### Manual Update Checklist
1. Save new certificate/event images into `assets/images/` (LinkedIn CDN URLs expire over time, so always store images locally).
2. Update `index.html`:
   - Hero/Metrics counts, About/Experience/Skills if changed.
   - Add new `.cert-card` items in `#certifications` and update filter button counts (`All Credentials (N)` and category count).
   - Add new `.feed-card` items in `#reflections` and update `Featured Posts (N)` count if needed.
   - Update the `#cvModal` sections so the printable CV stays in sync.
3. Verify locally (`npx serve .` or open `index.html`) and push to `main` (or run `vercel --prod`).

### Connect GitHub to Vercel for Automatic Deployments
1. In the Vercel Dashboard, open **urja-perfusion-portfolio → Settings → Git**.
2. Connect `https://github.com/mylovlychoti/portfolio-of-urja.git` (`main` branch).
3. Every `git push` to `main` will automatically deploy to [https://urja-perfusion-portfolio.vercel.app](https://urja-perfusion-portfolio.vercel.app).
