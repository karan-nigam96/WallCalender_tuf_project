import { useState, useCallback } from "react";

/**
 * Manages date range selection state.
 * First click = start, second click = end.
 */
export function useDateRange() {
  const [rangeStart, setRangeStart] = useState(null);
  const [rangeEnd, setRangeEnd] = useState(null);
  const [selecting, setSelecting] = useState(false);
  const [hoverDay, setHoverDay] = useState(null);

  const handleDayClick = useCallback(
    (dayObj) => {
      if (!selecting || !rangeStart) {
        setRangeStart(dayObj);
        setRangeEnd(null);
        setSelecting(true);
      } else {
        // If clicking the same day as start, cancel
        if (dayObj.ts === rangeStart.ts) {
          setRangeStart(null);
          setSelecting(false);
          return;
        }
        // Ensure start is always the earlier date
        if (dayObj.ts < rangeStart.ts) {
          setRangeEnd(rangeStart);
          setRangeStart(dayObj);
        } else {
          setRangeEnd(dayObj);
        }
        setSelecting(false);
      }
    },
    [selecting, rangeStart]
  );

  const clearSelection = useCallback(() => {
    setRangeStart(null);
    setRangeEnd(null);
    setSelecting(false);
    setHoverDay(null);
  }, []);

  // The "live" end for hover preview while selecting
  const effectiveEnd =
    rangeEnd || (selecting && hoverDay ? hoverDay : null);

  return {
    rangeStart,
    rangeEnd,
    selecting,
    hoverDay,
    setHoverDay,
    effectiveEnd,
    handleDayClick,
    clearSelection,
  };
}
