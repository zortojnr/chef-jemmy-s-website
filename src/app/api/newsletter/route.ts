import { NextResponse } from "next/server";
import mailchimp from "@mailchimp/mailchimp_marketing";

export async function POST(req: Request) {
  const { email } = await req.json();
  if (!email || typeof email !== "string") {
    return NextResponse.json({ error: "Valid email required" }, { status: 400 });
  }

  const apiKey = process.env.MAILCHIMP_API_KEY;
  const server = process.env.MAILCHIMP_SERVER_PREFIX; // e.g. "us21"
  const listId = process.env.MAILCHIMP_LIST_ID;

  if (!apiKey || !server || !listId) {
    return NextResponse.json({ error: "Newsletter service not configured" }, { status: 503 });
  }

  try {
    mailchimp.setConfig({ apiKey, server });
    await mailchimp.lists.addListMember(listId, {
      email_address: email,
      status: "subscribed",
    });
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err: any) {
    const message = err?.response?.text || err?.message || "Subscription failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}