import { Panel, Caption, Bubble, ChapterHead } from "../components/Panel.jsx";
import { Pager } from "../components/Pager.jsx";

export function Why() {
  return (
    <section className="issue">
      <ChapterHead
        kicker="Глава 4 · актуальность"
        title="Почему след — не мелочь"
        note="Каждый поиск, регистрация, пост или геометка могут создать новые сведения о тебе. Их используют не всегда так, как ты ждал."
      />

      <div className="comic comic-6">
        <Panel media="/img/ghost.jpg" contain>
          <Caption>Потеря приватности</Caption>
          <Bubble>Учёба, работа, интересы и привычки легко складываются в портрет.</Bubble>
        </Panel>
        <Panel media="/img/scene-phish.jpg" tint>
          <Caption color="red">Социальная инженерия</Caption>
          <Bubble>
            Публичные данные помогают мошеннику написать «убедительное» сообщение.
          </Bubble>
        </Panel>
        <Panel media="/img/scene-leak.jpg" tint sfx="ТРЕСК" sfxPos="br">
          <Caption>Утечки</Caption>
          <Bubble>Если сервис взломают, твои данные могут уйти к посторонним.</Bubble>
        </Panel>
        <Panel media="/img/scene-search.jpg" tint>
          <Caption>Цифровая память</Caption>
          <Bubble>Удалил пост? Копии могли остаться. Сеть забывает медленно.</Bubble>
        </Panel>
        <Panel variant="solid cyan">
          <h3>Профилирование</h3>
          <p>
            Действия в сети собирают в пользовательский профиль: что любишь, где
            бываешь, на что кликаешь.
          </p>
        </Panel>
        <Panel media="/img/scene-reputation.jpg" tint>
          <Caption>Репутация</Caption>
          <Bubble>Старые публикации могут всплыть на собеседовании через годы.</Bubble>
        </Panel>
      </div>

      <div className="rule">
        <div className="rule-burst">СТОП</div>
        <p>
          <strong>Цель — не исчезнуть из интернета</strong>
          Любая активность оставляет след. Задача проекта — сократить лишнее и
          научить управлять своей информацией.
        </p>
      </div>

      <Pager path="/why" />
    </section>
  );
}
