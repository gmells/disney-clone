"use client";

import { useState } from "react";
import styles from "./ui.module.css";

// Plays the video's mp4 and tells the server it has been watched.
export default function Player({ slug, src, title }) {
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(null);

  async function play() {
    setError(null);
    setPlaying(true);
    try {
      const res = await fetch("/api/seen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      if (!res.ok) throw new Error();
    } catch {
      setError("Couldn't save that you watched this. It will still play.");
    }
  }

  return (
    <div>
      {playing ? (
        src ? (
          <video className={styles.video} src={src} controls autoPlay aria-label={title} />
        ) : (
          <p className={styles.notice}>
            This sample title has no video file. Connect a Hygraph project (see the README) to play real videos.
          </p>
        )
      ) : (
        <button type="button" className={styles.play} onClick={play}>
          ▶ Play
        </button>
      )}
      {error && <p className={styles.notice} role="status">{error}</p>}
    </div>
  );
}
