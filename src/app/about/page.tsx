import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About - Chef Jemmy",
  description: "Chef Jemmy’s journey from Jos to the world, achievements, and vision.",
};

export default function AboutPage() {
  return (
    <div className="section">
      <div className="container-padded">
        <h1 className="heading text-4xl mb-6">From Jos to the World</h1>
        <p className="font-body text-lg max-w-3xl">
          Chef Jemmy’s culinary journey celebrates African warmth and global excellence.
          This page will showcase achievements and a curated photo gallery.
        </p>
      </div>
    </div>
  );
}