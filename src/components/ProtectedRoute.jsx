/**
 * Обёртка для страниц «только для своих».
 * Если сессия ещё проверяется — ждём.
 * Если гость — отправляем на /login.
 *
 * Пример: <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
 */
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export function ProtectedRoute({ children }) {
  const { user, ready } = useAuth();

  if (!ready) {
    return <p className="wrap issue">Загружаем сессию…</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
