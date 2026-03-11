import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HomeFeed — The Social Network for Real Estate",
  description:
    "Instagram meets Redfin. Like, comment, and save homes. Discover neighborhoods through real resident reviews. Find your dream home through a feed that learns your taste.",
  openGraph: {
    title: "HomeFeed — The Social Network for Real Estate",
    description:
      "Where every home is a post, every neighborhood is a community, and finding your next house is as addictive as scrolling your feed.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
