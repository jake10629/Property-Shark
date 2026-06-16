# Property Shark 🦈

A 3D real-estate tycoon game built with React + Three.js. Buy low, flip high, build your empire across two islands.

This folder is a complete, ready-to-deploy web project. Below are two easy ways to get it live with a public URL you can share on Reddit.

---

## Option A — Deploy with Vercel (easiest, recommended)

You don't need to install anything or run a single command.

1. Go to **https://vercel.com** and sign up (free — you can use a GitHub, GitLab, or email account).
2. Put this project on GitHub first (recommended) OR use Vercel's drag-and-drop:
   - **Drag-and-drop:** On the Vercel dashboard, look for "Add New → Project," then choose the option to deploy without Git, or use the Vercel CLI (see Option C). The cleanest path is GitHub — see below.
   - **GitHub path:** Create a free GitHub account, make a new repository, and upload this whole folder to it (GitHub's website lets you drag files straight into a new repo). Then in Vercel, click "Add New → Project," pick that repo, and click **Deploy**.
3. Vercel auto-detects it's a Vite project. Just confirm these settings (it usually fills them in for you):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. Wait ~1 minute.
5. Vercel gives you a public URL like `https://property-shark.vercel.app`. **That's the link you post on Reddit.**

---

## Option B — Deploy with Netlify (also free and easy)

1. Go to **https://netlify.com** and sign up (free).
2. Drag this entire project folder onto the Netlify dashboard's deploy area, OR connect a GitHub repo like above.
3. If asked for build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Netlify gives you a public URL like `https://property-shark.netlify.app`. That's your Reddit link.

---

## Option C — Build it yourself first (if you have Node installed)

If you have Node.js on your computer and want to test locally before deploying:

```bash
npm install
npm run dev      # play it locally at http://localhost:5173
npm run build    # produces a /dist folder of static files
```

You can then drag the resulting `dist/` folder onto Netlify Drop (https://app.netlify.com/drop) for an instant link.

---

## Notes

- **Saves:** Player progress is stored in the browser's localStorage, so it persists between visits on the same device/browser. This also powers the "while you were away" offline earnings recap.
- **Mobile:** The game is tuned for touch and works in any mobile browser. Players can "Add to Home Screen" for an app-like experience.
- **No backend needed:** Everything runs client-side. There's nothing to host beyond the static files, which is why free tiers work perfectly.

---

## Where to share for feedback

- **r/incremental_games** — best genre fit (tycoon/idle mechanics)
- **r/WebGames** — best format fit (instant browser play)
- **r/playmygame** — large general playtest community
- **r/GamePlayTest** — purpose-built for dev feedback

Read each subreddit's rules before posting. Lead with what feedback you want (e.g. early-game pacing, does the loop hook you) rather than just dropping a link.
