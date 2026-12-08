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

## Rules (everything is readable by YOU only)

```json
{
  "rules": {
    ".read": false,
    ".write": false,
    "stats": {
      "total": {
        ".read": "auth != null && auth.uid === 'YOUR_OWNER_UID'",
        ".write": "newData.isNumber() && newData.val() == (data.exists() ? data.val() + 1 : 1)"
      }
    },
    "presence": {
      ".read": "auth != null && auth.uid === 'YOUR_OWNER_UID'",
      "$sid": {
        ".write": true,
        ".validate": "$sid.length <= 40 && newData.hasChildren(['type','page','t']) && (!newData.hasChild('name') || (newData.child('name').isString() && newData.child('name').val().length <= 40)) && (!newData.hasChild('ip') || (newData.child('ip').isString() && newData.child('ip').val().length <= 64))"
      }
    },
    "visits": {
      ".read": "auth != null && auth.uid === 'YOUR_OWNER_UID'",
      ".indexOn": ["ts"],
      "$id": {
        ".write": "!data.exists()",
        ".validate": "newData.hasChildren(['type','page','ts']) && (!newData.hasChild('name') || (newData.child('name').isString() && newData.child('name').val().length <= 40)) && (!newData.hasChild('ip') || (newData.child('ip').isString() && newData.child('ip').val().length <= 64))"
      }
    }
  }
}
```

Visitors can only WRITE their own record. Nobody except your owner account can read counts, history, names, IPs or locations.

## What is collected (only after the visitor clicks "Allow")
IP address, approximate location (city / country, from a public IP lookup service), ISP, device type, OS, browser, screen size, language, time zone, page, referring site and an optional name the visitor types.
Visitors never see any counts or other people's data. Only your signed-in owner account can read it.
Tell visitors in your privacy notice that a third-party IP lookup (ipwho.is, ipapi.co or api.ipify.org) is used.
