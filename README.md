# Beefy Flappy Bird 🥩

A simple and "funny" Flappy Bird game where you control a piece of meat (beef).

## Features
- **Gameplay**: Avoid the green pipes and try to get the highest score.
- **Visuals**: Modern-ish CSS with a beefy protagonist.
- **GitHub Actions**: Automatically deploys to GitHub Pages on every push to the `main` branch.

## Hosting & Deployment

### 1. GitHub Pages (Automatic)
This repository is pre-configured with a GitHub Action to deploy to GitHub Pages. To activate it:
1. Go to your repository settings on GitHub.
2. Navigate to **Pages**.
3. Under **Build and deployment > Source**, select **GitHub Actions**.

### 2. Local Hosting via Cloudflare Tunnel ("Try thing")
If you want to host this locally and share it with the world using Cloudflare's free tunnel:
1. Install `cloudflared` on your machine.
2. Run a simple local server (e.g., using Python):
   ```bash
   python3 -m http.server 8000
   ```
3. In another terminal, run the Cloudflare tunnel:
   ```bash
   cloudflared tunnel --url http://localhost:8000
   ```
4. Cloudflare will give you a temporary URL like `https://something-something.trycloudflare.com`.

## Why "beEF"?
This project is named **beEF** because it's beefy! If you were looking for the Browser Exploitation Framework, this isn't it—it's just a fun game. Enjoy!
