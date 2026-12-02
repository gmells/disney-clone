import Link from "next/link";
import NavBar from "./components/NavBar";
import Section from "./components/Section";
import Thumbnail from "./components/Thumbnail";
import { filterByTag, getAccount, getVideos, usingHygraph } from "@/lib/videos";
import styles from "./components/ui.module.css";

// Rebuild at most once a minute so "seen" changes show up.
export const revalidate = 60;

export default async function Home() {
  const [videos, account] = await Promise.all([getVideos(), getAccount()]);
  // Feature the first unwatched title (stable between renders, unlike a random pick).
  const featured = videos.find((v) => !v.seen) ?? videos[0];

  return (
    <>
      <NavBar account={account} />
      <main className={styles.main}>
        {!usingHygraph && (
          <p className={styles.notice}>Showing sample titles. Add Hygraph keys to .env.local to use your own catalogue.</p>
        )}
        {featured && (
          <Link href={`/video/${featured.slug}`} className={styles.hero} aria-label={`Featured: ${featured.title}`}>
            <Thumbnail video={featured} large />
          </Link>
        )}
        <Section title="Recommended for you" videos={videos.filter((v) => !v.seen)} />
        <Section title="Family" videos={filterByTag(videos, "family")} />
        <Section title="Adventure" videos={filterByTag(videos, "adventure")} />
        <Section title="Animation" videos={filterByTag(videos, "animation")} />
        <Section title="Thriller" videos={filterByTag(videos, "thriller")} />
        <Section title="Classic" videos={filterByTag(videos, "classic")} />
        <Section title="Watch again" videos={videos.filter((v) => v.seen)} />
      </main>
    </>
  );
}
