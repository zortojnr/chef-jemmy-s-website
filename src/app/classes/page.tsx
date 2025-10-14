import type { Metadata } from "next";
import Link from "next/link";
import YouTubeClassCard from "@/components/YouTubeClassCard";
import WaitlistSignup from "@/components/WaitlistSignup";

export const metadata: Metadata = {
  title: "Culinary Classes - Chef Jemmy",
  description: "Watch Chef Jemmy’s curated classes directly on the site.",
};

export default function ClassesPage() {
  return (
    <section className="section">
      <div className="container-padded">
        <h1 className="heading text-4xl">Culinary Classes</h1>
        <p className="font-body text-lg text-[var(--color-charcoal)] mt-2 mb-8">
          Learn and enjoy — click play to watch each class.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <YouTubeClassCard title="Class 1" videoId="uidxqwbKgK0" />
          <YouTubeClassCard title="Bakery Class With Chef Jemmy" videoId="uT7IkUgWlok" />
          <YouTubeClassCard title="Meat Pie Class" videoId="N6LggyRn_tA" />
        </div>

        {/* Coming Soon Section */}
        <div className="mt-12">
          <h2 className="heading text-3xl mb-4">Coming Soon</h2>
          <p className="font-body text-[var(--color-charcoal)]/90 mb-6">Get ready for these upcoming curated classes.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "5 in 1 class for popular Nigerian soups",
              "Weight loss Recipe class",
              "Healthy Meal plan for children",
              "Authentic Nigerian Jollof : High demand and beginner Friendly",
            ].map((title) => (
              <div key={title} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden p-5 ring-1 ring-[var(--color-gold)]/10">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-gold)]/20 text-[var(--color-cocoa)] text-xs font-semibold">COMING SOON</span>
                </div>
                <h3 className="font-heading text-xl text-[var(--color-cocoa)] leading-snug">{title}</h3>
                <p className="font-body text-sm text-[var(--color-charcoal)]/80 mt-2">Join the waitlist and be the first to know when this class is available.</p>
                <WaitlistSignup interest={title} />
              </div>
            ))}
          </div>
          <p className="font-body text-center text-[var(--color-charcoal)] mt-6 italic">And many more</p>
        </div>

        {/* CTA Banner */}
        <div className="mt-12 rounded-2xl p-8 bg-gradient-to-r from-[var(--color-gold)]/20 to-[var(--color-tomato)]/10 ring-1 ring-[var(--color-gold)]/20">
          <h3 className="font-heading text-2xl text-[var(--color-cocoa)] mb-2">Master the Art of Cooking and Baking!</h3>
          <p className="font-body text-[var(--color-charcoal)] mb-4">
            Join our paid classes and take your culinary skills to the next level — one click is all it takes to start your journey to kitchen mastery.
          </p>
          <Link href="/contact" className="btn btn-primary">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}