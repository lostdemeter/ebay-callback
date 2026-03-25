# ebay-callback

OAuth 2.0 callback page for the eBay Sales Logger.

This is a single static HTML page hosted on GitHub Pages. It has no server,
no backend, and contains no credentials. It simply reads the `code` parameter
that eBay appends to the redirect URL after authorization and displays it so
you can copy it into the `setup_auth.py` terminal prompt.

## How it works

1. `setup_auth.py` opens the eBay authorization URL in your browser.
2. You log in with your eBay sandbox account and click **Agree**.
3. eBay redirects to `https://<you>.github.io/ebay-callback/?code=...`
4. This page shows the code — click **Copy code**.
5. Paste the code into the `setup_auth.py` prompt. Done.

## What is safe to be public

- This repo (`index.html`) — safe, contains no secrets
- The authorization code shown on the page — safe, it expires in minutes and
  is single-use; once `setup_auth.py` exchanges it, it is permanently invalid

## What stays private (on your machine only)

- `keys.txt` — your eBay App ID, Dev ID, Client Secret
- `tokens.json` — your OAuth access and refresh tokens
- `sales_log.csv` — your sales data
