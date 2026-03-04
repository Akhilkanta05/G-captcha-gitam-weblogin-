# 🔐 GITAM Auto Login — Chrome Extension

A Chrome extension that **automatically fills in the captcha** and **logs you into the GITAM university portal** (`login.gitam.edu`) — saving you time on every login.

> ⚠️ **Disclaimer:** This extension is intended for personal, educational use only. Use it responsibly and in accordance with your institution's policies.

---

## ✨ Features

- 🔍 **Auto Captcha Detection** — Reads the captcha text displayed on the login page.
- ✍️ **Auto Captcha Fill** — Automatically fills the captcha input field.
- 🚀 **Auto Login** — Clicks the login button once your credentials and captcha are filled in.
- ⏱️ **Runs Continuously** — Checks every second until the login is complete.

---

## 📦 Installation (Load as Unpacked Extension)

Since this extension is not published on the Chrome Web Store, you need to load it manually. Follow these steps:

### Step 1 — Download or Clone the Repository

```bash
git clone https://github.com/Akhilkanta05/G-captcha.git
```

Or download the ZIP file from GitHub and extract it to a folder on your computer.

### Step 2 — Open Chrome Extensions Page

1. Open **Google Chrome**.
2. In the address bar, type:
   ```
   chrome://extensions
   ```
3. Press **Enter**.

### Step 3 — Enable Developer Mode

- In the top-right corner of the Extensions page, toggle the **"Developer mode"** switch **ON**.

### Step 4 — Load the Extension

1. Click the **"Load unpacked"** button (top-left area).
2. Browse to the folder where you cloned/extracted this project (the folder containing `manifest.json`).
3. Select the folder and click **"Select Folder"**.

### Step 5 — Verify Installation

- The extension **"GITAM Auto Login"** should now appear in your list of extensions.
- You should see its name and version (`1.0`) on the Extensions page.

---

## 🚀 How to Use

1. **Open the GITAM login page** in Chrome:
   ```
   https://login.gitam.edu
   ```

2. **Enter your User ID and Password** manually in the respective fields.

3. **Sit back and relax!** The extension will:
   - Automatically detect the captcha text on the page.
   - Fill it into the captcha input field.
   - Click the **Login** button for you.

> 💡 **Tip:** The extension checks every 1 second. Once your credentials are filled in and the captcha is auto-filled, login happens automatically within a second.

---

## 📁 Project Structure

```
G-captcha/
├── manifest.json      # Chrome extension configuration (Manifest V3)
├── content.js         # Core logic — captcha detection, auto-fill, and auto-login
├── LICENSE            # Proprietary license
├── .gitignore         # Git ignore rules
└── README.md          # You are here!
```

---

## ⚙️ How It Works (Technical Overview)

| Function            | Description                                                        |
|---------------------|--------------------------------------------------------------------|
| `getCaptchaText()`  | Reads captcha characters from `<span>` elements inside `.preview`. |
| `autoFillCaptcha()` | Fills the `#captcha_form` input with the detected captcha text.    |
| `tryLogin()`        | Clicks `#Submit` button if all fields are filled.                  |

- The script runs as a **content script** injected into `https://login.gitam.edu/*`.
- It uses `setInterval` to poll every **1 second** until login is completed.
- A guard variable (`alreadyLogged`) prevents multiple login attempts.

---

## 🔒 License

**Proprietary — All Rights Reserved**

© 2026 K. Venkatesh Akhil

- ✅ **Usage** is allowed for personal purposes.
- ❌ **Copying** of code is prohibited.
- ❌ **Replicating** the idea or logic is prohibited.
- ❌ **Distribution** without permission is prohibited.

See the full [LICENSE](./LICENSE) file for details.

---

## 👤 Author

**K. Venkatesh Akhil**

---

## 🤝 Contributing

This is a private project. Contributions, forks, and pull requests are **not accepted** without prior written permission from the author.
