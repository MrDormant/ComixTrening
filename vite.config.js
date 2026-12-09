/**
 * Vite — сборщик фронтенда.
 *
 * Что важно понять:
 * - `plugins: [react()]` включает JSX (иначе браузер не поймёт <App />).
 * - `server.proxy` пересылает запросы /api/* на Express.
 *   Браузер думает, что API на том же домене (localhost:5173),
 *   а на самом деле отвечает сервер на порту 4000.
 *   Так мы обходим CORS в разработке и можем слать cookie сессии.
 */
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://127.0.0.1:4000",
    },
  },
});
