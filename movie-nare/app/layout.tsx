import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "MOVIE-NARE",
  description: "Discover and explore movies",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ backgroundColor: "#050d1f", minHeight: "100vh" }}>
        <Navbar />
        <main
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "96px 24px 48px 24px",
          }}
        >
          {children}
        </main>
      </body>
    </html>
  );
}