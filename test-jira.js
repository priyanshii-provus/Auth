const fs = require('fs');
let env = fs.readFileSync('.env', 'utf8');
let match = env.match(/ACCESS_TOKEN=([^\n]+)/);
if (!match) { console.log("No token"); process.exit(1); }
const accessToken = match[1].trim();

async function run() {
  const res = await fetch("https://api.atlassian.com/oauth/token/accessible-resources", {
    headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/json" }
  });
  const resources = await res.json();
  if (!Array.isArray(resources)) {
    console.log("Resources Error:", resources);
    return;
  }
  
  let targetCloudId = resources[0].id;
  const targetResource = resources.find((r) => r.url.includes("provusinc") || r.name === "provusinc");
  if (targetResource) {
    targetCloudId = targetResource.id;
  }
  
  const boardsRes = await fetch(`https://api.atlassian.com/ex/jira/${targetCloudId}/rest/agile/1.0/board`, {
    headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/json" }
  });
  const boards = await boardsRes.json();
  console.log("Boards Response Status:", boardsRes.status);
  console.log("Boards:", JSON.stringify(boards, null, 2));
}
run();
