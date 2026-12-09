import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Panel, Caption, Bubble, ChapterHead } from "../components/Panel.jsx";
import { Pager } from "../components/Pager.jsx";
import { CHECKLIST } from "../data/checklist.js";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../api.js";

/**
 * Чек-лист — пример «состояния» в React.
 *
 * Гость: галочки живут только в памяти вкладки (useState). Обновил страницу — сброс.
 * Пользователь: те же галочки пишем в SQLite через PUT /api/progress.
 *
 * Так видно, ЗАЧЕМ нужна регистрация: данные привязаны к человеку, а не к браузеру.
 */
export function How() {
  const { user } = useAuth();
  const [checks, setChecks] = useState([]);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!user) {
      setChecks([]);
      return;
    }
    api
      .getProgress()
      .then((data) => setChecks(data.checks || []))
      .catch(() => setStatus("Не удалось загрузить прогресс."));
  }, [user]);

  async function toggle(id) {
    const next = checks.includes(id)
      ? checks.filter((x) => x !== id)
      : [...checks, id];
    setChecks(next);

    if (!user) return;

    try {
      await api.saveProgress(next);
      setStatus("");
    } catch (err) {
      setStatus(err.message);
    }
  }

  const total = CHECKLIST.length;
  const done = checks.length;
  const percent = total ? (done / total) * 100 : 0;

  return (
    <section className="issue">
      <ChapterHead
        kicker="Глава 5 · что делает проект"
        title="Сложную тему — в кадры"
        note="Проект превращает цифровую приватность в инструкции, которые можно применить самому."
      />

      <div className="comic comic-2">
        <Panel variant="solid">
          <Caption>Информационная часть</Caption>
          <h3>Что объясняется</h3>
          <p>
            • что такое цифровой след
            <br />
            • типичные риски
            <br />
            • ошибки цифровой гигиены
          </p>
          <Bubble left style={{ marginTop: "auto" }}>
            Сначала понять врага. Потом закрыть щит.
          </Bubble>
        </Panel>
        <Panel media="/img/hero.jpg" contain>
          <Caption color="cyan">Практическая часть</Caption>
          <Bubble>
            Настрой приватность. Проверь пароли. Оцени, насколько публичен аккаунт.
          </Bubble>
        </Panel>
      </div>

      <div className="mission" style={{ marginTop: 14 }}>
        <h3>Миссия героя</h3>
        <p>
          {user ? (
            <>Прогресс сохраняется в твоём аккаунте, {user.name}.</>
          ) : (
            <>
              Сейчас галочки только в этой вкладке.{" "}
              <Link to="/register">Зарегистрируйся</Link>, чтобы не потерять прогресс.
            </>
          )}
        </p>

        <div className="checks">
          {CHECKLIST.map((item) => (
            <label className="check" key={item.id}>
              <input
                type="checkbox"
                checked={checks.includes(item.id)}
                onChange={() => toggle(item.id)}
              />
              {item.label}
            </label>
          ))}
        </div>

        <div className="progress-wrap">
          <div className="progress">
            <span style={{ width: `${percent}%` }} />
          </div>
          <p className="progress-text">
            {done === total && total > 0
              ? "Миссия выполнена: 8 из 8"
              : `Выполнено: ${done} из ${total}`}
          </p>
          {status && <p className="form-error">{status}</p>}
        </div>
      </div>

      <Pager path="/how" />
    </section>
  );
}
