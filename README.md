# Moniva

**Your money, your way.** Moniva is a shared money tracker for income, expenses, budgets and savings goals. It works offline, syncs when you reconnect, and can be installed like an app.

## Features

**Money tracking**
- Add, edit, duplicate and delete income and expenses, with Undo
- Categories and accounts (Cash, GCash, Bank)
- Total balance, plus spending for today, this week and this month
- Weekly spending chart and category breakdown
- Search, filter by type and download as CSV
- Currencies: PHP, USD, EUR, JPY, GBP

**Planning**
- Monthly category budgets with "Almost there" (80%) and "Over budget" warnings
- Savings goals with target dates and progress bars

**Shared workspaces**
- A personal wallet, plus shared workspaces for family, friends or groups
- Roles: owner, editor and viewer
- Invite links that expire after 7 days and can be revoked
- Money requests and allowances between members
- Activity feed for each member

**Make it yours**
- Profile icons, mascots and color themes
- Sidebar or bottom bar menu

**App**
- Installable on Android, iPhone and computers
- Works offline with automatic sync

## Built with

- HTML, CSS and JavaScript in a single page, with no build step
- Firebase Authentication (email/password and Google)
- Cloud Firestore with offline persistence
- Web app manifest and service worker

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app |
| `manifest.webmanifest` | App name, colors and icons for installing |
| `sw.js` | Saves the app on the device so it opens offline |
| `icons/` | App icons |

## Setup

### 1. Firebase

1. Create a project at [console.firebase.google.com](https://console.firebase.google.com).
2. Under **Authentication**, turn on **Email/Password** and **Google**.
3. Create a **Cloud Firestore** database.
4. Under **Project settings > Your apps**, add a web app and copy its config.
5. Paste it into `firebaseConfig` near the top of the script in `index.html`.
6. Under **Authentication > Settings > Authorized domains**, add your site's domain (for example, `yourname.github.io`).

> **Security:** the Firebase web config is visible to anyone who opens the site. Your data is protected by **Firestore Security Rules**, so make sure they only let signed-in members read and write their own workspaces. The rules are not included in these files.

### 2. Publish with GitHub Pages

1. Upload all the files to your repository, keeping the `icons` folder.
2. Go to **Settings > Pages**.
3. Choose **Deploy from a branch**, then `main` and `/ (root)`, and click **Save**.
4. Open the link shown there after a few minutes.

### Run it on your computer

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. Opening `index.html` directly will not work as an installable or offline app.

## Install the app

Open the site while online and sign in first.

| Device | Steps |
|---|---|
| Android (Chrome) | **Profile > Install**, or menu > **Add to Home screen** |
| iPhone (Safari) | **Share > Add to Home Screen** |
| Computer (Chrome, Edge) | Click the install icon in the address bar |

## Offline use

After one online visit and sign-in, you can open Moniva and record entries without internet. They are kept on your device and sent when you reconnect.

| Status | Meaning |
|---|---|
| Offline · saved here | No connection; changes are on this device |
| Syncing… | Sending your changes |
| Synced | Everything is up to date |

**Needs internet:** first sign-in, Google sign-in, password reset, creating or accepting invite links, and receiving other members' changes.

**Keep in mind:** don't clear the browser or app data while changes are unsynced, or they will be lost.

## Updating the app

1. Upload the changed files.
2. In `sw.js`, raise the version number (for example, `moniva-v6` to `moniva-v7`).
3. Open the app while online, close it and reopen it.

## Troubleshooting

| Problem | Try this |
|---|---|
| Old version still showing | Check the version in `sw.js`, then close and reopen the app twice |
| Google sign-in domain error | Add your domain to Firebase authorized domains |
| Google sign-in fails in the installed iPhone app | Use email and password |
| No install option | Use the `https://` link in Chrome or Safari |
| "Could not sync" message | Check your Firestore Security Rules and your role in the workspace |

---

<p align="center">✦ ⋆ ✧ ⋆ ✦<br>made with ♡ by <a href="https://github.com/luvveia"><b>luvveia</b></a></p>
