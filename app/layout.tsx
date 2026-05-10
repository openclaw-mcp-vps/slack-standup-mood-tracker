import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StandupMood — Track Team Burnout via Slack Standups",
  description: "Analyze daily standup messages for sentiment, stress indicators, and workload patterns. Get automated alerts before burnout hits your team."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9725660d-70c1-4418-98b5-a7d79942c602"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
