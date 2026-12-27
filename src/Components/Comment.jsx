export default function Comment({
  authorName,
  authorRole,
  avatar,
  text,
  date,
}) {
  return (
    <article
      style={{
        display: "flex",
        gap: "10px",
        background: "#1e1e1e",
        padding: "12px",
        borderRadius: "8px",
        color: "white",
      }}
    >
      <img
        src={avatar}
        alt={`Аватар пользователя ${authorName}`}
        width="40"
        height="40"
        loading="lazy"
        style={{
          borderRadius: "50%",
          objectFit: "cover",
        }}
      />

      <div>
        <b>{authorName}</b>

        <small> {authorRole}</small>

        <p style={{ margin: "4px 0" }}>
          {text}
        </p>

        <small style={{ opacity: 0.5 }}>
          {date}
        </small>
      </div>
    </article>
  );
}