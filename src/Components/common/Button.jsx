export default function Button({
  text,
  children,
  variant = "primary",
  isDisabled = false,
  disabled = false,
  type = "button",
  onClick,
  ...rest
}) {
  const styles = {
    primary: { background: "#e50914", color: "white", border: "1px solid #e50914" },
    secondary: { background: "#333", color: "white", border: "1px solid #333" },
    outline: { background: "transparent", color: "inherit", border: "1px solid #888" },
    danger: { background: "#a80710", color: "white", border: "1px solid #a80710" },
  };

  const isDisabledValue = isDisabled || disabled;

  return (
    <button
      type={type}
      disabled={isDisabledValue}
      onClick={onClick}
      {...rest}
      style={{
        ...styles[variant],
        padding: "9px 15px",
        borderRadius: "7px",
        cursor: isDisabledValue ? "not-allowed" : "pointer",
        opacity: isDisabledValue ? 0.55 : 1,
        font: "inherit",
        fontWeight: 600,
      }}
    >
      {children ?? text}
    </button>
  );
}