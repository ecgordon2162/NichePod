# Step 2 – Folder Structure for Netlify Upload

Once you’ve run `npm run build`, Vite will generate a folder called **`dist/`**. That’s what you’ll upload to Netlify. Here’s what it should look like:

```
NichePod/
├── dist/                     # ✅ Upload this to Netlify
│   ├── index.html            # entry point
│   ├── assets/               # optimized JS, CSS, images, etc.
│   │   ├── index-xxxxx.js
│   │   ├── index-xxxxx.css
│   │   └── ...
│   └── favicon.svg (optional)
│
├── src/
│   ├── NichePodLanding.jsx   # your main landing component
│   ├── main.jsx              # renders app
│   └── index.css             # Tailwind styles
│
├── index.html                # development version
├── package.json              # project setup + scripts
├── tailwind.config.js        # Tailwind config
├── postcss.config.js         # PostCSS config (auto-generated)
└── vite.config.js            # Vite configuration
```

---

## 🚀 Deploying to Netlify (Drag & Drop)

1. Run this command in your project root:
   ```bash
   npm run build
   ```
2. Once it finishes, open the new **`dist/`** folder.
3. Go to **[netlify.com](https://www.netlify.com)** → Log in.
4. On the dashboard, click **“Add new site → Deploy manually.”**
5. Drag and drop your **`dist`** folder into the upload box.
6. Wait a few seconds, and your live link will appear, e.g.:
   ```
   https://nichepod.netlify.app
   ```

---

## 🧾 Optional Enhancements
- Add a `favicon.svg` or `favicon.png` in the `public/` folder (before building).
- Create a `netlify.toml` file for custom redirects if you plan to add more pages.
- Use **GitHub Deploy** later for automatic updates whenever you push code.

---

✅ **You’re done!**  
Your NichePod landing page is now ready to go live on Netlify.