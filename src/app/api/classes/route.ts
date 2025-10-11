import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const classes = await prisma.class.findMany({ take: 20 });
  return NextResponse.json(classes);
}

export async function POST(req: Request) {
  const data = await req.json();
  const cls = await prisma.class.create({ data });
  return NextResponse.json(cls, { status: 201 });
}