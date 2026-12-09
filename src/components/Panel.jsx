/**
 * Переиспользуемый кадр комикса.
 * В React кусок UI, который встречается много раз, выносят в компонент.
 * Сюда передают картинку, подпись, реплику — через props.
 */
export function Panel({
  children,
  media,
  contain,
  artWide,
  tint,
  sfx,
  sfxPos = "tr",
  variant = "",
  className = "",
  area = "",
  style,
}) {
  const mediaClass = [
    "panel-media",
    contain ? "contain" : "",
    artWide ? "art-wide" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={`panel ${variant} ${className} ${area}`.trim()} style={style}>
      {media && (
        <div className={mediaClass}>
          <img src={media} alt="" />
        </div>
      )}
      {tint && <div className="panel-tint" />}
      <div className="panel-body">{children}</div>
      {sfx && <span className={`sfx sfx-${sfxPos}`}>{sfx}</span>}
    </article>
  );
}

export function Caption({ children, color = "" }) {
  return <div className={`caption ${color}`.trim()}>{children}</div>;
}

export function Bubble({ children, left, thought, style }) {
  const cls = ["bubble", left ? "left" : "", thought ? "thought" : ""]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={cls} style={style}>
      {children}
    </div>
  );
}

export function ChapterHead({ kicker, title, note }) {
  return (
    <div className="chapter-head">
      <div>
        <div className="chapter-kicker">{kicker}</div>
        <h2>{title}</h2>
      </div>
      {note && <p className="chapter-note">{note}</p>}
    </div>
  );
}
