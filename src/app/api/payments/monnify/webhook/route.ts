import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const payload = await req.json().catch(() => null);
    // Monnify recommends acknowledging immediately, then processing asynchronously.
    // Optionally verify transaction hash from headers and update your DB.
    // const hashHeader = headers.get("x-monnify-signature") || headers.get("x-transaction-hash");

    return NextResponse.json({ received: true }, { status: 200 });
  } catch {
    return NextResponse.json({ received: true }, { status: 200 });
  }
}