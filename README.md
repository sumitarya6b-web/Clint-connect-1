# Sumit Web Studio

Portfolio website in plain HTML, CSS and JavaScript. No build step, no backend, free to host on GitHub Pages.

## Before you publish

1. **Check your email address.** It is written as `sumitarya6o49@gmail.com` (the fourth character from the end of the name is the letter "o"). If it should be `6049` with a zero, change it in `index.html` (every place) and in `script.js` (`EMAIL`).
2. Read the service descriptions, "Learn more" lists and budget ranges in `index.html`, and change anything that does not match what you offer.

## Files

    index.html    page content
    style.css     design, themes, responsive layout
    script.js     interactions; your projects are listed at the top
    assets/       your images, videos and thumbnails

Fonts load from Google Fonts. Without internet the site uses the phone's system font.

## Add your own work

Open `script.js` and edit the `PROJECTS` list.

    image: 'assets/thumbnails/cafe.jpg'
    video: 'assets/videos/cafe.mp4'
    youtube: 'dQw4w9WgXcQ'          (only the ID from the video link)
    link: 'https://example.com'

- Change `label` and `text` when you replace a demo with real work. Only name a client if they agree.
- File names are case-sensitive: `Cafe.JPG` and `cafe.jpg` are different. Avoid spaces.
- Keep images under about 300 KB (around 1200 px wide).
- For long videos use an unlisted YouTube upload. GitHub's web upload allows at most 25 MB per file.

## Publish from an Android phone

### 1. Unzip
Open the ZIP in **Files by Google** and tap **Extract**.

### 2. Create a repository
1. Sign in at https://github.com in Chrome. If a button is missing, open Chrome's menu and tick **Desktop site**.
2. Tap **+** then **New repository**.
3. Name it, for example `sumit-web-studio`. Choose **Public**, tick **Add a README file**, then **Create repository**.

### 3. Upload the website files
1. Tap **Add file** then **Upload files**.
2. Select `index.html`, `style.css`, `script.js` and `README.md`.
3. Tap **Commit changes**.

These must be at the top level of the repository, not inside another folder.

### 4. Create the asset folders
Phones usually cannot upload a whole folder, so make it by typing the path:

1. **Add file** then **Create new file**.
2. As the name, type `assets/images/notes.txt` (each `/` makes a folder). Type any text, then **Commit changes**.
3. Open `assets/images` in the repository, then **Add file**, **Upload files**, and choose `og-cover.png`.
4. Repeat step 2 for `assets/videos/notes.txt` and `assets/thumbnails/notes.txt`.

### 5. Turn on GitHub Pages
1. Repository **Settings**, then **Pages**.
2. Under **Build and deployment**, set Source to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then **Save**.
4. Wait a few minutes and reload the page. Your link appears at the top.

### Your public address

    https://YOUR-USERNAME.github.io/sumit-web-studio/

If you name the repository `YOUR-USERNAME.github.io`, the address is just `https://YOUR-USERNAME.github.io/`.

### 6. Fix the social preview
In `index.html`, find `og:image` and replace the value with the full address:

    https://YOUR-USERNAME.github.io/sumit-web-studio/assets/images/og-cover.png

To edit on your phone: open the file on GitHub, tap the pencil icon, change it, and commit.

## Connect a real form backend (optional)

Right now the form opens the visitor's email app. Nothing is sent or stored by the website. To receive submissions directly:

1. Create a form at a form service such as Formspree (https://formspree.io) and check its free-plan limits.
2. Copy the form's endpoint URL.
3. In `script.js`, set `const FORM_ENDPOINT = 'https://formspree.io/f/your-id';`
4. Change the button text "Open email draft" to "Send message" and update the sentence above the form in `index.html`.
5. Send yourself a test.

Never put passwords or secret API keys in these files. Everything on GitHub Pages is public.

## Change the themes

Edit the `THEMES` list in `script.js`. Visitors' theme and light/dark choices are saved in their browser.
