import { Panel, Caption, Bubble, ChapterHead } from "../components/Panel.jsx";
import { Pager } from "../components/Pager.jsx";

const STEPS = [
  {
    n: "01",
    img: "/img/scene-privacy.jpg",
    title: "Приватность",
    text: "Ограничь профиль, посты, список друзей и личные данные.",
  },
  {
    n: "02",
    img: "/img/scene-post.jpg",
    title: "Публикуй осознанно",
    text: "Не выкладывай адрес, документы, билеты и геолокацию «прямо сейчас».",
  },
  {
    n: "03",
    img: "/img/scene-delete.jpg",
    title: "Старые аккаунты",
    text: "Найди профили, которыми больше не пользуешься — и удали их.",
  },
  {
    n: "04",
    img: "/img/scene-password.jpg",
    title: "Пароли + 2FA",
    text: "Уникальный пароль на каждый сервис. И включи двухфакторку.",
  },
  {
    n: "05",
    img: "/img/scene-apps.jpg",
    title: "Разрешения приложений",
    text: "Проверь доступ к камере, микрофону, контактам и геолокации.",
  },
  {
    n: "06",
    img: "/img/scene-search.jpg",
    title: "Погугли себя",
    text: "Ищи своё имя, публичные профили и старые публикации.",
  },
];

export function Guide() {
  return (
    <section className="issue">
      <ChapterHead
        kicker="Глава 2 · брошюра"
        title="Как уменьшить свой след"
        note="Шесть понятных действий. Не теория — то, что можно сделать сегодня вечером."
      />

      <div className="comic comic-6">
        {STEPS.map((s) => (
          <Panel key={s.n} media={s.img} tint>
            <div>
              <span className="num">{s.n}</span>
              <Caption>{s.title}</Caption>
            </div>
            <Bubble>{s.text}</Bubble>
          </Panel>
        ))}
      </div>

      <ChapterHead kicker="Цифровая гигиена" title="Безопасность — это привычки" />

      <div className="comic comic-3">
        <Panel variant="solid yellow">
          <h3>Меньше лишнего</h3>
          <p>Не отдавай сервисам данные, которые им не нужны для основной функции.</p>
        </Panel>
        <Panel variant="solid cyan">
          <h3>Больше контроля</h3>
          <p>Смотри, кто видит твои посты и какие приложения имеют доступ к данным.</p>
        </Panel>
        <Panel variant="solid red">
          <h3>Защита регулярно</h3>
          <p>Обновляй устройства, используй 2FA и не переходи по странным ссылкам.</p>
        </Panel>
      </div>

      <div className="rule">
        <div className="rule-burst">БАМ!</div>
        <p>
          <strong>Главное правило</strong>
          Прежде чем оставить информацию в интернете, спроси себя: правда ли
          кому-то нужны эти данные?
        </p>
      </div>

      <Pager path="/guide" />
    </section>
  );
}
