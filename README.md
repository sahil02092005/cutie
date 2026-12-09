# Girlfriend Surprise ❤️

A 7-page romantic, interactive digital scrapbook filled with real Mochi Peach Cat GIFs, flying butterflies, a playable photo puzzle, a love letter envelope, a playful kiss request, and a final surprise with a custom music player.

Built with **HTML5**, **CSS3**, **Bootstrap 5 (CDN)**, **Vanilla JavaScript**, **CSS animations**, and the **HTML Audio API**. No backend or build tools required — works out of the box on **GitHub Pages**.

---

## Project Structure

```text
girlfriend-surprise/
├── index.html                        # Page 1: "Do you love me?" entry page
├── pages/
│   ├── page2.html                    # Page 2: Butterflies & English romantic Shayari
│   ├── page3.html                    # Page 3: Interactive photo rearrangement puzzle
│   ├── page4.html                    # Page 4: Mochi cat with flower & English Shayari
│   ├── page5.html                    # Page 5: Interactive love letter envelope
│   ├── page6.html                    # Page 6: Playful kiss request
│   └── page7.html                    # Page 7: Final surprise & music player
├── css/
│   └── style.css                     # Scrapbook theme, responsive layout, animations
├── js/
│   ├── config.js                     # Central place to customize text, photo, song & GIFs
│   ├── main.js                       # Shared helpers: cats, butterflies, hearts, navigation
│   ├── interactions.js               # Page 1, 5, and 6 interactions
│   ├── puzzle.js                     # Page 3 drag/tap photo puzzle logic
│   └── music.js                      # Page 7 HTML Audio API player
├── assets/
│   ├── gifs/                         # 12 local Mochi Peach Cat GIFs
│   ├── images/
│   │   └── her-photo-placeholder.svg # Temporary puzzle image
│   └── audio/
│       └── song.wav                  # Temporary placeholder audio
└── README.md
```

---

## How to Run Locally

1. Open the `girlfriend-surprise` folder.
2. Start a local static server (recommended so audio metadata and relative paths work identically to GitHub Pages):
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser (or use Chrome DevTools device toolbar to preview on mobile screens).

---

## How to Personalize (Replace Placeholders)

Almost everything you need to customize is in **`js/config.js`**:

| What to Replace | Where to Put the File | What to Edit in `js/config.js` |
|---|---|---|
| **Her Photo (Page 3 Puzzle)** | Save a square photo (e.g. `1000×1000` px, under ~400 KB) as `assets/images/her-photo.jpg` | Change `puzzle: 'assets/images/her-photo-placeholder.svg'` to `puzzle: 'assets/images/her-photo.jpg'` |
| **Puzzle Difficulty** | — | Change `puzzleGrid: 3` (`3` = 3×3, `4` = 4×4) |
| **Your Song (Page 7)** | Save your audio file as `assets/audio/song.mp3` | Change `song: 'assets/audio/song.wav'` to `song: 'assets/audio/song.mp3'`, and update `songTitle` & `songArtist` |
| **Mochi Cat GIFs** | Add `.gif` files to `assets/gifs/` | Update `cats`, `hero`, `happy`, `rose`, `bouquet`, `letter`, `shy`, `kiss`, `hug` |
| **English Shayari** | — | Edit `text.s1` (Page 2) and `text.s2` (Page 4) |
| **Love Letter** | — | Edit `text.letter` (Page 5) and replace `(Your Name Here)` |
| **Final Message** | — | Edit `text.final` (Page 7) |

---

## How to Deploy on GitHub Pages

1. Create a new GitHub repository (e.g., `for-my-cutie`).
2. Upload the **contents** of `girlfriend-surprise/` so `index.html` sits at the root of your repository.
3. In your GitHub repo, go to **Settings → Pages**.
4. Under **Build and deployment**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` and folder `/ (root)`
5. Click **Save** and wait ~1–2 minutes. Your site will be live at:
   `https://<your-username>.github.io/<repo-name>/`
