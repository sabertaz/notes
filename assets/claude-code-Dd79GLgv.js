import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Claude Code`,tags:[`AI`,`Generative AI`,`LLM`,`Agent`,`Claude`]};function i(e){return t()?`## Setup [#setup]

1. Sync config with \`cc-switch\`.

\`\`\`bash
sqlite3 ~/.cc-switch/cc-switch.db "DELETE FROM session_log_sync;"
sqlite3 ~/.cc-switch/cc-switch.db "DELETE FROM settings;"
sqlite3 ~/.cc-switch/cc-switch.db "DELETE FROM skill_repos;"
sqlite3 ~/.cc-switch/cc-switch.db "DELETE FROM skills;"
\`\`\`

2. Set up \`.claude.json\`:

\`\`\`bash
sed -i '0,/{/s/{/{\\n  "hasCompletedOnboarding": true,/' ~/.claude.json
\`\`\`

3. Set up harness:

\`\`\`bash
claude plugin marketplace add jarrodwatts/claude-hud
claude plugin marketplace add sabertaz/skills
claude plugin install ralph-loop
claude plugin install claude-hud
claude plugin install sabertaz
\`\`\`

\`\`\`bash
pnpm dlx skills add mattpocock/skills -s "*" -a claude-code codex opencode -g -y
pnpm dlx skills add multica-ai/andrej-karpathy-skills -s "*" -a claude-code codex opencode -g -y
pnpm dlx skills add vercel-labs/agent-skills -s "*" -a claude-code codex opencode -g -y
pnpm dlx skills add nextlevelbuilder/ui-ux-pro-max-skill -s "*" -a claude-code codex opencode -g -y
pnpm dlx skills add upstash/context7 -s find-docs -a claude-code codex opencode -g -y
pnpm dlx skills add vercel-labs/skills -s find-skills -a claude-code codex opencode -g -y
pnpm dlx skills add lijigang/ljg-skills -s ljg-read -a claude-code codex opencode -g -y
\`\`\`

:::tip[Update]

\`\`\`bash
claude plugin update ralph-loop
claude plugin update claude-hud
claude plugin update sabertaz
pnpm dlx skills update -g
\`\`\`

:::

:::tip[Proxy]

Optionally set up [\`cli-proxy-api\`](#proxy) for API proxying.

:::

## Keyboard Shortcuts [#keyboard-shortcuts]

[Cheat sheet](https://cc.storyfox.cz):

- \`<C-R>\`: search history.
- \`<C-G>\`: open prompt in editor.

## Memory [#memory]

Captures everything Claude does during your coding sessions, compresses it with Claude \`agent-sdk\`,
and [injects relevant context](http://github.com/thedotmack/claude-mem) back into future sessions.

## Session [#session]

Resume from [session](https://stevekinney.com/courses/ai-development/claude-code-session-management):

\`\`\`bash
# Most recent session
claude -c

# Specific session
claude -r
claude -r [session_id]
\`\`\`

## Noninteractive Mode [#noninteractive-mode]

Use Claude Code as a [Unix-style utility](https://code.claude.com/docs/en/common-workflows#use-claude-as-a-unix-style-utility):

\`\`\`bash
claude -p "$REVIEW_PROMPT" > review-result.md 2>&1 || true
\`\`\`

See GitHub [code review action](https://github.com/sabertaz/blog/pull/1572),
[improved version](https://github.com/sabertaz/blog/pull/1573),
and [agent-native version](https://github.com/sabertaz/blog/pull/1574).

:::tip[Composable]

Unix 系统中, 命令行工具通常是独立的、可组合的，
\`claude -p\` 可以接受标准输入, 并且可以与其他工具无缝集成,
从而形成一个强大的工具链.

:::

## Commands [#commands]

\`.claude/commands/api/api-new.md\`:

\`\`\`md
Create a new POST $ARGUMENTS endpoint with:

- Auth middleware.
- Rate limiting middleware.
- Error handling wrapper.
- TypeScript interfaces for request and response.
\`\`\`

\`\`\`bash
/api-new /api/users
\`\`\`

URL to Markdown [command](../prompt/recipes/url2md.md).

## Skills [#skills]

\`\`\`md
<skills_instructions>
When users ask you to perform tasks, check if any of the available skills below can help complete the task more effectively.

How to use skills:
- Invoke skills using this tool with the skill name only (no arguments)
- When you invoke a skill, you will see <command-message>The "{name}" skill is loading</command-message>
- The skill's prompt will expand and provide detailed instructions

IMPORTANT:
- Only use skills listed in <available_skills> below
- Do not invoke a skill that is already running
</skills_instructions>

<available_skills>
<skill>
<name>xlsx</name>
<description>Comprehensive spreadsheet creation, editing, and analysis with support for formulas, formatting, data analysis...</description>
<location>plugin</location>
</skill>
</available_skills>
\`\`\`

\`\`\`mermaid
---
config:
  flowchart:
    subGraphTitleMargin:
      bottom: 30
---
graph TD
  subgraph Application["应用层<br />(Application Layer)"]
    SKILLS["Agent Skills"]
    KNOWLEDGE["领域知识、工作流、最佳实践"]
  end

  subgraph Transport["传输层<br />(Transport Layer)"]
    MCP["MCP"]
    STD["标准化接口、工具调用、资源访问"]
  end

  subgraph Infrastructure["基础设施层<br />(Infrastructure Layer)"]
    DB[("数据库")]
    API[("API")]
    FS[("文件系统")]
    EXT[("外部服务")]
  end

  SKILLS --> KNOWLEDGE --> MCP --> STD
  STD --> DB & API & FS & EXT

  style Transport fill:#fceacf,color:#333
  style Application fill:#e1eff8,color:#333
  style Infrastructure fill:#d9f0e1,color:#333
\`\`\`

**渐进式披露**:

- 核心功能简洁: 500 行以内.
- 高级功能分离.
- [按需加载](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview#how-skills-work):
  metadata -> instructions -> resources and code.
- Persistent storage + on-demand loading + human-editable.

:::tip[工具选择]

- 临时任务 -> prompts
- 标准作业程序 -> skills
- 连接外部系统 -> MCP
- 复杂独立任务 -> subagents

:::

### Name [#name]

Using gerund form [\`verb + -ing\`](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices#naming-conventions):
this clearly describes activity or capability:

- \`processing-pdf\`
- \`analyzing-spreadsheets\`
- \`managing-databases\`
- \`testing-code\`
- \`writing-documentation\`

### Description [#description]

**核心原则**: 既要说明\`做什么\`，也要说明\`什么时候用\`:

\`\`\`yaml
description: Extract text and tables from PDF files, fill forms, merge documents.
  Use when working with PDF files or when the user mentions PDFs,
  forms, or document extraction.
\`\`\`

### Patterns [#patterns]

Common skills [patterns](https://claude.com/blog/complete-guide-to-building-skills-for-claude):

- Sequential workflow orchestration.
- Multi-MCP coordination.
- Iterative refinement: [ralph loop](../prompt/recipes/ralph.md), etc.
- Context-aware tool selection.
- Domain-specific intelligence: finance, marketing, math, etc.

### Effective [#effective]

1. Core quality:
   - [ ] Description is specific and includes key terms
   - [ ] Description includes both what the Skill does and when to use it
   - [ ] SKILL.md body is under 500 lines
   - [ ] Additional details are in separate files (if needed)
   - [ ] No time-sensitive information (or in "old patterns" section)
   - [ ] Consistent terminology throughout
   - [ ] Examples are concrete, not abstract
   - [ ] File references are one level deep
   - [ ] Progressive disclosure used appropriately
   - [ ] Workflows have clear steps
2. Code and scripts:
   - [ ] Scripts solve problems rather than punt to Claude
   - [ ] Error handling is explicit and helpful
   - [ ] No "voodoo constants" (all values justified)
   - [ ] Required packages listed in instructions and verified as available
   - [ ] Scripts have clear documentation
   - [ ] No Windows-style paths (all forward slashes)
   - [ ] Validation/verification steps for critical operations
   - [ ] Feedback loops included for quality-critical tasks
3. Testing:
   - [ ] At least three evaluations created
   - [ ] Tested with Haiku, Sonnet, and Opus
   - [ ] Tested with real usage scenarios
   - [ ] Team feedback incorporated (if applicable)

### Security [#security]

1. Code Review:
   - [ ] 所有脚本已审查
   - [ ] 无硬编码密钥或密码
   - [ ] 无危险的系统命令（rm -rf, eval, exec）
   - [ ] 文件路径经过验证（防止路径遍历）
2. Network Access:
   - [ ] 检查所有外部 URL
   - [ ] 验证 API 端点可信
   - [ ] 处理网络失败情况
3. Data Handling:
   - [ ] 无敏感数据泄露
   - [ ] 日志不包含 PII
   - [ ] 临时文件正确清理
4. Permissions:
   - [ ] 最小权限原则
   - [ ] 不请求不必要的文件访问
   - [ ] 明确说明需要的权限
5. Documentation:
   - [ ] 安全注意事项已文档化
   - [ ] 数据处理流程透明
   - [ ] 用户知情同意

\`\`\`bash
grep -r "requests\\." .
grep -r "os.system" .
grep -r "subprocess" .
grep -r "eval" .
\`\`\`

## Loops [#loops]

[Loops](https://claude.com/blog/getting-started-with-loops)
are agents repeating cycles of work until a stop condition is met:

- \`/goal\`:
  Iterate until verifiable condition or turn cap is reached.
  Deterministic criteria (e.g. tests passed, score threshold) work best,
  generalizes the DIY [Ralph loop](../prompt/recipes/ralph.md).
  \`\`\`bash
  /goal get the homepage Lighthouse score to 90 or above, stop after 5 tries
  \`\`\`
- \`/loop\`:
  Rerun prompt on local interval, stops when your machine is off.
  \`\`\`bash
  /loop 5m check my PR, address review comments, and fix failing CI
  \`\`\`
- \`/schedule\`:
  Move recurring routine to the cloud.
  Combine with \`/goal\`, skills, and auto mode for proactive loops
  (e.g. triage, migrations, dependency upgrades).

## Plugins [#plugins]

Install [plugins](https://github.com/anthropics/claude-plugins-official)
from [marketplace](https://code.claude.com/docs/en/plugin-marketplaces),
it will extend Claude Code through the plugin system with:

- Custom commands.
- Agents.
- Hooks.
- Skills.
- MCP servers.

## SDK [#sdk]

- [Code review agent](../prompt/recipes/review.md).

## Proxy [#proxy]

1. Set up \`cli-proxy-api\`:

\`\`\`bash
yay -S cli-proxy-api-bin
mkdir -p ~/.cli-proxy-api
cp /usr/share/doc/cli-proxy-api-bin/config.example.yaml ~/.cli-proxy-api/config.yaml
\`\`\`

\`\`\`yaml
port: 8317

remote-management:
  secret-key: MGT-123456

api-keys:
  - sk-dummy

usage-statistics-enabled: true
\`\`\`

2. Set up providers with [Web UI](https://help.router-for.me/cn/hands-on/tutorial-6.html).

3. Set up service:

\`\`\`bash
systemctl --user enable --now cli-proxy-api.service
\`\`\`

## Best Practices [#best-practices]

Claude code [best practices](https://www.anthropic.com/engineering/claude-code-best-practices):

- Research mode: \`deeply\`/\`intricacies\`/\`in great details\`/\`go through everything\`.
- Plan mode: 对于复杂的任务, 使用 plan mode 先进行规划, 会比直接执行更高效.
- Extended thinking mode: [\`MAX_THINKING_TOKENS\`](https://decodeclaude.com/ultrathink-deprecated).
- Claude code has [built-in toolkit](https://code.claude.com/docs/en/settings#tools-available-to-claude),
  follow [certain paradigm](https://www.vtrivedy.com/posts/claudecode-tools-reference) to use them.
- Avoid \`/compact\`: dump plan and progress + \`/clear\` the state + restart from dump file.
- Use GitHub [actions](https://github.com/anthropics/claude-code-action):
  code review, issue triage, documentation sync, etc.

## Troubleshooting [#troubleshooting]

### Bug Release [#bug-release]

Remove \`~/.claude/projects/\` for bug release.

### Official Marketplace [#official-marketplace]

\`src/hooks/useOfficialMarketplaceNotification.tsx\` output
\`Failed to install Anthropic marketplace · Will retry on next startup\`,
\`src/utils/plugins/officialMarketplaceStartupCheck.ts\` checks:

- \`officialMarketplaceAutoInstallFailReason\`
- \`officialMarketplaceAutoInstallRetryCount\`
- \`officialMarketplaceAutoInstallNextRetryTime\`

## References [#references]

- Skills [best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices).
- Skills [cookbook](https://github.com/anthropics/claude-cookbooks/tree/main/skills).
- Skills [specification](https://github.com/agentskills/agentskills).
- \`OpenCode\` complete [guide](https://github.com/vbgate/learn-opencode).
`:null}var a=e=>[{content:`Setup`,id:`setup`},{content:"Sync config with `cc-switch`."},{content:"Set up `.claude.json`:"},{content:`Set up harness:`},{content:"Optionally set up `cli-proxy-api` for API proxying."},{content:`Keyboard Shortcuts`,id:`keyboard-shortcuts`},{content:`Cheat sheet:`},{content:"`<C-R>`: search history."},{content:"`<C-G>`: open prompt in editor."},{content:`Memory`,id:`memory`},{content:"Captures everything Claude does during your coding sessions, compresses it with Claude `agent-sdk`,\nand injects relevant context back into future sessions."},{content:`Session`,id:`session`},{content:`Resume from session:`},{content:`Noninteractive Mode`,id:`noninteractive-mode`},{content:`Use Claude Code as a Unix-style utility:`},{content:`See GitHub code review action,
improved version,
and agent-native version.`},{content:`Unix 系统中, 命令行工具通常是独立的、可组合的，
\`claude -p\` 可以接受标准输入, 并且可以与其他工具无缝集成,
从而形成一个强大的工具链.`},{content:`Commands`,id:`commands`},{content:"`.claude/commands/api/api-new.md`:"},{content:`URL to Markdown command.`},{content:`Skills`,id:`skills`},{content:`**渐进式披露**:`},{content:`核心功能简洁: 500 行以内.`},{content:`高级功能分离.`},{content:`按需加载:
metadata -> instructions -> resources and code.`},{content:`Persistent storage + on-demand loading + human-editable.`},{content:`临时任务 -> prompts`},{content:`标准作业程序 -> skills`},{content:`连接外部系统 -> MCP`},{content:`复杂独立任务 -> subagents`},{content:`Name`,id:`name`},{content:"Using gerund form `verb + -ing`:\nthis clearly describes activity or capability:"},{content:"`processing-pdf`"},{content:"`analyzing-spreadsheets`"},{content:"`managing-databases`"},{content:"`testing-code`"},{content:"`writing-documentation`"},{content:`Description`,id:`description`},{content:"**核心原则**: 既要说明`做什么`，也要说明`什么时候用`:"},{content:`Patterns`,id:`patterns`},{content:`Common skills patterns:`},{content:`Sequential workflow orchestration.`},{content:`Multi-MCP coordination.`},{content:`Iterative refinement: ralph loop, etc.`},{content:`Context-aware tool selection.`},{content:`Domain-specific intelligence: finance, marketing, math, etc.`},{content:`Effective`,id:`effective`},{content:`Core quality:`},{content:`Description is specific and includes key terms`},{content:`Description includes both what the Skill does and when to use it`},{content:`SKILL.md body is under 500 lines`},{content:`Additional details are in separate files (if needed)`},{content:`No time-sensitive information (or in "old patterns" section)`},{content:`Consistent terminology throughout`},{content:`Examples are concrete, not abstract`},{content:`File references are one level deep`},{content:`Progressive disclosure used appropriately`},{content:`Workflows have clear steps`},{content:`Code and scripts:`},{content:`Scripts solve problems rather than punt to Claude`},{content:`Error handling is explicit and helpful`},{content:`No "voodoo constants" (all values justified)`},{content:`Required packages listed in instructions and verified as available`},{content:`Scripts have clear documentation`},{content:`No Windows-style paths (all forward slashes)`},{content:`Validation/verification steps for critical operations`},{content:`Feedback loops included for quality-critical tasks`},{content:`Testing:`},{content:`At least three evaluations created`},{content:`Tested with Haiku, Sonnet, and Opus`},{content:`Tested with real usage scenarios`},{content:`Team feedback incorporated (if applicable)`},{content:`Security`,id:`security`},{content:`Code Review:`},{content:`所有脚本已审查`},{content:`无硬编码密钥或密码`},{content:`无危险的系统命令（rm -rf, eval, exec）`},{content:`文件路径经过验证（防止路径遍历）`},{content:`Network Access:`},{content:`检查所有外部 URL`},{content:`验证 API 端点可信`},{content:`处理网络失败情况`},{content:`Data Handling:`},{content:`无敏感数据泄露`},{content:`日志不包含 PII`},{content:`临时文件正确清理`},{content:`Permissions:`},{content:`最小权限原则`},{content:`不请求不必要的文件访问`},{content:`明确说明需要的权限`},{content:`Documentation:`},{content:`安全注意事项已文档化`},{content:`数据处理流程透明`},{content:`用户知情同意`},{content:`Loops`,id:`loops`},{content:`Loops
are agents repeating cycles of work until a stop condition is met:`},{content:`\`/goal\`:
Iterate until verifiable condition or turn cap is reached.
Deterministic criteria (e.g. tests passed, score threshold) work best,
generalizes the DIY Ralph loop.`},{content:"`/loop`:\nRerun prompt on local interval, stops when your machine is off."},{content:"`/schedule`:\nMove recurring routine to the cloud.\nCombine with `/goal`, skills, and auto mode for proactive loops\n(e.g. triage, migrations, dependency upgrades)."},{content:`Plugins`,id:`plugins`},{content:`Install plugins
from marketplace,
it will extend Claude Code through the plugin system with:`},{content:`Custom commands.`},{content:`Agents.`},{content:`Hooks.`},{content:`Skills.`},{content:`MCP servers.`},{content:`SDK`,id:`sdk`},{content:`Code review agent.`},{content:`Proxy`,id:`proxy`},{content:"Set up `cli-proxy-api`:"},{content:`Set up providers with Web UI.`},{content:`Set up service:`},{content:`Best Practices`,id:`best-practices`},{content:`Claude code best practices:`},{content:"Research mode: `deeply`/`intricacies`/`in great details`/`go through everything`."},{content:`Plan mode: 对于复杂的任务, 使用 plan mode 先进行规划, 会比直接执行更高效.`},{content:"Extended thinking mode: `MAX_THINKING_TOKENS`."},{content:`Claude code has built-in toolkit,
follow certain paradigm to use them.`},{content:"Avoid `/compact`: dump plan and progress + `/clear` the state + restart from dump file."},{content:`Use GitHub actions:
code review, issue triage, documentation sync, etc.`},{content:`Troubleshooting`,id:`troubleshooting`},{content:`Bug Release`,id:`bug-release`},{content:"Remove `~/.claude/projects/` for bug release."},{content:`Official Marketplace`,id:`official-marketplace`},{content:"`src/hooks/useOfficialMarketplaceNotification.tsx` output\n`Failed to install Anthropic marketplace · Will retry on next startup`,\n`src/utils/plugins/officialMarketplaceStartupCheck.ts` checks:"},{content:"`officialMarketplaceAutoInstallFailReason`"},{content:"`officialMarketplaceAutoInstallRetryCount`"},{content:"`officialMarketplaceAutoInstallNextRetryTime`"},{content:`References`,id:`references`},{content:`Skills best practices.`},{content:`Skills cookbook.`},{content:`Skills specification.`},{content:"`OpenCode` complete guide."}],o=e=>[{depth:2,url:`#setup`,title:n.jsx(n.Fragment,{children:`Setup`})},{depth:2,url:`#keyboard-shortcuts`,title:n.jsx(n.Fragment,{children:`Keyboard Shortcuts`})},{depth:2,url:`#memory`,title:n.jsx(n.Fragment,{children:`Memory`})},{depth:2,url:`#session`,title:n.jsx(n.Fragment,{children:`Session`})},{depth:2,url:`#noninteractive-mode`,title:n.jsx(n.Fragment,{children:`Noninteractive Mode`})},{depth:2,url:`#commands`,title:n.jsx(n.Fragment,{children:`Commands`})},{depth:2,url:`#skills`,title:n.jsx(n.Fragment,{children:`Skills`})},{depth:3,url:`#name`,title:n.jsx(n.Fragment,{children:`Name`})},{depth:3,url:`#description`,title:n.jsx(n.Fragment,{children:`Description`})},{depth:3,url:`#patterns`,title:n.jsx(n.Fragment,{children:`Patterns`})},{depth:3,url:`#effective`,title:n.jsx(n.Fragment,{children:`Effective`})},{depth:3,url:`#security`,title:n.jsx(n.Fragment,{children:`Security`})},{depth:2,url:`#loops`,title:n.jsx(n.Fragment,{children:`Loops`})},{depth:2,url:`#plugins`,title:n.jsx(n.Fragment,{children:`Plugins`})},{depth:2,url:`#sdk`,title:n.jsx(n.Fragment,{children:`SDK`})},{depth:2,url:`#proxy`,title:n.jsx(n.Fragment,{children:`Proxy`})},{depth:2,url:`#best-practices`,title:n.jsx(n.Fragment,{children:`Best Practices`})},{depth:2,url:`#troubleshooting`,title:n.jsx(n.Fragment,{children:`Troubleshooting`})},{depth:3,url:`#bug-release`,title:n.jsx(n.Fragment,{children:`Bug Release`})},{depth:3,url:`#official-marketplace`,title:n.jsx(n.Fragment,{children:`Official Marketplace`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,input:`input`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a,Mermaid:o}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),o||l(`Mermaid`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`setup`,children:`Setup`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`Sync config with `,n.jsx(t.code,{children:`cc-switch`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sqlite3 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.cc-switch/cc-switch.db </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;DELETE FROM session_log_sync;&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sqlite3 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.cc-switch/cc-switch.db </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;DELETE FROM settings;&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sqlite3 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.cc-switch/cc-switch.db </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;DELETE FROM skill_repos;&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sqlite3 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.cc-switch/cc-switch.db </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;DELETE FROM skills;&quot;</span></span>`}})})}),`
`,n.jsxs(t.ol,{start:`2`,children:[`
`,n.jsxs(t.li,{children:[`Set up `,n.jsx(t.code,{children:`.claude.json`}),`:`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sed </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;0,/{/s/{/{\\n  &quot;hasCompletedOnboarding&quot;: true,/&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.claude.json</span></span>`}})})}),`
`,n.jsxs(t.ol,{start:`3`,children:[`
`,n.jsx(t.li,{children:`Set up harness:`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">claude </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">plugin marketplace add jarrodwatts/claude-hud</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">claude </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">plugin marketplace add sabertaz/skills</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">claude </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">plugin install ralph-loop</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">claude </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">plugin install claude-hud</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">claude </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">plugin install sabertaz</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pnpm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dlx skills add mattpocock/skills -s </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;*&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-a claude-code codex opencode -g -y</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pnpm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dlx skills add multica-ai/andrej-karpathy-skills -s </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;*&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-a claude-code codex opencode -g -y</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pnpm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dlx skills add vercel-labs/agent-skills -s </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;*&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-a claude-code codex opencode -g -y</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pnpm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dlx skills add nextlevelbuilder/ui-ux-pro-max-skill -s </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;*&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-a claude-code codex opencode -g -y</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pnpm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dlx skills add upstash/context7 -s find-docs -a claude-code codex opencode -g -y</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pnpm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dlx skills add vercel-labs/skills -s find-skills -a claude-code codex opencode -g -y</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pnpm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dlx skills add lijigang/ljg-skills -s ljg-read -a claude-code codex opencode -g -y</span></span>`}})})}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Update`}),n.jsx(i,{children:n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">claude </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">plugin update ralph-loop</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">claude </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">plugin update claude-hud</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">claude </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">plugin update sabertaz</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pnpm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dlx skills update -g</span></span>`}})})})})]}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Proxy`}),n.jsx(i,{children:n.jsxs(t.p,{children:[`Optionally set up `,n.jsx(t.a,{href:`#proxy`,children:n.jsx(t.code,{children:`cli-proxy-api`})}),` for API proxying.`]})})]}),`
`,n.jsx(t.h2,{id:`keyboard-shortcuts`,children:`Keyboard Shortcuts`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://cc.storyfox.cz`,children:`Cheat sheet`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-R>`}),`: search history.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-G>`}),`: open prompt in editor.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`memory`,children:`Memory`}),`
`,n.jsxs(t.p,{children:[`Captures everything Claude does during your coding sessions, compresses it with Claude `,n.jsx(t.code,{children:`agent-sdk`}),`,
and `,n.jsx(t.a,{href:`http://github.com/thedotmack/claude-mem`,children:`injects relevant context`}),` back into future sessions.`]}),`
`,n.jsx(t.h2,{id:`session`,children:`Session`}),`
`,n.jsxs(t.p,{children:[`Resume from `,n.jsx(t.a,{href:`https://stevekinney.com/courses/ai-development/claude-code-session-management`,children:`session`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Most recent session</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">claude </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Specific session</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">claude </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-r</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">claude </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-r </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">session_id</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`noninteractive-mode`,children:`Noninteractive Mode`}),`
`,n.jsxs(t.p,{children:[`Use Claude Code as a `,n.jsx(t.a,{href:`https://code.claude.com/docs/en/common-workflows#use-claude-as-a-unix-style-utility`,children:`Unix-style utility`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">claude </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REVIEW_PROMPT</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">review-result.md </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&amp;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">true</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`See GitHub `,n.jsx(t.a,{href:`https://github.com/sabertaz/blog/pull/1572`,children:`code review action`}),`,
`,n.jsx(t.a,{href:`https://github.com/sabertaz/blog/pull/1573`,children:`improved version`}),`,
and `,n.jsx(t.a,{href:`https://github.com/sabertaz/blog/pull/1574`,children:`agent-native version`}),`.`]}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Composable`}),n.jsx(i,{children:n.jsxs(t.p,{children:[`Unix 系统中, 命令行工具通常是独立的、可组合的，
`,n.jsx(t.code,{children:`claude -p`}),` 可以接受标准输入, 并且可以与其他工具无缝集成,
从而形成一个强大的工具链.`]})})]}),`
`,n.jsx(t.h2,{id:`commands`,children:`Commands`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`.claude/commands/api/api-new.md`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Create a new POST $ARGUMENTS endpoint with:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Auth middleware.</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Rate limiting middleware.</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Error handling wrapper.</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">TypeScript interfaces for request and response.</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">/api-new </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/api/users</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`URL to Markdown `,n.jsx(t.a,{href:`/ai/prompt/recipes/url2md`,children:`command`}),`.`]}),`
`,n.jsx(t.h2,{id:`skills`,children:`Skills`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">skills_instructions</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">When users ask you to perform tasks, check if any of the available skills below can help complete the task more effectively.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">How to use skills:</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Invoke skills using this tool with the skill name only (no arguments)</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">When you invoke a skill, you will see </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">command-message</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">The &quot;{name}&quot; skill is loading</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">command-message</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">The skill&#x27;s prompt will expand and provide detailed instructions</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">IMPORTANT:</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Only use skills listed in </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">available_skills</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> below</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Do not invoke a skill that is already running</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">skills_instructions</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">available_skills</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">skill</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xlsx</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">description</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Comprehensive spreadsheet creation, editing, and analysis with support for formulas, formatting, data analysis...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">description</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">location</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">plugin</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">location</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">skill</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">available_skills</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(o,{chart:`---
config:
  flowchart:
    subGraphTitleMargin:
      bottom: 30
---
graph TD
  subgraph Application["应用层<br />(Application Layer)"]
    SKILLS["Agent Skills"]
    KNOWLEDGE["领域知识、工作流、最佳实践"]
  end

  subgraph Transport["传输层<br />(Transport Layer)"]
    MCP["MCP"]
    STD["标准化接口、工具调用、资源访问"]
  end

  subgraph Infrastructure["基础设施层<br />(Infrastructure Layer)"]
    DB[("数据库")]
    API[("API")]
    FS[("文件系统")]
    EXT[("外部服务")]
  end

  SKILLS --> KNOWLEDGE --> MCP --> STD
  STD --> DB & API & FS & EXT

  style Transport fill:#fceacf,color:#333
  style Application fill:#e1eff8,color:#333
  style Infrastructure fill:#d9f0e1,color:#333`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.strong,{children:`渐进式披露`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`核心功能简洁: 500 行以内.`}),`
`,n.jsx(t.li,{children:`高级功能分离.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview#how-skills-work`,children:`按需加载`}),`:
metadata -> instructions -> resources and code.`]}),`
`,n.jsx(t.li,{children:`Persistent storage + on-demand loading + human-editable.`}),`
`]}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`工具选择`}),n.jsx(i,{children:n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`临时任务 -> prompts`}),`
`,n.jsx(t.li,{children:`标准作业程序 -> skills`}),`
`,n.jsx(t.li,{children:`连接外部系统 -> MCP`}),`
`,n.jsx(t.li,{children:`复杂独立任务 -> subagents`}),`
`]})})]}),`
`,n.jsx(t.h3,{id:`name`,children:`Name`}),`
`,n.jsxs(t.p,{children:[`Using gerund form `,n.jsx(t.a,{href:`https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices#naming-conventions`,children:n.jsx(t.code,{children:`verb + -ing`})}),`:
this clearly describes activity or capability:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`processing-pdf`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`analyzing-spreadsheets`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`managing-databases`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`testing-code`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`writing-documentation`})}),`
`]}),`
`,n.jsx(t.h3,{id:`description`,children:`Description`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.strong,{children:`核心原则`}),`: 既要说明`,n.jsx(t.code,{children:`做什么`}),`，也要说明`,n.jsx(t.code,{children:`什么时候用`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">description</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Extract text and tables from PDF files, fill forms, merge documents.</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  Use when working with PDF files or when the user mentions PDFs,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  forms, or document extraction.</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`patterns`,children:`Patterns`}),`
`,n.jsxs(t.p,{children:[`Common skills `,n.jsx(t.a,{href:`https://claude.com/blog/complete-guide-to-building-skills-for-claude`,children:`patterns`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Sequential workflow orchestration.`}),`
`,n.jsx(t.li,{children:`Multi-MCP coordination.`}),`
`,n.jsxs(t.li,{children:[`Iterative refinement: `,n.jsx(t.a,{href:`/ai/prompt/recipes/ralph`,children:`ralph loop`}),`, etc.`]}),`
`,n.jsx(t.li,{children:`Context-aware tool selection.`}),`
`,n.jsx(t.li,{children:`Domain-specific intelligence: finance, marketing, math, etc.`}),`
`]}),`
`,n.jsx(t.h3,{id:`effective`,children:`Effective`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`Core quality:`,`
`,n.jsxs(t.ul,{className:`contains-task-list`,children:[`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Description is specific and includes key terms`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Description includes both what the Skill does and when to use it`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`SKILL.md body is under 500 lines`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Additional details are in separate files (if needed)`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`No time-sensitive information (or in "old patterns" section)`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Consistent terminology throughout`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Examples are concrete, not abstract`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`File references are one level deep`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Progressive disclosure used appropriately`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Workflows have clear steps`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Code and scripts:`,`
`,n.jsxs(t.ul,{className:`contains-task-list`,children:[`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Scripts solve problems rather than punt to Claude`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Error handling is explicit and helpful`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`No "voodoo constants" (all values justified)`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Required packages listed in instructions and verified as available`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Scripts have clear documentation`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`No Windows-style paths (all forward slashes)`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Validation/verification steps for critical operations`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Feedback loops included for quality-critical tasks`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Testing:`,`
`,n.jsxs(t.ul,{className:`contains-task-list`,children:[`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`At least three evaluations created`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Tested with Haiku, Sonnet, and Opus`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Tested with real usage scenarios`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Team feedback incorporated (if applicable)`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`security`,children:`Security`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`Code Review:`,`
`,n.jsxs(t.ul,{className:`contains-task-list`,children:[`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`所有脚本已审查`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`无硬编码密钥或密码`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`无危险的系统命令（rm -rf, eval, exec）`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`文件路径经过验证（防止路径遍历）`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Network Access:`,`
`,n.jsxs(t.ul,{className:`contains-task-list`,children:[`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`检查所有外部 URL`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`验证 API 端点可信`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`处理网络失败情况`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Data Handling:`,`
`,n.jsxs(t.ul,{className:`contains-task-list`,children:[`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`无敏感数据泄露`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`日志不包含 PII`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`临时文件正确清理`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Permissions:`,`
`,n.jsxs(t.ul,{className:`contains-task-list`,children:[`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`最小权限原则`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`不请求不必要的文件访问`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`明确说明需要的权限`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Documentation:`,`
`,n.jsxs(t.ul,{className:`contains-task-list`,children:[`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`安全注意事项已文档化`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`数据处理流程透明`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`用户知情同意`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-r </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;requests\\.&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-r </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;os.system&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-r </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;subprocess&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-r </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;eval&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`loops`,children:`Loops`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://claude.com/blog/getting-started-with-loops`,children:`Loops`}),`
are agents repeating cycles of work until a stop condition is met:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/goal`}),`:
Iterate until verifiable condition or turn cap is reached.
Deterministic criteria (e.g. tests passed, score threshold) work best,
generalizes the DIY `,n.jsx(t.a,{href:`/ai/prompt/recipes/ralph`,children:`Ralph loop`}),`.`,`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">/goal </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get the homepage Lighthouse score to </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">90 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">or above</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stop after </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tries</span></span>`}})})}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/loop`}),`:
Rerun prompt on local interval, stops when your machine is off.`,`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">/loop </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5m </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">check my PR</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">address review comments</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">and fix failing CI</span></span>`}})})}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/schedule`}),`:
Move recurring routine to the cloud.
Combine with `,n.jsx(t.code,{children:`/goal`}),`, skills, and auto mode for proactive loops
(e.g. triage, migrations, dependency upgrades).`]}),`
`]}),`
`,n.jsx(t.h2,{id:`plugins`,children:`Plugins`}),`
`,n.jsxs(t.p,{children:[`Install `,n.jsx(t.a,{href:`https://github.com/anthropics/claude-plugins-official`,children:`plugins`}),`
from `,n.jsx(t.a,{href:`https://code.claude.com/docs/en/plugin-marketplaces`,children:`marketplace`}),`,
it will extend Claude Code through the plugin system with:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Custom commands.`}),`
`,n.jsx(t.li,{children:`Agents.`}),`
`,n.jsx(t.li,{children:`Hooks.`}),`
`,n.jsx(t.li,{children:`Skills.`}),`
`,n.jsx(t.li,{children:`MCP servers.`}),`
`]}),`
`,n.jsx(t.h2,{id:`sdk`,children:`SDK`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/ai/prompt/recipes/review`,children:`Code review agent`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`proxy`,children:`Proxy`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`Set up `,n.jsx(t.code,{children:`cli-proxy-api`}),`:`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yay </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-S cli-proxy-api-bin</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mkdir </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p ~/.cli-proxy-api</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cp </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/usr/share/doc/cli-proxy-api-bin/config.example.yaml ~/.cli-proxy-api/config.yaml</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">port</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8317</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">remote-management</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  secret-key</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">MGT-123456</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">api-keys</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  - </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">sk-dummy</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">usage-statistics-enabled</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>`}})})}),`
`,n.jsxs(t.ol,{start:`2`,children:[`
`,n.jsxs(t.li,{children:[`
`,n.jsxs(t.p,{children:[`Set up providers with `,n.jsx(t.a,{href:`https://help.router-for.me/cn/hands-on/tutorial-6.html`,children:`Web UI`}),`.`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`Set up service:`}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--user enable --now cli-proxy-api.service</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`best-practices`,children:`Best Practices`}),`
`,n.jsxs(t.p,{children:[`Claude code `,n.jsx(t.a,{href:`https://www.anthropic.com/engineering/claude-code-best-practices`,children:`best practices`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Research mode: `,n.jsx(t.code,{children:`deeply`}),`/`,n.jsx(t.code,{children:`intricacies`}),`/`,n.jsx(t.code,{children:`in great details`}),`/`,n.jsx(t.code,{children:`go through everything`}),`.`]}),`
`,n.jsx(t.li,{children:`Plan mode: 对于复杂的任务, 使用 plan mode 先进行规划, 会比直接执行更高效.`}),`
`,n.jsxs(t.li,{children:[`Extended thinking mode: `,n.jsx(t.a,{href:`https://decodeclaude.com/ultrathink-deprecated`,children:n.jsx(t.code,{children:`MAX_THINKING_TOKENS`})}),`.`]}),`
`,n.jsxs(t.li,{children:[`Claude code has `,n.jsx(t.a,{href:`https://code.claude.com/docs/en/settings#tools-available-to-claude`,children:`built-in toolkit`}),`,
follow `,n.jsx(t.a,{href:`https://www.vtrivedy.com/posts/claudecode-tools-reference`,children:`certain paradigm`}),` to use them.`]}),`
`,n.jsxs(t.li,{children:[`Avoid `,n.jsx(t.code,{children:`/compact`}),`: dump plan and progress + `,n.jsx(t.code,{children:`/clear`}),` the state + restart from dump file.`]}),`
`,n.jsxs(t.li,{children:[`Use GitHub `,n.jsx(t.a,{href:`https://github.com/anthropics/claude-code-action`,children:`actions`}),`:
code review, issue triage, documentation sync, etc.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`troubleshooting`,children:`Troubleshooting`}),`
`,n.jsx(t.h3,{id:`bug-release`,children:`Bug Release`}),`
`,n.jsxs(t.p,{children:[`Remove `,n.jsx(t.code,{children:`~/.claude/projects/`}),` for bug release.`]}),`
`,n.jsx(t.h3,{id:`official-marketplace`,children:`Official Marketplace`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`src/hooks/useOfficialMarketplaceNotification.tsx`}),` output
`,n.jsx(t.code,{children:`Failed to install Anthropic marketplace · Will retry on next startup`}),`,
`,n.jsx(t.code,{children:`src/utils/plugins/officialMarketplaceStartupCheck.ts`}),` checks:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`officialMarketplaceAutoInstallFailReason`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`officialMarketplaceAutoInstallRetryCount`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`officialMarketplaceAutoInstallNextRetryTime`})}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Skills `,n.jsx(t.a,{href:`https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices`,children:`best practices`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Skills `,n.jsx(t.a,{href:`https://github.com/anthropics/claude-cookbooks/tree/main/skills`,children:`cookbook`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Skills `,n.jsx(t.a,{href:`https://github.com/agentskills/agentskills`,children:`specification`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`OpenCode`}),` complete `,n.jsx(t.a,{href:`https://github.com/vbgate/learn-opencode`,children:`guide`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798873271e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};