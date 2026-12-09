import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

/**
 * Контролируемый инпут: value берётся из state, onChange пишет обратно в state.
 * React — «единственный источник правды» для поля, а не DOM.
 */
export function Login() {
  const { user, login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/how" replace />;

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login({ email, password });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="issue">
      <form className="auth-card" onSubmit={onSubmit}>
        <div className="chapter-kicker">Аккаунт</div>
        <h2>Вход</h2>
        <p className="auth-lead">
          Сессия живёт в httpOnly-cookie. Пароль на сервер уходит, в базу — только
          bcrypt-хеш. Подробности — в <Link to="/learn">учебнике</Link>.
        </p>

        <label>
          Email
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label>
          Пароль
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? "Входим…" : "Войти"}
        </button>
        <p className="auth-switch">
          Нет аккаунта? <Link to="/register">Регистрация</Link>
        </p>
      </form>
    </section>
  );
}
