import { useState, useEffect, useCallback } from "react";
import { STORAGE_KEY } from "../utils/constants";
import { dateKey, monthKey } from "../utils/dateUtils";

/**
 * Manages notes state with localStorage persistence.
 * Notes are keyed by either a month string ("Y-M") or a date string ("Y-M+1-D").
 */
export function useNotes() {
  const [notes, setNotes] = useState({});

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setNotes(JSON.parse(saved));
    } catch (_) {}
  }, []);

  const saveNote = useCallback((key, value) => {
    setNotes((prev) => {
      const next = { ...prev, [key]: value };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (_) {}
      return next;
    });
  }, []);

  const getMonthKey = useCallback((y, m) => monthKey(y, m), []);
  const getDateKey = useCallback((y, m, d) => dateKey(y, m, d), []);

  const getNote = useCallback(
    (key) => notes[key] || "",
    [notes]
  );

  const hasNoteForDate = useCallback(
    (y, m, d) => !!notes[dateKey(y, m, d)],
    [notes]
  );

  const clearAllNotes = useCallback(() => {
    setNotes({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  }, []);

  return {
    notes,
    saveNote,
    getNote,
    getMonthKey,
    getDateKey,
    hasNoteForDate,
    clearAllNotes,
  };
}
