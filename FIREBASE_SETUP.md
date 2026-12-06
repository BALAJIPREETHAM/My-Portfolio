# Visitor insights: Firebase setup (free Spark plan, ~10 minutes)

The site works in DEMO mode out of the box (data stays in the visitor's own browser).
To see REAL visitors from every device, connect a free Firebase project.

1. Go to https://console.firebase.google.com → **Add project** (disable Google Analytics).
2. **Build → Realtime Database → Create database** (any location, start in *locked mode*).
3. **Build → Authentication → Get started → Email/Password → Enable.**
   Then **Users → Add user**: create YOUR owner account (email + strong password).
   Copy that user's **User UID**.
4. **Project settings (gear) → General → Your apps → Web (</>)** → register an app → copy the `firebaseConfig`.
5. Paste the config into `visitors-config.js` (replace `firebase:null`). Make sure `databaseURL` is included.
6. **Realtime Database → Rules** → paste the rules below, replace `YOUR_OWNER_UID`, and **Publish**.
7. Upload everything to GitHub again. Open `https://YOUR-SITE/visitors.html` and sign in with your owner account.

## Rules

```json
{
  "rules": {
    ".read": false,
    ".write": false,
    "stats": {
      "total": {
        ".read": true,
        ".write": "newData.isNumber() && newData.val() == (data.exists() ? data.val() + 1 : 1)"
      }
    },
    "live": {
      ".read": true,
      "$sid": { ".write": true, ".validate": "newData.isBoolean() && $sid.length <= 40" }
    },
    "presence": {
      ".read": "auth != null && auth.uid === 'YOUR_OWNER_UID'",
      "$sid": {
        ".write": true,
        ".validate": "$sid.length <= 40 && newData.hasChildren(['type','page','t']) && (!newData.hasChild('name') || (newData.child('name').isString() && newData.child('name').val().length <= 40))"
      }
    },
    "visits": {
      ".read": "auth != null && auth.uid === 'YOUR_OWNER_UID'",
      ".indexOn": ["ts"],
      "$id": {
        ".write": "!data.exists()",
        ".validate": "newData.hasChildren(['type','page','ts']) && (!newData.hasChild('name') || (newData.child('name').isString() && newData.child('name').val().length <= 40))"
      }
    }
  }
}
```

## What is collected (only after the visitor clicks "Allow")
Device type, OS, browser, screen size, language, page, referring site, and an optional name the visitor types.
No IP address, no precise location. Public pages only show two numbers: people viewing now, and total visits.
Names and device details can be read only by your signed-in owner account.
