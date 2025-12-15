# Stencil in Docker

This guide lets you run the BigCommerce Stencil theme locally in Docker, avoiding local Node/Stencil setup.

## Prerequisites
- Docker and Docker Compose installed
- BigCommerce stencil access token and store URL

## Setup
1. Create `.env.dev` in repo root with:
   
   ```bash
   STENCIL_STORE_URL=https://store-XXXXXX.mybigcommerce.com
   STENCIL_ACCESS_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   STENCIL_VARIATION="Tovatech Colors"
   ```

2. Build the image:
   
   ```bash
   docker compose build
   ```

3. Start the dev server:
   
   ```bash
   docker compose up
   ```

   First run will prompt for OAuth if needed. The theme will serve on `http://localhost:3000`.

## Common Commands
- Recreate after changes:
  
  ```bash
  docker compose up --build
  ```

- Clean containers/images:
  
  ```bash
  docker compose down
  ```

## Troubleshooting
- If you see auth errors, refresh the access token and update `.env.dev`.
- Ensure the variation exists; update `STENCIL_VARIATION` to match an active variation.
- On Linux, verify your user has permissions for bind mounts.

## Notes
- `.env.dev` is ignored by Git via `.gitignore`.
- The container runs `stencil start` and watches your local files via bind mount.
