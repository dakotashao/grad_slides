# Grad slides

Dakota Shao · ArtCenter '26 — presentation deck, built as a web page.

Open `index.html` (or the GitHub Pages link) and present:

| | |
|---|---|
| → · Space · Page Down | next slide |
| ← · Page Up | previous slide |
| swipe / two-finger sideways scroll | next or previous |
| F | full screen on / off (Esc also leaves) |
| G | overview of all slides |
| Home · End | first · last slide |

The address keeps the slide number (`#3`), so a link opens on that slide.

## Adding a slide

1. Put the page in `slides/<name>/index.html`, laid out at 1920 × 1080.
2. Add `<script src="../bridge.js"></script>` before `</body>` so keys and swipes still move the deck while the slide has focus.
3. List it in `slides.js`.
