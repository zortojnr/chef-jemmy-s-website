import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Books - Chef Jemmy",
  description: "Explore Chef Jemmy’s books with sample pages and buy links.",
};

export default function BooksPage() {
  return (
    <div className="section">
      <div className="container-padded">
        <h1 className="heading text-4xl mb-6">Books</h1>
        <p className="font-body text-lg">Books and previews coming soon.</p>
      </div>
    </div>
  );
}