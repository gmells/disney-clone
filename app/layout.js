import "./globals.css";

export const metadata = {
  title: "Streamhouse",
  description: "A streaming-site clone built with Next.js, as a learning project.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
