import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export function Register() {
  const { user, register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    passwordConfirm: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/how" replace />;

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");

    if (form.password !== form.passwordConfirm) {
      setError("Пароли не совпадают.");
      return;
    }

    setBusy(true);
    try {
      await register(form);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="issue">
      <form className="auth-card" onSubmit={onSubmit}>
        <div className="chapter-kicker">Новый герой</div>
        <h2>Регистрация</h2>
        <p className="auth-lead">
          Сервер ещё раз проверит имя, email и длину пароля. Клиентской проверки
          мало: её легко обойти.
        </p>

        <label>
          Имя
          <input
            value={form.name}
            onChange={(e) => setField("name", e.target.value)}
            minLength={2}
            maxLength={40}
            required
          />
        </label>
        <label>
          Email
          <input
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setField("email", e.target.value)}
            required
          />
        </label>
        <label>
          Пароль (от 8 символов)
          <input
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={(e) => setField("password", e.target.value)}
            minLength={8}
            required
          />
        </label>
        <label>
          Повтори пароль
          <input
            type="password"
            autoComplete="new-password"
            value={form.passwordConfirm}
            onChange={(e) => setField("passwordConfirm", e.target.value)}
            minLength={8}
            required
          />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? "Создаём…" : "Создать аккаунт"}
        </button>
        <p className="auth-switch">
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </p>
      </form>
    </section>
  );
}
