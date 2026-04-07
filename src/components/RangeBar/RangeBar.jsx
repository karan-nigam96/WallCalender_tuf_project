import styles from "./RangeBar.module.css";
import { MONTHS } from "../../utils/constants";
import { formatRangeDuration } from "../../utils/dateUtils";

export default function RangeBar({ rangeStart, rangeEnd, selecting, theme, onClear }) {
  const duration = formatRangeDuration(rangeStart, rangeEnd);

  return (
    <div
      className={styles.rangeBar}
      style={{
        background: theme.grid,
        borderTop: `1px solid ${theme.grid}`,
      }}
    >
      <div className={styles.info}>
        {rangeStart ? (
          <>
            <span
              className={styles.chip}
              style={{ background: theme.accent + "22", color: theme.accent, border: `1px solid ${theme.accent}44` }}
            >
              {MONTHS[rangeStart.m].slice(0, 3)} {rangeStart.d}
            </span>
            {rangeEnd ? (
              <>
                <span className={styles.arrow} style={{ color: theme.sub }}>→</span>
                <span
                  className={styles.chip}
                  style={{ background: theme.accent + "22", color: theme.accent, border: `1px solid ${theme.accent}44` }}
                >
                  {MONTHS[rangeEnd.m].slice(0, 3)} {rangeEnd.d}
                </span>
                {duration && (
                  <span className={styles.duration} style={{ color: theme.sub }}>
                    {duration}
                  </span>
                )}
              </>
            ) : (
              <span className={styles.hint} style={{ color: theme.sub }}>
                {selecting ? "Select end date…" : ""}
              </span>
            )}
          </>
        ) : (
          <span className={styles.hint} style={{ color: theme.sub }}>
            Click a date to start selecting a range
          </span>
        )}
      </div>

      {rangeStart && (
        <button
          className={styles.clearBtn}
          style={{ color: theme.sub, borderColor: theme.grid }}
          onClick={onClear}
        >
          Clear
        </button>
      )}
    </div>
  );
}
