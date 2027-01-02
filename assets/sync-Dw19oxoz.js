import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Syncing Repositories`,name:`syncing-repositories`,description:`Use when checking sync status between local and remote branches across multiple repositories`};function i(e){return t()?`## Overview [#overview]

Check whether local branches are ahead of, behind, or in sync with their remote tracking branches across multiple repositories.

## When to Use [#when-to-use]

Use when you need to verify if:

- Any repository needs to be pushed (\`git push\`)
- Any repository needs to be pulled (\`git pull\`)
- All repositories are up-to-date with remote

## Quick Reference [#quick-reference]

| Command                | Purpose                                                              |
| ---------------------- | -------------------------------------------------------------------- |
| \`ls -d */\`             | Discover all repositories                                            |
| \`git rev-list\`         | Get ahead/behind counts                                              |
| Format: \`ahead behind\` | First = local commits not pushed, Second = remote commits not pulled |

## Implementation [#implementation]

### Step 1: Discover Repositories [#step-1-discover-repositories]

\`\`\`bash
ls -d */
\`\`\`

### Step 2: Fetch Remote Updates (Parallel) [#step-2-fetch-remote-updates-parallel]

For each repository, fetch latest remote references first:

\`\`\`bash
cd repo-name && git fetch origin
\`\`\`

This ensures accurate sync status by updating remote branch references.

### Step 3: Check Sync Status (Parallel) [#step-3-check-sync-status-parallel]

For each repository, check ahead/behind counts:

\`\`\`bash
cd repo-name && git rev-list --left-right --count main...origin/main
\`\`\`

Output format: \`ahead behind\` (e.g., \`3 0\` = 3 ahead, 0 behind)

### Step 4: Present Results [#step-4-present-results]

Use a markdown table for clear presentation:

| 仓库  | 状态      | 领先 | 落后 |
| ----- | --------- | ---- | ---- |
| repo1 | ✅ 已同步 | 0    | 0    |
| repo2 | ⚠️ 需推送 | 2    | 0    |
| repo3 | ⚠️ 需拉取 | 0    | 1    |

## Common Mistakes [#common-mistakes]

| Mistake                      | Why It's Wrong                                      | Fix                                     |
| ---------------------------- | --------------------------------------------------- | --------------------------------------- |
| Not fetching before checking | Uses stale remote references, misses remote changes | Always run \`git fetch\` first            |
| Using \`git status -sb\` only  | Doesn't show ahead/behind counts clearly            | Use \`git rev-list --left-right --count\` |
| Checking repos sequentially  | Slow with many repos                                | Run commands in parallel                |
| Not handling missing remotes | Command fails or gives unclear output               | Add \`2>/dev/null \\|\\| echo "No remote"\` |
| Outputting raw numbers       | Hard to parse mentally                              | Format as readable table                |
| Forgetting to cd into repo   | Command runs in wrong directory                     | Each check needs \`cd repo &&\`           |

## Real-World Impact [#real-world-impact]

Before: 7 repos, manual \`git status\` in each, hard to compare

After: Single scan, clear table, immediate action items
`:null}var a=e=>[{content:`Overview`,id:`overview`},{content:`Check whether local branches are ahead of, behind, or in sync with their remote tracking branches across multiple repositories.`},{content:`When to Use`,id:`when-to-use`},{content:`Use when you need to verify if:`},{content:"Any repository needs to be pushed (`git push`)"},{content:"Any repository needs to be pulled (`git pull`)"},{content:`All repositories are up-to-date with remote`},{content:`Quick Reference`,id:`quick-reference`},{content:`| Command    | Purpose                   |
| ---------- | ------------------------- |
| \`ls -d */\` | Discover all repositories |`,table:`table-0`},{content:`| Command        | Purpose                 |
| -------------- | ----------------------- |
| \`git rev-list\` | Get ahead/behind counts |`,table:`table-0`},{content:`| Command                | Purpose                                                              |
| ---------------------- | -------------------------------------------------------------------- |
| Format: \`ahead behind\` | First = local commits not pushed, Second = remote commits not pulled |`,table:`table-0`},{content:`Implementation`,id:`implementation`},{content:`Step 1: Discover Repositories`,id:`step-1-discover-repositories`},{content:`Step 2: Fetch Remote Updates (Parallel)`,id:`step-2-fetch-remote-updates-parallel`},{content:`For each repository, fetch latest remote references first:`},{content:`This ensures accurate sync status by updating remote branch references.`},{content:`Step 3: Check Sync Status (Parallel)`,id:`step-3-check-sync-status-parallel`},{content:`For each repository, check ahead/behind counts:`},{content:"Output format: `ahead behind` (e.g., `3 0` = 3 ahead, 0 behind)"},{content:`Step 4: Present Results`,id:`step-4-present-results`},{content:`Use a markdown table for clear presentation:`},{content:`| 仓库    | 状态    | 领先  | 落后  |
| ----- | ----- | --- | --- |
| repo1 | ✅ 已同步 | 0   | 0   |`,table:`table-1`},{content:`| 仓库    | 状态     | 领先  | 落后  |
| ----- | ------ | --- | --- |
| repo2 | ⚠️ 需推送 | 2   | 0   |`,table:`table-1`},{content:`| 仓库    | 状态     | 领先  | 落后  |
| ----- | ------ | --- | --- |
| repo3 | ⚠️ 需拉取 | 0   | 1   |`,table:`table-1`},{content:`Common Mistakes`,id:`common-mistakes`},{content:`| Mistake                      | Why It's Wrong                                      | Fix                          |
| ---------------------------- | --------------------------------------------------- | ---------------------------- |
| Not fetching before checking | Uses stale remote references, misses remote changes | Always run \`git fetch\` first |`,table:`table-2`},{content:"| Mistake                     | Why It's Wrong                           | Fix                                     |\n| --------------------------- | ---------------------------------------- | --------------------------------------- |\n| Using `git status -sb` only | Doesn't show ahead/behind counts clearly | Use `git rev-list --left-right --count` |",table:`table-2`},{content:`| Mistake                     | Why It's Wrong       | Fix                      |
| --------------------------- | -------------------- | ------------------------ |
| Checking repos sequentially | Slow with many repos | Run commands in parallel |`,table:`table-2`},{content:`| Mistake                      | Why It's Wrong                        | Fix                                     |
| ---------------------------- | ------------------------------------- | --------------------------------------- |
| Not handling missing remotes | Command fails or gives unclear output | Add \`2>/dev/null \\|\\| echo "No remote"\` |`,table:`table-2`},{content:`| Mistake                | Why It's Wrong         | Fix                      |
| ---------------------- | ---------------------- | ------------------------ |
| Outputting raw numbers | Hard to parse mentally | Format as readable table |`,table:`table-2`},{content:`| Mistake                    | Why It's Wrong                  | Fix                           |
| -------------------------- | ------------------------------- | ----------------------------- |
| Forgetting to cd into repo | Command runs in wrong directory | Each check needs \`cd repo &&\` |`,table:`table-2`},{content:`Real-World Impact`,id:`real-world-impact`},{content:"Before: 7 repos, manual `git status` in each, hard to compare"},{content:`After: Single scan, clear table, immediate action items`}],o=e=>[{depth:2,url:`#overview`,title:n.jsx(n.Fragment,{children:`Overview`})},{depth:2,url:`#when-to-use`,title:n.jsx(n.Fragment,{children:`When to Use`})},{depth:2,url:`#quick-reference`,title:n.jsx(n.Fragment,{children:`Quick Reference`})},{depth:2,url:`#implementation`,title:n.jsx(n.Fragment,{children:`Implementation`})},{depth:3,url:`#step-1-discover-repositories`,title:n.jsx(n.Fragment,{children:`Step 1: Discover Repositories`})},{depth:3,url:`#step-2-fetch-remote-updates-parallel`,title:n.jsx(n.Fragment,{children:`Step 2: Fetch Remote Updates (Parallel)`})},{depth:3,url:`#step-3-check-sync-status-parallel`,title:n.jsx(n.Fragment,{children:`Step 3: Check Sync Status (Parallel)`})},{depth:3,url:`#step-4-present-results`,title:n.jsx(n.Fragment,{children:`Step 4: Present Results`})},{depth:2,url:`#common-mistakes`,title:n.jsx(n.Fragment,{children:`Common Mistakes`})},{depth:2,url:`#real-world-impact`,title:n.jsx(n.Fragment,{children:`Real-World Impact`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`overview`,children:`Overview`}),`
`,n.jsx(t.p,{children:`Check whether local branches are ahead of, behind, or in sync with their remote tracking branches across multiple repositories.`}),`
`,n.jsx(t.h2,{id:`when-to-use`,children:`When to Use`}),`
`,n.jsx(t.p,{children:`Use when you need to verify if:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Any repository needs to be pushed (`,n.jsx(t.code,{children:`git push`}),`)`]}),`
`,n.jsxs(t.li,{children:[`Any repository needs to be pulled (`,n.jsx(t.code,{children:`git pull`}),`)`]}),`
`,n.jsx(t.li,{children:`All repositories are up-to-date with remote`}),`
`]}),`
`,n.jsx(t.h2,{id:`quick-reference`,children:`Quick Reference`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:`Command`}),n.jsx(t.th,{children:`Purpose`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`ls -d */`})}),n.jsx(t.td,{children:`Discover all repositories`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`git rev-list`})}),n.jsx(t.td,{children:`Get ahead/behind counts`})]}),n.jsxs(t.tr,{children:[n.jsxs(t.td,{children:[`Format: `,n.jsx(t.code,{children:`ahead behind`})]}),n.jsx(t.td,{children:`First = local commits not pushed, Second = remote commits not pulled`})]})]})]}),`
`,n.jsx(t.h2,{id:`implementation`,children:`Implementation`}),`
`,n.jsx(t.h3,{id:`step-1-discover-repositories`,children:`Step 1: Discover Repositories`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ls </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-d </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*/</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`step-2-fetch-remote-updates-parallel`,children:`Step 2: Fetch Remote Updates (Parallel)`}),`
`,n.jsx(t.p,{children:`For each repository, fetch latest remote references first:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cd </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">repo-name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fetch origin</span></span>`}})})}),`
`,n.jsx(t.p,{children:`This ensures accurate sync status by updating remote branch references.`}),`
`,n.jsx(t.h3,{id:`step-3-check-sync-status-parallel`,children:`Step 3: Check Sync Status (Parallel)`}),`
`,n.jsx(t.p,{children:`For each repository, check ahead/behind counts:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cd </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">repo-name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rev-list --left-right --count main...origin/main</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Output format: `,n.jsx(t.code,{children:`ahead behind`}),` (e.g., `,n.jsx(t.code,{children:`3 0`}),` = 3 ahead, 0 behind)`]}),`
`,n.jsx(t.h3,{id:`step-4-present-results`,children:`Step 4: Present Results`}),`
`,n.jsx(t.p,{children:`Use a markdown table for clear presentation:`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:`仓库`}),n.jsx(t.th,{children:`状态`}),n.jsx(t.th,{children:`领先`}),n.jsx(t.th,{children:`落后`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`repo1`}),n.jsx(t.td,{children:`✅ 已同步`}),n.jsx(t.td,{children:`0`}),n.jsx(t.td,{children:`0`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`repo2`}),n.jsx(t.td,{children:`⚠️ 需推送`}),n.jsx(t.td,{children:`2`}),n.jsx(t.td,{children:`0`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`repo3`}),n.jsx(t.td,{children:`⚠️ 需拉取`}),n.jsx(t.td,{children:`0`}),n.jsx(t.td,{children:`1`})]})]})]}),`
`,n.jsx(t.h2,{id:`common-mistakes`,children:`Common Mistakes`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:`Mistake`}),n.jsx(t.th,{children:`Why It's Wrong`}),n.jsx(t.th,{children:`Fix`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Not fetching before checking`}),n.jsx(t.td,{children:`Uses stale remote references, misses remote changes`}),n.jsxs(t.td,{children:[`Always run `,n.jsx(t.code,{children:`git fetch`}),` first`]})]}),n.jsxs(t.tr,{children:[n.jsxs(t.td,{children:[`Using `,n.jsx(t.code,{children:`git status -sb`}),` only`]}),n.jsx(t.td,{children:`Doesn't show ahead/behind counts clearly`}),n.jsxs(t.td,{children:[`Use `,n.jsx(t.code,{children:`git rev-list --left-right --count`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Checking repos sequentially`}),n.jsx(t.td,{children:`Slow with many repos`}),n.jsx(t.td,{children:`Run commands in parallel`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Not handling missing remotes`}),n.jsx(t.td,{children:`Command fails or gives unclear output`}),n.jsxs(t.td,{children:[`Add `,n.jsx(t.code,{children:`2>/dev/null || echo "No remote"`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Outputting raw numbers`}),n.jsx(t.td,{children:`Hard to parse mentally`}),n.jsx(t.td,{children:`Format as readable table`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Forgetting to cd into repo`}),n.jsx(t.td,{children:`Command runs in wrong directory`}),n.jsxs(t.td,{children:[`Each check needs `,n.jsx(t.code,{children:`cd repo &&`})]})]})]})]}),`
`,n.jsx(t.h2,{id:`real-world-impact`,children:`Real-World Impact`}),`
`,n.jsxs(t.p,{children:[`Before: 7 repos, manual `,n.jsx(t.code,{children:`git status`}),` in each, hard to compare`]}),`
`,n.jsx(t.p,{children:`After: Single scan, clear table, immediate action items`})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};