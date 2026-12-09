import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { CHAPTERS } from "../data/chapters.js";
import { useAuth } from "../context/AuthContext.jsx";

/**
 * Каркас сайта: шапка + <Outlet /> (сюда роутер вставляет текущую страницу) + подвал.
 * Outlet — дырка в макете: на /guide там Guide, на /login — Login.
 */
export function Layout() {
  const { user, ready, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="masthead">
        <div className="wrap masthead-inner">
          <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
            <div className="brand-mark">!</div>
            <div className="brand-title">
              ЦИФРОВОЙ СЛЕД
              <small>Комикс · React · учебный стек</small>
            </div>
          </Link>

          <button
            className="menu-btn"
            type="button"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            МЕНЮ
          </button>

          <nav className={`nav ${menuOpen ? "open" : ""}`}>
            {CHAPTERS.map((ch) => (
              <NavLink
                key={ch.id}
                to={ch.path}
                end={ch.path === "/"}
                className={({ isActive }) =>
                  `nav-btn ${isActive ? "active" : ""}`
                }
                onClick={() => setMenuOpen(false)}
              >
                {ch.num} {ch.label}
              </NavLink>
            ))}
            <NavLink
              to="/learn"
              className={({ isActive }) => `nav-btn ${isActive ? "active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              Учебник
            </NavLink>
            {ready &&
              (user ? (
                <>
                  <NavLink
                    to="/profile"
                    className={({ isActive }) =>
                      `nav-btn ${isActive ? "active" : ""}`
                    }
                    onClick={() => setMenuOpen(false)}
                  >
                    {user.name}
                  </NavLink>
                  <button
                    type="button"
                    className="nav-btn"
                    onClick={() => {
                      setMenuOpen(false);
                      logout();
                    }}
                  >
                    Выйти
                  </button>
                </>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    className={({ isActive }) =>
                      `nav-btn ${isActive ? "active" : ""}`
                    }
                    onClick={() => setMenuOpen(false)}
                  >
                    Войти
                  </NavLink>
                  <NavLink
                    to="/register"
                    className={({ isActive }) =>
                      `nav-btn ${isActive ? "active" : ""}`
                    }
                    onClick={() => setMenuOpen(false)}
                  >
                    Регистрация
                  </NavLink>
                </>
              ))}
          </nav>
        </div>
      </header>

      <main className="wrap">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <span>© 2026 · Комикс-проект о цифровой грамотности</span>
          <span>Осознанность в сети начинается с простых действий.</span>
        </div>
      </footer>
    </>
  );
}
