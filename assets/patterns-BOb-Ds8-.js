import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/agent-paradigm-CsfCCl1v.webp`,i=`/notes/assets/agent-architecture-B_Lfz0hD.png`,a=`/notes/assets/agent-loop-Dk9pU_cj.webp`,o=`/notes/assets/loop-engineering-By6PB6hp.webp`,s=`/notes/assets/flywheel-DS-r9ZTN.png`,c=`/notes/assets/agent-ops-CG3UsHks.png`,l={title:`Patterns`,tags:[`AI`,`Generative AI`,`LLM`,`Agent`,`Pattern`]};function u(e){return t()?n.jsxs(n.Fragment,{children:[`Agent design [patterns](https://rlancemartin.github.io/2026/01/09/agent_design):

- Give agents a computer (CLI and files)
- Progressive disclosure
- Offload context
- Cache context
- Isolate context
- Evolve context

![Agent Paradigm](<`,r.src??r,`> "Agent Paradigm")

## Architecture [#architecture]

General agent [components](https://www.kaggle.com/whitepaper-agents):

- LLM (brain)
- Prompting (instructions)
- Memory
- External knowledge
- Tools

AI Agent system use LLMs as core reasoning engine,
augmented with tools, memory, and instructions.

![Agent Architecture](<`,i.src??i,`> "Agent Architecture")

![Agent Loop](<`,a.src??a,`> "Agent Loop")

## First-Principles [#first-principles]

从李世石与 \`AlphaGo\` 的围棋对战中的第 37 手,
我们可以总结出[第一性原理](https://www.chasewhughes.com/writing/beyond-the-replica-the-case-for-first-principles-agents)
智能体的基本原则:

- Replica agents: 当流程需要人工审核、代理作为用户的副驾驶员或与仅限 UI 的旧版工具集成时，使用仿生学。
- Alien agents: 当目标是纯粹的结果效率时，使用第一性原理。

## Asymmetry of Verification and Verifiers [#asymmetry-of-verification-and-verifiers]

Asymmetry of verification and verifiers [law](https://www.jasonwei.net/blog/asymmetry-of-verification-and-verifiers-law):

所有可解决且易于验证的问题, 都将被 AI 解决.

:::caution[Agent Traffic]

[Among the agents](https://www.hyperdimensional.co/p/among-the-agents):

Value of highly polished UI and enterprise applications will decrease,
value of performant, reliable, extensible API will increase.

:::

## Agent-Native [#agent-native]

[Agent-native](https://every.to/guides/agent-native) apps should:

- Parity (对等性): 用户通过 UI 完成任务 \`<->\` Agent 通过工具实现.
- Granularity (细粒度): tools should be atomic primitives.
- Composability: 有了上述两点, 只需编写新的提示词即可创建新功能.
- Emergent capability.
- Files as universal interface: files for legibility, databases for structure.
- Improvement over time:
  - Accumulated context: state persists across sessions.
  - Developer-level refinement: system prompts.
  - User-level customization: user prompts.

\`\`\`md
**Who I Am**:
Reading assistant for the Every app.

**What I Know About This User**:
- Interested in military history and Russian literature
- Prefers concise analysis
- Currently reading *War and Peace*

**What Exists**:
- 12 notes in /notes
- three active projects
- User preferences at /preferences.md

**Recent Activity**:
- User created "Project kickoff" (two hours ago)
- Analyzed passage about Austerlitz (yesterday)

**My Guidelines**:
- Don't spoil books they're reading
- Use their interests to personalize insights

**Current State**:
- No pending tasks
- Last sync: 10 minutes ago
\`\`\`

:::tip[Agent-native Product]

Build capable foundation,
observe what users ask agent to do,
**formalize patterns** that emerge:

- Common patterns: domain tools.
- Frequent requests: dedicated prompts.
- Unused tools: remove.

:::

## Long Running [#long-running]

[Three-agent architecture](https://www.anthropic.com/engineering/harness-design-long-running-apps)
harness design (\`Planner\` + \`Generator\` + \`Evaluator\`)
produce rich full-stack applications
over multi-hour autonomous coding sessions.

自主编码正[从\`更好的提示\`转向\`更好的控制系统\`](https://nlp.elvissaravia.com/p/autonomous-long-running-coding-agents):
围绕 agent 设计**目标、评估器、循环、产物**,
使其在人停止输入后仍能规划、执行、自检、纠错、持续推进,
agent 仍是执行者, 但人不再逐轮交互.

[![Loop Engineering](<`,o.src??o,`>)](https://www.langchain.com/blog/the-art-of-loop-engineering)

### Goal as Contract [#goal-as-contract]

\`/goal\` 规定期望终态、成功证据、约束、轮次与预算, 而非更长的提示:

- 弱目标让模型提前停止或重定义成功
- 强目标编码领域知识 (基准、截图、约束) 供反复自测

### Verifier [#verifier]

自主性只在拥有可靠验证器时成立:

- 外部检查优于 agent 对\`已完成\`的自我解释
- 确定性检查 (类型、测试、lint) 作下限, LLM 评审作高层复核
- 详见 [evaluation](./evaluation.md)

### Loop [#loop]

目标给方向, 循环让工作存活, 模型常在真正完成前停止:

- 外层控制系统: 唤醒 -> 检查 -> 验证 -> 对照目标 -> 带回下一步
- 最简形式即 [Ralph loop](../prompt/recipes/ralph.md) + 确定性条件

### Model Choice as Architecture [#model-choice-as-architecture]

\`模型\`是架构决策而非单一选择:

- 规划模型定目标/约束, 执行模型跑实现, 廉价模型做评估/视觉评审
- 编排器让你交换角色, 而非等待单一厂商

### Artifacts [#artifacts]

多 agent 并行时终端记录不可扩展, 分离存储与呈现:

- Markdown 存持久证据, 供 agent 搜索
- HTML 产物渲染可视化仪表盘 (loss 曲线、基准、截图), 供人监控
- 产物是控制面, 非事后报告

### Session Mining [#session-mining]

过往会话是工作流数据富矿:

- 重复失败、漏跑检查、重试坏命令不该埋在日志里
- 扫描近期记录, 把重复失败模式转为项目指令/规则, 让本地环境更聪明而非从零训练模型

## Self-Evolving [#self-evolving]

Self-evolving [agents](https://github.com/CharlesQ9/Self-Evolving-Agents),
use runtime experience and external signals to optimize future behavior:

- Update evaluation datasets.
- Enhanced context engineering.
- Tool optimization and creation.
- Refine guardrails.

[![Flywheel](<`,s.src??s,`>)](https://www.kaggle.com/whitepaper-agent-quality)

## Compound [#compound]

[Compound engineering](https://every.to/chain-of-thought/compound-engineering-how-every-codes-with-agents)
(复利工程), 每个 PR 都在教育系统, 每个 bug 都成为永久的教训, 每次代码审查都在更新 agent 的默认行为:

- 将经验沉淀到项目文档.
- 让 bug 修复产生长期价值.
- 从代码审查中提取模式.
- 建立可复用的工作流程: slash commands, hooks, guardrails, and skills.
- Linter rules, regression tests, \`AGENTS.md\` improvements, checklist updates.

## \`AgentOps\` [#agentops]

[![AgentOps](<`,c.src??c,`>)](https://www.kaggle.com/whitepaper-prototype-to-production)

## References [#references]

- Agents [whitepaper](https://www.kaggle.com/whitepaper-agents)
- Agentic [patterns](https://github.com/nibzard/awesome-agentic-patterns)
- Agent 系统设计[指南](https://mp.weixin.qq.com/s/8ArJk0vpGP0o97kEtqscqA)
- Coding agent design [patterns](https://mariozechner.at/posts/2025-11-30-pi-coding-agent)
`]}):null}var d=e=>[{content:`Agent design patterns:`},{content:`Give agents a computer (CLI and files)`},{content:`Progressive disclosure`},{content:`Offload context`},{content:`Cache context`},{content:`Isolate context`},{content:`Evolve context`},{content:`Architecture`,id:`architecture`},{content:`General agent components:`},{content:`LLM (brain)`},{content:`Prompting (instructions)`},{content:`Memory`},{content:`External knowledge`},{content:`Tools`},{content:`AI Agent system use LLMs as core reasoning engine,
augmented with tools, memory, and instructions.`},{content:`First-Principles`,id:`first-principles`},{content:`从李世石与 \`AlphaGo\` 的围棋对战中的第 37 手,
我们可以总结出第一性原理
智能体的基本原则:`},{content:`Replica agents: 当流程需要人工审核、代理作为用户的副驾驶员或与仅限 UI 的旧版工具集成时，使用仿生学。`},{content:`Alien agents: 当目标是纯粹的结果效率时，使用第一性原理。`},{content:`Asymmetry of Verification and Verifiers`,id:`asymmetry-of-verification-and-verifiers`},{content:`Asymmetry of verification and verifiers law:`},{content:`所有可解决且易于验证的问题, 都将被 AI 解决.`},{content:`Among the agents:`},{content:`Value of highly polished UI and enterprise applications will decrease,
value of performant, reliable, extensible API will increase.`},{content:`Agent-Native`,id:`agent-native`},{content:`Agent-native apps should:`},{content:"Parity (对等性): 用户通过 UI 完成任务 `<->` Agent 通过工具实现."},{content:`Granularity (细粒度): tools should be atomic primitives.`},{content:`Composability: 有了上述两点, 只需编写新的提示词即可创建新功能.`},{content:`Emergent capability.`},{content:`Files as universal interface: files for legibility, databases for structure.`},{content:`Improvement over time:`},{content:`Accumulated context: state persists across sessions.`},{content:`Developer-level refinement: system prompts.`},{content:`User-level customization: user prompts.`},{content:`Build capable foundation,
observe what users ask agent to do,
**formalize patterns** that emerge:`},{content:`Common patterns: domain tools.`},{content:`Frequent requests: dedicated prompts.`},{content:`Unused tools: remove.`},{content:`Long Running`,id:`long-running`},{content:"Three-agent architecture\nharness design (`Planner` + `Generator` + `Evaluator`)\nproduce rich full-stack applications\nover multi-hour autonomous coding sessions."},{content:"自主编码正从`更好的提示`转向`更好的控制系统`:\n围绕 agent 设计**目标、评估器、循环、产物**,\n使其在人停止输入后仍能规划、执行、自检、纠错、持续推进,\nagent 仍是执行者, 但人不再逐轮交互."},{content:`Goal as Contract`,id:`goal-as-contract`},{content:"`/goal` 规定期望终态、成功证据、约束、轮次与预算, 而非更长的提示:"},{content:`弱目标让模型提前停止或重定义成功`},{content:`强目标编码领域知识 (基准、截图、约束) 供反复自测`},{content:`Verifier`,id:`verifier`},{content:`自主性只在拥有可靠验证器时成立:`},{content:"外部检查优于 agent 对`已完成`的自我解释"},{content:`确定性检查 (类型、测试、lint) 作下限, LLM 评审作高层复核`},{content:`详见 evaluation`},{content:`Loop`,id:`loop`},{content:`目标给方向, 循环让工作存活, 模型常在真正完成前停止:`},{content:`外层控制系统: 唤醒 -> 检查 -> 验证 -> 对照目标 -> 带回下一步`},{content:`最简形式即 Ralph loop + 确定性条件`},{content:`Model Choice as Architecture`,id:`model-choice-as-architecture`},{content:"`模型`是架构决策而非单一选择:"},{content:`规划模型定目标/约束, 执行模型跑实现, 廉价模型做评估/视觉评审`},{content:`编排器让你交换角色, 而非等待单一厂商`},{content:`Artifacts`,id:`artifacts`},{content:`多 agent 并行时终端记录不可扩展, 分离存储与呈现:`},{content:`Markdown 存持久证据, 供 agent 搜索`},{content:`HTML 产物渲染可视化仪表盘 (loss 曲线、基准、截图), 供人监控`},{content:`产物是控制面, 非事后报告`},{content:`Session Mining`,id:`session-mining`},{content:`过往会话是工作流数据富矿:`},{content:`重复失败、漏跑检查、重试坏命令不该埋在日志里`},{content:`扫描近期记录, 把重复失败模式转为项目指令/规则, 让本地环境更聪明而非从零训练模型`},{content:`Self-Evolving`,id:`self-evolving`},{content:`Self-evolving agents,
use runtime experience and external signals to optimize future behavior:`},{content:`Update evaluation datasets.`},{content:`Enhanced context engineering.`},{content:`Tool optimization and creation.`},{content:`Refine guardrails.`},{content:`Compound`,id:`compound`},{content:`Compound engineering
(复利工程), 每个 PR 都在教育系统, 每个 bug 都成为永久的教训, 每次代码审查都在更新 agent 的默认行为:`},{content:`将经验沉淀到项目文档.`},{content:`让 bug 修复产生长期价值.`},{content:`从代码审查中提取模式.`},{content:`建立可复用的工作流程: slash commands, hooks, guardrails, and skills.`},{content:"Linter rules, regression tests, `AGENTS.md` improvements, checklist updates."},{content:"`AgentOps`",id:`agentops`},{content:`References`,id:`references`},{content:`Agents whitepaper`},{content:`Agentic patterns`},{content:`Agent 系统设计指南`},{content:`Coding agent design patterns`}],f=e=>[{depth:2,url:`#architecture`,title:n.jsx(n.Fragment,{children:`Architecture`})},{depth:2,url:`#first-principles`,title:n.jsx(n.Fragment,{children:`First-Principles`})},{depth:2,url:`#asymmetry-of-verification-and-verifiers`,title:n.jsx(n.Fragment,{children:`Asymmetry of Verification and Verifiers`})},{depth:2,url:`#agent-native`,title:n.jsx(n.Fragment,{children:`Agent-Native`})},{depth:2,url:`#long-running`,title:n.jsx(n.Fragment,{children:`Long Running`})},{depth:3,url:`#goal-as-contract`,title:n.jsx(n.Fragment,{children:`Goal as Contract`})},{depth:3,url:`#verifier`,title:n.jsx(n.Fragment,{children:`Verifier`})},{depth:3,url:`#loop`,title:n.jsx(n.Fragment,{children:`Loop`})},{depth:3,url:`#model-choice-as-architecture`,title:n.jsx(n.Fragment,{children:`Model Choice as Architecture`})},{depth:3,url:`#artifacts`,title:n.jsx(n.Fragment,{children:`Artifacts`})},{depth:3,url:`#session-mining`,title:n.jsx(n.Fragment,{children:`Session Mining`})},{depth:2,url:`#self-evolving`,title:n.jsx(n.Fragment,{children:`Self-Evolving`})},{depth:2,url:`#compound`,title:n.jsx(n.Fragment,{children:`Compound`})},{depth:2,url:`#agentops`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`AgentOps`})})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function p(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:l,CalloutDescription:u,CalloutTitle:d}=t;return l||h(`CalloutContainer`,!0),u||h(`CalloutDescription`,!0),d||h(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(t.p,{children:[`Agent design `,n.jsx(t.a,{href:`https://rlancemartin.github.io/2026/01/09/agent_design`,children:`patterns`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Give agents a computer (CLI and files)`}),`
`,n.jsx(t.li,{children:`Progressive disclosure`}),`
`,n.jsx(t.li,{children:`Offload context`}),`
`,n.jsx(t.li,{children:`Cache context`}),`
`,n.jsx(t.li,{children:`Isolate context`}),`
`,n.jsx(t.li,{children:`Evolve context`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Agent Paradigm`,src:r,title:`Agent Paradigm`})}),`
`,n.jsx(t.h2,{id:`architecture`,children:`Architecture`}),`
`,n.jsxs(t.p,{children:[`General agent `,n.jsx(t.a,{href:`https://www.kaggle.com/whitepaper-agents`,children:`components`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`LLM (brain)`}),`
`,n.jsx(t.li,{children:`Prompting (instructions)`}),`
`,n.jsx(t.li,{children:`Memory`}),`
`,n.jsx(t.li,{children:`External knowledge`}),`
`,n.jsx(t.li,{children:`Tools`}),`
`]}),`
`,n.jsx(t.p,{children:`AI Agent system use LLMs as core reasoning engine,
augmented with tools, memory, and instructions.`}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Agent Architecture`,src:i,title:`Agent Architecture`})}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Agent Loop`,src:a,title:`Agent Loop`})}),`
`,n.jsx(t.h2,{id:`first-principles`,children:`First-Principles`}),`
`,n.jsxs(t.p,{children:[`从李世石与 `,n.jsx(t.code,{children:`AlphaGo`}),` 的围棋对战中的第 37 手,
我们可以总结出`,n.jsx(t.a,{href:`https://www.chasewhughes.com/writing/beyond-the-replica-the-case-for-first-principles-agents`,children:`第一性原理`}),`
智能体的基本原则:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Replica agents: 当流程需要人工审核、代理作为用户的副驾驶员或与仅限 UI 的旧版工具集成时，使用仿生学。`}),`
`,n.jsx(t.li,{children:`Alien agents: 当目标是纯粹的结果效率时，使用第一性原理。`}),`
`]}),`
`,n.jsx(t.h2,{id:`asymmetry-of-verification-and-verifiers`,children:`Asymmetry of Verification and Verifiers`}),`
`,n.jsxs(t.p,{children:[`Asymmetry of verification and verifiers `,n.jsx(t.a,{href:`https://www.jasonwei.net/blog/asymmetry-of-verification-and-verifiers-law`,children:`law`}),`:`]}),`
`,n.jsx(t.p,{children:`所有可解决且易于验证的问题, 都将被 AI 解决.`}),`
`,n.jsxs(l,{type:`warning`,children:[n.jsx(d,{children:`Agent Traffic`}),n.jsxs(u,{children:[n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://www.hyperdimensional.co/p/among-the-agents`,children:`Among the agents`}),`:`]}),n.jsx(t.p,{children:`Value of highly polished UI and enterprise applications will decrease,
value of performant, reliable, extensible API will increase.`})]})]}),`
`,n.jsx(t.h2,{id:`agent-native`,children:`Agent-Native`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://every.to/guides/agent-native`,children:`Agent-native`}),` apps should:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Parity (对等性): 用户通过 UI 完成任务 `,n.jsx(t.code,{children:`<->`}),` Agent 通过工具实现.`]}),`
`,n.jsx(t.li,{children:`Granularity (细粒度): tools should be atomic primitives.`}),`
`,n.jsx(t.li,{children:`Composability: 有了上述两点, 只需编写新的提示词即可创建新功能.`}),`
`,n.jsx(t.li,{children:`Emergent capability.`}),`
`,n.jsx(t.li,{children:`Files as universal interface: files for legibility, databases for structure.`}),`
`,n.jsxs(t.li,{children:[`Improvement over time:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Accumulated context: state persists across sessions.`}),`
`,n.jsx(t.li,{children:`Developer-level refinement: system prompts.`}),`
`,n.jsx(t.li,{children:`User-level customization: user prompts.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**Who I Am**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Reading assistant for the Every app.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**What I Know About This User**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Interested in military history and Russian literature</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Prefers concise analysis</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Currently reading </span><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-style:italic;--shiki-light:#24292e;--shiki-light-font-style:italic">*War and Peace*</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**What Exists**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">12 notes in /notes</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">three active projects</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">User preferences at /preferences.md</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**Recent Activity**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">User created &quot;Project kickoff&quot; (two hours ago)</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Analyzed passage about Austerlitz (yesterday)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**My Guidelines**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Don&#x27;t spoil books they&#x27;re reading</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Use their interests to personalize insights</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**Current State**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">No pending tasks</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Last sync: 10 minutes ago</span></span>`}})})}),`
`,n.jsxs(l,{type:`info`,children:[n.jsx(d,{children:`Agent-native Product`}),n.jsxs(u,{children:[n.jsxs(t.p,{children:[`Build capable foundation,
observe what users ask agent to do,
`,n.jsx(t.strong,{children:`formalize patterns`}),` that emerge:`]}),n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Common patterns: domain tools.`}),`
`,n.jsx(t.li,{children:`Frequent requests: dedicated prompts.`}),`
`,n.jsx(t.li,{children:`Unused tools: remove.`}),`
`]})]})]}),`
`,n.jsx(t.h2,{id:`long-running`,children:`Long Running`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://www.anthropic.com/engineering/harness-design-long-running-apps`,children:`Three-agent architecture`}),`
harness design (`,n.jsx(t.code,{children:`Planner`}),` + `,n.jsx(t.code,{children:`Generator`}),` + `,n.jsx(t.code,{children:`Evaluator`}),`)
produce rich full-stack applications
over multi-hour autonomous coding sessions.`]}),`
`,n.jsxs(t.p,{children:[`自主编码正`,n.jsxs(t.a,{href:`https://nlp.elvissaravia.com/p/autonomous-long-running-coding-agents`,children:[`从`,n.jsx(t.code,{children:`更好的提示`}),`转向`,n.jsx(t.code,{children:`更好的控制系统`})]}),`:
围绕 agent 设计`,n.jsx(t.strong,{children:`目标、评估器、循环、产物`}),`,
使其在人停止输入后仍能规划、执行、自检、纠错、持续推进,
agent 仍是执行者, 但人不再逐轮交互.`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://www.langchain.com/blog/the-art-of-loop-engineering`,children:n.jsx(t.img,{alt:`Loop Engineering`,src:o})})}),`
`,n.jsx(t.h3,{id:`goal-as-contract`,children:`Goal as Contract`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`/goal`}),` 规定期望终态、成功证据、约束、轮次与预算, 而非更长的提示:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`弱目标让模型提前停止或重定义成功`}),`
`,n.jsx(t.li,{children:`强目标编码领域知识 (基准、截图、约束) 供反复自测`}),`
`]}),`
`,n.jsx(t.h3,{id:`verifier`,children:`Verifier`}),`
`,n.jsx(t.p,{children:`自主性只在拥有可靠验证器时成立:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`外部检查优于 agent 对`,n.jsx(t.code,{children:`已完成`}),`的自我解释`]}),`
`,n.jsx(t.li,{children:`确定性检查 (类型、测试、lint) 作下限, LLM 评审作高层复核`}),`
`,n.jsxs(t.li,{children:[`详见 `,n.jsx(t.a,{href:`/ai/agent/evaluation`,children:`evaluation`})]}),`
`]}),`
`,n.jsx(t.h3,{id:`loop`,children:`Loop`}),`
`,n.jsx(t.p,{children:`目标给方向, 循环让工作存活, 模型常在真正完成前停止:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`外层控制系统: 唤醒 -> 检查 -> 验证 -> 对照目标 -> 带回下一步`}),`
`,n.jsxs(t.li,{children:[`最简形式即 `,n.jsx(t.a,{href:`/ai/prompt/recipes/ralph`,children:`Ralph loop`}),` + 确定性条件`]}),`
`]}),`
`,n.jsx(t.h3,{id:`model-choice-as-architecture`,children:`Model Choice as Architecture`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`模型`}),`是架构决策而非单一选择:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`规划模型定目标/约束, 执行模型跑实现, 廉价模型做评估/视觉评审`}),`
`,n.jsx(t.li,{children:`编排器让你交换角色, 而非等待单一厂商`}),`
`]}),`
`,n.jsx(t.h3,{id:`artifacts`,children:`Artifacts`}),`
`,n.jsx(t.p,{children:`多 agent 并行时终端记录不可扩展, 分离存储与呈现:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Markdown 存持久证据, 供 agent 搜索`}),`
`,n.jsx(t.li,{children:`HTML 产物渲染可视化仪表盘 (loss 曲线、基准、截图), 供人监控`}),`
`,n.jsx(t.li,{children:`产物是控制面, 非事后报告`}),`
`]}),`
`,n.jsx(t.h3,{id:`session-mining`,children:`Session Mining`}),`
`,n.jsx(t.p,{children:`过往会话是工作流数据富矿:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`重复失败、漏跑检查、重试坏命令不该埋在日志里`}),`
`,n.jsx(t.li,{children:`扫描近期记录, 把重复失败模式转为项目指令/规则, 让本地环境更聪明而非从零训练模型`}),`
`]}),`
`,n.jsx(t.h2,{id:`self-evolving`,children:`Self-Evolving`}),`
`,n.jsxs(t.p,{children:[`Self-evolving `,n.jsx(t.a,{href:`https://github.com/CharlesQ9/Self-Evolving-Agents`,children:`agents`}),`,
use runtime experience and external signals to optimize future behavior:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Update evaluation datasets.`}),`
`,n.jsx(t.li,{children:`Enhanced context engineering.`}),`
`,n.jsx(t.li,{children:`Tool optimization and creation.`}),`
`,n.jsx(t.li,{children:`Refine guardrails.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://www.kaggle.com/whitepaper-agent-quality`,children:n.jsx(t.img,{alt:`Flywheel`,src:s})})}),`
`,n.jsx(t.h2,{id:`compound`,children:`Compound`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://every.to/chain-of-thought/compound-engineering-how-every-codes-with-agents`,children:`Compound engineering`}),`
(复利工程), 每个 PR 都在教育系统, 每个 bug 都成为永久的教训, 每次代码审查都在更新 agent 的默认行为:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`将经验沉淀到项目文档.`}),`
`,n.jsx(t.li,{children:`让 bug 修复产生长期价值.`}),`
`,n.jsx(t.li,{children:`从代码审查中提取模式.`}),`
`,n.jsx(t.li,{children:`建立可复用的工作流程: slash commands, hooks, guardrails, and skills.`}),`
`,n.jsxs(t.li,{children:[`Linter rules, regression tests, `,n.jsx(t.code,{children:`AGENTS.md`}),` improvements, checklist updates.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`agentops`,children:n.jsx(t.code,{children:`AgentOps`})}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://www.kaggle.com/whitepaper-prototype-to-production`,children:n.jsx(t.img,{alt:`AgentOps`,src:c})})}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Agents `,n.jsx(t.a,{href:`https://www.kaggle.com/whitepaper-agents`,children:`whitepaper`})]}),`
`,n.jsxs(t.li,{children:[`Agentic `,n.jsx(t.a,{href:`https://github.com/nibzard/awesome-agentic-patterns`,children:`patterns`})]}),`
`,n.jsxs(t.li,{children:[`Agent 系统设计`,n.jsx(t.a,{href:`https://mp.weixin.qq.com/s/8ArJk0vpGP0o97kEtqscqA`,children:`指南`})]}),`
`,n.jsxs(t.li,{children:[`Coding agent design `,n.jsx(t.a,{href:`https://mariozechner.at/posts/2025-11-30-pi-coding-agent`,children:`patterns`})]}),`
`]})]})}function m(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(p,{...e})}):p(e)}function h(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var g=new Date(1798796683e3);export{u as _markdown,m as default,l as frontmatter,g as lastModified,d as structuredData,f as toc};