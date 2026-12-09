import { Link } from "react-router-dom";

const BLOCKS = [
  {
    n: "01",
    title: "Две программы, не один файл",
    body: (
      <>
        <p>
          Раньше всё было в <code>index.html</code> + <code>script.js</code>:
          браузер сам рисовал страницу. Теперь две части:
        </p>
        <ul>
          <li>
            <b>Frontend</b> (<code>src/</code>) — React, то что ты видишь.
          </li>
          <li>
            <b>Backend</b> (<code>server/</code>) — Express, прячет пароли и базу.
          </li>
        </ul>
        <p>
          Браузер не должен уметь писать в базу сам: любой мог бы удалить чужие
          аккаунты. Поэтому «опасные» действия идут через API.
        </p>
      </>
    ),
  },
  {
    n: "02",
    title: "React: компоненты, props, state",
    body: (
      <>
        <p>
          Компонент — функция, которая возвращает разметку. Пример:{" "}
          <code>Panel</code> в <code>src/components/Panel.jsx</code>.
        </p>
        <ul>
          <li>
            <b>props</b> — данные снаружи: картинка кадра, текст пузыря.
          </li>
          <li>
            <b>state</b> — данные внутри, которые меняются: открыто ли меню,
            какие галочки нажаты.
          </li>
        </ul>
        <p>
          Когда state меняется, React заново рисует кусок экрана. В старом JS
          ты сам писал <code>classList.toggle</code>.
        </p>
      </>
    ),
  },
  {
    n: "03",
    title: "Роутер вместо showPage()",
    body: (
      <>
        <p>
          Смотри <code>src/App.jsx</code>. Путь <code>/guide</code> — отдельная
          страница, её можно обновить и скопировать.
        </p>
        <p>
          <code>&lt;Outlet /&gt;</code> в Layout — дырка: шапка общая, середина
          разная. <code>NavLink</code> сам ставит класс <code>active</code>.
        </p>
      </>
    ),
  },
  {
    n: "04",
    title: "Регистрация: путь запроса",
    body: (
      <>
        <ol>
          <li>
            Форма в <code>Register.jsx</code> вызывает{" "}
            <code>register(form)</code>.
          </li>
          <li>
            <code>AuthContext</code> шлёт POST <code>/api/auth/register</code>{" "}
            (<code>src/api.js</code>).
          </li>
          <li>
            Vite проксирует на Express :4000 (<code>vite.config.js</code>).
          </li>
          <li>
            <code>server/auth.js</code> проверяет поля, хеширует пароль bcrypt,
            пишет строку в SQLite.
          </li>
          <li>
            Сервер кладёт <code>userId</code> в сессию и cookie{" "}
            <code>connect.sid</code>.
          </li>
        </ol>
        <p>
          Дальше каждый запрос с <code>credentials: "include"</code> несёт эту
          cookie — так сервер узнаёт, кто ты, без повторного пароля.
        </p>
      </>
    ),
  },
  {
    n: "05",
    title: "Почему пароль не лежит открытым",
    body: (
      <>
        <p>
          В таблице <code>users</code> колонка <code>password_hash</code>, не
          password. bcrypt — односторонняя функция: из хеша пароль не собрать.
        </p>
        <p>
          При входе: <code>bcrypt.compare(введённый, хеш)</code>. Даже если файл{" "}
          <code>data/app.sqlite</code> украдут, войти «как есть» нельзя.
        </p>
        <p>
          Это рифмуется с темой комикса: не храни лишнее, и то что хранишь —
          защищай.
        </p>
      </>
    ),
  },
  {
    n: "06",
    title: "Что открыть в редакторе по порядку",
    body: (
      <>
        <ol>
          <li>
            <code>src/main.jsx</code> — как React вообще стартует.
          </li>
          <li>
            <code>src/App.jsx</code> — маршруты.
          </li>
          <li>
            <code>src/pages/Home.jsx</code> — обычная страница из компонентов.
          </li>
          <li>
            <code>src/context/AuthContext.jsx</code> — кто вошёл.
          </li>
          <li>
            <code>server/index.js</code> → <code>auth.js</code> →{" "}
            <code>db.js</code>.
          </li>
          <li>
            <code>src/pages/How.jsx</code> — state + сохранение на сервер.
          </li>
        </ol>
      </>
    ),
  },
];

export function Learn() {
  return (
    <section className="issue">
      <div className="chapter-head">
        <div>
          <div className="chapter-kicker">Как это устроено</div>
          <h2>Учебник по этому проекту</h2>
        </div>
        <p className="chapter-note">
          Не абстрактный курс, а разбор именно этих файлов. Подробный маршрут —
          в README.md.
        </p>
      </div>

      <div className="learn-grid">
        {BLOCKS.map((b) => (
          <article className="learn-card" key={b.n}>
            <span className="num">{b.n}</span>
            <h3>{b.title}</h3>
            {b.body}
          </article>
        ))}
      </div>

      <div className="rule">
        <div className="rule-burst">TRY</div>
        <p>
          <strong>Упражнение</strong>
          Добавь поле «университет» при регистрации: форма → API → колонка в
          SQLite → показ в профиле. Если получится — ты понял весь путь.
        </p>
      </div>

      <p style={{ marginTop: 16 }}>
        <Link className="btn btn-primary" to="/register">
          Попробовать регистрацию
        </Link>
      </p>
    </section>
  );
}
