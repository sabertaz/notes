import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/codex-agent-loop-DeqMnall.svg`,i={title:`Instructions`,tags:[`AI`,`Generative AI`,`LLM`,`Agent`,`Prompt`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`- Use existing documents:
  使用现有的操作程序、支持脚本或政策文档来创建 LLM 友好的 routines.
- Prompt agents to break down tasks:
  提供更小、更清晰的步骤有助于最大限度地减少歧义, 并帮助模型更好地遵循指令.
- Define clear actions:
  确保 routine 中的每一步都对应一个特定的行动或输出.
- Capture edge cases:
  实际交互通常会产生决策点, 一个健壮的 routine 会预测常见的变化,
  并包含关于如何通过条件步骤或分支来处理它们的指令, e.g. 在缺少所需信息时提供替代步骤.

\`\`\`md
您是 LLM 智能体指令编写专家.
请将以下帮助中心文档转换为一组清晰的指令, 以编号列表形式编写.
该文档将成为 LLM 遵循的政策. 确保没有歧义, 并且指令是以智能体的指示形式编写的.
要转换的帮助中心文档如下 {{help_center_doc}}
\`\`\`

How to write a great \`AGENTS.md\` [lessons from over 2500 repositories](https://github.blog/ai-and-ml/github-copilot/how-to-write-a-great-agents-md-lessons-from-over-2500-repositories):

1. States a clear **role**:
   Defines who the agent is (expert technical writer),
   what skills it has (Markdown, TypeScript),
   and what it does (read code, write docs).
2. Executable **commands**: Gives AI tools it can run. Commands come first.
3. **Project** knowledge: Specifies tech stack with versions (React 18, TypeScript, Vite, Tailwind CSS) and exact file locations.
4. Real **examples**: Shows what good output looks like with actual code. No abstract descriptions.
5. Three-tier **boundaries**: Set clear rules using always do, ask first, never do. Prevents destructive mistakes.

:::tip

Role -> Tool -> Context -> Example -> Boundary

:::

## Vibe Coding [#vibe-coding]

1. Spec the work:
   - 目标: picking next highest-leverage goal
   - 分解: breaking the work into small and verifiable slice (pull request)
   - 标准: writing acceptance criteria, e.g. inputs, outputs, edge cases, UX constraints
   - 风险: calling out risks up front, e.g. performance hot-spots, security boundaries, migration concerns
2. Give agents context:
   - 仓库: Repository conventions
   - 组件: Component system, design tokens and patterns
   - 约束: Defining constraints: what not to touch, what must stay backward compatible
3. Direct agents \`what\`, not \`how\`:
   - 工具: Assigning right tools
   - 文件: Pointing relevant files and components
   - 约束: Stating explicit guardrails, e.g. \`don't change API shape\`, \`keep this behavior\`, \`no new deps\`
4. Verification and code review:
   - 正确性 (correctness): edge cases, race conditions, error handling
   - 性能 (performance): \`N+1\` queries, unnecessary re-renders, over-fetching
   - 安全性 (security): auth boundaries, injection, secrets, SSRF
   - 测试 (tests): coverage for changed behaviors
5. Integrate and ship:
   - Break big work into tasks agents can complete reliably
   - Merge conflicts
   - Verify CI
   - Stage roll-outs
   - Monitor regressions

:::tip

Spec → Onboard → Direct → Verify → Integrate

:::

## System [#system]

OpenAI [Codex](https://openai.com/index/introducing-codex)
system [prompts](../prompt/recipes/codex.md):

- Instructions.
- Git instructions.
- \`AGENTS.md\` spec.
- Citations instructions.

[![Codex Agent Loop](<`,r.src??r,`>)](https://openai.com/index/unrolling-the-codex-agent-loop)

## Coding [#coding]

### \`AGENTS.md\` [#agentsmd]

[Writing](https://github.com/agentsmd/agents.md)
good [\`AGENTS.md\`](https://github.com/agentsmd/agents.md):

- \`AGENTS.md\` should define your project's **WHY**, **WHAT**, and **HOW**.
- **Less is more**.
  Include as few instructions as reasonably possible in the file.
- Keep the contents of your \`AGENTS.md\` **concise and universally applicable**.
- Use **Progressive Disclosure**.
  Don't tell Agent all the information to know, tell Agent when to needs, how to find and use it.
- Agent is not a linter.
  Use linters and code formatters,
  and use other features like [Hooks](https://code.claude.com/docs/en/hooks) and [Slash Commands](https://code.claude.com/docs/en/slash-commands).
- \`AGENTS.md\` is the highest leverage point of the harness, so avoid autogenerating it.
  You should carefully craft its contents for best results.

### Minimalism [#minimalism]

[Ponytail](https://github.com/DietrichGebert/ponytail)
makes agent think like the laziest senior dev:
write only what the task needs.
Before writing code,
descend the **minimalism ladder** and stop at the first rung that holds:

1. 这段代码需要存在吗? → 否: 跳过 (\`YAGNI\`)
2. 代码库里已经有了? → 复用, 不要重写
3. 标准库能做? → 用标准库
4. 平台原生功能? → 用原生 (\`<input type="date">\` 胜过装一个 \`flatpickr\` 组件)
5. 已安装的依赖能做? → 用它
6. 一行能搞定? → 一行
7. 都不行: 才写\`能工作的最小实现\`

对**解决方案**偷懒, 对**读代码**从不偷懒:
先读懂改动涉及的代码和真实流程, 再选择阶梯档位.
验证、错误处理、安全和可访问性**永远不在砍掉的范围**.
"少写代码"绝不削减信任边界校验和数据丢失处理.

## Design [#design]

[\`DESIGN.md\`](https://github.com/VoltAgent/awesome-design-md)
is a plain-text design system that design agents read to generate consistent UI:
Markdown needs no parsing, so no Figma exports or JSON schemas.

| File        | Who reads it  | What it defines                      |
| ----------- | ------------- | ------------------------------------ |
| \`AGENTS.md\` | Coding agents | How to build the project             |
| \`DESIGN.md\` | Design agents | How the project should look and feel |

## Shared Language [#shared-language]

[Ubiquitous language](https://github.com/mattpocock/skills)
from Domain-Driven Design, adapted for coding agents:

- Create a \`CONTEXT.md\` that maps project jargon to concise domain terms.
- Agents decode jargon from the shared language instead of guessing,
  producing shorter, more accurate output and spending fewer tokens.
- Variables, functions, and files are named consistently using the shared vocabulary,
  making the codebase easier to navigate for both humans and agents.

\`\`\`text
BEFORE: "There's a problem when a lesson inside a section
         of a course is made 'real' (i.e. given a spot in the file system)"
AFTER:  "There's a problem with the materialization cascade"
\`\`\`

:::tip

Grilling sessions (\`/grill-me\`, \`/grill-with-docs\`) close the communication gap before coding starts:
the agent relentlessly interviews you until every branch of the decision tree is resolved.

:::

## Pull Request [#pull-request]

GitHub [copilot](https://github.blog/ai-and-ml/github-copilot/how-to-use-github-copilot-spaces-to-debug-issues-faster)
to debug issues faster:

\`\`\`md
You are an experienced engineer working on this codebase.
Always ground your answers in the linked docs and sources in this space.
Before writing code, produce a 3–5 step plan that includes:

- The goal
- The approach
- The execution steps

Cite the exact files that justify your recommendations.
After I approve a plan, use the Copilot coding agent to propose a PR.
\`\`\`

## Testing [#testing]

\`\`\`md
Create a test agent for this repository. It should:

- Have the persona of a QA software engineer.
- Write tests for this codebase
- Run tests and analyzes results
- Write to “/tests/” directory only
- Never modify source code or remove failing tests
- Include specific examples of good test structure
\`\`\`

## Research [#research]

AI agents powered by tricky LLMs prompting:

- Deep research agent from [claude agents cookbook](https://github.com/anthropics/claude-cookbooks/tree/main/patterns/agents).
- [DeepCode](https://github.com/HKUDS/DeepCode):
  Agentic coding.
- Generative [agent](https://github.com/joonspk-research/generative_agents).
- Minecraft [agent](https://github.com/MineDojo/Voyager).

## References [#references]

- Claude [system prompts](https://platform.claude.com/docs/en/release-notes/system-prompts).
  Claude code [system prompts](https://github.com/Piebald-AI/claude-code-system-prompts).
- Agent [system prompts](https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools).
`]}):null}var o=e=>[{content:`Use existing documents:
使用现有的操作程序、支持脚本或政策文档来创建 LLM 友好的 routines.`},{content:`Prompt agents to break down tasks:
提供更小、更清晰的步骤有助于最大限度地减少歧义, 并帮助模型更好地遵循指令.`},{content:`Define clear actions:
确保 routine 中的每一步都对应一个特定的行动或输出.`},{content:`Capture edge cases:
实际交互通常会产生决策点, 一个健壮的 routine 会预测常见的变化,
并包含关于如何通过条件步骤或分支来处理它们的指令, e.g. 在缺少所需信息时提供替代步骤.`},{content:"How to write a great `AGENTS.md` lessons from over 2500 repositories:"},{content:`States a clear **role**:
Defines who the agent is (expert technical writer),
what skills it has (Markdown, TypeScript),
and what it does (read code, write docs).`},{content:`Executable **commands**: Gives AI tools it can run. Commands come first.`},{content:`**Project** knowledge: Specifies tech stack with versions (React 18, TypeScript, Vite, Tailwind CSS) and exact file locations.`},{content:`Real **examples**: Shows what good output looks like with actual code. No abstract descriptions.`},{content:`Three-tier **boundaries**: Set clear rules using always do, ask first, never do. Prevents destructive mistakes.`},{content:`Role -> Tool -> Context -> Example -> Boundary`},{content:`Vibe Coding`,id:`vibe-coding`},{content:`Spec the work:`},{content:`目标: picking next highest-leverage goal`},{content:`分解: breaking the work into small and verifiable slice (pull request)`},{content:`标准: writing acceptance criteria, e.g. inputs, outputs, edge cases, UX constraints`},{content:`风险: calling out risks up front, e.g. performance hot-spots, security boundaries, migration concerns`},{content:`Give agents context:`},{content:`仓库: Repository conventions`},{content:`组件: Component system, design tokens and patterns`},{content:`约束: Defining constraints: what not to touch, what must stay backward compatible`},{content:"Direct agents `what`, not `how`:"},{content:`工具: Assigning right tools`},{content:`文件: Pointing relevant files and components`},{content:"约束: Stating explicit guardrails, e.g. `don't change API shape`, `keep this behavior`, `no new deps`"},{content:`Verification and code review:`},{content:`正确性 (correctness): edge cases, race conditions, error handling`},{content:"性能 (performance): `N+1` queries, unnecessary re-renders, over-fetching"},{content:`安全性 (security): auth boundaries, injection, secrets, SSRF`},{content:`测试 (tests): coverage for changed behaviors`},{content:`Integrate and ship:`},{content:`Break big work into tasks agents can complete reliably`},{content:`Merge conflicts`},{content:`Verify CI`},{content:`Stage roll-outs`},{content:`Monitor regressions`},{content:`Spec → Onboard → Direct → Verify → Integrate`},{content:`System`,id:`system`},{content:`OpenAI Codex
system prompts:`},{content:`Instructions.`},{content:`Git instructions.`},{content:"`AGENTS.md` spec."},{content:`Citations instructions.`},{content:`Coding`,id:`coding`},{content:"`AGENTS.md`",id:`agentsmd`},{content:"Writing\ngood `AGENTS.md`:"},{content:"`AGENTS.md` should define your project's **WHY**, **WHAT**, and **HOW**."},{content:`**Less is more**.
Include as few instructions as reasonably possible in the file.`},{content:"Keep the contents of your `AGENTS.md` **concise and universally applicable**."},{content:`Use **Progressive Disclosure**.
Don't tell Agent all the information to know, tell Agent when to needs, how to find and use it.`},{content:`Agent is not a linter.
Use linters and code formatters,
and use other features like Hooks and Slash Commands.`},{content:"`AGENTS.md` is the highest leverage point of the harness, so avoid autogenerating it.\nYou should carefully craft its contents for best results."},{content:`Minimalism`,id:`minimalism`},{content:`Ponytail
makes agent think like the laziest senior dev:
write only what the task needs.
Before writing code,
descend the **minimalism ladder** and stop at the first rung that holds:`},{content:"这段代码需要存在吗? → 否: 跳过 (`YAGNI`)"},{content:`代码库里已经有了? → 复用, 不要重写`},{content:`标准库能做? → 用标准库`},{content:'平台原生功能? → 用原生 (`<input type="date">` 胜过装一个 `flatpickr` 组件)'},{content:`已安装的依赖能做? → 用它`},{content:`一行能搞定? → 一行`},{content:"都不行: 才写`能工作的最小实现`"},{content:`对**解决方案**偷懒, 对**读代码**从不偷懒:
先读懂改动涉及的代码和真实流程, 再选择阶梯档位.
验证、错误处理、安全和可访问性**永远不在砍掉的范围**.
"少写代码"绝不削减信任边界校验和数据丢失处理.`},{content:`Design`,id:`design`},{content:`\`DESIGN.md\`
is a plain-text design system that design agents read to generate consistent UI:
Markdown needs no parsing, so no Figma exports or JSON schemas.`},{content:`| File        | Who reads it  | What it defines          |
| ----------- | ------------- | ------------------------ |
| \`AGENTS.md\` | Coding agents | How to build the project |`,table:`table-0`},{content:`| File        | Who reads it  | What it defines                      |
| ----------- | ------------- | ------------------------------------ |
| \`DESIGN.md\` | Design agents | How the project should look and feel |`,table:`table-0`},{content:`Shared Language`,id:`shared-language`},{content:`Ubiquitous language
from Domain-Driven Design, adapted for coding agents:`},{content:"Create a `CONTEXT.md` that maps project jargon to concise domain terms."},{content:`Agents decode jargon from the shared language instead of guessing,
producing shorter, more accurate output and spending fewer tokens.`},{content:`Variables, functions, and files are named consistently using the shared vocabulary,
making the codebase easier to navigate for both humans and agents.`},{content:"Grilling sessions (`/grill-me`, `/grill-with-docs`) close the communication gap before coding starts:\nthe agent relentlessly interviews you until every branch of the decision tree is resolved."},{content:`Pull Request`,id:`pull-request`},{content:`GitHub copilot
to debug issues faster:`},{content:`Testing`,id:`testing`},{content:`Research`,id:`research`},{content:`AI agents powered by tricky LLMs prompting:`},{content:`Deep research agent from claude agents cookbook.`},{content:`DeepCode:
Agentic coding.`},{content:`Generative agent.`},{content:`Minecraft agent.`},{content:`References`,id:`references`},{content:`Claude system prompts.
Claude code system prompts.`},{content:`Agent system prompts.`}],s=e=>[{depth:2,url:`#vibe-coding`,title:n.jsx(n.Fragment,{children:`Vibe Coding`})},{depth:2,url:`#system`,title:n.jsx(n.Fragment,{children:`System`})},{depth:2,url:`#coding`,title:n.jsx(n.Fragment,{children:`Coding`})},{depth:3,url:`#agentsmd`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`AGENTS.md`})})},{depth:3,url:`#minimalism`,title:n.jsx(n.Fragment,{children:`Minimalism`})},{depth:2,url:`#design`,title:n.jsx(n.Fragment,{children:`Design`})},{depth:2,url:`#shared-language`,title:n.jsx(n.Fragment,{children:`Shared Language`})},{depth:2,url:`#pull-request`,title:n.jsx(n.Fragment,{children:`Pull Request`})},{depth:2,url:`#testing`,title:n.jsx(n.Fragment,{children:`Testing`})},{depth:2,url:`#research`,title:n.jsx(n.Fragment,{children:`Research`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function c(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{CalloutContainer:i,CalloutDescription:a}=t;return i||u(`CalloutContainer`,!0),a||u(`CalloutDescription`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Use existing documents:
使用现有的操作程序、支持脚本或政策文档来创建 LLM 友好的 routines.`}),`
`,n.jsx(t.li,{children:`Prompt agents to break down tasks:
提供更小、更清晰的步骤有助于最大限度地减少歧义, 并帮助模型更好地遵循指令.`}),`
`,n.jsx(t.li,{children:`Define clear actions:
确保 routine 中的每一步都对应一个特定的行动或输出.`}),`
`,n.jsx(t.li,{children:`Capture edge cases:
实际交互通常会产生决策点, 一个健壮的 routine 会预测常见的变化,
并包含关于如何通过条件步骤或分支来处理它们的指令, e.g. 在缺少所需信息时提供替代步骤.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">您是 LLM 智能体指令编写专家.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">请将以下帮助中心文档转换为一组清晰的指令, 以编号列表形式编写.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">该文档将成为 LLM 遵循的政策. 确保没有歧义, 并且指令是以智能体的指示形式编写的.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">要转换的帮助中心文档如下 {{help_center_doc}}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`How to write a great `,n.jsx(t.code,{children:`AGENTS.md`}),` `,n.jsx(t.a,{href:`https://github.blog/ai-and-ml/github-copilot/how-to-write-a-great-agents-md-lessons-from-over-2500-repositories`,children:`lessons from over 2500 repositories`}),`:`]}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`States a clear `,n.jsx(t.strong,{children:`role`}),`:
Defines who the agent is (expert technical writer),
what skills it has (Markdown, TypeScript),
and what it does (read code, write docs).`]}),`
`,n.jsxs(t.li,{children:[`Executable `,n.jsx(t.strong,{children:`commands`}),`: Gives AI tools it can run. Commands come first.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Project`}),` knowledge: Specifies tech stack with versions (React 18, TypeScript, Vite, Tailwind CSS) and exact file locations.`]}),`
`,n.jsxs(t.li,{children:[`Real `,n.jsx(t.strong,{children:`examples`}),`: Shows what good output looks like with actual code. No abstract descriptions.`]}),`
`,n.jsxs(t.li,{children:[`Three-tier `,n.jsx(t.strong,{children:`boundaries`}),`: Set clear rules using always do, ask first, never do. Prevents destructive mistakes.`]}),`
`]}),`
`,n.jsx(i,{type:`info`,children:n.jsx(a,{children:n.jsx(t.p,{children:`Role -> Tool -> Context -> Example -> Boundary`})})}),`
`,n.jsx(t.h2,{id:`vibe-coding`,children:`Vibe Coding`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`Spec the work:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`目标: picking next highest-leverage goal`}),`
`,n.jsx(t.li,{children:`分解: breaking the work into small and verifiable slice (pull request)`}),`
`,n.jsx(t.li,{children:`标准: writing acceptance criteria, e.g. inputs, outputs, edge cases, UX constraints`}),`
`,n.jsx(t.li,{children:`风险: calling out risks up front, e.g. performance hot-spots, security boundaries, migration concerns`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Give agents context:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`仓库: Repository conventions`}),`
`,n.jsx(t.li,{children:`组件: Component system, design tokens and patterns`}),`
`,n.jsx(t.li,{children:`约束: Defining constraints: what not to touch, what must stay backward compatible`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Direct agents `,n.jsx(t.code,{children:`what`}),`, not `,n.jsx(t.code,{children:`how`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`工具: Assigning right tools`}),`
`,n.jsx(t.li,{children:`文件: Pointing relevant files and components`}),`
`,n.jsxs(t.li,{children:[`约束: Stating explicit guardrails, e.g. `,n.jsx(t.code,{children:`don't change API shape`}),`, `,n.jsx(t.code,{children:`keep this behavior`}),`, `,n.jsx(t.code,{children:`no new deps`})]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Verification and code review:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`正确性 (correctness): edge cases, race conditions, error handling`}),`
`,n.jsxs(t.li,{children:[`性能 (performance): `,n.jsx(t.code,{children:`N+1`}),` queries, unnecessary re-renders, over-fetching`]}),`
`,n.jsx(t.li,{children:`安全性 (security): auth boundaries, injection, secrets, SSRF`}),`
`,n.jsx(t.li,{children:`测试 (tests): coverage for changed behaviors`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Integrate and ship:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Break big work into tasks agents can complete reliably`}),`
`,n.jsx(t.li,{children:`Merge conflicts`}),`
`,n.jsx(t.li,{children:`Verify CI`}),`
`,n.jsx(t.li,{children:`Stage roll-outs`}),`
`,n.jsx(t.li,{children:`Monitor regressions`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(i,{type:`info`,children:n.jsx(a,{children:n.jsx(t.p,{children:`Spec → Onboard → Direct → Verify → Integrate`})})}),`
`,n.jsx(t.h2,{id:`system`,children:`System`}),`
`,n.jsxs(t.p,{children:[`OpenAI `,n.jsx(t.a,{href:`https://openai.com/index/introducing-codex`,children:`Codex`}),`
system `,n.jsx(t.a,{href:`/ai/prompt/recipes/codex`,children:`prompts`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Instructions.`}),`
`,n.jsx(t.li,{children:`Git instructions.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`AGENTS.md`}),` spec.`]}),`
`,n.jsx(t.li,{children:`Citations instructions.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://openai.com/index/unrolling-the-codex-agent-loop`,children:n.jsx(t.img,{alt:`Codex Agent Loop`,src:r})})}),`
`,n.jsx(t.h2,{id:`coding`,children:`Coding`}),`
`,n.jsx(t.h3,{id:`agentsmd`,children:n.jsx(t.code,{children:`AGENTS.md`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/agentsmd/agents.md`,children:`Writing`}),`
good `,n.jsx(t.a,{href:`https://github.com/agentsmd/agents.md`,children:n.jsx(t.code,{children:`AGENTS.md`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`AGENTS.md`}),` should define your project's `,n.jsx(t.strong,{children:`WHY`}),`, `,n.jsx(t.strong,{children:`WHAT`}),`, and `,n.jsx(t.strong,{children:`HOW`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Less is more`}),`.
Include as few instructions as reasonably possible in the file.`]}),`
`,n.jsxs(t.li,{children:[`Keep the contents of your `,n.jsx(t.code,{children:`AGENTS.md`}),` `,n.jsx(t.strong,{children:`concise and universally applicable`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Use `,n.jsx(t.strong,{children:`Progressive Disclosure`}),`.
Don't tell Agent all the information to know, tell Agent when to needs, how to find and use it.`]}),`
`,n.jsxs(t.li,{children:[`Agent is not a linter.
Use linters and code formatters,
and use other features like `,n.jsx(t.a,{href:`https://code.claude.com/docs/en/hooks`,children:`Hooks`}),` and `,n.jsx(t.a,{href:`https://code.claude.com/docs/en/slash-commands`,children:`Slash Commands`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`AGENTS.md`}),` is the highest leverage point of the harness, so avoid autogenerating it.
You should carefully craft its contents for best results.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`minimalism`,children:`Minimalism`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/DietrichGebert/ponytail`,children:`Ponytail`}),`
makes agent think like the laziest senior dev:
write only what the task needs.
Before writing code,
descend the `,n.jsx(t.strong,{children:`minimalism ladder`}),` and stop at the first rung that holds:`]}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`这段代码需要存在吗? → 否: 跳过 (`,n.jsx(t.code,{children:`YAGNI`}),`)`]}),`
`,n.jsx(t.li,{children:`代码库里已经有了? → 复用, 不要重写`}),`
`,n.jsx(t.li,{children:`标准库能做? → 用标准库`}),`
`,n.jsxs(t.li,{children:[`平台原生功能? → 用原生 (`,n.jsx(t.code,{children:`<input type="date">`}),` 胜过装一个 `,n.jsx(t.code,{children:`flatpickr`}),` 组件)`]}),`
`,n.jsx(t.li,{children:`已安装的依赖能做? → 用它`}),`
`,n.jsx(t.li,{children:`一行能搞定? → 一行`}),`
`,n.jsxs(t.li,{children:[`都不行: 才写`,n.jsx(t.code,{children:`能工作的最小实现`})]}),`
`]}),`
`,n.jsxs(t.p,{children:[`对`,n.jsx(t.strong,{children:`解决方案`}),`偷懒, 对`,n.jsx(t.strong,{children:`读代码`}),`从不偷懒:
先读懂改动涉及的代码和真实流程, 再选择阶梯档位.
验证、错误处理、安全和可访问性`,n.jsx(t.strong,{children:`永远不在砍掉的范围`}),`.
"少写代码"绝不削减信任边界校验和数据丢失处理.`]}),`
`,n.jsx(t.h2,{id:`design`,children:`Design`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/VoltAgent/awesome-design-md`,children:n.jsx(t.code,{children:`DESIGN.md`})}),`
is a plain-text design system that design agents read to generate consistent UI:
Markdown needs no parsing, so no Figma exports or JSON schemas.`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:`File`}),n.jsx(t.th,{children:`Who reads it`}),n.jsx(t.th,{children:`What it defines`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`AGENTS.md`})}),n.jsx(t.td,{children:`Coding agents`}),n.jsx(t.td,{children:`How to build the project`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`DESIGN.md`})}),n.jsx(t.td,{children:`Design agents`}),n.jsx(t.td,{children:`How the project should look and feel`})]})]})]}),`
`,n.jsx(t.h2,{id:`shared-language`,children:`Shared Language`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/mattpocock/skills`,children:`Ubiquitous language`}),`
from Domain-Driven Design, adapted for coding agents:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Create a `,n.jsx(t.code,{children:`CONTEXT.md`}),` that maps project jargon to concise domain terms.`]}),`
`,n.jsx(t.li,{children:`Agents decode jargon from the shared language instead of guessing,
producing shorter, more accurate output and spending fewer tokens.`}),`
`,n.jsx(t.li,{children:`Variables, functions, and files are named consistently using the shared vocabulary,
making the codebase easier to navigate for both humans and agents.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">BEFORE: &quot;There&#x27;s a problem when a lesson inside a section</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">         of a course is made &#x27;real&#x27; (i.e. given a spot in the file system)&quot;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">AFTER:  &quot;There&#x27;s a problem with the materialization cascade&quot;</span></span>`}})})}),`
`,n.jsx(i,{type:`info`,children:n.jsx(a,{children:n.jsxs(t.p,{children:[`Grilling sessions (`,n.jsx(t.code,{children:`/grill-me`}),`, `,n.jsx(t.code,{children:`/grill-with-docs`}),`) close the communication gap before coding starts:
the agent relentlessly interviews you until every branch of the decision tree is resolved.`]})})}),`
`,n.jsx(t.h2,{id:`pull-request`,children:`Pull Request`}),`
`,n.jsxs(t.p,{children:[`GitHub `,n.jsx(t.a,{href:`https://github.blog/ai-and-ml/github-copilot/how-to-use-github-copilot-spaces-to-debug-issues-faster`,children:`copilot`}),`
to debug issues faster:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">You are an experienced engineer working on this codebase.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Always ground your answers in the linked docs and sources in this space.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Before writing code, produce a 3–5 step plan that includes:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">The goal</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">The approach</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">The execution steps</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Cite the exact files that justify your recommendations.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">After I approve a plan, use the Copilot coding agent to propose a PR.</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`testing`,children:`Testing`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Create a test agent for this repository. It should:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Have the persona of a QA software engineer.</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Write tests for this codebase</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Run tests and analyzes results</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Write to “/tests/” directory only</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Never modify source code or remove failing tests</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Include specific examples of good test structure</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`research`,children:`Research`}),`
`,n.jsx(t.p,{children:`AI agents powered by tricky LLMs prompting:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Deep research agent from `,n.jsx(t.a,{href:`https://github.com/anthropics/claude-cookbooks/tree/main/patterns/agents`,children:`claude agents cookbook`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/HKUDS/DeepCode`,children:`DeepCode`}),`:
Agentic coding.`]}),`
`,n.jsxs(t.li,{children:[`Generative `,n.jsx(t.a,{href:`https://github.com/joonspk-research/generative_agents`,children:`agent`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Minecraft `,n.jsx(t.a,{href:`https://github.com/MineDojo/Voyager`,children:`agent`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Claude `,n.jsx(t.a,{href:`https://platform.claude.com/docs/en/release-notes/system-prompts`,children:`system prompts`}),`.
Claude code `,n.jsx(t.a,{href:`https://github.com/Piebald-AI/claude-code-system-prompts`,children:`system prompts`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Agent `,n.jsx(t.a,{href:`https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools`,children:`system prompts`}),`.`]}),`
`]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}function u(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var d=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,d as lastModified,o as structuredData,s as toc};