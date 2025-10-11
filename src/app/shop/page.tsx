import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import BuyButton from "@/components/BuyButton";

export const metadata: Metadata = {
  title: "Shop - Chef Jemmy",
  description: "Shop premium spices, sauces, cookware, and merchandise.",
};

export default async function ShopPage() {
  let products: any[] = [];
  try {
    products = await prisma.product.findMany({ take: 20 });
  } catch {
    products = [];
  }

  return (
    <div className="section">
      <div className="container-padded">
        <h1 className="heading text-4xl mb-6">Shop</h1>
        <p className="font-body text-lg mb-8">Discover premium spices, sauces, cookware, and merchandise.</p>

        {products.length === 0 ? (
          <p className="font-body">No products yet. Please configure your database connection.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((p: any) => (
              <div key={p.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
                <div className="relative h-48">
                  <Image
                    src={(p.images?.[0] as string) || "/images/1.jpg"}
                    alt={p.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-xl text-[var(--color-cocoa)]">{p.name}</h3>
                  <p className="font-body text-sm text-[var(--color-charcoal)]/80 mb-2">{p.category}</p>
                  <p className="font-body font-semibold mb-4">
                    {(p.currency ?? "NGN")} {p.price?.toString?.() ?? p.price}
                  </p>
                  <div className="flex justify-between items-center">
                    <Link href={`/shop/${p.slug}`} className="text-[var(--color-tomato)] hover:underline">View</Link>
                    <BuyButton
                      label="Buy Now"
                      amount={Number(p.price) || 0}
                      customerName="Guest"
                      customerEmail="guest@example.com"
                      paymentDescription={`Purchase: ${p.name}`}
                      currencyCode={p.currency || "NGN"}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}