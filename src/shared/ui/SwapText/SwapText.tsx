import styles from "./SwapText.module.scss";

interface SwapTextProps {
  words: readonly string[];
  shown: number;
}

// Words that change in place, such as Copy and Copied; the widest keeps the room
const SwapText = ({ words, shown }: SwapTextProps) => (
  <span className={styles.swap}>
    {words.map((word, index) => (
      <span key={word} aria-hidden={index !== shown}>
        {word}
      </span>
    ))}
  </span>
);

export default SwapText;
