import { useState, useEffect } from "react";
import styles from "./NotesPanel.module.css";
import { MONTHS } from "../../utils/constants";

export default function NotesPanel({
  viewMonth,
  viewYear,
  rangeStart,
  rangeEnd,
  theme,
  getNote,
  saveNote,
  getMonthKey,
  getDateKey,
}) {
  const [tab, setTab] = useState("month"); // "month" | "range"
  const [text, setText] = useState("");

  // Derive the note key based on active tab
  const noteKey =
    tab === "month"
      ? getMonthKey(viewYear, viewMonth)
      : rangeStart
      ? getDateKey(rangeStart.y, rangeStart.m, rangeStart.d)
      : getMonthKey(viewYear, viewMonth);

  // Load note whenever key changes
  useEffect(() => {
    setText(getNote(noteKey));
  }, [noteKey, getNote]);

  // Switch to month tab if range is cleared
  useEffect(() => {
    if (!rangeStart && tab === "range") setTab("month");
  }, [rangeStart, tab]);

  function handleChange(e) {
    const val = e.target.value;
    setText(val);
    saveNote(noteKey, val);
  }

  const placeholder =
    tab === "month"
      ? `Jot down memos for ${MONTHS[viewMonth]}…`
      : `Notes for selected range…`;

  return (
    <div className={styles.notesPanel}>
      <div className={styles.header}>
        <span className={styles.label} style={{ color: theme.sub }}>
          Notes
        </span>
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${tab === "month" ? styles.tabActive : ""}`}
            style={
              tab === "month"
                ? { background: theme.accent + "22", color: theme.accent, borderColor: theme.accent + "44" }
                : { color: theme.sub, borderColor: "transparent" }
            }
            onClick={() => setTab("month")}
          >
            Month
          </button>
          <button
            className={`${styles.tab} ${tab === "range" ? styles.tabActive : ""}`}
            style={
              tab === "range"
                ? { background: theme.accent + "22", color: theme.accent, borderColor: theme.accent + "44" }
                : { color: theme.sub, borderColor: "transparent", opacity: rangeStart ? 1 : 0.4 }
            }
            onClick={() => rangeStart && setTab("range")}
            disabled={!rangeStart}
            title={!rangeStart ? "Select a date range first" : "Notes for selected range"}
          >
            Range
          </button>
        </div>
      </div>

      <textarea
        className={styles.textarea}
        style={{
          background: theme.grid,
          color: theme.text,
          border: `1px solid ${theme.grid}`,
        }}
        value={text}
        onChange={handleChange}
        placeholder={placeholder}
        rows={4}
      />

      {text.trim().length > 0 && (
        <div className={styles.charCount} style={{ color: theme.sub }}>
          {text.trim().length} chars
        </div>
      )}
    </div>
  );
}
