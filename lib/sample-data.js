// Sample catalogue used when no Hygraph project is configured (see .env.example).
// Every title here is made up, and thumbnails are drawn with CSS gradients, so no
// third-party artwork is shipped with the repo.

export const sampleAccount = { username: "Guest", avatar: null };

export const sampleVideos = [
  {
    id: "v1",
    slug: "lanterns-over-the-harbour",
    title: "Lanterns Over the Harbour",
    description: "A lighthouse keeper's daughter follows a trail of paper lanterns to a secret festival beneath the sea wall.",
    tags: ["family", "adventure"],
    seen: false,
    colors: ["#1e3a8a", "#f59e0b"],
  },
  {
    id: "v2",
    slug: "the-clockmakers-apprentice",
    title: "The Clockmaker's Apprentice",
    description: "When every clock in town stops at midnight, a young apprentice has one night to wind time back up.",
    tags: ["family", "classic"],
    seen: true,
    colors: ["#7c2d12", "#fde68a"],
  },
  {
    id: "v3",
    slug: "signal-lost",
    title: "Signal Lost",
    description: "A remote research station goes silent, and the rescue team finds the radio still warm.",
    tags: ["thriller"],
    seen: false,
    colors: ["#0f172a", "#22d3ee"],
  },
  {
    id: "v4",
    slug: "paper-planets",
    title: "Paper Planets",
    description: "Two siblings fold a solar system out of homework sheets, and it starts to spin on its own.",
    tags: ["family", "animation"],
    seen: false,
    colors: ["#4c1d95", "#f472b6"],
  },
  {
    id: "v5",
    slug: "the-long-way-north",
    title: "The Long Way North",
    description: "An old sled dog and a city kid cross the tundra to deliver one last letter.",
    tags: ["adventure", "classic"],
    seen: true,
    colors: ["#e2e8f0", "#1e40af"],
  },
  {
    id: "v6",
    slug: "midnight-at-the-museum-of-sound",
    title: "Midnight at the Museum of Sound",
    description: "Every recording in the archive comes to life after closing time, and one of them wants out.",
    tags: ["thriller", "animation"],
    seen: false,
    colors: ["#111827", "#a3e635"],
  },
  {
    id: "v7",
    slug: "garden-of-small-giants",
    title: "Garden of Small Giants",
    description: "A shrinking potion turns a back garden into a continent worth exploring.",
    tags: ["adventure", "animation"],
    seen: false,
    colors: ["#14532d", "#facc15"],
  },
  {
    id: "v8",
    slug: "the-quiet-carriage",
    title: "The Quiet Carriage",
    description: "On the last train out, nobody in carriage seven will say where they are going.",
    tags: ["thriller", "classic"],
    seen: true,
    colors: ["#3f3f46", "#ef4444"],
  },
];
