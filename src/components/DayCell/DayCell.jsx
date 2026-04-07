import styles from "./DayCell.module.css";
import { HOLIDAYS } from "../../utils/constants";

export default function DayCell({
  day,
  isToday,
  isStart,
  isEnd,
  inRange,
  isWeekend,
  hasNote,
  colIndex,
  theme,
  onClick,
  onMouseEnter,
  onMouseLeave,
}) {
  if (!day) {
    return <div className={styles.empty} />;
  }

  const hKey = `${day.m + 1}-${day.d}`;
  const holiday = HOLIDAYS[hKey];

  let cls = styles.cell;
  if (isToday) cls += ` ${styles.today}`;
  if (isStart) cls += ` ${styles.rangeStart}`;
  else if (isEnd) cls += ` ${styles.rangeEnd}`;
  else if (inRange) cls += ` ${styles.inRange}`;
  if (isWeekend && !isStart && !isEnd) cls += ` ${styles.weekend}`;
  if (hasNote) cls += ` ${styles.hasNote}`;
  if (holiday) cls += ` ${styles.holiday}`;

  // Dynamic inline styles for theme colors
  const inlineStyle = {};
  if (isStart || isEnd) {
    inlineStyle.background = theme.accent;
    inlineStyle.color = theme.bg;
  } else if (inRange) {
    inlineStyle.background = theme.inRange;
  } else if (isToday) {
    inlineStyle.color = theme.today;
    inlineStyle.borderColor = theme.today + "55";
  }

  return (
    <div
      className={cls}
      style={inlineStyle}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      title={holiday || undefined}
    >
      <span className={styles.num}>{day.d}</span>
      {holiday && <span className={styles.holidayDot} style={{ background: theme.accent }} />}
      {hasNote && !isStart && !isEnd && (
        <span className={styles.noteDot} style={{ background: theme.today }} />
      )}
    </div>
  );
}
