import { NextResponse } from "next/server";

export async function GET(request: Request) {
  // Grab the token from memory
  const accessToken = (global as any).ACCESS_TOKEN;

  if (!accessToken) {
    return NextResponse.json({ error: "No access token found. Please login again." }, { status: 401 });
  }

  try {
    // Fetch the CloudID
    const response = await fetch("https://api.atlassian.com/oauth/token/accessible-resources", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    });

    const data = await response.json();

    if (response.status === 401) {
      return NextResponse.json({ error: "Token rejected by Atlassian", details: data }, { status: 401 });
    }

    // If successful, save it to memory
    if (data && data.length > 0) {
      (global as any).cloudId = data[0].id;
      
      // THE FIX: Instead of returning JSON, we redirect straight to the Boards API
      return NextResponse.redirect(new URL("/api/boards", request.url));
    }

    return NextResponse.json({ error: "No accessible Jira sites found." }, { status: 404 });

  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}