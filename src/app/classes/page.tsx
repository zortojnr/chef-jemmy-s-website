import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import BuyButton from "@/components/BuyButton";

export const metadata: Metadata = {
  title: "Culinary Classes - Chef Jemmy",
  description: "Course listings with pricing, duration, skill levels, and online payments.",
};

export default async function ClassesPage() {
  let classes: any[] = [];
  try {
    classes = await prisma.class.findMany({ take: 20 });
  } catch {
    classes = [];
  }

  return (
    <div className="section">
      <div className="container-padded">
        <h1 className="heading text-4xl mb-6">Culinary Classes</h1>
        {classes.length === 0 ? (
          <p className="font-body text-lg">No classes yet. Please configure your database connection.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {classes.map((c: any) => (
              <div key={c.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden p-4">
                <h3 className="font-heading text-xl text-[var(--color-cocoa)]">{c.title}</h3>
                <p className="font-body text-sm text-[var(--color-charcoal)]/80 mb-2">{c.level}</p>
                <p className="font-body mb-2">Duration: {c.duration}</p>
                <p className="font-body font-semibold mb-4">NGN {c.price?.toString?.() ?? c.price}</p>
                <div className="flex justify-between items-center">
                  <Link href={`/classes/${c.slug}`} className="text-[var(--color-tomato)] hover:underline">View</Link>
                  <BuyButton
                    label="Enroll"
                    amount={Number(c.price) || 0}
                    customerName="Guest"
                    customerEmail="guest@example.com"
                    paymentDescription={`Enroll: ${c.title}`}
                    currencyCode="NGN"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}