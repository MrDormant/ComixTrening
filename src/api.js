/**
 * Тонкая обёртка над fetch.
 *
 * credentials: "include" — обязательно, иначе браузер НЕ пошлёт cookie сессии
 * на /api, и сервер будет думать, что ты гость.
 *
 * Все запросы идут на /api/... — Vite проксирует их на Express (см. vite.config.js).
 */
async function request(path, options = {}) {
  const response = await fetch(path, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Ошибка ${response.status}`);
  }
  return data;
}

export const api = {
  me: () => request("/api/auth/me"),
  register: (body) =>
    request("/api/auth/register", { method: "POST", body: JSON.stringify(body) }),
  login: (body) =>
    request("/api/auth/login", { method: "POST", body: JSON.stringify(body) }),
  logout: () => request("/api/auth/logout", { method: "POST" }),
  getProgress: () => request("/api/progress"),
  saveProgress: (checks) =>
    request("/api/progress", {
      method: "PUT",
      body: JSON.stringify({ checks }),
    }),
};
