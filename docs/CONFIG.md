## Configuration

App configuration is minimal:

- Build-time: `VITE_BASE` (optional)
  - Used by Vite to set the `base` URL for assets.
  - The GitHub Actions workflow sets this automatically to `/<repo-name>/`.
  - For local dev and most hosting, this can be omitted.

- Runtime: none
  - This site is fully static and has no runtime secrets or API keys.

