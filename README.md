# Survival Shooter

**Version 1.103.0**

An arcade survival shooter for phones that runs as a web app. Play it solo, or in **Horde**: you and two AI bots hold a house against hordes coming out of a foggy forest. Add it to your iPhone or iPad Home Screen and it opens full screen, like a normal app. It works with no internet connection and never sends data anywhere.

## What's in this repository

| File | What it is |
| --- | --- |
| `index.html` | The whole game: code, graphics, sound and music, all in one file |
| `manifest.webmanifest` | The app's name, icon and colours, for "Add to Home Screen" |
| `sw.js` | The service worker: it stores the game on the device so it runs offline |
| `icons/` | App icons (Home Screen, browser tab, Android) |
| `.nojekyll` | Tells GitHub Pages to serve the files exactly as they are |
| `CHANGELOG.md` | What changed in each version |

## Put it online with GitHub Pages

1. Create a new repository on GitHub (for example `survival-shooter`).
2. Upload everything in this folder to it: the files, not the zip. Keep the `icons` folder as a folder.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick **main** and **/ (root)**, then **Save**.
4. After a minute or two the game is live at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Install it on an iPhone or iPad

1. Open the GitHub Pages link in **Safari**.
2. Tap **Share**, then **Add to Home Screen**, then **Add**.
3. Open it once from the Home Screen while you're online. It saves itself on the device during that first visit.

After that it opens full screen and plays in Airplane Mode. The layout keeps clear of the notch, the Dynamic Island and the home indicator.

## Offline and privacy

- **No internet needed.** After the first visit, every file comes from the copy stored on the device.
- **Nothing is sent anywhere.** The game has no analytics, ads, accounts, external fonts or online services. Two safeguards back this up:
  - The page's Content Security Policy (`connect-src 'none'`) blocks every network request the page could try to make.
  - The service worker refuses any request to a site other than the game's own.
- **Your records stay on the device.** Best scores and settings are kept in the browser's local storage for this app. Removing the app from the Home Screen deletes them.

## Releasing a new version

Change the version number in all four places, then commit:

1. `index.html`: the `VERSION` constant near the top of the script, and the `application-version` meta tag
2. `manifest.webmanifest`: `"version"` and the description
3. `sw.js`: `VERSION` (this names the offline cache, so changing it makes devices download the update)
4. `README.md` and `CHANGELOG.md`

Then copy the whole of `CHANGELOG.md` into the `<script id="changelog">` block in `index.html`, over what's there. That copy is what Settings → Changelog shows (the game never loads anything, not even its own files, so it can't read `CHANGELOG.md` itself). Any `## version` heading and list is picked up as it is.

The next time an installed copy opens with a connection, it fetches the new version. Close and reopen the app to use it.

## Try it on your computer

The offline feature needs a web server; opening `index.html` straight from a folder plays the game but doesn't install it offline. From this folder, run:

```
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## How to play

Drag anywhere to move. Aiming and firing are automatic. Reach the round's score target, beat the boss, and repeat. The title screen also has the Watch AI mode, the Creative lab, the Music room, the Test bench and a Wiki with every number in the game.
