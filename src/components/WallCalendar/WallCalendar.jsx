import { useState } from "react";
import styles from "./WallCalendar.module.css";

import { THEMES } from "../../utils/constants";
import { useCalendarNav } from "../../hooks/useCalendarNav";
import { useDateRange } from "../../hooks/useDateRange";
import { useNotes } from "../../hooks/useNotes";

import SpiralBar from "../SpiralBar/SpiralBar";
import HeroImage from "../HeroImage/HeroImage";
import CalendarGrid from "../CalendarGrid/CalendarGrid";
import RangeBar from "../RangeBar/RangeBar";
import NotesPanel from "../NotesPanel/NotesPanel";
import ThemeSwitcher from "../ThemeSwitcher/ThemeSwitcher";

export default function WallCalendar() {
  const [themeIdx, setThemeIdx] = useState(0);
  const theme = THEMES[themeIdx];

  const { viewYear, viewMonth, flipping, navigate, goToToday } = useCalendarNav();

  const {
    rangeStart,
    rangeEnd,
    selecting,
    setHoverDay,
    effectiveEnd,
    handleDayClick,
    clearSelection,
  } = useDateRange();

  const {
    saveNote,
    getNote,
    getMonthKey,
    getDateKey,
    hasNoteForDate,
  } = useNotes();

  return (
    <div
      className={styles.root}
      style={{ background: theme.bg, transition: "background 0.5s ease" }}
    >
      <div className={styles.wrapper}>
        {/* Top bar */}
        <div className={styles.topBar}>
          <span className={styles.topTitle} style={{ color: theme.sub }}>
            Personal Calendar
          </span>
          <ThemeSwitcher
            themeIdx={themeIdx}
            onSelect={setThemeIdx}
            currentTheme={theme}
          />
        </div>

        {/* Main card */}
        <div
          className={styles.card}
          style={{
            background: theme.card,
            boxShadow: `0 32px 80px rgba(0,0,0,0.35), 0 8px 24px rgba(0,0,0,0.2)`,
            transition: "background 0.5s ease",
          }}
        >
          {/* Spiral binding */}
          <SpiralBar theme={theme} />

          {/* Card body — hero + right panel */}
          <div className={`${styles.body} ${flipping ? styles.flipping : ""}`}>
            {/* Hero image with month badge and nav */}
            <HeroImage
              viewMonth={viewMonth}
              viewYear={viewYear}
              theme={theme}
              onNavigate={navigate}
              onGoToday={goToToday}
            />

            {/* Right panel: grid + range + notes */}
            <div
              className={styles.rightPanel}
              style={{ background: theme.card }}
            >
              <CalendarGrid
                viewYear={viewYear}
                viewMonth={viewMonth}
                theme={theme}
                rangeStart={rangeStart}
                rangeEnd={rangeEnd}
                effectiveEnd={effectiveEnd}
                selecting={selecting}
                onDayClick={handleDayClick}
                onDayHover={(day) => selecting && setHoverDay(day)}
                onDayLeave={() => setHoverDay(null)}
                hasNoteForDate={hasNoteForDate}
              />

              <RangeBar
                rangeStart={rangeStart}
                rangeEnd={rangeEnd}
                selecting={selecting}
                theme={theme}
                onClear={clearSelection}
              />

              <NotesPanel
                viewMonth={viewMonth}
                viewYear={viewYear}
                rangeStart={rangeStart}
                rangeEnd={rangeEnd}
                theme={theme}
                getNote={getNote}
                saveNote={saveNote}
                getMonthKey={getMonthKey}
                getDateKey={getDateKey}
              />
            </div>
          </div>
        </div>

        {/* Footer hint */}
        <p className={styles.footer} style={{ color: theme.sub }}>
          Click to set range start · Click again to set end · Notes auto-save
        </p>
      </div>
    </div>
  );
}
