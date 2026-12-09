/**
 * Точка входа React.
 *
 * createRoot(el).render(...) берёт пустой <div id="root"> из index.html
 * и рисует туда всё дерево компонентов.
 *
 * StrictMode в разработке специально вызывает эффекты дважды —
 * так ловят ошибки. В production этого нет.
 *
 * BrowserRouter включает URL-маршруты: /login, /guide и т.д.
 * Без него были бы «фейковые» страницы через classList.toggle, как в старом JS.
 */
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import "./styles/comic.css";
import "./styles/app.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
