import { useState, useEffect } from "react";
import styles from "./HeroImage.module.css";
import { MONTHS, MONTH_IMAGES } from "../../utils/constants";

export default function HeroImage({ viewMonth, viewYear, theme, onNavigate, onGoToday }) {
  const [loaded, setLoaded] = useState(false);
  const src = MONTH_IMAGES[viewMonth];

  useEffect(() => {
    setLoaded(false);
  }, [viewMonth]);

  return (
    <div className={styles.hero}>
      {/* Image */}
      <img
        src={src}
        alt={MONTHS[viewMonth]}
        className={`${styles.img} ${loaded ? styles.imgLoaded : styles.imgLoading}`}
        onLoad={() => setLoaded(true)}
      />
      {/* Gradient overlay */}
      <div className={styles.overlay} />

      {/* Nav buttons */}
      <div className={styles.navRow}>
        <button
          className={styles.navBtn}
          style={{ color: "#fff", border: "1px solid rgba(255,255,255,0.25)" }}
          onClick={() => onNavigate(-1)}
          aria-label="Previous month"
        >
          ‹
        </button>
        <button
          className={styles.todayBtn}
          style={{ color: "rgba(255,255,255,0.75)", borderColor: "rgba(255,255,255,0.2)" }}
          onClick={onGoToday}
        >
          Today
        </button>
        <button
          className={styles.navBtn}
          style={{ color: "#fff", border: "1px solid rgba(255,255,255,0.25)" }}
          onClick={() => onNavigate(1)}
          aria-label="Next month"
        >
          ›
        </button>
      </div>

      {/* Month/year badge */}
      <div className={styles.badge}>
        <div className={styles.badgeYear}>{viewYear}</div>
        <div className={styles.badgeMonth} style={{ color: theme.accent }}>
          {MONTHS[viewMonth].toUpperCase()}
        </div>
        <div className={styles.badgeLine} style={{ background: theme.accent }} />
      </div>
    </div>
  );
}
