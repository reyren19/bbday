# Birthday Website

Static multi-page birthday site ready for Vercel deployment.

## Run locally

Open `index.html` directly, or run any static server in this folder.

## Add your own pictures

1. Put your images inside `assets/images/`.
2. Open `pictures.html`.
3. Replace each `src="assets/images/placeholder.svg"` with your file path, for example:
   - `src="assets/images/photo1.jpg"`
4. Update each `data-caption` value on each tile with your own cute message.

Because images are inside the project folder and referenced with relative paths, they will deploy correctly on Vercel.

## Update gift link

In `gift.html`, replace `https://drive.google.com/` with your actual Google Drive folder link.
