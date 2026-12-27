# متتبع الصلاة · Prayer Tracker

A minimalist Arabic and English web app for tracking the five daily prayers. It shows a calendar, one circle per day, and nothing else.

## Features

- **One tap per prayer.** Each tap adds one prayer to that day, and a red ring fills up. The name of the next prayer appears underneath.
- **Any month, any year.** Browse past and future dates.
- **Date range.** Mark or clear every prayer between two dates at once.
- **Latest checked day.** Jump straight to the last day you recorded.
- **Sync without an account.** A private link keeps your devices up to date.
- **Works offline.** Changes are saved on the device and synced later.
- **Missed-prayer estimate.** Optional. Enter your date of birth and unrecorded days get a small amber dot.
- **Male and female settings.** Chosen on first launch and changeable later. Women can mark period and postnatal days, which are not counted as missed.
- **Light, dark or system theme.**
- **Arabic or English.** Switch with the **EN / ع** button.

## Benefits

- See your consistency over a whole month at a glance.
- No sign-up, password, ads or analytics code.
- No distractions, lists or scores.
- Free to host using the free plans of Firebase and GitHub Pages, within their limits.

## Who it is for

- Anyone building a habit of praying all five prayers.
- People new to prayer who want the next prayer's name in front of them.
- Students and workers who want to log a prayer in one tap.
- Anyone who prefers a simple tracker over a large app.

It does **not** show prayer times, send reminders or find the qibla.

## How to use

| Action | How |
|---|---|
| Record a prayer | Tap the day's circle |
| Fix a mistake | Keep tapping: after 5/5 the day returns to 0/5 |
| Change month | `<` or `>` |
| Jump to any month and year | Press and hold the year (or right-click it), scroll, then **Done** |
| Return to the current month | Tap the year |
| Copy your sync link | Tap the month name |
| Change theme | Sun icon |
| Mark or clear a period | Calendar icon |
| Go to the latest checked day | Target icon |

## Install on your devices

Set up your first device, then tap the month name to copy your **sync link** (it ends in `#k=...`). On every other device, open that exact link **before** installing. The plain address starts a new, empty tracker.

- **Android (Chrome):** menu **⋮** → **Add to Home screen**.
- **iPhone / iPad (Safari):** **Share** → **Add to Home Screen**. Check that your days appear in the new app.
- **Windows (Chrome):** menu **⋮** → **Cast, save, and share** → **Install page as app** or **Create shortcut**.
- **Windows (Edge):** menu **⋯** → **Apps** → **Install this site as an app**.
- **Mac (Safari):** **File** → **Add to Dock**.
- **Linux or other browsers:** bookmark your sync link.

Menu names can differ between versions. For offline use, open the app twice while online on each device.

## Host your own copy

1. Create a project at [console.firebase.google.com](https://console.firebase.google.com) and add a **Web app**.
2. Create a **Firestore** database in production mode, then publish these rules:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /trackers/{key}/months/{month} {
         allow get, create, update: if key.size() == 32;
       }
     }
   }
   ```

3. In `index.html`, replace the `firebaseConfig` block with your own.
4. Upload `index.html` and `sw.js` to a public GitHub repository.
5. Go to **Settings → Pages**, choose **main** and **/ (root)**, and save.

## Privacy

- If you use the missed-prayer estimate, your answers (including date of birth) are saved on your device and synced to the Firebase project.

- Your sync link works like a password. Anyone who has it can read and change your tracker.
- Keep a private copy of it. There is no account recovery.
- Data is stored on your device and in the Firebase project of whoever hosts the app. It is not end-to-end encrypted.
- The app loads Tailwind, fonts and Firebase from their public servers.
