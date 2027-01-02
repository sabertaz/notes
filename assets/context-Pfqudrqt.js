import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/context-engineering-DcKQdPke.jpg`,i=`/notes/assets/memory-system-Bs4IX3_q.png`,a=`/notes/assets/memory-manager-CXdv8P-r.png`,o={title:`Context`,tags:[`AI`,`Generative AI`,`LLM`,`Agent`,`Context`]};function s(e){return t()?n.jsxs(n.Fragment,{children:[`注意力计算复杂度是 $O(n^2)$, 且是稀疏的 (模型不会均匀地关注所有输入):

- 上下文窗口受硬件边界限制.
- 有效上下文小于标称上下文: coding agent 只能有效利用其中的 10-15 $\\%$.
- \`Lost in the middle\`: 中间内容容易被忽略, 更关注开头和结尾.

## Engineering [#engineering]

LLM 并未统一利用其上下文,
它们的准确性和可靠性会[随着输入令牌数量的增加而下降](https://research.trychroma.com/context-rot),
称之为上下文腐烂 (\`Context Rot\`).

因此, 仅仅在模型的上下文中拥有相关信息是不够的:
信息的呈现方式对性能有显著影响.
这凸显了 \`上下文工程\` 的必要性,
优化相关信息的数量并最小化不相关上下文以实现可靠的性能.

[![Context Engineering](<`,r.src??r,`>)](https://addyo.substack.com/p/how-good-is-ai-at-coding-react-really)

### Pipeline [#pipeline]

1. Gather:
   - System instructions
   - Tool definitions
   - Few-shot examples
   - User prompt
   - Conversation history
   - Short-term memory
   - Long-term memory
   - External knowledge
   - Tool outputs
   - Subagent outputs
   - Artifacts
2. Select: 根据相关性和时效性对候选信息进行评分和选择, 是整个流水线的核心, 直接决定了最终上下文的质量
3. Structure: 将选中的信息组织成结构化的上下文模板
4. Compress: 对超限上下文进行压缩处理

### Plan [#plan]

[Planning with files](https://github.com/OthmanAdi/planning-with-files)
in [\`Manus\`](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus):

1. Design around **KV-cache**:
   - 稳定内容放前面: system prompt, tool definitions.
   - 动态内容放后面: chat history, user input.
   - 避免在稳定前缀中插入可变内容: e.g. 禁止在 system prompt 中插入时间戳.
2. **Plan** is required
3. **Files** are memory
4. Don't get few-shotted: get rid of repetitive actions
5. Manipulate attention through **recitation**

\`\`\`md
Start of context: [Original goal - far away, forgotten]
...many tool calls...
End of context: [Recently read task_plan.md - gets ATTENTION!]
\`\`\`

### Cache [#cache]

Treat context as [append-only log](https://github.com/shareAI-lab/learn-claude-code/blob/main/articles/%E4%B8%8A%E4%B8%8B%E6%96%87%E7%BC%93%E5%AD%98%E7%BB%8F%E6%B5%8E%E5%AD%A6.md),
not editable document:

| Anti-Pattern          | Effect                             | Cost Multiplier            |
| --------------------- | ---------------------------------- | -------------------------- |
| Dynamic system prompt | 100% cache miss                    | **20-50x**                 |
| Sliding window        | 100% cache miss                    | **30-50x**                 |
| Message compression   | Invalidates from replacement point | **5-15x**                  |
| Message editing       | Invalidates from edit point        | **10-30x**                 |
| Multi-agent full mesh | Context explosion                  | **3-4x** (vs single agent) |

:::caution[MCP]

MCP 服务器可通过 \`notifications/tools/list_changed\` 随时更改提供的工具列表.
在长对话中响应此通知可能会导致代价高昂的[缓存未命中](https://openai.com/index/unrolling-the-codex-agent-loop).

:::

### Reduction [#reduction]

减少上下文中的信息量:

1. Keep-N: 只保留前 N 个字符或关键片段作为预览, 原始完整内容被移除.
2. 总结摘要: 使用 LLM 对整段内容进行总结摘要, 保留关键信息, 丢弃细节.

\`\`\`python
from langchain.agents import create_agent
from langchain.agents.middleware import SummarizationMiddleware

agent = create_agent(
    model="gpt-4o",
    middleware=[
        SummarizationMiddleware(
            model="gpt-4o-mini",
            max_tokens_before_summary=4000, # 4000 tokens 时触发摘要
            messages_to_keep=20,            # 摘要后保留最后 20 条消息
        ),
    ],
)
\`\`\`

### Offloading [#offloading]

原始完整内容被卸载到外部存储 (e.g. 文件系统, 数据库), 消息中只保留最小必要的引用 (e.g 文件路径, UUID).
当需要完整内容时, 可以通过引用重新加载.

### Isolation [#isolation]

通过多智能体架构 (Multi-Agent), 将上下文拆分到不同的子智能体中.
主智能体编写任务指令, 子智能体的整个上下文仅由该指令组成, 主智能体只需要最终结果.

### Failure [#failure]

- Poisoning: 错误信息 -> 上下文验证和隔离
- Distraction: 累计信息 -> 上下文摘要
- Confusion: 无关信息 -> 上下文动态载入
- Clash: 冲突信息 -> 上下文修剪和外卸

## Session [#session]

Immediate dialogue history and working memory for single and continuous conversation.

### Events [#events]

Chronological history:

- User input.
- Agent response.
- Tool call.
- Tool output.

### State [#state]

Working memory and scratchpad stores and updates dynamic details during conversation.

### Compression [#compression]

由于上下文窗口限制、API 费用、生成延迟、生成质量等因素,
过多的上下文会显著增加成本、延迟、噪声和误差,
需要对会话进行压缩:

- Keep last N turns.
- Token-based truncation.
- Recursive summarization.
- Trigger: count, time, event.

Pi [\`compaction\`](https://github.com/earendil-works/pi/blob/main/packages/agent/src/harness/compaction/compaction.ts):

1. 管线: \`shouldCompact()\` → \`prepareCompaction()\` → \`compact()\` → \`generateSummary()\`
2. 触发: \`contextTokens > contextWindow - reserveTokens\` (\`reserveTokens\` 默认 16K)
3. Token 估算: \`chars / 4\` 启发式.
4. 切割点: 从尾部向前累积 token, 在 \`keepRecentTokens\` (默认 20K) 处找合法边界切割, 禁止在 \`toolResult\` 链中间切割
5. 增量摘要: 有前次压缩摘要时用 \`UPDATE_SUMMARIZATION_PROMPT\` 增量合并, 而非重新摘要
6. Turn 拆分: 单轮过大时拆为前缀 (摘要) + 后缀 (保留), 前缀独立生成摘要
7. 文件追踪: 跨压缩周期追踪 \`readFiles\` / \`modifiedFiles\`, 从前次压缩条目继承

## Memory [#memory]

- Working memory: 即时信息
- Short-term memory: 会话信息
- Long-term memory: 用户偏好, 历史交互, 一般知识
- Persona memory: 角色信息
- Episodic memory: 工作流与情景信息
- Entity memory: 实体与事件信息

### System [#system]

[Memory system](https://cookbook.openai.com/examples/agents_sdk/context_personalization#memory-guardrails):

- Repeatable memory loop: inject → reason → distill → consolidate.
- Enforce precedence: current user message > session context > memory.

[![Memory System](<`,i.src??i,`>)](https://www.kaggle.com/whitepaper-context-engineering-sessions-and-memory)

### Manager [#manager]

- Extraction: distill key information.
- Consolidation: merge and deduplicate.
- Storage: persist to database.
- Retrieval: fetch relevant memories.

[![Memory Manager](<`,a.src??a,`>)](https://www.kaggle.com/whitepaper-context-engineering-sessions-and-memory)

### Consolidation [#consolidation]

记忆管理最复杂的部分:

- Duplication.
- Conflict: low confidence.
- Irrelevance: time-based decay.
- Evolution.

### Trigger [#trigger]

- Session completion.
- Turn cadence: e.g. every 5 turns.
- Real-time: every single turn.
- Explicit command: \`remember this\`.

### Retrieval [#retrieval]

- Relevance: semantic similarity.
- Recency: time-based decay.
- Importance.

### Personalization [#personalization]

Meta-prompting for [memory extraction](https://cookbook.openai.com/examples/agents_sdk/context_personalization#2-shape-of-a-memory):

\`\`\`md
You are a [USE CASE] agent whose goal is [GOAL].
What information would be important to keep in working memory during a single session?
List both fixed attributes (always needed) and inferred attributes (derived from user behavior or context).
\`\`\`

### Evaluation [#evaluation]

- Precision: 准确率.
- Recall: 召回率.
- F1 score: 准确率与召回率的调和平均值.
- Latency.

## Dynamic Discovery [#dynamic-discovery]

Dynamic context [discovery](https://cursor.com/cn/blog/dynamic-context-discovery):

- 工具响应 -> 文件.
- 终端会话 -> 文件.
- 上下文压缩时引用对话历史.
- 按需加载.
- 渐进式披露.

## References [#references]

- Context engineering [whitepaper](https://www.kaggle.com/whitepaper-context-engineering-sessions-and-memory).
- Memory [system](https://mp.weixin.qq.com/s/mftM6jr0YiFxRATeNvm5Qg).
`]}):null}var c=e=>[{content:`注意力计算复杂度是 $O(n^2)$, 且是稀疏的 (模型不会均匀地关注所有输入):`},{content:`上下文窗口受硬件边界限制.`},{content:`有效上下文小于标称上下文: coding agent 只能有效利用其中的 10-15 $\\%$.`},{content:"`Lost in the middle`: 中间内容容易被忽略, 更关注开头和结尾."},{content:`Engineering`,id:`engineering`},{content:`LLM 并未统一利用其上下文,
它们的准确性和可靠性会随着输入令牌数量的增加而下降,
称之为上下文腐烂 (\`Context Rot\`).`},{content:`因此, 仅仅在模型的上下文中拥有相关信息是不够的:
信息的呈现方式对性能有显著影响.
这凸显了 \`上下文工程\` 的必要性,
优化相关信息的数量并最小化不相关上下文以实现可靠的性能.`},{content:`Pipeline`,id:`pipeline`},{content:`Gather:`},{content:`System instructions`},{content:`Tool definitions`},{content:`Few-shot examples`},{content:`User prompt`},{content:`Conversation history`},{content:`Short-term memory`},{content:`Long-term memory`},{content:`External knowledge`},{content:`Tool outputs`},{content:`Subagent outputs`},{content:`Artifacts`},{content:`Select: 根据相关性和时效性对候选信息进行评分和选择, 是整个流水线的核心, 直接决定了最终上下文的质量`},{content:`Structure: 将选中的信息组织成结构化的上下文模板`},{content:`Compress: 对超限上下文进行压缩处理`},{content:`Plan`,id:`plan`},{content:"Planning with files\nin `Manus`:"},{content:`Design around **KV-cache**:`},{content:`稳定内容放前面: system prompt, tool definitions.`},{content:`动态内容放后面: chat history, user input.`},{content:`避免在稳定前缀中插入可变内容: e.g. 禁止在 system prompt 中插入时间戳.`},{content:`**Plan** is required`},{content:`**Files** are memory`},{content:`Don't get few-shotted: get rid of repetitive actions`},{content:`Manipulate attention through **recitation**`},{content:`Cache`,id:`cache`},{content:`Treat context as append-only log,
not editable document:`},{content:`| Anti-Pattern          | Effect          | Cost Multiplier |
| --------------------- | --------------- | --------------- |
| Dynamic system prompt | 100% cache miss | **20-50x**      |`,table:`table-0`},{content:`| Anti-Pattern   | Effect          | Cost Multiplier |
| -------------- | --------------- | --------------- |
| Sliding window | 100% cache miss | **30-50x**      |`,table:`table-0`},{content:`| Anti-Pattern        | Effect                             | Cost Multiplier |
| ------------------- | ---------------------------------- | --------------- |
| Message compression | Invalidates from replacement point | **5-15x**       |`,table:`table-0`},{content:`| Anti-Pattern    | Effect                      | Cost Multiplier |
| --------------- | --------------------------- | --------------- |
| Message editing | Invalidates from edit point | **10-30x**      |`,table:`table-0`},{content:`| Anti-Pattern          | Effect            | Cost Multiplier            |
| --------------------- | ----------------- | -------------------------- |
| Multi-agent full mesh | Context explosion | **3-4x** (vs single agent) |`,table:`table-0`},{content:"MCP 服务器可通过 `notifications/tools/list_changed` 随时更改提供的工具列表.\n在长对话中响应此通知可能会导致代价高昂的缓存未命中."},{content:`Reduction`,id:`reduction`},{content:`减少上下文中的信息量:`},{content:`Keep-N: 只保留前 N 个字符或关键片段作为预览, 原始完整内容被移除.`},{content:`总结摘要: 使用 LLM 对整段内容进行总结摘要, 保留关键信息, 丢弃细节.`},{content:`Offloading`,id:`offloading`},{content:`原始完整内容被卸载到外部存储 (e.g. 文件系统, 数据库), 消息中只保留最小必要的引用 (e.g 文件路径, UUID).
当需要完整内容时, 可以通过引用重新加载.`},{content:`Isolation`,id:`isolation`},{content:`通过多智能体架构 (Multi-Agent), 将上下文拆分到不同的子智能体中.
主智能体编写任务指令, 子智能体的整个上下文仅由该指令组成, 主智能体只需要最终结果.`},{content:`Failure`,id:`failure`},{content:`Poisoning: 错误信息 -> 上下文验证和隔离`},{content:`Distraction: 累计信息 -> 上下文摘要`},{content:`Confusion: 无关信息 -> 上下文动态载入`},{content:`Clash: 冲突信息 -> 上下文修剪和外卸`},{content:`Session`,id:`session`},{content:`Immediate dialogue history and working memory for single and continuous conversation.`},{content:`Events`,id:`events`},{content:`Chronological history:`},{content:`User input.`},{content:`Agent response.`},{content:`Tool call.`},{content:`Tool output.`},{content:`State`,id:`state`},{content:`Working memory and scratchpad stores and updates dynamic details during conversation.`},{content:`Compression`,id:`compression`},{content:`由于上下文窗口限制、API 费用、生成延迟、生成质量等因素,
过多的上下文会显著增加成本、延迟、噪声和误差,
需要对会话进行压缩:`},{content:`Keep last N turns.`},{content:`Token-based truncation.`},{content:`Recursive summarization.`},{content:`Trigger: count, time, event.`},{content:"Pi `compaction`:"},{content:"管线: `shouldCompact()` → `prepareCompaction()` → `compact()` → `generateSummary()`"},{content:"触发: `contextTokens > contextWindow - reserveTokens` (`reserveTokens` 默认 16K)"},{content:"Token 估算: `chars / 4` 启发式."},{content:"切割点: 从尾部向前累积 token, 在 `keepRecentTokens` (默认 20K) 处找合法边界切割, 禁止在 `toolResult` 链中间切割"},{content:"增量摘要: 有前次压缩摘要时用 `UPDATE_SUMMARIZATION_PROMPT` 增量合并, 而非重新摘要"},{content:`Turn 拆分: 单轮过大时拆为前缀 (摘要) + 后缀 (保留), 前缀独立生成摘要`},{content:"文件追踪: 跨压缩周期追踪 `readFiles` / `modifiedFiles`, 从前次压缩条目继承"},{content:`Memory`,id:`memory`},{content:`Working memory: 即时信息`},{content:`Short-term memory: 会话信息`},{content:`Long-term memory: 用户偏好, 历史交互, 一般知识`},{content:`Persona memory: 角色信息`},{content:`Episodic memory: 工作流与情景信息`},{content:`Entity memory: 实体与事件信息`},{content:`System`,id:`system`},{content:`Memory system:`},{content:`Repeatable memory loop: inject → reason → distill → consolidate.`},{content:`Enforce precedence: current user message > session context > memory.`},{content:`Manager`,id:`manager`},{content:`Extraction: distill key information.`},{content:`Consolidation: merge and deduplicate.`},{content:`Storage: persist to database.`},{content:`Retrieval: fetch relevant memories.`},{content:`Consolidation`,id:`consolidation`},{content:`记忆管理最复杂的部分:`},{content:`Duplication.`},{content:`Conflict: low confidence.`},{content:`Irrelevance: time-based decay.`},{content:`Evolution.`},{content:`Trigger`,id:`trigger`},{content:`Session completion.`},{content:`Turn cadence: e.g. every 5 turns.`},{content:`Real-time: every single turn.`},{content:"Explicit command: `remember this`."},{content:`Retrieval`,id:`retrieval`},{content:`Relevance: semantic similarity.`},{content:`Recency: time-based decay.`},{content:`Importance.`},{content:`Personalization`,id:`personalization`},{content:`Meta-prompting for memory extraction:`},{content:`Evaluation`,id:`evaluation`},{content:`Precision: 准确率.`},{content:`Recall: 召回率.`},{content:`F1 score: 准确率与召回率的调和平均值.`},{content:`Latency.`},{content:`Dynamic Discovery`,id:`dynamic-discovery`},{content:`Dynamic context discovery:`},{content:`工具响应 -> 文件.`},{content:`终端会话 -> 文件.`},{content:`上下文压缩时引用对话历史.`},{content:`按需加载.`},{content:`渐进式披露.`},{content:`References`,id:`references`},{content:`Context engineering whitepaper.`},{content:`Memory system.`}],l=e=>[{depth:2,url:`#engineering`,title:n.jsx(n.Fragment,{children:`Engineering`})},{depth:3,url:`#pipeline`,title:n.jsx(n.Fragment,{children:`Pipeline`})},{depth:3,url:`#plan`,title:n.jsx(n.Fragment,{children:`Plan`})},{depth:3,url:`#cache`,title:n.jsx(n.Fragment,{children:`Cache`})},{depth:3,url:`#reduction`,title:n.jsx(n.Fragment,{children:`Reduction`})},{depth:3,url:`#offloading`,title:n.jsx(n.Fragment,{children:`Offloading`})},{depth:3,url:`#isolation`,title:n.jsx(n.Fragment,{children:`Isolation`})},{depth:3,url:`#failure`,title:n.jsx(n.Fragment,{children:`Failure`})},{depth:2,url:`#session`,title:n.jsx(n.Fragment,{children:`Session`})},{depth:3,url:`#events`,title:n.jsx(n.Fragment,{children:`Events`})},{depth:3,url:`#state`,title:n.jsx(n.Fragment,{children:`State`})},{depth:3,url:`#compression`,title:n.jsx(n.Fragment,{children:`Compression`})},{depth:2,url:`#memory`,title:n.jsx(n.Fragment,{children:`Memory`})},{depth:3,url:`#system`,title:n.jsx(n.Fragment,{children:`System`})},{depth:3,url:`#manager`,title:n.jsx(n.Fragment,{children:`Manager`})},{depth:3,url:`#consolidation`,title:n.jsx(n.Fragment,{children:`Consolidation`})},{depth:3,url:`#trigger`,title:n.jsx(n.Fragment,{children:`Trigger`})},{depth:3,url:`#retrieval`,title:n.jsx(n.Fragment,{children:`Retrieval`})},{depth:3,url:`#personalization`,title:n.jsx(n.Fragment,{children:`Personalization`})},{depth:3,url:`#evaluation`,title:n.jsx(n.Fragment,{children:`Evaluation`})},{depth:2,url:`#dynamic-discovery`,title:n.jsx(n.Fragment,{children:`Dynamic Discovery`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function u(e){let t={a:`a`,annotation:`annotation`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,math:`math`,mi:`mi`,mn:`mn`,mo:`mo`,mrow:`mrow`,msup:`msup`,ol:`ol`,p:`p`,pre:`pre`,semantics:`semantics`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{CalloutContainer:o,CalloutDescription:s,CalloutTitle:c}=t;return o||f(`CalloutContainer`,!0),s||f(`CalloutDescription`,!0),c||f(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(t.p,{children:[`注意力计算复杂度是 `,n.jsxs(t.span,{className:`katex`,children:[n.jsx(t.span,{className:`katex-mathml`,children:n.jsx(t.math,{xmlns:`http://www.w3.org/1998/Math/MathML`,children:n.jsxs(t.semantics,{children:[n.jsxs(t.mrow,{children:[n.jsx(t.mi,{children:`O`}),n.jsx(t.mo,{stretchy:`false`,children:`(`}),n.jsxs(t.msup,{children:[n.jsx(t.mi,{children:`n`}),n.jsx(t.mn,{children:`2`})]}),n.jsx(t.mo,{stretchy:`false`,children:`)`})]}),n.jsx(t.annotation,{encoding:`application/x-tex`,children:`O(n^2)`})]})})}),n.jsx(t.span,{className:`katex-html`,"aria-hidden":`true`,children:n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`1.0641em`,verticalAlign:`-0.25em`}}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.0278em`},children:`O`}),n.jsx(t.span,{className:`mopen`,children:`(`}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord mathnormal`,children:`n`}),n.jsx(t.span,{className:`msupsub`,children:n.jsx(t.span,{className:`vlist-t`,children:n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.8141em`},children:n.jsxs(t.span,{style:{top:`-3.063em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:`2`})})]})})})})})]}),n.jsx(t.span,{className:`mclose`,children:`)`})]})})]}),`, 且是稀疏的 (模型不会均匀地关注所有输入):`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`上下文窗口受硬件边界限制.`}),`
`,n.jsxs(t.li,{children:[`有效上下文小于标称上下文: coding agent 只能有效利用其中的 10-15 `,n.jsxs(t.span,{className:`katex`,children:[n.jsx(t.span,{className:`katex-mathml`,children:n.jsx(t.math,{xmlns:`http://www.w3.org/1998/Math/MathML`,children:n.jsxs(t.semantics,{children:[n.jsx(t.mrow,{children:n.jsx(t.mi,{mathvariant:`normal`,children:`%`})}),n.jsx(t.annotation,{encoding:`application/x-tex`,children:`\\%`})]})})}),n.jsx(t.span,{className:`katex-html`,"aria-hidden":`true`,children:n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`0.8056em`,verticalAlign:`-0.0556em`}}),n.jsx(t.span,{className:`mord`,children:`%`})]})})]}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Lost in the middle`}),`: 中间内容容易被忽略, 更关注开头和结尾.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`engineering`,children:`Engineering`}),`
`,n.jsxs(t.p,{children:[`LLM 并未统一利用其上下文,
它们的准确性和可靠性会`,n.jsx(t.a,{href:`https://research.trychroma.com/context-rot`,children:`随着输入令牌数量的增加而下降`}),`,
称之为上下文腐烂 (`,n.jsx(t.code,{children:`Context Rot`}),`).`]}),`
`,n.jsxs(t.p,{children:[`因此, 仅仅在模型的上下文中拥有相关信息是不够的:
信息的呈现方式对性能有显著影响.
这凸显了 `,n.jsx(t.code,{children:`上下文工程`}),` 的必要性,
优化相关信息的数量并最小化不相关上下文以实现可靠的性能.`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://addyo.substack.com/p/how-good-is-ai-at-coding-react-really`,children:n.jsx(t.img,{alt:`Context Engineering`,src:r})})}),`
`,n.jsx(t.h3,{id:`pipeline`,children:`Pipeline`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`Gather:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`System instructions`}),`
`,n.jsx(t.li,{children:`Tool definitions`}),`
`,n.jsx(t.li,{children:`Few-shot examples`}),`
`,n.jsx(t.li,{children:`User prompt`}),`
`,n.jsx(t.li,{children:`Conversation history`}),`
`,n.jsx(t.li,{children:`Short-term memory`}),`
`,n.jsx(t.li,{children:`Long-term memory`}),`
`,n.jsx(t.li,{children:`External knowledge`}),`
`,n.jsx(t.li,{children:`Tool outputs`}),`
`,n.jsx(t.li,{children:`Subagent outputs`}),`
`,n.jsx(t.li,{children:`Artifacts`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`Select: 根据相关性和时效性对候选信息进行评分和选择, 是整个流水线的核心, 直接决定了最终上下文的质量`}),`
`,n.jsx(t.li,{children:`Structure: 将选中的信息组织成结构化的上下文模板`}),`
`,n.jsx(t.li,{children:`Compress: 对超限上下文进行压缩处理`}),`
`]}),`
`,n.jsx(t.h3,{id:`plan`,children:`Plan`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/OthmanAdi/planning-with-files`,children:`Planning with files`}),`
in `,n.jsx(t.a,{href:`https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus`,children:n.jsx(t.code,{children:`Manus`})}),`:`]}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`Design around `,n.jsx(t.strong,{children:`KV-cache`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`稳定内容放前面: system prompt, tool definitions.`}),`
`,n.jsx(t.li,{children:`动态内容放后面: chat history, user input.`}),`
`,n.jsx(t.li,{children:`避免在稳定前缀中插入可变内容: e.g. 禁止在 system prompt 中插入时间戳.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Plan`}),` is required`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Files`}),` are memory`]}),`
`,n.jsx(t.li,{children:`Don't get few-shotted: get rid of repetitive actions`}),`
`,n.jsxs(t.li,{children:[`Manipulate attention through `,n.jsx(t.strong,{children:`recitation`})]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Start of context: [Original goal - far away, forgotten]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">...many tool calls...</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">End of context: [Recently read task_plan.md - gets ATTENTION!]</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`cache`,children:`Cache`}),`
`,n.jsxs(t.p,{children:[`Treat context as `,n.jsx(t.a,{href:`https://github.com/shareAI-lab/learn-claude-code/blob/main/articles/%E4%B8%8A%E4%B8%8B%E6%96%87%E7%BC%93%E5%AD%98%E7%BB%8F%E6%B5%8E%E5%AD%A6.md`,children:`append-only log`}),`,
not editable document:`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:`Anti-Pattern`}),n.jsx(t.th,{children:`Effect`}),n.jsx(t.th,{children:`Cost Multiplier`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Dynamic system prompt`}),n.jsx(t.td,{children:`100% cache miss`}),n.jsx(t.td,{children:n.jsx(t.strong,{children:`20-50x`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Sliding window`}),n.jsx(t.td,{children:`100% cache miss`}),n.jsx(t.td,{children:n.jsx(t.strong,{children:`30-50x`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Message compression`}),n.jsx(t.td,{children:`Invalidates from replacement point`}),n.jsx(t.td,{children:n.jsx(t.strong,{children:`5-15x`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Message editing`}),n.jsx(t.td,{children:`Invalidates from edit point`}),n.jsx(t.td,{children:n.jsx(t.strong,{children:`10-30x`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Multi-agent full mesh`}),n.jsx(t.td,{children:`Context explosion`}),n.jsxs(t.td,{children:[n.jsx(t.strong,{children:`3-4x`}),` (vs single agent)`]})]})]})]}),`
`,n.jsxs(o,{type:`warning`,children:[n.jsx(c,{children:`MCP`}),n.jsx(s,{children:n.jsxs(t.p,{children:[`MCP 服务器可通过 `,n.jsx(t.code,{children:`notifications/tools/list_changed`}),` 随时更改提供的工具列表.
在长对话中响应此通知可能会导致代价高昂的`,n.jsx(t.a,{href:`https://openai.com/index/unrolling-the-codex-agent-loop`,children:`缓存未命中`}),`.`]})})]}),`
`,n.jsx(t.h3,{id:`reduction`,children:`Reduction`}),`
`,n.jsx(t.p,{children:`减少上下文中的信息量:`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Keep-N: 只保留前 N 个字符或关键片段作为预览, 原始完整内容被移除.`}),`
`,n.jsx(t.li,{children:`总结摘要: 使用 LLM 对整段内容进行总结摘要, 保留关键信息, 丢弃细节.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">langchain</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">agents </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">create_agent</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">langchain</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">agents</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">middleware </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SummarizationMiddleware</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">agent </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">create_agent</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    model</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;gpt-4o&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    middleware</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        SummarizationMiddleware</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            model</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;gpt-4o-mini&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            max_tokens_before_summary</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4000</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 4000 tokens 时触发摘要</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            messages_to_keep</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">20</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,            </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 摘要后保留最后 20 条消息</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        )</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    ]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`offloading`,children:`Offloading`}),`
`,n.jsx(t.p,{children:`原始完整内容被卸载到外部存储 (e.g. 文件系统, 数据库), 消息中只保留最小必要的引用 (e.g 文件路径, UUID).
当需要完整内容时, 可以通过引用重新加载.`}),`
`,n.jsx(t.h3,{id:`isolation`,children:`Isolation`}),`
`,n.jsx(t.p,{children:`通过多智能体架构 (Multi-Agent), 将上下文拆分到不同的子智能体中.
主智能体编写任务指令, 子智能体的整个上下文仅由该指令组成, 主智能体只需要最终结果.`}),`
`,n.jsx(t.h3,{id:`failure`,children:`Failure`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Poisoning: 错误信息 -> 上下文验证和隔离`}),`
`,n.jsx(t.li,{children:`Distraction: 累计信息 -> 上下文摘要`}),`
`,n.jsx(t.li,{children:`Confusion: 无关信息 -> 上下文动态载入`}),`
`,n.jsx(t.li,{children:`Clash: 冲突信息 -> 上下文修剪和外卸`}),`
`]}),`
`,n.jsx(t.h2,{id:`session`,children:`Session`}),`
`,n.jsx(t.p,{children:`Immediate dialogue history and working memory for single and continuous conversation.`}),`
`,n.jsx(t.h3,{id:`events`,children:`Events`}),`
`,n.jsx(t.p,{children:`Chronological history:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`User input.`}),`
`,n.jsx(t.li,{children:`Agent response.`}),`
`,n.jsx(t.li,{children:`Tool call.`}),`
`,n.jsx(t.li,{children:`Tool output.`}),`
`]}),`
`,n.jsx(t.h3,{id:`state`,children:`State`}),`
`,n.jsx(t.p,{children:`Working memory and scratchpad stores and updates dynamic details during conversation.`}),`
`,n.jsx(t.h3,{id:`compression`,children:`Compression`}),`
`,n.jsx(t.p,{children:`由于上下文窗口限制、API 费用、生成延迟、生成质量等因素,
过多的上下文会显著增加成本、延迟、噪声和误差,
需要对会话进行压缩:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Keep last N turns.`}),`
`,n.jsx(t.li,{children:`Token-based truncation.`}),`
`,n.jsx(t.li,{children:`Recursive summarization.`}),`
`,n.jsx(t.li,{children:`Trigger: count, time, event.`}),`
`]}),`
`,n.jsxs(t.p,{children:[`Pi `,n.jsx(t.a,{href:`https://github.com/earendil-works/pi/blob/main/packages/agent/src/harness/compaction/compaction.ts`,children:n.jsx(t.code,{children:`compaction`})}),`:`]}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`管线: `,n.jsx(t.code,{children:`shouldCompact()`}),` → `,n.jsx(t.code,{children:`prepareCompaction()`}),` → `,n.jsx(t.code,{children:`compact()`}),` → `,n.jsx(t.code,{children:`generateSummary()`})]}),`
`,n.jsxs(t.li,{children:[`触发: `,n.jsx(t.code,{children:`contextTokens > contextWindow - reserveTokens`}),` (`,n.jsx(t.code,{children:`reserveTokens`}),` 默认 16K)`]}),`
`,n.jsxs(t.li,{children:[`Token 估算: `,n.jsx(t.code,{children:`chars / 4`}),` 启发式.`]}),`
`,n.jsxs(t.li,{children:[`切割点: 从尾部向前累积 token, 在 `,n.jsx(t.code,{children:`keepRecentTokens`}),` (默认 20K) 处找合法边界切割, 禁止在 `,n.jsx(t.code,{children:`toolResult`}),` 链中间切割`]}),`
`,n.jsxs(t.li,{children:[`增量摘要: 有前次压缩摘要时用 `,n.jsx(t.code,{children:`UPDATE_SUMMARIZATION_PROMPT`}),` 增量合并, 而非重新摘要`]}),`
`,n.jsx(t.li,{children:`Turn 拆分: 单轮过大时拆为前缀 (摘要) + 后缀 (保留), 前缀独立生成摘要`}),`
`,n.jsxs(t.li,{children:[`文件追踪: 跨压缩周期追踪 `,n.jsx(t.code,{children:`readFiles`}),` / `,n.jsx(t.code,{children:`modifiedFiles`}),`, 从前次压缩条目继承`]}),`
`]}),`
`,n.jsx(t.h2,{id:`memory`,children:`Memory`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Working memory: 即时信息`}),`
`,n.jsx(t.li,{children:`Short-term memory: 会话信息`}),`
`,n.jsx(t.li,{children:`Long-term memory: 用户偏好, 历史交互, 一般知识`}),`
`,n.jsx(t.li,{children:`Persona memory: 角色信息`}),`
`,n.jsx(t.li,{children:`Episodic memory: 工作流与情景信息`}),`
`,n.jsx(t.li,{children:`Entity memory: 实体与事件信息`}),`
`]}),`
`,n.jsx(t.h3,{id:`system`,children:`System`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://cookbook.openai.com/examples/agents_sdk/context_personalization#memory-guardrails`,children:`Memory system`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Repeatable memory loop: inject → reason → distill → consolidate.`}),`
`,n.jsx(t.li,{children:`Enforce precedence: current user message > session context > memory.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://www.kaggle.com/whitepaper-context-engineering-sessions-and-memory`,children:n.jsx(t.img,{alt:`Memory System`,src:i})})}),`
`,n.jsx(t.h3,{id:`manager`,children:`Manager`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Extraction: distill key information.`}),`
`,n.jsx(t.li,{children:`Consolidation: merge and deduplicate.`}),`
`,n.jsx(t.li,{children:`Storage: persist to database.`}),`
`,n.jsx(t.li,{children:`Retrieval: fetch relevant memories.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://www.kaggle.com/whitepaper-context-engineering-sessions-and-memory`,children:n.jsx(t.img,{alt:`Memory Manager`,src:a})})}),`
`,n.jsx(t.h3,{id:`consolidation`,children:`Consolidation`}),`
`,n.jsx(t.p,{children:`记忆管理最复杂的部分:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Duplication.`}),`
`,n.jsx(t.li,{children:`Conflict: low confidence.`}),`
`,n.jsx(t.li,{children:`Irrelevance: time-based decay.`}),`
`,n.jsx(t.li,{children:`Evolution.`}),`
`]}),`
`,n.jsx(t.h3,{id:`trigger`,children:`Trigger`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Session completion.`}),`
`,n.jsx(t.li,{children:`Turn cadence: e.g. every 5 turns.`}),`
`,n.jsx(t.li,{children:`Real-time: every single turn.`}),`
`,n.jsxs(t.li,{children:[`Explicit command: `,n.jsx(t.code,{children:`remember this`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`retrieval`,children:`Retrieval`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Relevance: semantic similarity.`}),`
`,n.jsx(t.li,{children:`Recency: time-based decay.`}),`
`,n.jsx(t.li,{children:`Importance.`}),`
`]}),`
`,n.jsx(t.h3,{id:`personalization`,children:`Personalization`}),`
`,n.jsxs(t.p,{children:[`Meta-prompting for `,n.jsx(t.a,{href:`https://cookbook.openai.com/examples/agents_sdk/context_personalization#2-shape-of-a-memory`,children:`memory extraction`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">You are a [USE CASE] agent whose goal is [GOAL].</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">What information would be important to keep in working memory during a single session?</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">List both fixed attributes (always needed) and inferred attributes (derived from user behavior or context).</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`evaluation`,children:`Evaluation`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Precision: 准确率.`}),`
`,n.jsx(t.li,{children:`Recall: 召回率.`}),`
`,n.jsx(t.li,{children:`F1 score: 准确率与召回率的调和平均值.`}),`
`,n.jsx(t.li,{children:`Latency.`}),`
`]}),`
`,n.jsx(t.h2,{id:`dynamic-discovery`,children:`Dynamic Discovery`}),`
`,n.jsxs(t.p,{children:[`Dynamic context `,n.jsx(t.a,{href:`https://cursor.com/cn/blog/dynamic-context-discovery`,children:`discovery`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`工具响应 -> 文件.`}),`
`,n.jsx(t.li,{children:`终端会话 -> 文件.`}),`
`,n.jsx(t.li,{children:`上下文压缩时引用对话历史.`}),`
`,n.jsx(t.li,{children:`按需加载.`}),`
`,n.jsx(t.li,{children:`渐进式披露.`}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Context engineering `,n.jsx(t.a,{href:`https://www.kaggle.com/whitepaper-context-engineering-sessions-and-memory`,children:`whitepaper`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Memory `,n.jsx(t.a,{href:`https://mp.weixin.qq.com/s/mftM6jr0YiFxRATeNvm5Qg`,children:`system`}),`.`]}),`
`]})]})}function d(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(u,{...e})}):u(e)}function f(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var p=new Date(1798796683e3);export{s as _markdown,d as default,o as frontmatter,p as lastModified,c as structuredData,l as toc};