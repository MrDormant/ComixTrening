import { Link } from "react-router-dom";
import { CHAPTERS, chapterIndex } from "../data/chapters.js";

/** Кнопки «назад / дальше» между главами. */
export function Pager({ path }) {
  const i = chapterIndex(path);
  const prev = CHAPTERS[i - 1];
  const next = CHAPTERS[i + 1];

  return (
    <div className="pager">
      {prev ? (
        <Link className="btn" to={prev.path}>
          ← Назад
        </Link>
      ) : (
        <span />
      )}
      <span className="page-dot">
        стр. {i + 1} / {CHAPTERS.length}
      </span>
      {next ? (
        <Link className="btn btn-primary" to={next.path}>
          Дальше: {next.label} →
        </Link>
      ) : (
        <Link className="btn btn-red" to="/">
          Сначала →
        </Link>
      )}
    </div>
  );
}
