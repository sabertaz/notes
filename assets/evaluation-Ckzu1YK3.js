import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/trace-R7WGbOvq.png`,i=`/notes/assets/trajectory-DSm_v9AH.png`,a={title:`Evaluation`,tags:[`AI`,`Generative AI`,`LLM`,`Agent`,`Evaluation`]};function o(e){return t()?n.jsxs(n.Fragment,{children:[`## Principles [#principles]

Agents [evaluation](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents):

1. Start early.
2. Source realistic tasks from failures.
3. Define unambiguous, robust success criteria.
4. Design graders thoughtfully and combine multiple types (code-based, model-based, human).
5. Make sure the problems are hard enough for model.
6. Iterate on evaluations to improve signal-to-noise ratio.
7. Read transcripts (记录).
8. Pick framework:
   - [\`PromptFoo\`](https://github.com/promptfoo/promptfoo)
   - [Harbor](https://github.com/laude-institute/harbor)
   - [Terminal](https://github.com/laude-institute/terminal-bench)

:::tip[Agent Failure]

智能体的失败通常不是系统崩溃, 而是质量的细微退化,
源于模型权重、训练数据和环境交互的复杂相互作用.
这些失败是**隐晦的**:

- Algorithm bias.
- Factual hallucination.
- Concept drift: 性能随时间推移而下降, 无法发现新问题.
- Emergent unintended behaviors.

:::

## Targets [#targets]

- Effectiveness: goal achievement.
- Efficiency: operational cost.
- Robustness: reliability.
- Safety and alignment: trustworthiness.

## Methods [#methods]

| Method            | 👍 Strengths                    | 👎 Weaknesses                                                |
| ----------------- | ------------------------------- | ------------------------------------------------------------ |
| Automated Metrics | Objective, scalable, efficient  | May not capture full capabilities                            |
| LLM-as-a-Judge    | Consistent, scalable, efficient | May overlook intermediate steps, limited by LLM capabilities |
| Human Evaluation  | Captures nuanced behavior       | Subjective, time-consuming, expensive, difficult to scale    |

## Metrics [#metrics]

### Regression [#regression]

- String-based similarity: ROUGE, \`BLEU\`.
- Embedding-based similarity: \`BERTScore\`, cosine similarity.
- Task-specific benchmarks.

### Performance [#performance]

- Latency: \`P50\`, \`P90\`, \`P99\`.
- Error rate.

### Cost [#cost]

- Tokens per task.
- API cost per run.

### Effectiveness [#effectiveness]

- Task completion rate.
- Tool usage frequency.

### Quality [#quality]

- Correctness.
- Accuracy.
- Relevance.
- Trajectory adherence.

## LLM [#llm]

Robust pairwise comparison:

\`\`\`md
You are an expert evaluator for a customer support chatbot.
Your goal is to assess which of two responses is more helpful, polite, and correct.

[User Query]
"Hi, my order #12345 hasn't arrived yet."

[Answer A]
"I can see that order #12345 is currently out for delivery and should arrive by 5 PM today."

[Answer B]
"Order #12345 is on the truck. It will be there by 5."

Please evaluate which answer is better. Compare them on correctness, helpfulness, and tone.
Provide reasoning and output final decision in JSON object with "winner" key ("A", "B", or "tie") and "rationale" key.
\`\`\`

Critic agent:

\`\`\`md
1. Based on the trace, was the initial plan logical?
2. Was the {tool_A} tool the correct first choice, or should another tool have been used?
3. Were the arguments correct and properly formatted?
\`\`\`

## Human [#human]

Human-in-the-Loop (\`HITL\`):

- Domain expertise: 领域专业知识.
- Interpreting nuance: 解释细微差别.
- Golden set: 将生产故障转化为测试用例.

## Trace [#trace]

When building agents, [trace](https://x.com/hwchase17/status/2010044779225329688) is the source of truth:

- Debugging becomes trace analysis
- Testing becomes evaluation-driven
- Can't set breakpoints in reasoning
- Performance optimization changes: task success rate, reasoning quality, tool usage efficiency

[![Trace](<`,r.src??r,`> "Trace")](https://www.kaggle.com/whitepaper-agent-quality)

## Trajectory [#trajectory]

**Trajectory** is equally important as **final response**:

- Exact match: produce trajectory that perfectly mirrors ideal solution.
- In-order match: complete expected trajectory, while accommodating extra, \`un-penalized\` actions.
- Any-order match: include all necessary actions.
- Precision: relevant tool calls.
- Recall: essential tool calls.

[![Trajectory](<`,i.src??i,`>)](https://www.kaggle.com/whitepaper-agent-companion)

:::tip[Trajectory Score]

1. Response match score.
2. Tool trajectory score.

:::

## Benchmarks [#benchmarks]

[Benchmarks](https://blog.sshh.io/p/understanding-ai-benchmarks):

- Aggregate: Don’t obsess over a 1-2% lead on one benchmark, focus on specific and comprehensive domain.
- Relative: Compare within the same model family or lab, how did the score change from \`v1\` to \`v2\`?
- Verify: The only benchmark that matters at the end of the day is your workload.

## References [#references]

- Agent evaluation [whitepaper](https://www.kaggle.com/whitepaper-agent-companion).
- Agent quality [whitepaper](https://www.kaggle.com/whitepaper-agent-quality).
- Claude Opus 4.5 [system card](https://assets.anthropic.com/m/64823ba7485345a7/Claude-Opus-4-5-System-Card.pdf).
- Autonomous agents [benchmark](https://github.com/GAIR-NLP/AgencyBench).
`]}):null}var s=e=>[{content:`Principles`,id:`principles`},{content:`Agents evaluation:`},{content:`Start early.`},{content:`Source realistic tasks from failures.`},{content:`Define unambiguous, robust success criteria.`},{content:`Design graders thoughtfully and combine multiple types (code-based, model-based, human).`},{content:`Make sure the problems are hard enough for model.`},{content:`Iterate on evaluations to improve signal-to-noise ratio.`},{content:`Read transcripts (记录).`},{content:`Pick framework:`},{content:"`PromptFoo`"},{content:`Harbor`},{content:`Terminal`},{content:`智能体的失败通常不是系统崩溃, 而是质量的细微退化,
源于模型权重、训练数据和环境交互的复杂相互作用.
这些失败是**隐晦的**:`},{content:`Algorithm bias.`},{content:`Factual hallucination.`},{content:`Concept drift: 性能随时间推移而下降, 无法发现新问题.`},{content:`Emergent unintended behaviors.`},{content:`Targets`,id:`targets`},{content:`Effectiveness: goal achievement.`},{content:`Efficiency: operational cost.`},{content:`Robustness: reliability.`},{content:`Safety and alignment: trustworthiness.`},{content:`Methods`,id:`methods`},{content:`| Method            | 👍 Strengths                   | 👎 Weaknesses                     |
| ----------------- | ------------------------------ | --------------------------------- |
| Automated Metrics | Objective, scalable, efficient | May not capture full capabilities |`,table:`table-0`},{content:`| Method         | 👍 Strengths                    | 👎 Weaknesses                                                |
| -------------- | ------------------------------- | ------------------------------------------------------------ |
| LLM-as-a-Judge | Consistent, scalable, efficient | May overlook intermediate steps, limited by LLM capabilities |`,table:`table-0`},{content:`| Method           | 👍 Strengths              | 👎 Weaknesses                                             |
| ---------------- | ------------------------- | --------------------------------------------------------- |
| Human Evaluation | Captures nuanced behavior | Subjective, time-consuming, expensive, difficult to scale |`,table:`table-0`},{content:`Metrics`,id:`metrics`},{content:`Regression`,id:`regression`},{content:"String-based similarity: ROUGE, `BLEU`."},{content:"Embedding-based similarity: `BERTScore`, cosine similarity."},{content:`Task-specific benchmarks.`},{content:`Performance`,id:`performance`},{content:"Latency: `P50`, `P90`, `P99`."},{content:`Error rate.`},{content:`Cost`,id:`cost`},{content:`Tokens per task.`},{content:`API cost per run.`},{content:`Effectiveness`,id:`effectiveness`},{content:`Task completion rate.`},{content:`Tool usage frequency.`},{content:`Quality`,id:`quality`},{content:`Correctness.`},{content:`Accuracy.`},{content:`Relevance.`},{content:`Trajectory adherence.`},{content:`LLM`,id:`llm`},{content:`Robust pairwise comparison:`},{content:`Critic agent:`},{content:`Human`,id:`human`},{content:"Human-in-the-Loop (`HITL`):"},{content:`Domain expertise: 领域专业知识.`},{content:`Interpreting nuance: 解释细微差别.`},{content:`Golden set: 将生产故障转化为测试用例.`},{content:`Trace`,id:`trace`},{content:`When building agents, trace is the source of truth:`},{content:`Debugging becomes trace analysis`},{content:`Testing becomes evaluation-driven`},{content:`Can't set breakpoints in reasoning`},{content:`Performance optimization changes: task success rate, reasoning quality, tool usage efficiency`},{content:`Trajectory`,id:`trajectory`},{content:`**Trajectory** is equally important as **final response**:`},{content:`Exact match: produce trajectory that perfectly mirrors ideal solution.`},{content:"In-order match: complete expected trajectory, while accommodating extra, `un-penalized` actions."},{content:`Any-order match: include all necessary actions.`},{content:`Precision: relevant tool calls.`},{content:`Recall: essential tool calls.`},{content:`Response match score.`},{content:`Tool trajectory score.`},{content:`Benchmarks`,id:`benchmarks`},{content:`Benchmarks:`},{content:`Aggregate: Don’t obsess over a 1-2% lead on one benchmark, focus on specific and comprehensive domain.`},{content:"Relative: Compare within the same model family or lab, how did the score change from `v1` to `v2`?"},{content:`Verify: The only benchmark that matters at the end of the day is your workload.`},{content:`References`,id:`references`},{content:`Agent evaluation whitepaper.`},{content:`Agent quality whitepaper.`},{content:`Claude Opus 4.5 system card.`},{content:`Autonomous agents benchmark.`}],c=e=>[{depth:2,url:`#principles`,title:n.jsx(n.Fragment,{children:`Principles`})},{depth:2,url:`#targets`,title:n.jsx(n.Fragment,{children:`Targets`})},{depth:2,url:`#methods`,title:n.jsx(n.Fragment,{children:`Methods`})},{depth:2,url:`#metrics`,title:n.jsx(n.Fragment,{children:`Metrics`})},{depth:3,url:`#regression`,title:n.jsx(n.Fragment,{children:`Regression`})},{depth:3,url:`#performance`,title:n.jsx(n.Fragment,{children:`Performance`})},{depth:3,url:`#cost`,title:n.jsx(n.Fragment,{children:`Cost`})},{depth:3,url:`#effectiveness`,title:n.jsx(n.Fragment,{children:`Effectiveness`})},{depth:3,url:`#quality`,title:n.jsx(n.Fragment,{children:`Quality`})},{depth:2,url:`#llm`,title:n.jsx(n.Fragment,{children:`LLM`})},{depth:2,url:`#human`,title:n.jsx(n.Fragment,{children:`Human`})},{depth:2,url:`#trace`,title:n.jsx(n.Fragment,{children:`Trace`})},{depth:2,url:`#trajectory`,title:n.jsx(n.Fragment,{children:`Trajectory`})},{depth:2,url:`#benchmarks`,title:n.jsx(n.Fragment,{children:`Benchmarks`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function l(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{CalloutContainer:a,CalloutDescription:o,CalloutTitle:s}=t;return a||d(`CalloutContainer`,!0),o||d(`CalloutDescription`,!0),s||d(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`principles`,children:`Principles`}),`
`,n.jsxs(t.p,{children:[`Agents `,n.jsx(t.a,{href:`https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents`,children:`evaluation`}),`:`]}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Start early.`}),`
`,n.jsx(t.li,{children:`Source realistic tasks from failures.`}),`
`,n.jsx(t.li,{children:`Define unambiguous, robust success criteria.`}),`
`,n.jsx(t.li,{children:`Design graders thoughtfully and combine multiple types (code-based, model-based, human).`}),`
`,n.jsx(t.li,{children:`Make sure the problems are hard enough for model.`}),`
`,n.jsx(t.li,{children:`Iterate on evaluations to improve signal-to-noise ratio.`}),`
`,n.jsx(t.li,{children:`Read transcripts (记录).`}),`
`,n.jsxs(t.li,{children:[`Pick framework:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/promptfoo/promptfoo`,children:n.jsx(t.code,{children:`PromptFoo`})})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/laude-institute/harbor`,children:`Harbor`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/laude-institute/terminal-bench`,children:`Terminal`})}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(a,{type:`info`,children:[n.jsx(s,{children:`Agent Failure`}),n.jsxs(o,{children:[n.jsxs(t.p,{children:[`智能体的失败通常不是系统崩溃, 而是质量的细微退化,
源于模型权重、训练数据和环境交互的复杂相互作用.
这些失败是`,n.jsx(t.strong,{children:`隐晦的`}),`:`]}),n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Algorithm bias.`}),`
`,n.jsx(t.li,{children:`Factual hallucination.`}),`
`,n.jsx(t.li,{children:`Concept drift: 性能随时间推移而下降, 无法发现新问题.`}),`
`,n.jsx(t.li,{children:`Emergent unintended behaviors.`}),`
`]})]})]}),`
`,n.jsx(t.h2,{id:`targets`,children:`Targets`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Effectiveness: goal achievement.`}),`
`,n.jsx(t.li,{children:`Efficiency: operational cost.`}),`
`,n.jsx(t.li,{children:`Robustness: reliability.`}),`
`,n.jsx(t.li,{children:`Safety and alignment: trustworthiness.`}),`
`]}),`
`,n.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:`Method`}),n.jsx(t.th,{children:`👍 Strengths`}),n.jsx(t.th,{children:`👎 Weaknesses`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Automated Metrics`}),n.jsx(t.td,{children:`Objective, scalable, efficient`}),n.jsx(t.td,{children:`May not capture full capabilities`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`LLM-as-a-Judge`}),n.jsx(t.td,{children:`Consistent, scalable, efficient`}),n.jsx(t.td,{children:`May overlook intermediate steps, limited by LLM capabilities`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Human Evaluation`}),n.jsx(t.td,{children:`Captures nuanced behavior`}),n.jsx(t.td,{children:`Subjective, time-consuming, expensive, difficult to scale`})]})]})]}),`
`,n.jsx(t.h2,{id:`metrics`,children:`Metrics`}),`
`,n.jsx(t.h3,{id:`regression`,children:`Regression`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`String-based similarity: ROUGE, `,n.jsx(t.code,{children:`BLEU`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Embedding-based similarity: `,n.jsx(t.code,{children:`BERTScore`}),`, cosine similarity.`]}),`
`,n.jsx(t.li,{children:`Task-specific benchmarks.`}),`
`]}),`
`,n.jsx(t.h3,{id:`performance`,children:`Performance`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Latency: `,n.jsx(t.code,{children:`P50`}),`, `,n.jsx(t.code,{children:`P90`}),`, `,n.jsx(t.code,{children:`P99`}),`.`]}),`
`,n.jsx(t.li,{children:`Error rate.`}),`
`]}),`
`,n.jsx(t.h3,{id:`cost`,children:`Cost`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Tokens per task.`}),`
`,n.jsx(t.li,{children:`API cost per run.`}),`
`]}),`
`,n.jsx(t.h3,{id:`effectiveness`,children:`Effectiveness`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Task completion rate.`}),`
`,n.jsx(t.li,{children:`Tool usage frequency.`}),`
`]}),`
`,n.jsx(t.h3,{id:`quality`,children:`Quality`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Correctness.`}),`
`,n.jsx(t.li,{children:`Accuracy.`}),`
`,n.jsx(t.li,{children:`Relevance.`}),`
`,n.jsx(t.li,{children:`Trajectory adherence.`}),`
`]}),`
`,n.jsx(t.h2,{id:`llm`,children:`LLM`}),`
`,n.jsx(t.p,{children:`Robust pairwise comparison:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">You are an expert evaluator for a customer support chatbot.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Your goal is to assess which of two responses is more helpful, polite, and correct.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">[User Query]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">&quot;Hi, my order #12345 hasn&#x27;t arrived yet.&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">[Answer A]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">&quot;I can see that order #12345 is currently out for delivery and should arrive by 5 PM today.&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">[Answer B]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">&quot;Order #12345 is on the truck. It will be there by 5.&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Please evaluate which answer is better. Compare them on correctness, helpfulness, and tone.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Provide reasoning and output final decision in JSON object with &quot;winner&quot; key (&quot;A&quot;, &quot;B&quot;, or &quot;tie&quot;) and &quot;rationale&quot; key.</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Critic agent:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">1. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Based on the trace, was the initial plan logical?</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">2. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Was the {tool_A} tool the correct first choice, or should another tool have been used?</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">3. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Were the arguments correct and properly formatted?</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`human`,children:`Human`}),`
`,n.jsxs(t.p,{children:[`Human-in-the-Loop (`,n.jsx(t.code,{children:`HITL`}),`):`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Domain expertise: 领域专业知识.`}),`
`,n.jsx(t.li,{children:`Interpreting nuance: 解释细微差别.`}),`
`,n.jsx(t.li,{children:`Golden set: 将生产故障转化为测试用例.`}),`
`]}),`
`,n.jsx(t.h2,{id:`trace`,children:`Trace`}),`
`,n.jsxs(t.p,{children:[`When building agents, `,n.jsx(t.a,{href:`https://x.com/hwchase17/status/2010044779225329688`,children:`trace`}),` is the source of truth:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Debugging becomes trace analysis`}),`
`,n.jsx(t.li,{children:`Testing becomes evaluation-driven`}),`
`,n.jsx(t.li,{children:`Can't set breakpoints in reasoning`}),`
`,n.jsx(t.li,{children:`Performance optimization changes: task success rate, reasoning quality, tool usage efficiency`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://www.kaggle.com/whitepaper-agent-quality`,children:n.jsx(t.img,{alt:`Trace`,src:r,title:`Trace`})})}),`
`,n.jsx(t.h2,{id:`trajectory`,children:`Trajectory`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.strong,{children:`Trajectory`}),` is equally important as `,n.jsx(t.strong,{children:`final response`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Exact match: produce trajectory that perfectly mirrors ideal solution.`}),`
`,n.jsxs(t.li,{children:[`In-order match: complete expected trajectory, while accommodating extra, `,n.jsx(t.code,{children:`un-penalized`}),` actions.`]}),`
`,n.jsx(t.li,{children:`Any-order match: include all necessary actions.`}),`
`,n.jsx(t.li,{children:`Precision: relevant tool calls.`}),`
`,n.jsx(t.li,{children:`Recall: essential tool calls.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://www.kaggle.com/whitepaper-agent-companion`,children:n.jsx(t.img,{alt:`Trajectory`,src:i})})}),`
`,n.jsxs(a,{type:`info`,children:[n.jsx(s,{children:`Trajectory Score`}),n.jsx(o,{children:n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Response match score.`}),`
`,n.jsx(t.li,{children:`Tool trajectory score.`}),`
`]})})]}),`
`,n.jsx(t.h2,{id:`benchmarks`,children:`Benchmarks`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://blog.sshh.io/p/understanding-ai-benchmarks`,children:`Benchmarks`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Aggregate: Don’t obsess over a 1-2% lead on one benchmark, focus on specific and comprehensive domain.`}),`
`,n.jsxs(t.li,{children:[`Relative: Compare within the same model family or lab, how did the score change from `,n.jsx(t.code,{children:`v1`}),` to `,n.jsx(t.code,{children:`v2`}),`?`]}),`
`,n.jsx(t.li,{children:`Verify: The only benchmark that matters at the end of the day is your workload.`}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Agent evaluation `,n.jsx(t.a,{href:`https://www.kaggle.com/whitepaper-agent-companion`,children:`whitepaper`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Agent quality `,n.jsx(t.a,{href:`https://www.kaggle.com/whitepaper-agent-quality`,children:`whitepaper`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Claude Opus 4.5 `,n.jsx(t.a,{href:`https://assets.anthropic.com/m/64823ba7485345a7/Claude-Opus-4-5-System-Card.pdf`,children:`system card`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Autonomous agents `,n.jsx(t.a,{href:`https://github.com/GAIR-NLP/AgencyBench`,children:`benchmark`}),`.`]}),`
`]})]})}function u(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(l,{...e})}):l(e)}function d(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var f=new Date(1798796683e3);export{o as _markdown,u as default,a as frontmatter,f as lastModified,s as structuredData,c as toc};