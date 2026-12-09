import { Link } from "react-router-dom";
import { Panel, Caption, Bubble, ChapterHead } from "../components/Panel.jsx";
import { Pager } from "../components/Pager.jsx";

export function Home() {
  return (
    <section className="issue">
      <article className="cover">
        <div className="cover-art">
          <img
            src="/img/cover.jpg"
            alt="Макс замечает, что за ним тянется цифровой след"
          />
          <span className="sfx sfx-tl">ВАУ!</span>
        </div>
        <div className="cover-copy">
          <div className="issue-sticker">ВЫПУСК №1 · 2026</div>
          <h1>
            ЦИФРОВОЙ
            <br />
            СЛЕД<span>Твои правила.</span>
          </h1>
          <p className="cover-lead">
            Интернет помнит больше, чем кажется. Это комикс о том, какие данные
            ты оставляешь в сети и как взять их под контроль.
          </p>
          <div className="cover-actions">
            <Link className="btn btn-primary" to="/guide">
              Читать брошюру →
            </Link>
            <button className="btn" type="button" onClick={() => window.print()}>
              Сохранить PDF
            </button>
            <Link className="btn" to="/learn">
              Как устроен код
            </Link>
          </div>
          <div className="cover-cast">
            <div className="cast">
              <img src="/img/student.jpg" alt="" />
              <b>Макс</b>
            </div>
            <div className="cast">
              <img src="/img/ghost.jpg" alt="" />
              <b>След</b>
            </div>
            <div className="cast">
              <img src="/img/hero.jpg" alt="" />
              <b>Капитан Лок</b>
            </div>
            <div className="cast">
              <img src="/img/phisher.jpg" alt="" />
              <b>Фишер</b>
            </div>
          </div>
        </div>
      </article>

      <ChapterHead
        kicker="Глава 1"
        title="Он просто выложил сторис"
        note="Цифровой след — это все сведения о человеке, которые появляются при использовании интернета и гаджетов."
      />

      <div className="comic comic-story">
        <Panel media="/img/scene-post.jpg" tint artWide sfx="КЛИК" area="area-a">
          <Caption>Сегодня, 18:41 · геолокация включена</Caption>
          <Bubble>Смотрите, я в кампусе! Сейчас все увидят.</Bubble>
        </Panel>
        <Panel media="/img/ghost.jpg" contain area="area-b">
          <Caption color="red">Цифровой след просыпается</Caption>
          <Bubble>Теперь я знаю, где ты был. И это только начало.</Bubble>
        </Panel>
        <Panel media="/img/student.jpg" contain area="area-c">
          <Caption color="white">Макс, обычный студент</Caption>
          <Bubble left thought>
            Погодите. Кто видит мои фото, друзей, старые аккаунты?
          </Bubble>
        </Panel>
        <Panel media="/img/scene-win.jpg" tint sfx="БАМ!" area="area-d">
          <Caption color="cyan">Появляется гид по безопасности</Caption>
          <Bubble>
            Полностью исчезнуть из сети почти нельзя. Зато след можно сократить.
          </Bubble>
        </Panel>
      </div>

      <Pager path="/" />
    </section>
  );
}
