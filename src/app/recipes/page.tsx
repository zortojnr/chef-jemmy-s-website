import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Recipes & Blog - Chef Jemmy",
  description: "Free recipes, tips, and Chef’s Picks.",
};

export default async function RecipesPage() {
  let recipes: any[] = [];
  try {
    recipes = await prisma.recipe.findMany({ take: 20 });
  } catch {
    recipes = [];
  }

  return (
    <div className="section">
      <div className="container-padded">
        <h1 className="heading text-4xl mb-6">Recipes & Blog</h1>
        {recipes.length === 0 ? (
          <p className="font-body text-lg">No recipes yet. Please configure your database connection.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {recipes.map((r: any) => (
              <div key={r.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden p-4">
                <h3 className="font-heading text-xl text-[var(--color-cocoa)]">{r.title}</h3>
                <p className="font-body text-sm text-[var(--color-charcoal)]/80 mb-2">{r.tags?.join(", ")}</p>
                <p className="font-body mb-4">{r.description}</p>
                <Link href={`/recipes/${r.slug}`} className="text-[var(--color-tomato)] hover:underline">View</Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}