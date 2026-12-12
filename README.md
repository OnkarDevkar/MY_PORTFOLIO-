# Onkar Devkar — Portfolio

Personal portfolio of **Onkar Devkar**, Business Intelligence Analyst & Data Visualization Specialist (Power BI, Tableau, Excel, SQL, Python).

A fast, static, dependency-free site: plain HTML, CSS and JavaScript. No build step.

## Features

- Dark and light themes, with the choice remembered
- Floating glass navigation with scroll-spy, a progress bar and a mobile menu
- Animated hero with a live dashboard mock-up, rotating headline and count-up stats
- Sections: About, Services, Skills (tabs), Projects (filter), Case Studies (tabs), Why Me, Testimonials (slider), Experience, Certificates (lightbox), Contact
- Scroll-reveal animations, 3D card tilt, magnetic buttons and a cursor glow
- Accessible: skip link, visible focus states, ARIA on tabs and slider, and respect for `prefers-reduced-motion`
- Responsive from mobile to desktop
- Contact form powered by [Formspree](https://formspree.io/) with inline success and error messages

## Project structure

```
.
├── index.html            # Page markup and content
├── assets/
│   ├── css/site.css      # Design system, layout and animations
│   ├── js/site.js        # Theme, nav, tabs, slider, filter, form, motion
│   ├── img/              # Images and certificates
│   └── vendor/           # Bootstrap Icons (the only vendor file in use)
├── cta-section.html      # Standalone call-to-action snippet
└── forms/                # Legacy form assets
```

## Run locally

No install needed. Serve the folder with any static server:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Customize

- **Content:** edit the sections in `index.html`.
- **Colors and theme:** change the CSS variables at the top of `assets/css/site.css` (`--accent`, `--accent-2`, and the `[data-theme]` blocks).
- **Contact form:** set the endpoint in the `action` attribute of `#contactForm` in `index.html`.
- **Resume:** update the CV link in the navigation bar.

## Deploy

Because it is fully static, it works on GitHub Pages, Netlify, Vercel or any static host. For GitHub Pages: *Settings → Pages → Deploy from branch → `main` / root*.

## Contact

- Email: onkardevkar4@gmail.com
- LinkedIn: [onkar-devkar](https://www.linkedin.com/in/onkar-devkar-318a54348/)
- GitHub: [onkarmininath44](https://github.com/onkarmininath44)

Designed by [Akshay Sase](https://www.linkedin.com/in/akshay-sase-87911034b/).
