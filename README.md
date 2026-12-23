# Series Index

[Browse series](https://movies-brezboxnow.web.app/) · [Browse movies](https://movies-brezboxnow.web.app/movies.html)

## Deploy to Firebase from Windows

**Use the manual deployment below while GitHub Actions is blocked.** A successful Git push confirms that GitHub received the commit. Check the [Publish Movies workflow](https://github.com/rbresnik/movies/actions/workflows/deploy.yml) to see whether it also went live.

### 1. Set up the deployment machine

Install Git, Node.js 22 or newer, and the Google Cloud CLI. Open PowerShell in the repository root. The deployment script uses built-in Node modules and targets the Firebase project `movies-brezboxnow`. No npm install or Firebase CLI is required.

```powershell
node --version
gcloud.cmd auth list
```

If the Google account specified in [deploy.mjs](deploy.mjs) is missing or its login has expired, run `gcloud.cmd auth login` and select that account in the browser. It needs permission to publish Hosting releases, update Firestore data and rules, and read the Firebase web app configuration. Never commit credentials or access tokens.

### 2. Push the changes

Work on `main`. Review the changes and stage the files you intend to publish. Catalog changes are written directly to Firestore. For site or hidden-list changes, stage the relevant files, then run

```powershell
git status --short --branch
git add .
git diff --cached
git commit -m "Update the movie catalog"
git push origin main
```

If the intended revision is already on GitHub, skip this step.

### 3. Publish the same revision manually

Run this block if the workflow did not deploy the commit. The script reads the catalog from Firestore, updates the shared hidden list from `hidden_titles.json`, publishes the filtered public lineup, and releases the web files. These checks prevent publishing uncommitted changes or an outdated checkout.

```powershell
git fetch origin main
if ($LASTEXITCODE -ne 0) { throw "Could not fetch main" }
if (git status --porcelain) { throw "Review uncommitted files before publishing" }
$revision = git rev-parse HEAD
if ($revision -ne (git rev-parse origin/main)) { throw "HEAD differs from origin/main" }

$env:GITHUB_SHA = $revision
try {
    node deploy.mjs
    if ($LASTEXITCODE -ne 0) { throw "Firebase deployment failed" }
} finally {
    Remove-Item Env:GITHUB_SHA -ErrorAction SilentlyContinue
}
```

The script applies [Firestore rules](firestore.rules), verifies the catalog, updates the public lineup from Firestore and the shared hidden list, and releases the web files to Firebase Hosting. If the script fails after writing Firestore, the new data may already be visible. Fix the reported error and run the block again.

### 4. Verify the release

Look for a final line beginning with `sites/movies-brezboxnow/releases/`. Open the [live site](https://movies-brezboxnow.web.app/) in a private window and check both Series and Movies. The [Firebase Hosting dashboard](https://console.firebase.google.com/project/movies-brezboxnow/hosting) shows the commit ID in the release message.

## Automatic deployment

Pushes to `main` trigger [deploy.yml](.github/workflows/deploy.yml). The workflow uses short-lived Google credentials through Workload Identity Federation. It checks JavaScript syntax, runs the same deployment script, and checks the public page and Firestore access rules. GitHub blocked the [initial public run](https://github.com/rbresnik/movies/actions/runs/51191196831) because of an account billing lock. Once a run succeeds for your commit, skip the manual deployment.

## Local editing and visibility

Run `python app_server.py` and open [the local site](http://127.0.0.1:8000/). The page reads the catalog from the public Firestore document at `public/library`. Hides are saved in the current browser's local storage on both local and live sites. Firestore is the source of truth for the catalog. Published movies need an IMDb rating of at least 6.0 and must pass the comedy and romance exclusions.

This repository is public. Anyone can read the committed hidden titles, while Firestore restricts public reads to the filtered lineup. On the live site, each visitor’s own hides stay in their browser.
