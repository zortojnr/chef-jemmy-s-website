import { NextResponse } from "next/server";
export const runtime = 'nodejs';
import mailchimp from "@mailchimp/mailchimp_marketing";
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";
import { prisma } from "../../../lib/prisma";

type Payload = { email: string; interest?: string };

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  const { email, interest }: Payload = await req.json().catch(() => ({ email: "" }));
  if (!email || typeof email !== "string" || !isValidEmail(email)) {
    return NextResponse.json({ error: "Valid email required" }, { status: 400 });
  }

  const apiKey = process.env.MAILCHIMP_API_KEY;
  const server = process.env.MAILCHIMP_SERVER_PREFIX; // e.g. "us21"
  const listId = process.env.MAILCHIMP_LIST_ID;

  let stored = false;
  // Prefer Prisma DB storage if configured
  if (process.env.DATABASE_URL) {
    try {
      await prisma.waitlist.create({
        data: { email, interest: interest || "classes" },
      });
      stored = true;
    } catch (err) {
      // DB not reachable or table missing; continue to other options
    }
  }

  // Optionally subscribe to Mailchimp (does not affect success)
  if (apiKey && server && listId) {
    try {
      mailchimp.setConfig({ apiKey, server });
      await mailchimp.lists.addListMember(listId, {
        email_address: email,
        status: "subscribed",
        tags: ["waitlist", interest || "classes"],
      });
    } catch (err: any) {
      // Ignore Mailchimp errors for overall success
    }
  }

  // Dev-only fallback: store locally to data/waitlist.json
  if (!stored && process.env.NODE_ENV !== "production") {
    try {
      const dataDir = path.join(process.cwd(), "chef-jemmy", "data");
      const filePath = path.join(dataDir, "waitlist.json");
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
      const entry = { email, interest: interest || "classes", createdAt: new Date().toISOString() };
      let existing: any[] = [];
      if (fs.existsSync(filePath)) {
        const text = fs.readFileSync(filePath, "utf8");
        existing = JSON.parse(text || "[]");
      }
      existing.push(entry);
      fs.writeFileSync(filePath, JSON.stringify(existing, null, 2));
      stored = true;
    } catch {
      // ignore local storage failure; we'll still attempt to notify
    }
  }

  // Attempt to notify owner via email
  try {
    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = Number(process.env.SMTP_PORT || 465);
    const secure = port === 465;
    const user = process.env.SMTP_USER || process.env.GMAIL_USER;
    const pass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;
    const from = process.env.SMTP_FROM || (user ? `Chef Jemmy <${user}>` : "Chef Jemmy <no-reply@chefjemmy.com>");
    const to = process.env.NOTIFY_TO || "jemimahjoshuaoyo0@gmail.com";

    if (user && pass) {
      const transporter = nodemailer.createTransport({ host, port, secure, auth: { user, pass } });
      await transporter.sendMail({
        from,
        to,
        subject: `New Waitlist Signup: ${interest || "classes"}`,
        text: `A new user joined the waitlist.\nEmail: ${email}\nInterest: ${interest || "classes"}\nTime: ${new Date().toLocaleString()}`,
      });
    }
  } catch (e) {
    // Log notification failure to file
    try {
      const dataDir = path.join(process.cwd(), "chef-jemmy", "data");
      const logPath = path.join(dataDir, "waitlist.log");
      if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
      fs.appendFileSync(logPath, `${new Date().toISOString()} - notify failure: ${(e as any)?.message}\n`);
    } catch {}
  }

  if (stored) {
    return NextResponse.json({ success: true }, { status: 200 });
  }
  return NextResponse.json({ error: "Waitlist service not available" }, { status: 503 });
}