import Link from "next/link";
import styles from "./ui.module.css";

export default function NavBar({ account }) {
  return (
    <header className={styles.nav}>
      <Link href="/" className={styles.logo}>
        Streamhouse
      </Link>
      <div className={styles.account}>
        <span>Welcome, {account.username}</span>
        {account.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={account.avatar} alt="" className={styles.avatar} />
        ) : (
          <span className={styles.avatar} aria-hidden="true">
            {account.username.slice(0, 1).toUpperCase()}
          </span>
        )}
      </div>
    </header>
  );
}
