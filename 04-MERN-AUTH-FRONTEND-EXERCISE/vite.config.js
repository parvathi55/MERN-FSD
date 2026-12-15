
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const BACKEND = "https://mern-exercise-3-backend.onrender.com";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: BACKEND,
        changeOrigin: true,
      },
    },
  },
});
