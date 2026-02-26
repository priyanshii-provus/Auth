import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (!code) return NextResponse.json({ error: "No code" }, { status: 400 });

  const response = await fetch("https://auth.atlassian.com/oauth/token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      grant_type: "authorization_code",
      client_id: process.env.CLIENT_ID,
      client_secret: process.env.CLIENT_SECRET,
      code: code,
      redirect_uri: process.env.REDIRECT_URI,
    }),
  });

  const data = await response.json();

  if (data.access_token) {
    (global as any).ACCESS_TOKEN = data.access_token;
    return NextResponse.redirect(new URL("/api/cloudid", request.url));
  }
  
  return NextResponse.json({ error: "Failed to exchange token", details: data }, { status: 400 });
}