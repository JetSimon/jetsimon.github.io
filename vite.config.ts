import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import type {} from "vite-react-ssg";
import postDb from "./src/assets/posts/post-database.json" with { type: "json" };

const posts: string[] = postDb["posts"];

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  ssgOptions: {
    includedRoutes(paths) {
      const staticPaths = paths.filter((p) => !p.includes(":"));
      const dynamicPaths = posts.map((post) => `/blog/${post}`);
      return [...staticPaths, ...dynamicPaths];
    },
  },
});
