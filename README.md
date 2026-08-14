# How to manage your portfolio

Your site now has 3 parts:

- `index.html` — the page itself (layout, styling, behavior). You shouldn't need to touch this.
- `data.js` — the list of your artworks. **This is the only file you need to edit** to add or remove pieces.
- `assets/` folder — your actual image and video files live here.

## Add a new artwork

1. On GitHub, open the `assets` folder → **Add file → Upload files** → drag in your new image (or video).
2. Open `data.js` → click the pencil (✏️) icon to edit it.
3. Copy one of the existing blocks (from `{` to the matching `},`), paste it right before the final `];`, and edit:
   - `title` — the artwork's name
   - `cat` — short category, e.g. "Hard Surface Prop"
   - `thumb` / `render` / `wire` — path to your uploaded image, e.g. `"assets/my-new-image.jpg"`
   - `images` — the list shown when someone clicks the card (add one entry per angle/photo)
4. Scroll down, click **Commit changes**. Your site updates in a minute or two.

Full field-by-field instructions are also written as comments at the top of `data.js` itself.

## Remove an artwork

1. Open `data.js` → click the pencil (✏️) icon.
2. Find the block for that artwork (starts with `{` and its `title:` line, ends with `},`).
3. Delete the whole block.
4. Click **Commit changes**.
5. (Optional) Delete the now-unused image file from the `assets` folder too, to keep things tidy.

## Notes

- Keep image files reasonably sized (under a few MB each) so the site stays fast to load.
- If something looks broken after an edit, double-check you didn't delete a comma — every block in the list needs a `,` after its closing `}`, except the very last one.
- If you ever get stuck, just paste your `data.js` content back into this chat and ask for help.
