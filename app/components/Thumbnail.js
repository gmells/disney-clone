import styles from "./ui.module.css";

// Shows the Hygraph thumbnail when there is one, otherwise a gradient with the title.
export default function Thumbnail({ video, large = false }) {
  const url = video.thumbnail?.url;
  const [a, b] = video.colors ?? ["#1f2937", "#4b5563"];
  return (
    <div
      className={`${styles.thumb} ${large ? styles.thumbLarge : ""}`}
      style={
        url
          ? { backgroundImage: `url(${url})` }
          : { backgroundImage: `linear-gradient(135deg, ${a}, ${b})` }
      }
      role="img"
      aria-label={video.title}
    >
      {!url && <span className={styles.thumbTitle}>{video.title}</span>}
    </div>
  );
}
