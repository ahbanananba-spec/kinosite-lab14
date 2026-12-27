import { useTheme } from "../Contexts/ThemeContext";

export default function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange,
}) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "10px",
        margin: "15px 0",
      }}
    >
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onCategoryChange(cat)}
          style={{
            padding: "7px 14px",
            borderRadius: "20px",
            border: "none",
            background:
              cat === activeCategory
                ? "#e50914"
                : isDark
                  ? "#333"
                  : "#e5e5e5",
            color:
              cat === activeCategory
                ? "white"
                : isDark
                  ? "white"
                  : "#222",
            cursor: "pointer",
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}