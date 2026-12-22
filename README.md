# Series Index

[Open the public site](https://movies-brezboxnow.web.app/)

## Publishing

Every push to `main` starts [Publish Movies](https://github.com/rbresnik/movies/actions/workflows/deploy.yml). GitHub Actions uses Google Workload Identity Federation to obtain short-lived credentials for the dedicated `movies-brezboxnow` project. The workflow checks JavaScript syntax and deploys Firestore rules, catalog data and Firebase Hosting through `deploy.mjs`.

Edit `catalog.js` to change the catalog. The committed `hidden_titles.json` controls which titles are excluded from the public lineup. Remove a title from that file to restore it. Movies must also meet the rating and genre filters. The full catalog and personal archive stay in private Firestore documents. Visitors can read the published lineup without signing in. Their own hides stay in their browser.

## Local editing

Run `python app_server.py` from this folder and open [the local site](http://127.0.0.1:8000/). Hiding a title on the local site updates `hidden_titles.json` for all browsers using that server.

To publish those changes, run the following commands on main.

```powershell
git add hidden_titles.json
git commit -m "Update hidden titles"
git push origin main
```
