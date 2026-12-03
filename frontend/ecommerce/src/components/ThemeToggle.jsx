
import { useTheme } from "../context/ThemeContext";

function ThemeToggle() {

    const { theme, toggleTheme } = useTheme();

    return (
        <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            title="Toggle theme"
        >
            {theme === "dark" ? "☀️" : "🌙"}
        </button>
    );
}

export default ThemeToggle;
