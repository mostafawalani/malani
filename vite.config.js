import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        index: "index.html",
        home: "home.html",
        about: "about.html",
        practice: "practice.html",
        practic2: "practic2.html",
        research: "research.html",
        teaching: "teaching.html",
        news: "news.html",
      },
    },
  },
  server: {
    open: false,
  },
});
