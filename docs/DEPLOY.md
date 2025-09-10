## Deploying to GitHub Pages

This project is preconfigured to deploy to GitHub Pages using GitHub Actions.

### One‑time steps
- Create a new GitHub repo and push this project to it.
- In the repo settings → Pages, set:
  - Source: GitHub Actions

### Automatic deploys
- The included workflow `.github/workflows/deploy.yml` builds on every push to `main` and deploys the `dist/` output to Pages.
- The workflow sets `VITE_BASE=/<repo-name>/` so asset URLs work from the subpath.

### Local preview
- `npm run build && npm run preview` → http://localhost:4173

### Notes
- If you change the default branch, update the workflow trigger.
- For a user/organization site (e.g., `username.github.io`), you can remove the `VITE_BASE` step or set it to `/`.
- SPA routing is not used here; no special 404.html is required.

