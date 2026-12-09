import { Panel, Caption, Bubble, ChapterHead } from "../components/Panel.jsx";
import { Pager } from "../components/Pager.jsx";

export function Goal() {
  return (
    <section className="issue">
      <ChapterHead
        kicker="Глава 3 · цель проекта"
        title="Сделать безопасность понятной"
        note="Проект учит осознанно относиться к персональным данным и управлять своим цифровым следом."
      />

      <div className="comic comic-2">
        <Panel media="/img/scene-class.jpg" tint style={{ minHeight: 340 }}>
          <Caption>Основная цель</Caption>
          <Bubble>
            Сделать цифровую брошюру с практическими советами: меньше следа,
            больше контроля, ниже риски.
          </Bubble>
        </Panel>
        <Panel variant="solid">
          <Caption color="cyan">Для кого комикс</Caption>
          <h3>Школьники, студенты, все, кто каждый день в соцсетях</h3>
          <p>
            Аудитория — активные пользователи интернета: соцсети, онлайн-сервисы,
            мобильные приложения. Им нужна не лекция, а короткие понятные кадры.
          </p>
          <Bubble left style={{ marginTop: "auto" }}>
            Если можешь открыть сторис — сможешь и закрыть лишние данные.
          </Bubble>
        </Panel>
      </div>

      <ChapterHead kicker="Задачи" title="Четыре кадра плана" />

      <div className="comic comic-2">
        <Panel variant="solid">
          <span className="num">01</span>
          <h3>Изучить проблему</h3>
          <p>Разобрать, что такое цифровой след, какие у него виды и чем он опасен.</p>
        </Panel>
        <Panel variant="solid">
          <span className="num">02</span>
          <h3>Собрать рекомендации</h3>
          <p>Отобрать простые способы защиты персональных данных — без сложного жаргона.</p>
        </Panel>
        <Panel variant="solid">
          <span className="num">03</span>
          <h3>Сделать брошюру</h3>
          <p>Упаковать советы в удобный цифровой формат. В нашем случае — в комикс.</p>
        </Panel>
        <Panel variant="solid">
          <span className="num">04</span>
          <h3>Оценить результат</h3>
          <p>Проверить, помогает ли материал людям понимать риски и менять привычки.</p>
        </Panel>
      </div>

      <Pager path="/goal" />
    </section>
  );
}
