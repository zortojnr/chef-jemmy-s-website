import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const {
      amount,
      currencyCode = "NGN",
      customerName,
      customerEmail,
      paymentDescription = "Checkout",
    } = await req.json();

    if (!amount || !customerName || !customerEmail) {
      return NextResponse.json({ error: "amount, customerName, and customerEmail are required" }, { status: 400 });
    }

    const baseUrl = process.env.MONNIFY_BASE_URL || "https://sandbox.monnify.com";
    const apiKey = process.env.MONNIFY_API_KEY;
    const secretKey = process.env.MONNIFY_SECRET_KEY;
    const contractCode = process.env.MONNIFY_CONTRACT_CODE;

    if (!apiKey || !secretKey || !contractCode) {
      return NextResponse.json({ error: "Monnify not configured" }, { status: 503 });
    }

    // Step 1: obtain access token using Basic auth (apiKey:secretKey)
    const basic = Buffer.from(`${apiKey}:${secretKey}`).toString("base64");
    const loginRes = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${basic}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
    });
    const loginData = await loginRes.json();
    const accessToken = loginData?.responseBody?.accessToken;
    if (!loginRes.ok || !accessToken) {
      return NextResponse.json({ error: "Failed to authenticate with Monnify", details: loginData }, { status: 502 });
    }

    // Step 2: initialize transaction to get checkoutUrl
    const paymentReference = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const initRes = await fetch(`${baseUrl}/api/v1/merchant/transactions/init-transaction`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount,
        customerName,
        customerEmail,
        paymentReference,
        paymentDescription,
        currencyCode,
        contractCode,
        paymentMethods: ["CARD", "ACCOUNT_TRANSFER"],
      }),
    });

    const initData = await initRes.json();
    if (!initRes.ok || !initData?.responseBody) {
      return NextResponse.json({ error: "Failed to initialize transaction", details: initData }, { status: 502 });
    }

    const checkoutUrl = initData.responseBody?.checkoutUrl;
    const transactionReference = initData.responseBody?.transactionReference;

    return NextResponse.json({ checkoutUrl, transactionReference });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Server error" }, { status: 500 });
  }
}