import { NextResponse } from "next/server";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ issueId: string }> }
) {
    const { issueId } = await params;

    const accessToken = process.env.ACCESS_TOKEN;
    const cloudId = process.env.CLOUD_ID;

    if (!accessToken || !cloudId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Jira API endpoint to get a specific issue
    const url = `https://api.atlassian.com/ex/jira/${cloudId}/rest/api/3/issue/${issueId}`;

    try {
        const response = await fetch(url, {
            headers: {
                Authorization: `Bearer ${accessToken}`,
                Accept: "application/json",
            },
        });

        const data = await response.json();

        if (!response.ok) {
            return NextResponse.json({ error: data }, { status: response.status });
        }

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch issue" }, { status: 500 });
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ issueId: string }> }
) {
    const { issueId } = await params;

    const accessToken = process.env.ACCESS_TOKEN;
    const cloudId = process.env.CLOUD_ID;

    if (!accessToken || !cloudId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await request.json();

        // Jira API endpoint to update an issue
        // Requires write:jira-work scope
        const url = `https://api.atlassian.com/ex/jira/${cloudId}/rest/api/3/issue/${issueId}`;

        const response = await fetch(url, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${accessToken}`,
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
            // Example body:
            // {
            //   "fields": {
            //     "summary": "Updated summary"
            //   }
            // }
        });

        // PUT requests to the issue endpoint often return a 204 No Content on success
        if (response.status === 204) {
            return NextResponse.json({ message: "Issue updated successfully" });
        }

        const data = await response.json();

        if (!response.ok) {
            return NextResponse.json({ error: data }, { status: response.status });
        }

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: "Failed to update issue" }, { status: 500 });
    }
}
