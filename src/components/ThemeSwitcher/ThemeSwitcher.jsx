import styles from "./ThemeSwitcher.module.css";
import { THEMES } from "../../utils/constants";

export default function ThemeSwitcher({ themeIdx, onSelect, currentTheme }) {
  return (
    <div className={styles.switcher}>
      {THEMES.map((t, i) => (
        <button
          key={t.name}
          className={`${styles.dot} ${themeIdx === i ? styles.active : ""}`}
          title={t.name}
          style={{
            background: t.accent,
            boxShadow:
              themeIdx === i
                ? `0 0 0 2px ${currentTheme.card}, 0 0 0 4px ${t.accent}`
                : "none",
          }}
          onClick={() => onSelect(i)}
          aria-label={`Switch to ${t.name} theme`}
        />
      ))}
    </div>
  );
}
