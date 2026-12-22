# Series Index

A local streaming series and movie guide with poster art, search, service filters, IMDb links, and removable cards.

## Run locally

The server is already running at http://127.0.0.1:8000/.

To start it again from PowerShell in this folder, run `python app_server.py`.

Browse **Series** (`/index.html`) or **Movies** (`/movies.html`). Select X on either page to hide a title. Open **Hidden Series** (`/hidden.html`) or **Hidden Movies** (`/hidden-movies.html`) to see only the hidden titles of that type. Legacy unrecognized titles remain visible under Uncategorized hidden titles on Hidden Series. All pages share `catalog.js` and `hidden_titles.json`, so changes persist across refreshes and browsers using this server.

## Save removals through GitHub

After removing titles, commit and push the changed state file:

```powershell
git add hidden_titles.json
git commit -m "Update hidden titles"
git push
```

On another checkout, run `git pull` before starting the local server to load the saved state.

The GitHub repository is private.
