# Band website template

A fast, good-looking one-page website for a band: music and videos, tour dates, history and members, press quotes, a photo gallery and contact details.

**Everything you write lives in one file: [`content.js`](content.js).** You don't need to touch any code to make the site your own.

- No frameworks and nothing to install. Open `index.html` and it works.
- Photos are printed in your two "ink" colours like a gig poster (you can turn this off).
- Works on phones, keyboard-accessible, respects "reduce motion".
- Fonts are hosted with the site, so no data goes to Google (good for GDPR).
- Free hosting on GitHub Pages, Netlify or Vercel, or run it yourself with Docker.

---

## 1. See it on your computer

The quickest way: **double-click `index.html`**. It opens in your browser.

If you have [Node.js](https://nodejs.org) installed, you can also run a small local server:

```bash
npm run dev        # then open http://localhost:3000
```

## 2. Put in your band's info

Open `content.js` in any text editor (VS Code, Notepad, TextEdit in plain-text mode, or edit it straight on GitHub with the pencil icon). Each part of the page has its own block with comments explaining what goes where:

| Block | What it controls |
| --- | --- |
| `name`, `tagline`, `location` | The big band name at the top and the line under it |
| `description`, `siteUrl`, `shareImage` | What Google and link previews show |
| `theme` | Colours (`midnight`, `newsprint`, `moss` or your own) |
| `hero` | The top photo and its two buttons |
| `music` | Featured release with player, earlier releases, YouTube videos |
| `shows` | Tour dates. Past dates move to "Past shows" by themselves |
| `about` | Your story, a timeline and band members |
| `press` | Short quotes from reviews |
| `gallery` | Photos with captions |
| `contact` | Emails, phone, press kit and an optional contact form |
| `social` | Instagram, TikTok, Spotify and other links |
| `labels` | The site's own words, for translating (e.g. to Danish) |

Save, refresh the browser, and you'll see the change.

**Rules that keep it working:** keep the `"quotes"` around text and the `,` at the end of lines. If the page shows an error after an edit, one of these is probably missing. `npm run build` will tell you which line.

**To hide a section** (say you have no press quotes yet), set it to `null`:

```js
press: null,
```

**Formatting in longer text:** `**bold**`, `*italic*` and `[link text](https://...)`.

### Your photos

Put images in the `images/` folder and point to them in `content.js`, e.g. `"images/gallery/my-photo.jpg"`. The placeholders already there show the expected files:

| Image | Good size |
| --- | --- |
| `images/hero.jpg` (top of page) | 2000 × 1200, landscape, keep the bottom fairly calm (the band name sits there) |
| `images/releases/*.jpg` (covers) | 1000 × 1000 |
| `images/members/*.jpg` | 800 × 1000, portrait |
| `images/gallery/*.jpg` | Around 1600 px on the long side, any shape |

Keep each file under about 500 KB so the site loads quickly on phones. [Squoosh](https://squoosh.app) is a free tool for shrinking photos. Always fill in `alt` (a short description of the photo) for people using screen readers.

### Music players

Paste a link into `music.featured.embed`:

- **Spotify:** the normal album/track link, e.g. `https://open.spotify.com/album/...`
- **YouTube:** the normal video link
- **Apple Music:** the normal album link
- **SoundCloud:** the normal track link
- **Bandcamp:** on Bandcamp click *Share / Embed* > *Embed this album*, pick a style, then copy just the address inside `src="..."` (it contains `EmbeddedPlayer`)

### Colours

Pick a preset in `theme.preset`:

- `midnight`: pink and yellow ink on deep blue (dark)
- `newsprint`: red and blue ink on grey paper (light)
- `moss`: coral and ice blue on dark green (dark)

Or set your own in `theme.colors` with hex codes (find them with any colour picker), and tell it whether the background is `"dark"` or `"light"`:

```js
colors: { background: "#101820", text: "#f2f2f2", ink1: "#f2aa4c", ink2: "#5ec4d6", mode: "dark" },
```

Set `duotone: false` to show photos in their normal colours.

### Contact form (optional)

The site has no server, so the form sends through [Formspree](https://formspree.io) (free for 50 messages a month):

1. Sign up, create a form, and copy its address (looks like `https://formspree.io/f/abcdwxyz`).
2. Paste it into `contact.formEndpoint`.

Messages land in your email inbox. Leave `formEndpoint` empty to show just the email addresses.

---

## 3. Put it online

Pick **one** option. All of them are free for a band site.

### Option A: GitHub Pages (recommended)

Every time you change `content.js` on GitHub, the site updates by itself within a minute or two.

1. Create a new repository on [GitHub](https://github.com/new) and upload this folder (or push it with git, see below).
2. In the repository, go to **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Go to the **Actions** tab and wait for the green tick. Your site is at `https://<your-username>.github.io/<repository-name>/`.

```bash
git remote add origin https://github.com/<your-username>/<repository-name>.git
git push -u origin main
```

From then on you can edit `content.js` directly on github.com (pencil icon > *Commit changes*) and upload photos with *Add file > Upload files*.

### Option B: Netlify

- **With GitHub:** on [Netlify](https://app.netlify.com) choose *Add new site > Import an existing project*, pick your repository. The settings are read from `netlify.toml`, so just click *Deploy*.
- **Without GitHub:** run `npm run build` and drag the `dist` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

### Option C: Vercel or Cloudflare Pages

Import the repository. If asked: build command `node scripts/build.mjs`, output directory `dist`.

### Option D: Your own server (Docker)

```bash
docker build -t band-website .
docker run -d -p 8080:80 band-website
```

Or run `npm run build` and upload the contents of `dist/` to any web host with FTP.

### Using your own domain (e.g. yourband.com)

Buy the domain from any registrar, then follow your host's guide: [GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site), [Netlify](https://docs.netlify.com/domains-https/custom-domains/), [Vercel](https://vercel.com/docs/projects/domains). Then set `siteUrl` in `content.js` to the new address so link previews show your share image.

---

## What's in the folder

```
content.js              ← your content (edit this)
images/                 ← your photos
index.html              ← page skeleton
assets/css/style.css    ← design (colours, fonts, layout)
assets/js/site.js       ← builds the page from content.js
assets/fonts/           ← Big Shoulders Display + Schibsted Grotesk (SIL Open Font License)
scripts/build.mjs       ← writes your name/description into the page for Google and link previews
.github/workflows/      ← automatic GitHub Pages publishing
netlify.toml, vercel.json, Dockerfile  ← settings for the other hosts
```

### Why there's a build step at all

The site works without it. `npm run build` (run automatically by GitHub Pages, Netlify, Vercel and Docker) copies the site into `dist/` and writes your band name, description and share image into the page's header. Search engines and Facebook/Messenger/Slack link previews read that header without running any JavaScript, so this is what makes your shared links look right.

## License

The template code is MIT licensed (see `LICENSE`): use it for your band however you like. The fonts are under the SIL Open Font License (see `assets/fonts/`). The placeholder images were generated for this template and are free to use or delete.
