import { useState, useCallback } from "react";

/**
 * Manages calendar month/year navigation state,
 * including the "flipping" animation flag.
 */
export function useCalendarNav() {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [flipping, setFlipping] = useState(false);
  const [flipDir, setFlipDir] = useState(1); // 1=forward, -1=back

  const navigate = useCallback((dir) => {
    setFlipping(true);
    setFlipDir(dir);
    setTimeout(() => {
      setViewMonth((prev) => {
        let nm = prev + dir;
        if (nm > 11) {
          setViewYear((y) => y + 1);
          return 0;
        }
        if (nm < 0) {
          setViewYear((y) => y - 1);
          return 11;
        }
        return nm;
      });
      setFlipping(false);
    }, 320);
  }, []);

  const goToToday = useCallback(() => {
    setFlipping(true);
    setFlipDir(1);
    setTimeout(() => {
      setViewYear(today.getFullYear());
      setViewMonth(today.getMonth());
      setFlipping(false);
    }, 320);
  }, []); // eslint-disable-line

  return { viewYear, viewMonth, flipping, flipDir, navigate, goToToday };
}
