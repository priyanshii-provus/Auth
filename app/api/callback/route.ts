import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  // 1. Extract the temporary 'code' from the Atlassian redirect URL
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (!code) {
    return NextResponse.json({ error: "No code provided" }, { status: 400 });
  }

  try {
    // 2. Exchange the 'code' for Access and Refresh Tokens
    const tokenResponse = await fetch("https://auth.atlassian.com/oauth/token", {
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

    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok) {
      return NextResponse.json({ error: "Token exchange failed", details: tokenData }, { status: 500 });
    }

    const accessToken = tokenData.access_token;
    const refreshToken = tokenData.refresh_token; // <--- NEW: Capture the refresh token

    // 3. Use the Access Token to find your Cloud ID (the specific Jira site)
    const resourceResponse = await fetch("https://api.atlassian.com/oauth/token/accessible-resources", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    });

    const resources = await resourceResponse.json();
    const cloudId = resources[0]?.id;

    // 4. LOG ALL RESULTS TO YOUR TERMINAL
    console.log("\n--- COPY THESE TO YOUR .env.local ---");
    console.log(`ACCESS_TOKEN=${accessToken}`);
    console.log(`REFRESH_TOKEN=${refreshToken}`); // <--- NEW: Print this out
    console.log(`CLOUD_ID=${cloudId}`);
    console.log("------------------------------------\n");

    return NextResponse.json({
      message: "Authorization Successful!",
      instructions: "Check your terminal. Copy ACCESS_TOKEN, REFRESH_TOKEN, and CLOUD_ID to your .env.local file.",
      data: {
        accessToken: "Check terminal",
        refreshToken: "Check terminal",
        cloudId: cloudId,
      },
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}