import { NextResponse } from "next/server";

export async function GET() {
  const clientId = process.env.CLIENT_ID;
  const redirectUri = process.env.REDIRECT_URI;

  const scope = "read:jira-user read:jira-work write:jira-work read:jira-board read:jira-project offline_access";

  const authUrl = `https://auth.atlassian.com/authorize?audience=api.atlassian.com&client_id=${clientId}&scope=${scope}&redirect_uri=${redirectUri}&response_type=code&prompt=consent`;

  return NextResponse.redirect(authUrl);
}