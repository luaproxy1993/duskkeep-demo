import { defineConfig, type Plugin } from "vite";

function classicHtmlPlugin(): Plugin {
  return {
    name: "xhs-classic-html",
    enforce: "post",
    transformIndexHtml(html) {
      let out = html.replace(/\s+crossorigin(?:="[^"]*")?/g, "");
      out = out.replace(/<script\s+type="module"([^>]*)><\/script>/g, "<script defer$1></script>");
      return out;
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [classicHtmlPlugin()],
  build: {
    outDir: "dist-xhs",
    emptyOutDir: true,
    target: ["es2017", "chrome61"],
    sourcemap: false,
    cssCodeSplit: false,
    modulePreload: false,
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        format: "iife",
        inlineDynamicImports: true,
        entryFileNames: "assets/app.js",
        assetFileNames: "assets/[name][extname]",
      },
    },
  },
});
