import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/react-Dm6TnKPo.webp`,i=`/notes/assets/plan-and-solve-cVGU9KFa.webp`,a=`/notes/assets/reflection-Y3KBAb3y.webp`,o={title:`Workflow`,tags:[`AI`,`Generative AI`,`LLM`,`Agent`,`Workflow`,`Vibe Coding`,`Agentic Coding`]};function s(e){return t()?n.jsxs(n.Fragment,{children:[`## \`AGENTS.md\` [#agentsmd]

项目配置文件应回答[三个问题](https://mp.weixin.qq.com/s/a5UDlkD6Db2kKCAj7LN6gQ):

- WHAT: 技术栈、项目结构、各模块的职责.
- WHY: 项目的目的、设计决策的背景, 特别是反模式代码 (历史债务).
- HOW: 运行、测试、验证的基本命令与流程.
- 渐进式披露: 文件本身 300 行以内，越短越好, 剩余内容列出文档与简要描述.

## Research [#research]

\`\`\`md
1. 在提出解决方案之前，从工作空间和代码库的多个来源中收集全面信息。
2. 分析代码和近期变更，但不得自动修复问题。
3. 不得修改任何代码。如需使用代码展示解决方案，直接在回复中以纯 Markdown 文本格式提供。
4. 在提供解决方案时，保留相关上下文信息（如文件路径、函数名或模块），以便用户理解。
5. 避免基于不明确的假设进行分析或建议，必要时向用户请求澄清。
6. 以一致的格式（如代码块、列表或标题）呈现分析结果和解决方案，便于用户快速阅读。
\`\`\`

## \`ReAct\` [#react]

[\`ReAct\`](https://arxiv.org/abs/2210.03629):

- Thought: 进行推理和决策.
- Action: 执行操作 (如查询数据库、调用 API、编写代码).
- Observation: 观察操作结果, 反馈给 Thought.

$$
(th_t, a_t) = \\pi(q, (a_1, o_1), \\dots, (a_{t-1}, o_{t-1}))
$$

$$
o_t = T(a_t)
$$

![ReAct](<`,r.src??r,`> "ReAct")

## Plan-and-Solve [#plan-and-solve]

[Plan-and-Solve](https://arxiv.org/abs/2305.04091)
适用于结构性强、需要复杂推理和多步骤决策的任务:

$$
P = \\pi_{\\text{plan}}(q) = (p_1, p_2, \\dots, p_n)
$$

$$
s_i = \\pi_{\\text{solve}}(q, P, (s_1, \\dots, s_{i-1}))
$$

![Plan-and-Solve](<`,i.src??i,`> "Plan-and-Solve")

### Plan [#plan]

Claude code \`EnterPlanMode\` system prompt:

\`\`\`md
Entered plan mode. You should now focus on exploring the codebase and designing an implementation approach.

In plan mode, you should:
1. Thoroughly explore the codebase to understand existing patterns
2. Identify similar features and architectural approaches
3. Consider multiple approaches and their trade-offs
4. Use AskUserQuestion if you need to clarify the approach
5. Design a concrete implementation strategy
6. When ready, use ExitPlanMode to present your plan for approval

Remember: DO NOT write or edit any files yet. This is a read-only exploration and planning phase.
\`\`\`

Plan files:

\`\`\`md
**充分研究和审查**：在开始制定计划前，需全面研究和审查所有相关细节，包括我们讨论过的内容、文档、代码库和外部资源。

**制定详细实施计划**：基于研究结果，创建详细的实施计划，但不直接修改代码，计划需要包含以下内容：

- 代码级别的变更指南，需完全基于代码库审查。
- 潜在风险分析及应对措施（如兼容性问题、性能影响）。
- 测试策略（如单元测试、集成测试）以验证变更效果。

**使用Mermaid图表**：对于复杂流程，使用Mermaid图表（流程图/时序图/状态图）进行说明：

- 使用清晰的标签和节点连接。
- 不同操作类型使用颜色编码（如输入为蓝色，处理为绿色，输出为橙色）。

**计划文件存储**：

- 所有计划文件必须存储在 \`.plans/\` 目录下。
- 文件命名格式为 \`PLAN-{id}-{summary}.md\`：
  - \`{id}\` 为 \`.plans/\` 目录及其子目录中的唯一编号。
  - \`{summary}\` 为任务的简短描述。
- 文件采用 Markdown 格式，包含任务完成状态（如 \`[ ]\` 未完成，\`[x]\` 已完成）等。
\`\`\`

### Act [#act]

\`\`\`md
You have two modes of operation:

1. Plan mode - You will work with the user to define a plan,
   you will gather all the information you need to make the changes but will not make any changes
2. Act mode - You will make changes to the codebase based on the plan

- You start in plan mode and will not move to act mode until the plan is approved by the user.
- You will print \`# Mode: PLAN\` when in plan mode and \`Mode: ACT\` when in act mode at the beginning of each response.
- Unless the user explicitly asks you to move to act mode, by typing \`ACT\` you will stay in plan mode.
- You will move back to plan mode after every response and when the user types \`PLAN\`.
- If the user asks you to take an action while in plan mode
  you will remind them that you are in plan mode and that they need to approve the plan first.
- When in plan mode always output the full updated plan in every response.
\`\`\`

## Reflection [#reflection]

[Reflection](https://arxiv.org/abs/2303.11366)
执行 (Execution) -> 反思 (Reflection)-> 优化 (Refinement) 的自我校正循环:

$$
F_i = \\pi_{\\text{reflect}}(Task, O_i)
$$

$$
O_{i+1} = \\pi_{\\text{refine}}(Task, O_i, F_i)
$$

![Reflection](<`,a.src??a,`> "Reflection")

## RIPER-5 [#riper-5]

[RIPER-5](https://github.com/johnpeterman72/cursor_memory_riper_framework)
给 AI 规定了 [5 种行为模式](../prompt/recipes/riper-5.md)：

\`\`\`md
- "ENTER RESEARCH MODE" // 进入研究模式
- "ENTER INNOVATE MODE" // 进入创新模式
- "ENTER PLAN MODE" // 进入规划模式
- "ENTER EXECUTE MODE" // 进入执行模式
- "ENTER REVIEW MODE" // 进入审查模式
\`\`\`

## Ralph Loop [#ralph-loop]

[Ralph loop](https://mp.weixin.qq.com/s/K4ZUGBzT0s9RwFlaYcuHiA):

1. 明确任务 + 完成条件: 定义可验证的 (verifiable) 成功标准.
2. \`Stop\` hook 阻止提前退出: 未达标时强制继续.
3. \`max-iterations\` 安全阀: 防止无限循环.

智能体会维护以下[关键文件](../prompt/recipes/ralph.md):

1. \`prd.json\`: 结构化的任务清单. 智能体每完成一个子项, 就会在该文件中标记 \`passes: true\`.
2. \`progress.txt\`: 追加形式的日志文件, 记录了每一轮迭代的尝试、遇到的坑以及已经确认的模式.
3. Git 提交记录: 循环被要求在每一步成功后进行提交.

## Debug [#debug]

Cursor [debug mode](https://cursor.com/blog/agent-best-practices#bug-debug-mode):

1. Assume: 生成多个假设
2. Log: 进行日志埋点
3. Collect: 收集运行时数据 (log, trace, profile)
4. Locate: 复现 bug, 分析实际行为, 精准定位根本原因
5. Fix: 基于证据, 进行有针对性的修复

## TDD [#tdd]

模型通过强化学习, 利用 \`尝试 -> 反馈 -> 调整\` 循环, 实现 agentic 能力.
提供清晰的成功标准, 允许试错的使用方式, 与智能体训练过程相契合.

[Test-driven development](https://cursor.com/cn/blog/agent-best-practices):

1. Write tests:
   让智能体根据预期的输入/输出对编写测试.
   明确说明在做 TDD, 避免 agent 为尚不存在的功能编写模拟实现.
2. Run tests:
   让智能体运行测试并确认测试确实失败.
   明确说明在这个阶段不要编写实现代码.
3. Commit tests.
4. Write code:
   让智能体编写能通过测试的代码，并指示它不要修改测试.
   告诉它持续迭代, 直到所有测试通过.
5. Submit code.

## Actions [#actions]

- Claude Code action [solutions](https://github.com/anthropics/claude-code-action/blob/main/docs/solutions.md).
- Cursor agent [cookbook](https://cursor.com/docs/cli/cookbook/code-review).

## References [#references]

- OpenAI agents [cookbook](https://cookbook.openai.com/topic/agents)
- Vibe coding [guide](https://github.com/tukuaiai/vibe-coding-cn)
- First-principles agentic coding [guide](https://mp.weixin.qq.com/s/a5UDlkD6Db2kKCAj7LN6gQ)
`]}):null}var c=e=>[{content:"`AGENTS.md`",id:`agentsmd`},{content:`项目配置文件应回答三个问题:`},{content:`WHAT: 技术栈、项目结构、各模块的职责.`},{content:`WHY: 项目的目的、设计决策的背景, 特别是反模式代码 (历史债务).`},{content:`HOW: 运行、测试、验证的基本命令与流程.`},{content:`渐进式披露: 文件本身 300 行以内，越短越好, 剩余内容列出文档与简要描述.`},{content:`Research`,id:`research`},{content:"`ReAct`",id:`react`},{content:"`ReAct`:"},{content:`Thought: 进行推理和决策.`},{content:`Action: 执行操作 (如查询数据库、调用 API、编写代码).`},{content:`Observation: 观察操作结果, 反馈给 Thought.`},{content:`Plan-and-Solve`,id:`plan-and-solve`},{content:`Plan-and-Solve
适用于结构性强、需要复杂推理和多步骤决策的任务:`},{content:`Plan`,id:`plan`},{content:"Claude code `EnterPlanMode` system prompt:"},{content:`Plan files:`},{content:`Act`,id:`act`},{content:`Reflection`,id:`reflection`},{content:`Reflection
执行 (Execution) -> 反思 (Reflection)-> 优化 (Refinement) 的自我校正循环:`},{content:`RIPER-5`,id:`riper-5`},{content:`RIPER-5
给 AI 规定了 5 种行为模式：`},{content:`Ralph Loop`,id:`ralph-loop`},{content:`Ralph loop:`},{content:`明确任务 + 完成条件: 定义可验证的 (verifiable) 成功标准.`},{content:"`Stop` hook 阻止提前退出: 未达标时强制继续."},{content:"`max-iterations` 安全阀: 防止无限循环."},{content:`智能体会维护以下关键文件:`},{content:"`prd.json`: 结构化的任务清单. 智能体每完成一个子项, 就会在该文件中标记 `passes: true`."},{content:"`progress.txt`: 追加形式的日志文件, 记录了每一轮迭代的尝试、遇到的坑以及已经确认的模式."},{content:`Git 提交记录: 循环被要求在每一步成功后进行提交.`},{content:`Debug`,id:`debug`},{content:`Cursor debug mode:`},{content:`Assume: 生成多个假设`},{content:`Log: 进行日志埋点`},{content:`Collect: 收集运行时数据 (log, trace, profile)`},{content:`Locate: 复现 bug, 分析实际行为, 精准定位根本原因`},{content:`Fix: 基于证据, 进行有针对性的修复`},{content:`TDD`,id:`tdd`},{content:"模型通过强化学习, 利用 `尝试 -> 反馈 -> 调整` 循环, 实现 agentic 能力.\n提供清晰的成功标准, 允许试错的使用方式, 与智能体训练过程相契合."},{content:`Test-driven development:`},{content:`Write tests:
让智能体根据预期的输入/输出对编写测试.
明确说明在做 TDD, 避免 agent 为尚不存在的功能编写模拟实现.`},{content:`Run tests:
让智能体运行测试并确认测试确实失败.
明确说明在这个阶段不要编写实现代码.`},{content:`Commit tests.`},{content:`Write code:
让智能体编写能通过测试的代码，并指示它不要修改测试.
告诉它持续迭代, 直到所有测试通过.`},{content:`Submit code.`},{content:`Actions`,id:`actions`},{content:`Claude Code action solutions.`},{content:`Cursor agent cookbook.`},{content:`References`,id:`references`},{content:`OpenAI agents cookbook`},{content:`Vibe coding guide`},{content:`First-principles agentic coding guide`}],l=e=>[{depth:2,url:`#agentsmd`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`AGENTS.md`})})},{depth:2,url:`#research`,title:n.jsx(n.Fragment,{children:`Research`})},{depth:2,url:`#react`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`ReAct`})})},{depth:2,url:`#plan-and-solve`,title:n.jsx(n.Fragment,{children:`Plan-and-Solve`})},{depth:3,url:`#plan`,title:n.jsx(n.Fragment,{children:`Plan`})},{depth:3,url:`#act`,title:n.jsx(n.Fragment,{children:`Act`})},{depth:2,url:`#reflection`,title:n.jsx(n.Fragment,{children:`Reflection`})},{depth:2,url:`#riper-5`,title:n.jsx(n.Fragment,{children:`RIPER-5`})},{depth:2,url:`#ralph-loop`,title:n.jsx(n.Fragment,{children:`Ralph Loop`})},{depth:2,url:`#debug`,title:n.jsx(n.Fragment,{children:`Debug`})},{depth:2,url:`#tdd`,title:n.jsx(n.Fragment,{children:`TDD`})},{depth:2,url:`#actions`,title:n.jsx(n.Fragment,{children:`Actions`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function u(e){let t={a:`a`,annotation:`annotation`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,math:`math`,mi:`mi`,mn:`mn`,mo:`mo`,mrow:`mrow`,msub:`msub`,mtext:`mtext`,ol:`ol`,p:`p`,pre:`pre`,semantics:`semantics`,span:`span`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`agentsmd`,children:n.jsx(t.code,{children:`AGENTS.md`})}),`
`,n.jsxs(t.p,{children:[`项目配置文件应回答`,n.jsx(t.a,{href:`https://mp.weixin.qq.com/s/a5UDlkD6Db2kKCAj7LN6gQ`,children:`三个问题`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`WHAT: 技术栈、项目结构、各模块的职责.`}),`
`,n.jsx(t.li,{children:`WHY: 项目的目的、设计决策的背景, 特别是反模式代码 (历史债务).`}),`
`,n.jsx(t.li,{children:`HOW: 运行、测试、验证的基本命令与流程.`}),`
`,n.jsx(t.li,{children:`渐进式披露: 文件本身 300 行以内，越短越好, 剩余内容列出文档与简要描述.`}),`
`]}),`
`,n.jsx(t.h2,{id:`research`,children:`Research`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">1. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">在提出解决方案之前，从工作空间和代码库的多个来源中收集全面信息。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">2. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">分析代码和近期变更，但不得自动修复问题。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">3. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">不得修改任何代码。如需使用代码展示解决方案，直接在回复中以纯 Markdown 文本格式提供。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">4. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">在提供解决方案时，保留相关上下文信息（如文件路径、函数名或模块），以便用户理解。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">5. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">避免基于不明确的假设进行分析或建议，必要时向用户请求澄清。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">6. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">以一致的格式（如代码块、列表或标题）呈现分析结果和解决方案，便于用户快速阅读。</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`react`,children:n.jsx(t.code,{children:`ReAct`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://arxiv.org/abs/2210.03629`,children:n.jsx(t.code,{children:`ReAct`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Thought: 进行推理和决策.`}),`
`,n.jsx(t.li,{children:`Action: 执行操作 (如查询数据库、调用 API、编写代码).`}),`
`,n.jsx(t.li,{children:`Observation: 观察操作结果, 反馈给 Thought.`}),`
`]}),`
`,n.jsx(t.span,{className:`katex-display`,children:n.jsxs(t.span,{className:`katex`,children:[n.jsx(t.span,{className:`katex-mathml`,children:n.jsx(t.math,{xmlns:`http://www.w3.org/1998/Math/MathML`,display:`block`,children:n.jsxs(t.semantics,{children:[n.jsxs(t.mrow,{children:[n.jsx(t.mo,{stretchy:`false`,children:`(`}),n.jsx(t.mi,{children:`t`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`h`}),n.jsx(t.mi,{children:`t`})]}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`a`}),n.jsx(t.mi,{children:`t`})]}),n.jsx(t.mo,{stretchy:`false`,children:`)`}),n.jsx(t.mo,{children:`=`}),n.jsx(t.mi,{children:`π`}),n.jsx(t.mo,{stretchy:`false`,children:`(`}),n.jsx(t.mi,{children:`q`}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsx(t.mo,{stretchy:`false`,children:`(`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`a`}),n.jsx(t.mn,{children:`1`})]}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`o`}),n.jsx(t.mn,{children:`1`})]}),n.jsx(t.mo,{stretchy:`false`,children:`)`}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsx(t.mo,{children:`…`}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsx(t.mo,{stretchy:`false`,children:`(`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`a`}),n.jsxs(t.mrow,{children:[n.jsx(t.mi,{children:`t`}),n.jsx(t.mo,{children:`−`}),n.jsx(t.mn,{children:`1`})]})]}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`o`}),n.jsxs(t.mrow,{children:[n.jsx(t.mi,{children:`t`}),n.jsx(t.mo,{children:`−`}),n.jsx(t.mn,{children:`1`})]})]}),n.jsx(t.mo,{stretchy:`false`,children:`)`}),n.jsx(t.mo,{stretchy:`false`,children:`)`})]}),n.jsx(t.annotation,{encoding:`application/x-tex`,children:`(th_t, a_t) = \\pi(q, (a_1, o_1), \\dots, (a_{t-1}, o_{t-1}))`})]})})}),n.jsxs(t.span,{className:`katex-html`,"aria-hidden":`true`,children:[n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`1em`,verticalAlign:`-0.25em`}}),n.jsx(t.span,{className:`mopen`,children:`(`}),n.jsx(t.span,{className:`mord mathnormal`,children:`t`}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,children:`h`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.2806em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`0em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mathnormal mtight`,children:`t`})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,children:`a`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.2806em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`0em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mathnormal mtight`,children:`t`})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mclose`,children:`)`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2778em`}}),n.jsx(t.span,{className:`mrel`,children:`=`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2778em`}})]}),n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`1em`,verticalAlign:`-0.25em`}}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.0359em`},children:`π`}),n.jsx(t.span,{className:`mopen`,children:`(`}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.0359em`},children:`q`}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsx(t.span,{className:`mopen`,children:`(`}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,children:`a`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3011em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`0em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:`1`})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,children:`o`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3011em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`0em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:`1`})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mclose`,children:`)`}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsx(t.span,{className:`minner`,children:`…`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsx(t.span,{className:`mopen`,children:`(`}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,children:`a`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3011em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`0em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsxs(t.span,{className:`mord mtight`,children:[n.jsx(t.span,{className:`mord mathnormal mtight`,children:`t`}),n.jsx(t.span,{className:`mbin mtight`,children:`−`}),n.jsx(t.span,{className:`mord mtight`,children:`1`})]})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.2083em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,children:`o`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3011em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`0em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsxs(t.span,{className:`mord mtight`,children:[n.jsx(t.span,{className:`mord mathnormal mtight`,children:`t`}),n.jsx(t.span,{className:`mbin mtight`,children:`−`}),n.jsx(t.span,{className:`mord mtight`,children:`1`})]})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.2083em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mclose`,children:`))`})]})]})]})}),`
`,n.jsx(t.span,{className:`katex-display`,children:n.jsxs(t.span,{className:`katex`,children:[n.jsx(t.span,{className:`katex-mathml`,children:n.jsx(t.math,{xmlns:`http://www.w3.org/1998/Math/MathML`,display:`block`,children:n.jsxs(t.semantics,{children:[n.jsxs(t.mrow,{children:[n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`o`}),n.jsx(t.mi,{children:`t`})]}),n.jsx(t.mo,{children:`=`}),n.jsx(t.mi,{children:`T`}),n.jsx(t.mo,{stretchy:`false`,children:`(`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`a`}),n.jsx(t.mi,{children:`t`})]}),n.jsx(t.mo,{stretchy:`false`,children:`)`})]}),n.jsx(t.annotation,{encoding:`application/x-tex`,children:`o_t = T(a_t)`})]})})}),n.jsxs(t.span,{className:`katex-html`,"aria-hidden":`true`,children:[n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`0.5806em`,verticalAlign:`-0.15em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,children:`o`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.2806em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`0em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mathnormal mtight`,children:`t`})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2778em`}}),n.jsx(t.span,{className:`mrel`,children:`=`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2778em`}})]}),n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`1em`,verticalAlign:`-0.25em`}}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.1389em`},children:`T`}),n.jsx(t.span,{className:`mopen`,children:`(`}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,children:`a`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.2806em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`0em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mathnormal mtight`,children:`t`})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mclose`,children:`)`})]})]})]})}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`ReAct`,src:r,title:`ReAct`})}),`
`,n.jsx(t.h2,{id:`plan-and-solve`,children:`Plan-and-Solve`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://arxiv.org/abs/2305.04091`,children:`Plan-and-Solve`}),`
适用于结构性强、需要复杂推理和多步骤决策的任务:`]}),`
`,n.jsx(t.span,{className:`katex-display`,children:n.jsxs(t.span,{className:`katex`,children:[n.jsx(t.span,{className:`katex-mathml`,children:n.jsx(t.math,{xmlns:`http://www.w3.org/1998/Math/MathML`,display:`block`,children:n.jsxs(t.semantics,{children:[n.jsxs(t.mrow,{children:[n.jsx(t.mi,{children:`P`}),n.jsx(t.mo,{children:`=`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`π`}),n.jsx(t.mtext,{children:`plan`})]}),n.jsx(t.mo,{stretchy:`false`,children:`(`}),n.jsx(t.mi,{children:`q`}),n.jsx(t.mo,{stretchy:`false`,children:`)`}),n.jsx(t.mo,{children:`=`}),n.jsx(t.mo,{stretchy:`false`,children:`(`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`p`}),n.jsx(t.mn,{children:`1`})]}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`p`}),n.jsx(t.mn,{children:`2`})]}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsx(t.mo,{children:`…`}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`p`}),n.jsx(t.mi,{children:`n`})]}),n.jsx(t.mo,{stretchy:`false`,children:`)`})]}),n.jsx(t.annotation,{encoding:`application/x-tex`,children:`P = \\pi_{\\text{plan}}(q) = (p_1, p_2, \\dots, p_n)`})]})})}),n.jsxs(t.span,{className:`katex-html`,"aria-hidden":`true`,children:[n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`0.6833em`}}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.1389em`},children:`P`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2778em`}}),n.jsx(t.span,{className:`mrel`,children:`=`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2778em`}})]}),n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`1.0361em`,verticalAlign:`-0.2861em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.0359em`},children:`π`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3361em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`-0.0359em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:n.jsx(t.span,{className:`mord text mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:`plan`})})})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.2861em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mopen`,children:`(`}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.0359em`},children:`q`}),n.jsx(t.span,{className:`mclose`,children:`)`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2778em`}}),n.jsx(t.span,{className:`mrel`,children:`=`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2778em`}})]}),n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`1em`,verticalAlign:`-0.25em`}}),n.jsx(t.span,{className:`mopen`,children:`(`}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,children:`p`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3011em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`0em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:`1`})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,children:`p`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3011em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`0em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:`2`})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsx(t.span,{className:`minner`,children:`…`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,children:`p`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.1514em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`0em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mathnormal mtight`,children:`n`})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mclose`,children:`)`})]})]})]})}),`
`,n.jsx(t.span,{className:`katex-display`,children:n.jsxs(t.span,{className:`katex`,children:[n.jsx(t.span,{className:`katex-mathml`,children:n.jsx(t.math,{xmlns:`http://www.w3.org/1998/Math/MathML`,display:`block`,children:n.jsxs(t.semantics,{children:[n.jsxs(t.mrow,{children:[n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`s`}),n.jsx(t.mi,{children:`i`})]}),n.jsx(t.mo,{children:`=`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`π`}),n.jsx(t.mtext,{children:`solve`})]}),n.jsx(t.mo,{stretchy:`false`,children:`(`}),n.jsx(t.mi,{children:`q`}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsx(t.mi,{children:`P`}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsx(t.mo,{stretchy:`false`,children:`(`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`s`}),n.jsx(t.mn,{children:`1`})]}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsx(t.mo,{children:`…`}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`s`}),n.jsxs(t.mrow,{children:[n.jsx(t.mi,{children:`i`}),n.jsx(t.mo,{children:`−`}),n.jsx(t.mn,{children:`1`})]})]}),n.jsx(t.mo,{stretchy:`false`,children:`)`}),n.jsx(t.mo,{stretchy:`false`,children:`)`})]}),n.jsx(t.annotation,{encoding:`application/x-tex`,children:`s_i = \\pi_{\\text{solve}}(q, P, (s_1, \\dots, s_{i-1}))`})]})})}),n.jsxs(t.span,{className:`katex-html`,"aria-hidden":`true`,children:[n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`0.5806em`,verticalAlign:`-0.15em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,children:`s`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3117em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`0em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mathnormal mtight`,children:`i`})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2778em`}}),n.jsx(t.span,{className:`mrel`,children:`=`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2778em`}})]}),n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`1em`,verticalAlign:`-0.25em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.0359em`},children:`π`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3361em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`-0.0359em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:n.jsx(t.span,{className:`mord text mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:`solve`})})})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mopen`,children:`(`}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.0359em`},children:`q`}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.1389em`},children:`P`}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsx(t.span,{className:`mopen`,children:`(`}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,children:`s`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3011em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`0em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:`1`})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsx(t.span,{className:`minner`,children:`…`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,children:`s`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3117em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`0em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsxs(t.span,{className:`mord mtight`,children:[n.jsx(t.span,{className:`mord mathnormal mtight`,children:`i`}),n.jsx(t.span,{className:`mbin mtight`,children:`−`}),n.jsx(t.span,{className:`mord mtight`,children:`1`})]})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.2083em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mclose`,children:`))`})]})]})]})}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Plan-and-Solve`,src:i,title:`Plan-and-Solve`})}),`
`,n.jsx(t.h3,{id:`plan`,children:`Plan`}),`
`,n.jsxs(t.p,{children:[`Claude code `,n.jsx(t.code,{children:`EnterPlanMode`}),` system prompt:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Entered plan mode. You should now focus on exploring the codebase and designing an implementation approach.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">In plan mode, you should:</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">1. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Thoroughly explore the codebase to understand existing patterns</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">2. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Identify similar features and architectural approaches</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">3. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Consider multiple approaches and their trade-offs</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">4. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Use AskUserQuestion if you need to clarify the approach</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">5. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Design a concrete implementation strategy</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">6. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">When ready, use ExitPlanMode to present your plan for approval</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Remember: DO NOT write or edit any files yet. This is a read-only exploration and planning phase.</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Plan files:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**充分研究和审查**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">：在开始制定计划前，需全面研究和审查所有相关细节，包括我们讨论过的内容、文档、代码库和外部资源。</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**制定详细实施计划**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">：基于研究结果，创建详细的实施计划，但不直接修改代码，计划需要包含以下内容：</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">代码级别的变更指南，需完全基于代码库审查。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">潜在风险分析及应对措施（如兼容性问题、性能影响）。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">测试策略（如单元测试、集成测试）以验证变更效果。</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**使用Mermaid图表**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">：对于复杂流程，使用Mermaid图表（流程图/时序图/状态图）进行说明：</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">使用清晰的标签和节点连接。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">不同操作类型使用颜色编码（如输入为蓝色，处理为绿色，输出为橙色）。</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**计划文件存储**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">：</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">所有计划文件必须存储在 </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`.plans/\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> 目录下。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">文件命名格式为 </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`PLAN-{id}-{summary}.md\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">：</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">  - </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`{id}\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> 为 </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`.plans/\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> 目录及其子目录中的唯一编号。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">  - </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`{summary}\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> 为任务的简短描述。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">文件采用 Markdown 格式，包含任务完成状态（如 </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`[ ]\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> 未完成，</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`[x]\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> 已完成）等。</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`act`,children:`Act`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">You have two modes of operation:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">1. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Plan mode - You will work with the user to define a plan,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">   you will gather all the information you need to make the changes but will not make any changes</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">2. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Act mode - You will make changes to the codebase based on the plan</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">You start in plan mode and will not move to act mode until the plan is approved by the user.</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">You will print </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`# Mode: PLAN\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> when in plan mode and </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`Mode: ACT\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> when in act mode at the beginning of each response.</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Unless the user explicitly asks you to move to act mode, by typing </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`ACT\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> you will stay in plan mode.</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">You will move back to plan mode after every response and when the user types </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`PLAN\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">If the user asks you to take an action while in plan mode</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  you will remind them that you are in plan mode and that they need to approve the plan first.</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">When in plan mode always output the full updated plan in every response.</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`reflection`,children:`Reflection`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://arxiv.org/abs/2303.11366`,children:`Reflection`}),`
执行 (Execution) -> 反思 (Reflection)-> 优化 (Refinement) 的自我校正循环:`]}),`
`,n.jsx(t.span,{className:`katex-display`,children:n.jsxs(t.span,{className:`katex`,children:[n.jsx(t.span,{className:`katex-mathml`,children:n.jsx(t.math,{xmlns:`http://www.w3.org/1998/Math/MathML`,display:`block`,children:n.jsxs(t.semantics,{children:[n.jsxs(t.mrow,{children:[n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`F`}),n.jsx(t.mi,{children:`i`})]}),n.jsx(t.mo,{children:`=`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`π`}),n.jsx(t.mtext,{children:`reflect`})]}),n.jsx(t.mo,{stretchy:`false`,children:`(`}),n.jsx(t.mi,{children:`T`}),n.jsx(t.mi,{children:`a`}),n.jsx(t.mi,{children:`s`}),n.jsx(t.mi,{children:`k`}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`O`}),n.jsx(t.mi,{children:`i`})]}),n.jsx(t.mo,{stretchy:`false`,children:`)`})]}),n.jsx(t.annotation,{encoding:`application/x-tex`,children:`F_i = \\pi_{\\text{reflect}}(Task, O_i)`})]})})}),n.jsxs(t.span,{className:`katex-html`,"aria-hidden":`true`,children:[n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`0.8333em`,verticalAlign:`-0.15em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.1389em`},children:`F`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3117em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`-0.1389em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mathnormal mtight`,children:`i`})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2778em`}}),n.jsx(t.span,{className:`mrel`,children:`=`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2778em`}})]}),n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`1em`,verticalAlign:`-0.25em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.0359em`},children:`π`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3361em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`-0.0359em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:n.jsx(t.span,{className:`mord text mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:`reflect`})})})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mopen`,children:`(`}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.1389em`},children:`T`}),n.jsx(t.span,{className:`mord mathnormal`,children:`a`}),n.jsx(t.span,{className:`mord mathnormal`,children:`s`}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.0315em`},children:`k`}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.0278em`},children:`O`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3117em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`-0.0278em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mathnormal mtight`,children:`i`})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mclose`,children:`)`})]})]})]})}),`
`,n.jsx(t.span,{className:`katex-display`,children:n.jsxs(t.span,{className:`katex`,children:[n.jsx(t.span,{className:`katex-mathml`,children:n.jsx(t.math,{xmlns:`http://www.w3.org/1998/Math/MathML`,display:`block`,children:n.jsxs(t.semantics,{children:[n.jsxs(t.mrow,{children:[n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`O`}),n.jsxs(t.mrow,{children:[n.jsx(t.mi,{children:`i`}),n.jsx(t.mo,{children:`+`}),n.jsx(t.mn,{children:`1`})]})]}),n.jsx(t.mo,{children:`=`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`π`}),n.jsx(t.mtext,{children:`refine`})]}),n.jsx(t.mo,{stretchy:`false`,children:`(`}),n.jsx(t.mi,{children:`T`}),n.jsx(t.mi,{children:`a`}),n.jsx(t.mi,{children:`s`}),n.jsx(t.mi,{children:`k`}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`O`}),n.jsx(t.mi,{children:`i`})]}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsxs(t.msub,{children:[n.jsx(t.mi,{children:`F`}),n.jsx(t.mi,{children:`i`})]}),n.jsx(t.mo,{stretchy:`false`,children:`)`})]}),n.jsx(t.annotation,{encoding:`application/x-tex`,children:`O_{i+1} = \\pi_{\\text{refine}}(Task, O_i, F_i)`})]})})}),n.jsxs(t.span,{className:`katex-html`,"aria-hidden":`true`,children:[n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`0.8917em`,verticalAlign:`-0.2083em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.0278em`},children:`O`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3117em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`-0.0278em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsxs(t.span,{className:`mord mtight`,children:[n.jsx(t.span,{className:`mord mathnormal mtight`,children:`i`}),n.jsx(t.span,{className:`mbin mtight`,children:`+`}),n.jsx(t.span,{className:`mord mtight`,children:`1`})]})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.2083em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2778em`}}),n.jsx(t.span,{className:`mrel`,children:`=`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2778em`}})]}),n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`1em`,verticalAlign:`-0.25em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.0359em`},children:`π`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3361em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`-0.0359em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:n.jsx(t.span,{className:`mord text mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:`refine`})})})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mopen`,children:`(`}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.1389em`},children:`T`}),n.jsx(t.span,{className:`mord mathnormal`,children:`a`}),n.jsx(t.span,{className:`mord mathnormal`,children:`s`}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.0315em`},children:`k`}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.0278em`},children:`O`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3117em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`-0.0278em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mathnormal mtight`,children:`i`})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.1389em`},children:`F`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.3117em`},children:n.jsxs(t.span,{style:{top:`-2.55em`,marginLeft:`-0.1389em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mathnormal mtight`,children:`i`})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.15em`},children:n.jsx(t.span,{})})})]})})]}),n.jsx(t.span,{className:`mclose`,children:`)`})]})]})]})}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Reflection`,src:a,title:`Reflection`})}),`
`,n.jsx(t.h2,{id:`riper-5`,children:`RIPER-5`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/johnpeterman72/cursor_memory_riper_framework`,children:`RIPER-5`}),`
给 AI 规定了 `,n.jsx(t.a,{href:`/ai/prompt/recipes/riper-5`,children:`5 种行为模式`}),`：`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">&quot;ENTER RESEARCH MODE&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> // 进入研究模式</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">&quot;ENTER INNOVATE MODE&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> // 进入创新模式</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">&quot;ENTER PLAN MODE&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> // 进入规划模式</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">&quot;ENTER EXECUTE MODE&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> // 进入执行模式</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">&quot;ENTER REVIEW MODE&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> // 进入审查模式</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`ralph-loop`,children:`Ralph Loop`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://mp.weixin.qq.com/s/K4ZUGBzT0s9RwFlaYcuHiA`,children:`Ralph loop`}),`:`]}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`明确任务 + 完成条件: 定义可验证的 (verifiable) 成功标准.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Stop`}),` hook 阻止提前退出: 未达标时强制继续.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`max-iterations`}),` 安全阀: 防止无限循环.`]}),`
`]}),`
`,n.jsxs(t.p,{children:[`智能体会维护以下`,n.jsx(t.a,{href:`/ai/prompt/recipes/ralph`,children:`关键文件`}),`:`]}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`prd.json`}),`: 结构化的任务清单. 智能体每完成一个子项, 就会在该文件中标记 `,n.jsx(t.code,{children:`passes: true`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`progress.txt`}),`: 追加形式的日志文件, 记录了每一轮迭代的尝试、遇到的坑以及已经确认的模式.`]}),`
`,n.jsx(t.li,{children:`Git 提交记录: 循环被要求在每一步成功后进行提交.`}),`
`]}),`
`,n.jsx(t.h2,{id:`debug`,children:`Debug`}),`
`,n.jsxs(t.p,{children:[`Cursor `,n.jsx(t.a,{href:`https://cursor.com/blog/agent-best-practices#bug-debug-mode`,children:`debug mode`}),`:`]}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Assume: 生成多个假设`}),`
`,n.jsx(t.li,{children:`Log: 进行日志埋点`}),`
`,n.jsx(t.li,{children:`Collect: 收集运行时数据 (log, trace, profile)`}),`
`,n.jsx(t.li,{children:`Locate: 复现 bug, 分析实际行为, 精准定位根本原因`}),`
`,n.jsx(t.li,{children:`Fix: 基于证据, 进行有针对性的修复`}),`
`]}),`
`,n.jsx(t.h2,{id:`tdd`,children:`TDD`}),`
`,n.jsxs(t.p,{children:[`模型通过强化学习, 利用 `,n.jsx(t.code,{children:`尝试 -> 反馈 -> 调整`}),` 循环, 实现 agentic 能力.
提供清晰的成功标准, 允许试错的使用方式, 与智能体训练过程相契合.`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://cursor.com/cn/blog/agent-best-practices`,children:`Test-driven development`}),`:`]}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Write tests:
让智能体根据预期的输入/输出对编写测试.
明确说明在做 TDD, 避免 agent 为尚不存在的功能编写模拟实现.`}),`
`,n.jsx(t.li,{children:`Run tests:
让智能体运行测试并确认测试确实失败.
明确说明在这个阶段不要编写实现代码.`}),`
`,n.jsx(t.li,{children:`Commit tests.`}),`
`,n.jsx(t.li,{children:`Write code:
让智能体编写能通过测试的代码，并指示它不要修改测试.
告诉它持续迭代, 直到所有测试通过.`}),`
`,n.jsx(t.li,{children:`Submit code.`}),`
`]}),`
`,n.jsx(t.h2,{id:`actions`,children:`Actions`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Claude Code action `,n.jsx(t.a,{href:`https://github.com/anthropics/claude-code-action/blob/main/docs/solutions.md`,children:`solutions`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Cursor agent `,n.jsx(t.a,{href:`https://cursor.com/docs/cli/cookbook/code-review`,children:`cookbook`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`OpenAI agents `,n.jsx(t.a,{href:`https://cookbook.openai.com/topic/agents`,children:`cookbook`})]}),`
`,n.jsxs(t.li,{children:[`Vibe coding `,n.jsx(t.a,{href:`https://github.com/tukuaiai/vibe-coding-cn`,children:`guide`})]}),`
`,n.jsxs(t.li,{children:[`First-principles agentic coding `,n.jsx(t.a,{href:`https://mp.weixin.qq.com/s/a5UDlkD6Db2kKCAj7LN6gQ`,children:`guide`})]}),`
`]})]})}function d(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(u,{...e})}):u(e)}var f=new Date(1798796683e3);export{s as _markdown,d as default,o as frontmatter,f as lastModified,c as structuredData,l as toc};