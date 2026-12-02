import Link from "next/link";
import { notFound } from "next/navigation";
import NavBar from "../../components/NavBar";
import Player from "../../components/Player";
import Thumbnail from "../../components/Thumbnail";
import { getAccount, getVideo } from "@/lib/videos";
import styles from "../../components/ui.module.css";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const video = await getVideo(slug);
  return { title: video ? `${video.title} | Streamhouse` : "Not found | Streamhouse" };
}

export default async function VideoPage({ params }) {
  const { slug } = await params;
  const [video, account] = await Promise.all([getVideo(slug), getAccount()]);
  if (!video) notFound();

  return (
    <>
      <NavBar account={account} />
      <main className={styles.main}>
        <Link href="/" className={styles.back}>
          ← Back
        </Link>
        <div className={styles.detail}>
          <Thumbnail video={video} large />
          <div className={styles.detailText}>
            <h1>{video.title}</h1>
            {video.tags?.length > 0 && <p className={styles.tags}>{video.tags.join(" · ")}</p>}
            <p>{video.description}</p>
            {video.seen && <p className={styles.tags}>You&apos;ve watched this</p>}
            <Player slug={video.slug} src={video.mp4?.url ?? null} title={video.title} />
          </div>
        </div>
      </main>
    </>
  );
}
