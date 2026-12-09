/**
 * Регистрация и вход.
 *
 * Коротко, как это работает в реальных сайтах:
 * 1. Браузер шлёт email + пароль на /api/auth/login
 * 2. Сервер ищет пользователя, сравнивает пароль с ХЕШЕМ (не с исходным текстом)
 * 3. Если ок — создаёт СЕССИЮ и кладёт cookie `connect.sid` в браузер
 * 4. Следующие запросы браузер сам прикладывает cookie → сервер знает, кто ты
 *
 * Почему нельзя хранить пароль как есть:
 * если файл базы утечёт, злоумышленник сразу войдёт во все аккаунты.
 * bcrypt делает односторонний хеш: из хеша пароль не восстановить.
 *
 * Что мы специально НЕ делаем (но в проде нужно):
 * - подтверждение email
 * - сброс пароля
 * - 2FA
 * - rate limit по IP (защита от перебора)
 * Их можно добавить потом — см. README, раздел «упражнения».
 */
import bcrypt from "bcryptjs";
import {
  createUser,
  findUserByEmail,
  findUserById,
  getProgress,
  saveProgress,
} from "./db.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.created_at,
  };
}

function validateCredentials({ name, email, password }, { isRegister }) {
  const errors = [];
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanName = String(name || "").trim();
  const cleanPassword = String(password || "");

  if (isRegister) {
    if (cleanName.length < 2 || cleanName.length > 40) {
      errors.push("Имя: от 2 до 40 символов.");
    }
  }

  if (!EMAIL_RE.test(cleanEmail)) {
    errors.push("Похоже, это не email.");
  }

  if (cleanPassword.length < 8) {
    errors.push("Пароль не короче 8 символов.");
  }

  return { errors, cleanEmail, cleanName, cleanPassword };
}

export function requireAuth(req, res, next) {
  if (!req.session?.userId) {
    res.status(401).json({ error: "Нужно войти в аккаунт." });
    return;
  }
  next();
}

export function registerAuthRoutes(app) {
  app.post("/api/auth/register", async (req, res) => {
    const { errors, cleanEmail, cleanName, cleanPassword } =
      validateCredentials(req.body, { isRegister: true });

    if (req.body.password !== req.body.passwordConfirm) {
      errors.push("Пароли не совпадают.");
    }

    if (errors.length) {
      res.status(400).json({ error: errors.join(" ") });
      return;
    }

    if (findUserByEmail(cleanEmail)) {
      res.status(409).json({ error: "Такой email уже зарегистрирован." });
      return;
    }

    // 10 раундов — разумный баланс «медленно для взломщика / быстро для пользователя»
    const passwordHash = await bcrypt.hash(cleanPassword, 10);
    const user = createUser({
      name: cleanName,
      email: cleanEmail,
      passwordHash,
    });

    req.session.userId = user.id;
    res.status(201).json({ user: publicUser(user) });
  });

  app.post("/api/auth/login", async (req, res) => {
    const { errors, cleanEmail, cleanPassword } = validateCredentials(
      req.body,
      { isRegister: false },
    );

    if (errors.length) {
      res.status(400).json({ error: errors.join(" ") });
      return;
    }

    const user = findUserByEmail(cleanEmail);
    // Одинаковое сообщение — чтобы нельзя было узнать, есть ли такой email
    const fail = () =>
      res.status(401).json({ error: "Неверный email или пароль." });

    if (!user) {
      fail();
      return;
    }

    const ok = await bcrypt.compare(cleanPassword, user.password_hash);
    if (!ok) {
      fail();
      return;
    }

    req.session.userId = user.id;
    res.json({ user: publicUser(user) });
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy(() => {
      res.clearCookie("connect.sid");
      res.json({ ok: true });
    });
  });

  // «Кто я?» — React вызывает это при загрузке сайта
  app.get("/api/auth/me", (req, res) => {
    if (!req.session?.userId) {
      res.json({ user: null });
      return;
    }
    const user = findUserById(req.session.userId);
    res.json({ user: user ? publicUser(user) : null });
  });

  app.get("/api/progress", requireAuth, (req, res) => {
    res.json({ checks: getProgress(req.session.userId) });
  });

  app.put("/api/progress", requireAuth, (req, res) => {
    const checks = Array.isArray(req.body.checks)
      ? req.body.checks.filter((id) => typeof id === "string")
      : [];
    saveProgress(req.session.userId, checks);
    res.json({ checks });
  });
}
