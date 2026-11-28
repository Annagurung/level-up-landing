# Level Up · Ecosystem landing page

A static landing page that introduces Level Up and links to the two apps:
the Company HR Dashboard (desktop) and the Employee Gym Pass (mobile).

    index.html
    css/styles.css
    js/main.js          the two app URLs live here
    assets/images/      logo, favicon, app previews (screenshots of the real apps)

Plain HTML, CSS and JavaScript. No framework, no build step, no environment variables. External resource: Poppins from Google Fonts.

## Point the links at your deployed apps
Deploy the two apps first, then open `js/main.js` and set:

    const APP_URLS = {
      hr: 'https://<your-hr-project>.vercel.app',
      employee: 'https://<your-employee-project>.vercel.app',
    };

The same two addresses also appear as `href` fallbacks in `index.html` (used only if JavaScript doesn't load). Search for `vercel.app` and update them too.

## Deploy on Vercel
- Framework Preset: **Other**
- Build Command: none (leave empty)
- Output Directory: none (leave empty)
- Environment variables: none

## Honest framing
The two apps are separate prototypes with their own demonstration data. The page explains how they would work together in the full product and says plainly that they aren't connected to a shared backend.
