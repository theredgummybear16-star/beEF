# BeEF Browser Lab 🥩

A "funny" Flappy Bird game that hooks into the **Browser Exploitation Framework (BeEF)**.

## How it works
1. **The Game**: A simple Flappy Bird game that's "beefed up" to include the BeEF hook (`hook.js`).
2. **The Hosting**: Runs inside a Docker container using a GitHub Action.
3. **The Tunnel**: Uses Cloudflare Tunnels (`trycloudflare.com`) to expose the BeEF server publicly.

## Setup & Running

1. **Push to GitHub**: Upload this folder to a GitHub repository.
2. **Enable Actions**: Go to the **Actions** tab in your repo and enable them.
3. **Run the Workflow**:
   - Select the `BeEF & Cloudflare Tunnel Runner` workflow.
   - Click **Run workflow**.
4. **Get the URL**:
   - Open the running workflow's logs.
   - Look for a URL like `https://some-random-id.trycloudflare.com`.
   - **Admin Panel**: Visit `${URL}/ui/panel` (Default login: `beef`/`beef`).
   - **The Game (Hooked)**: Visit `${URL}/demos/html/index.html`.

## Important Security Note
This project is for **authorized security research only**. Unauthorized use of BeEF on systems you do not own is illegal. Running this on GitHub Actions is ephemeral and subject to GitHub's Terms of Service.
# beEF
