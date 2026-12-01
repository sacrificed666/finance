import styles from "./Backdrop.module.scss";

// The light behind the glass, the dot grid and the light under the pointer
const Backdrop = () => (
  <div className={styles.backdrop} aria-hidden="true">
    <div className={styles.glow} />
    <div className={styles.grid} />
    <div className={styles.pointer} />
  </div>
);

export default Backdrop;
