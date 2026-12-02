import Link from "next/link";
import Thumbnail from "./Thumbnail";
import styles from "./ui.module.css";

export default function Section({ title, videos }) {
  if (!videos.length) return null;
  return (
    <section className={styles.section} aria-label={title}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={styles.row}>
        {videos.map((video) => (
          <Link key={video.id} href={`/video/${video.slug}`} className={styles.card}>
            <Thumbnail video={video} />
          </Link>
        ))}
      </div>
    </section>
  );
}
