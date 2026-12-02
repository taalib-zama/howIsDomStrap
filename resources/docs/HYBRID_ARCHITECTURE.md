# Hybrid Architecture Plan (Phase 2)

## Phase 1 (Current): Static Showcase
- **Host:** Cloudflare Pages
- **Data:** Local Markdown files in `src/content/products/`
- **Orders:** Direct WhatsApp links & static inquiry forms

## Phase 2 (Future): Home-Hosted Dynamic Backend
- **Host:** Local PC exposed via `cloudflared` (Cloudflare Tunnel)
- **Fallback Strategy:** Frontend checks API health with a short timeout; if the home PC is offline, the site gracefully falls back to static showcase mode.
