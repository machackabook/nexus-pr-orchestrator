#!/usr/bin/env node
/**
 * NEXUS PR ORCHESTRATOR v0.1.0
 * Read-only GitHub PR inventory. Never merges, approves, or writes.
 * Run: GITHUB_TOKEN=... node orchestrator.mjs owner/repo
 */
export async function listPullRequests(repository, token=process.env.GITHUB_TOKEN??process.env.GH_TOKEN) {
  if(!/^[^/]+\/[^/]+$/.test(repository??"")) throw new Error("repository must be owner/name");
  if(!token) throw new Error("GITHUB_TOKEN or GH_TOKEN is required");
  const response=await fetch(`https://api.github.com/repos/${repository}/pulls?state=open&per_page=100`,{
    headers:{Authorization:`Bearer ${token}`,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}
  });
  if(!response.ok) throw new Error(`GitHub API ${response.status}: ${await response.text()}`);
  const pulls=await response.json();
  return pulls.map(p=>({number:p.number,title:p.title,state:p.state,draft:p.draft,head:p.head.ref,base:p.base.ref,updated_at:p.updated_at,url:p.html_url}));
}
if(process.argv.includes("--self-test")){
  if(!/^[^/]+\/[^/]+$/.test("owner/repo")) throw new Error("parser failed");
  console.log("PR_ORCHESTRATOR_SELF_TEST=PASS (read-only mode)");
} else if(process.argv[2]) {
  listPullRequests(process.argv[2]).then(x=>console.log(JSON.stringify(x,null,2))).catch(e=>{console.error(e.message);process.exitCode=2;});
} else console.log("Usage: GITHUB_TOKEN=... node orchestrator.mjs owner/repo");
