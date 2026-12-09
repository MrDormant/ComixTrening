import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { CHECKLIST } from "../data/checklist.js";
import { api } from "../api.js";

export function Profile() {
  const { user, logout } = useAuth();
  const [checks, setChecks] = useState([]);

  useEffect(() => {
    api.getProgress().then((data) => setChecks(data.checks || []));
  }, []);

  const done = checks.length;
  const total = CHECKLIST.length;

  return (
    <section className="issue">
      <div className="auth-card">
        <div className="chapter-kicker">Профиль</div>
        <h2>{user.name}</h2>
        <p className="auth-lead">{user.email}</p>
        <p>
          Аккаунт с {user.createdAt?.slice(0, 10) || "—"}. Миссия: {done} из{" "}
          {total}.
        </p>
        <div className="progress-wrap">
          <div className="progress">
            <span style={{ width: `${(done / total) * 100}%` }} />
          </div>
        </div>
        <div className="cover-actions">
          <Link className="btn btn-primary" to="/how">
            К чек-листу
          </Link>
          <button className="btn" type="button" onClick={logout}>
            Выйти
          </button>
        </div>
      </div>
    </section>
  );
}
