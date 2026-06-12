# Mostafa Alani Portfolio

React/Vite portfolio website for Mostafa Alani. The project keeps separate page URLs for the site sections while sharing one React application entry point.

## Project Structure

- `src/main.jsx` - React components, page routing, content, and interaction logic.
- `src/styles.css` - Site-wide styling.
- `assets/home/` - Home page portraits, signature, and preview media.
- `assets/news/` - News images and modal media.
- `assets/research/` - Research hero video and gallery media.
- `assets/teaching/` - Teaching hero video, intro image, and gallery media.
- `assets/practice/` - Practice videos, portfolio images, and gallery media.
- `*.html` - Vite page entry files for each public URL.
- `vite.config.js` - Multi-page Vite build configuration.
- `dist/` - Generated production build output. This folder is ignored and can be regenerated.

## Local Preview

```sh
npm.cmd install
npm.cmd run dev
```

Then visit `http://127.0.0.1:5173/`.

## Build

```sh
npm.cmd run build
```

The production files are generated in `dist/`.
