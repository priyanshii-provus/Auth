import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const accessToken = request.cookies.get("jira_access_token")?.value || process.env.ACCESS_TOKEN;

  if (!accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // 1. Fetch available cloud IDs for this token
    const resourceResponse = await fetch("https://api.atlassian.com/oauth/token/accessible-resources", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    });

    const resources = await resourceResponse.json();

    if (!resourceResponse.ok) {
      return NextResponse.json({ error: resources.message || "Failed to fetch accessible resources" }, { status: resourceResponse.status });
    }

    if (!Array.isArray(resources) || resources.length === 0) {
      return NextResponse.json({ error: "No Atlassian workspaces found." }, { status: 404 });
    }

    // 2. Find the correct workspace Cloud ID (prefer provusinc, fallback to first)
    let targetCloudId = resources[0].id;
    const targetResource = resources.find((r: any) => r.url.includes("provusinc") || r.name === "provusinc");
    if (targetResource) {
      targetCloudId = targetResource.id;
    }

    // 3. Fetch Agile boards using the CORRECT Cloud ID
    const url = `https://api.atlassian.com/ex/jira/${targetCloudId}/rest/agile/1.0/board`;

    const boardsResponse = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    });

    const data = await boardsResponse.json();

    if (!boardsResponse.ok) {
      return NextResponse.json({ error: data, resources }, { status: boardsResponse.status });
    }

    return NextResponse.json({
      values: data.values || [],
      workspaceName: targetResource?.name || resources[0]?.name,
      allWorkspaces: resources.map((r: any) => ({ name: r.name, id: r.id, url: r.url }))
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch boards" }, { status: 500 });
  }
}