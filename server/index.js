/**
 * Точка входа бэкенда (Express).
 *
 * Схема на пальцах:
 *   Браузер (React, порт 5173)
 *        │  fetch('/api/auth/login')
 *        ▼
 *   Vite proxy  →  Express (порт 4000)  →  SQLite (data/app.sqlite)
 *
 * Запуск вместе с фронтом: npm run dev
 * Только сервер:           npm run server
 */
import express from "express";
import session from "express-session";
import cors from "cors";
import { registerAuthRoutes } from "./auth.js";

const PORT = Number(process.env.PORT) || 4000;
const SESSION_SECRET =
  process.env.SESSION_SECRET || "uchebnyy-secret-smeni-menya";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());

app.use(
  session({
    name: "connect.sid",
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true, // JS в браузере не прочитает cookie — защита от XSS
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 дней
    },
  }),
);

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "digital-trace-api" });
});

registerAuthRoutes(app);

app.listen(PORT, () => {
  console.log(`API: http://127.0.0.1:${PORT}`);
});
