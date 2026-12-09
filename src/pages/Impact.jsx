import { Panel, Caption, Bubble, ChapterHead } from "../components/Panel.jsx";
import { Pager } from "../components/Pager.jsx";

export function Impact() {
  return (
    <section className="issue">
      <ChapterHead
        kicker="Глава 6 · эффективность"
        title="Как понять, что комикс работает"
        note="Важно не число просмотров само по себе, а то, поняли ли люди риски и применили ли советы."
      />

      <div className="comic comic-3">
        <Panel variant="solid">
          <h3>Охват</h3>
          <p>Сколько человек открыли брошюру или получили к ней доступ.</p>
        </Panel>
        <Panel variant="solid yellow">
          <h3>Осведомлённость</h3>
          <p>Разница в опросе до и после знакомства с материалом.</p>
        </Panel>
        <Panel variant="solid cyan">
          <h3>Практика</h3>
          <p>Доля тех, кто выполнил хотя бы несколько рекомендаций.</p>
        </Panel>
      </div>

      <ChapterHead
        kicker="Показатели"
        title="Счётная доска проекта"
        note="Значения заполняются после реального исследования."
      />

      <div className="comic comic-2">
        <Panel variant="solid metric">
          <div className="big">N</div>
          <p>Сколько человек ознакомились с брошюрой</p>
        </Panel>
        <Panel variant="solid metric">
          <div className="big">%</div>
          <p>Изменение уровня знаний</p>
        </Panel>
        <Panel variant="solid metric">
          <div className="big">N</div>
          <p>Сколько рекомендаций реально выполнили</p>
        </Panel>
        <Panel variant="solid metric">
          <div className="big">%</div>
          <p>Насколько материал оказался понятным</p>
        </Panel>
      </div>

      <Panel variant="solid" style={{ minHeight: "auto", marginTop: 10 }}>
        <Caption>Метод оценки</Caption>
        <h3>Короткий опрос до и после</h3>
        <p>
          Сначала анонимный опрос. Потом — тот же опрос после комикса. Сравниваем
          долю верных ответов и спрашиваем, какие настройки человек изменил. Так
          видно и образовательный эффект, и практическую пользу.
        </p>
      </Panel>

      <Panel
        media="/img/scene-win.jpg"
        tint
        sfx="ФИНИШ"
        style={{ minHeight: 280, marginTop: 10 }}
      >
        <Caption>Конец выпуска №1</Caption>
        <Bubble>След останется. Но теперь ты решаешь, каким он будет.</Bubble>
      </Panel>

      <Pager path="/impact" />
    </section>
  );
}
