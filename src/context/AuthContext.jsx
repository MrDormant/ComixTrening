/**
 * AuthContext — «глобальное» состояние: кто сейчас вошёл.
 *
 * Зачем Context:
 * шапка, страница профиля и чек-лист все хотят знать user.
 * Без Context пришлось бы прокидывать props через 5 компонентов
 * (это называют props drilling).
 *
 * useAuth() — хук, которым пользуются страницы:
 *   const { user, login, logout } = useAuth();
 *
 * useEffect при старте вызывает GET /api/auth/me —
 * если cookie сессии жива, пользователь сразу «узнан».
 */
import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    api
      .me()
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setReady(true));
  }, []);

  async function register(form) {
    const data = await api.register(form);
    setUser(data.user);
    return data.user;
  }

  async function login(form) {
    const data = await api.login(form);
    setUser(data.user);
    return data.user;
  }

  async function logout() {
    await api.logout();
    setUser(null);
  }

  const value = { user, ready, register, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth() работает только внутри <AuthProvider>");
  }
  return ctx;
}
