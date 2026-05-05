import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MoodPulse – Team Wellness & Mood Tracker",
  description: "Track team mood and wellness with anonymous daily check-ins. Get burnout risk alerts and actionable insights for HR managers and team leads."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fd59bb6d-a02f-4da5-b5af-95b7f42069d3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
