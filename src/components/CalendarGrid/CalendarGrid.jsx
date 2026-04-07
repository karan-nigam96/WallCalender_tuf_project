import styles from "./CalendarGrid.module.css";
import DayCell from "../DayCell/DayCell";
import { DAYS, HOLIDAYS, MONTHS } from "../../utils/constants";
import { buildCalendarCells, isSameDay, isInRange } from "../../utils/dateUtils";

export default function CalendarGrid({
  viewYear,
  viewMonth,
  theme,
  rangeStart,
  rangeEnd,
  effectiveEnd,
  selecting,
  onDayClick,
  onDayHover,
  onDayLeave,
  hasNoteForDate,
}) {
  const today = new Date();
  const cells = buildCalendarCells(viewYear, viewMonth);

  // Holidays in this month for the legend
  const monthHolidays = Object.entries(HOLIDAYS).filter(
    ([k]) => parseInt(k.split("-")[0]) === viewMonth + 1
  );

  return (
    <div className={styles.gridSection}>
      {/* Day header row */}
      <div className={styles.dayHeaders}>
        {DAYS.map((d, i) => (
          <div
            key={d}
            className={`${styles.dayHdr} ${i === 0 || i === 6 ? styles.weekend : ""}`}
            style={{ color: i === 0 || i === 6 ? theme.accent + "99" : theme.sub }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className={styles.daysGrid} style={{ color: theme.text }}>
        {cells.map((day, idx) => {
          const colIdx = idx % 7;
          const isWeekend = colIdx === 0 || colIdx === 6;

          if (!day) {
            return <div key={idx} className={styles.emptyCell} />;
          }

          const isToday =
            day.y === today.getFullYear() &&
            day.m === today.getMonth() &&
            day.d === today.getDate();
          const isStart = isSameDay(day, rangeStart);
          const isEnd = isSameDay(day, rangeEnd);
          const inRange = isInRange(day, rangeStart, effectiveEnd);

          return (
            <DayCell
              key={idx}
              day={day}
              isToday={isToday}
              isStart={isStart}
              isEnd={isEnd}
              inRange={inRange}
              isWeekend={isWeekend}
              colIndex={colIdx}
              hasNote={hasNoteForDate(day.y, day.m, day.d)}
              theme={theme}
              onClick={() => onDayClick(day)}
              onMouseEnter={() => onDayHover(day)}
              onMouseLeave={onDayLeave}
            />
          );
        })}
      </div>

      {/* Holiday legend */}
      {monthHolidays.length > 0 && (
        <div className={styles.holidayLegend}>
          {monthHolidays.map(([k, v]) => (
            <span
              key={k}
              className={styles.holidayPill}
              style={{
                background: theme.accent + "18",
                color: theme.accent,
                border: `1px solid ${theme.accent}33`,
              }}
            >
              {v}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
