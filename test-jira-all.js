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
  
  console.log(`Found ${resources.length} resources.`);
  
  for (const resource of resources) {
    console.log(`\nChecking Resource: ${resource.name} (${resource.id}) URL: ${resource.url}`);
    try {
      const boardsRes = await fetch(`https://api.atlassian.com/ex/jira/${resource.id}/rest/agile/1.0/board`, {
        headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/json" }
      });
      const data = await boardsRes.json();
      console.log(`  Status: ${boardsRes.status}`);
      if (data.values) {
        console.log(`  Found ${data.values.length} boards.`);
        data.values.forEach(b => console.log(`    - ${b.name} (ID: ${b.id})`));
      } else {
        console.log(`  No boards found or error: ${JSON.stringify(data)}`);
      }
    } catch (e) {
      console.log(`  Failed to fetch: ${e.message}`);
    }
  }
}
run();
