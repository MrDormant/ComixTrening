/**
 * Карта маршрутов.
 *
 * Раньше (чистый JS): showPage('guide') прятал/показывал <section>.
 * Теперь URL настоящий: /guide можно открыть, обновить, отправить другу.
 *
 * Routes — список «если путь такой → покажи этот компонент».
 */
import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout.jsx";
import { ProtectedRoute } from "./components/ProtectedRoute.jsx";
import { Home } from "./pages/Home.jsx";
import { Guide } from "./pages/Guide.jsx";
import { Goal } from "./pages/Goal.jsx";
import { Why } from "./pages/Why.jsx";
import { How } from "./pages/How.jsx";
import { Impact } from "./pages/Impact.jsx";
import { Login } from "./pages/Login.jsx";
import { Register } from "./pages/Register.jsx";
import { Profile } from "./pages/Profile.jsx";
import { Learn } from "./pages/Learn.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/guide" element={<Guide />} />
        <Route path="/goal" element={<Goal />} />
        <Route path="/why" element={<Why />} />
        <Route path="/how" element={<How />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  );
}
