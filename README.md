# Nasting Divine Illumination

Official website for Nasting Divine Illumination (NDI), built as a lightweight, responsive static site and deployed with GitHub Pages.

**Brand motto:** Purpose into Practice. Progress into Proof.

## Website

The intended public URL is <https://nastingbise-sys.github.io/ndi-platform/>. GitHub Pages deployment is managed by `.github/workflows/pages.yml` when changes are pushed to `main`, or when the workflow is manually run. Before the first deployment, a repository administrator must enable Pages in **Settings → Pages** and select **GitHub Actions** as the build and deployment source. GitHub may also require approval for the initial workflow run in the Actions tab.

## Project structure

```text
.
├── .github/workflows/pages.yml  # GitHub Pages build and deployment
├── assets/favicon.svg           # NDI browser icon
├── accessibility.html           # Accessibility statement
├── account-provider.js           # Future authentication boundary (not connected)
├── index.html                   # Accessible single-page website
├── privacy.html                 # Website privacy notice
├── script.js                    # Navigation and account prototype behavior
├── styles.css                   # Responsive visual system
└── terms.html                   # Website terms
```

## Run locally

No package installation or build step is needed. From the project directory, run a local static server:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. Alternatively, open `index.html` directly in a browser.

## Published features

- Responsive NDI introduction, About, Services, Projects, Learning Hub, Contact & Support, and Account sections.
- Learning resource catalogue structure with three planned learning paths.
- Digital product catalogue previews with descriptions and future price/download fields; no checkout or downloads are active.
- Portfolio project cards with explicit development status.
- Contact interface preview that validates demonstration enquiries locally without sending or storing data.
- Privacy, website terms, and accessibility information pages.
- Accessible mobile navigation, skip link, keyboard focus states, and reduced-motion support.
- Account registration and sign-in are clearly marked **prototype only**. Forms do not send, save, authenticate, or retain information.
- Future project, resource, and contact functionality is explicitly identified as in development or **Coming Soon**.
- Automated deployment to GitHub Pages from `main`.

## Maintenance and deployment

1. Edit the static files in this repository; keep asset references relative so project Pages URLs continue to work.
2. Preview changes locally using the server command above.
3. Push changes to `main`. The **Deploy NDI website to GitHub Pages** workflow publishes the site.
4. Review the workflow run and the live site after deployment. The repository's Pages setting must use **GitHub Actions** as its build and deployment source.

## Roadmap and limitations

- The account interface has no backend, authentication, or data storage.
- `account-provider.js` defines a future Firebase-ready account boundary but intentionally performs no authentication.
- No contact recipient or delivery workflow has been configured; the contact form remains a non-sending demonstration.
- The Learning Hub, downloadable products, and portfolio case studies are not yet published.
- Service availability and outcomes are not guaranteed; discuss scope and details before making commitments.
