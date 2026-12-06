---
trigger: always_on
---

# Portfolio Maintainer Guidelines — Urja Sha (CPT)

This repository is the official static portfolio website for **Urja Sha**, a B.Sc. Cardiac Perfusion Technology (CPT) student at MNR University / MNR Degree College.

## Key Source References
- **LinkedIn Profile:** `https://www.linkedin.com/in/urjasha/` (legacy URL: `/in/urja-sha-942327377/`)
- **Email:** `urjasha182@gmail.com`
- **Live Vercel URL:** `https://urja-perfusion-portfolio.vercel.app`

## Update Rules
1. **Always Download Media Locally:** LinkedIn CDN (`media.licdn.com`) URLs have expiring `e=` tokens. Whenever adding a new certificate, profile photo, banner, or event photo, download the highest-resolution version into `assets/images/` and reference it relatively (`assets/images/<filename>`). Never hotlink `media.licdn.com` directly in `index.html`.
2. **Keep Filter Counters Accurate:** When adding `.cert-card` entries in `#certifications` or `.feed-card` entries in `#reflections`, update the numeric counts inside `.cert-filter-btn` / `.feed-filter-btn` and the Hero/Metrics counters (`22+`, etc.).
3. **Sync the Printable CV (`#cvModal`):** Whenever new Experience, Education, Skills, Certifications, or Honors are added, reflect them inside `#cvModal` as well so the printable PDF CV stays current.
4. **Verify Before Deploying:** Check that every `assets/images/...` path referenced in `index.html` exists and is non-empty, and verify `js/main.js` syntax (`node --check js/main.js`).
5. **Privacy Guardrail:** Do not publish personal phone numbers, residential street addresses, or date of birth on the public website unless explicitly requested by the user.
