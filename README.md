# Yuval HR Job Tracker — Chrome Extension

A lightweight Google Chrome extension designed to automatically track, log, and highlight job positions you have already applied to on the Yuval HR careers page.

## Features
- **Visual Tracking:** Automatically highlights applied job cards with a soft green background.
- **Application Badges:** Appends an `Applied ✅` status label along with the exact date of submission directly onto the job posting.
- **Status Widget:** Displays a persistent status overlay menu (Black background, green border, white text) in the top-right corner to indicate that tracking is actively running, featuring a one-click dismiss option.
- **Persistent Local Storage:** Uses Chrome's isolated `chrome.storage.local` API to ensure your application history is securely saved and retained across browser restarts and page refreshes.
- **Dynamic Content Support:** Utilizes a `MutationObserver` to seamlessly detect and format newly loaded or asynchronously injected job listings as you browse.

## Project Directory Structure
Ensure all three core files are placed together within a single dedicated folder on your local machine:
```text
Yuval-HR-Tracker/
├── manifest.json      # Extension configuration & permissions metadata
├── content.js         # Dynamic tracking logic & lifecycle observer
└── styles.css         # Custom visual themes & floating widget styles
Installation Guide
Download/Extract Project Files: Create a folder named Yuval-HR-Tracker on your computer and verify it contains manifest.json, content.js, and styles.css.

Open Chrome Extension Settings: Launch Google Chrome and navigate directly to chrome://extensions/ via the address bar.

Enable Developer Mode: Toggle the "Developer mode" switch located in the upper-right corner of the Extensions dashboard window.

Load Unpacked Extension: Click on the "Load unpacked" button appearing on the top-left section.

Select Directory: In the file picker dialog, browse to and select your local Yuval-HR-Tracker folder, then click Open.

How It Works
When navigating to the target portal, the extension initializes a fixed monitoring scope.

Clicking any explicit "Apply" trigger captures the unique job tracking token (extracted transparently from the relative /job/XXXXXX reference payload structure).

The system commits a structured localized timestamp into storage, triggering an immediate style refresh to render visual verification feedback.