import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const recipes = await prisma.recipe.findMany({ take: 20 });
  return NextResponse.json(recipes);
}

export async function POST(req: Request) {
  const data = await req.json();
  const recipe = await prisma.recipe.create({ data });
  return NextResponse.json(recipe, { status: 201 });
}