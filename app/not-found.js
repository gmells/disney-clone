import Link from "next/link";
import styles from "./components/ui.module.css";

export default function NotFound() {
  return (
    <main className={styles.main}>
      <h1>We couldn&apos;t find that title</h1>
      <Link href="/" className={styles.back}>
        ← Back to the home page
      </Link>
    </main>
  );
}
