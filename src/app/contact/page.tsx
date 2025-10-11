import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact - Chef Jemmy",
  description: "Contact Chef Jemmy for media or partnerships.",
};

export default function ContactPage() {
  return (
    <div className="section">
      <div className="container-padded">
        <h1 className="heading text-4xl mb-6">Contact</h1>
        <p className="font-body text-lg">Contact form and map coming soon.</p>
      </div>
    </div>
  );
}