import { NextResponse } from "next/server";

export async function GET() {
  // Use the Client ID from your Settings tab (starts with 51b49840...)
  const client_id = "51b49840-d6ca-4bbb-90d1-28470c873cd2"; 
  const redirect_uri = "http://localhost:3000/api/callback";

  const params = new URLSearchParams({
    audience: "api.atlassian.com",
    client_id: client_id,
    scope: "read:jira-work read:jira-user read:board-scope:jira-software offline_access",
    redirect_uri: redirect_uri,
    state: "provus123",
    response_type: "code",
    prompt: "consent" // This is CRITICAL to show the site selection dropdown
  });

  return NextResponse.redirect(`https://auth.atlassian.com/authorize?${params.toString()}`);
}