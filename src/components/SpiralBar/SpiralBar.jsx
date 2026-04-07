import styles from "./SpiralBar.module.css";

export default function SpiralBar({ theme }) {
  return (
    <div className={styles.spiralBar} style={{ background: theme.card }}>
      {Array.from({ length: 18 }).map((_, i) => (
        <div
          key={i}
          className={styles.hole}
          style={{
            background: theme.bg,
            boxShadow: `inset 0 2px 4px rgba(0,0,0,0.4), 0 1px 0 ${theme.grid}`,
          }}
        />
      ))}
    </div>
  );
}
