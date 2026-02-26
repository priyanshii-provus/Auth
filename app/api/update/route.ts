import { NextResponse } from "next/server"

export async function POST() {
  const accessToken = process.env.ACCESS_TOKEN
  const cloudId = process.env.CLOUD_ID
  const issueKey = "PROJ-1"

  const response = await fetch(
    `https://api.atlassian.com/ex/jira/${cloudId}/rest/api/3/issue/${issueKey}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fields: {
          customfield_10016: 8, // new story point
        },
      }),
    }
  )

  return NextResponse.json({ status: response.status })
}