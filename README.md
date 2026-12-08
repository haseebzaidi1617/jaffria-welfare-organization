# Jaffria Welfare Organization Jamke Chatha
Official Website of Jaffria Welfare Organization Jamke Chatha (`جعفریہ ویلفیئر آرگنائزیشن جامکے چٹھہ`)

## Secure Admin Gallery Setup (Server-Side `GITHUB_TOKEN`)
The **Activities Gallery (Added by Admin)** supports multi-image upload and image deletion through secure backend endpoints (`/api/gallery`). The GitHub Personal Access Token (`GITHUB_TOKEN`) is **never** stored or exposed in frontend code — it must be configured strictly via server-side environment variables.

### Option 1: Deploy on Vercel (Recommended)
1. Import this repository into Vercel.
2. In **Project Settings → Environment Variables**, add:
   - `GITHUB_TOKEN`: Fine-grained PAT with **Contents: Read and write** access to this repository.
   - `GITHUB_OWNER`: `haseebzaidi1617` (optional, default)
   - `GITHUB_REPO`: `jaffria-welfare-organization` (optional, default)
   - `GITHUB_BRANCH`: `main` (optional, default)
3. Vercel automatically deploys [api/gallery.js](api/gallery.js) at `/api/gallery`.

### Option 2: Run Locally with Python
1. Copy `.env.example` to `.env` and set `GITHUB_TOKEN=...` (do not commit `.env`).
2. Run:
   ```powershell
   python server.py
   ```
3. Open `http://localhost:8080`.
