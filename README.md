# Series Index

A local streaming-series guide with poster art, search, service filters, IMDb links, and removable cards.

## Run locally

The server is already running at http://127.0.0.1:8000/.

To start it again from PowerShell in this folder, run `python app_server.py`.

Removed titles are saved in `hidden_titles.json`, so they stay hidden after a refresh and across browsers using this local server.

## Save removals through GitHub

After removing titles, commit and push the changed state file:

```powershell
git add hidden_titles.json
git commit -m "Update hidden titles"
git push
```

On another checkout, run `git pull` before starting the local server to load the saved state.

The GitHub repository is private.
