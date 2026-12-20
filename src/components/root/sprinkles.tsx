import styles from "./sprinkles.module.css";

// Use a repeatable distribution so the background needs no client-side setup.
const pieces = Array.from({ length: 80 }, (_, i) => ({
  left: `${((i * 618) % 1000) / 10}%`,
  top: `${((i * 359 + 70) % 1000) / 10}%`,
  rotate: `${(i * 137) % 180}deg`,
  animationDelay: `-${((i * 73) % 320) / 10}s`,
  animationDuration: `${12 + (i * 7) % 11}s`,
}));

export default function Sprinkles() {
  return (
    <div aria-hidden="true" className={styles.background}>
      <div className={styles.field}>
        {pieces.map((style, index) => (
          <span key={index} style={style} />
        ))}
      </div>
    </div>
  );
}
