import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Reasoning`,tags:[`AI`,`Generative AI`,`LLM`,`Reasoning`,`Inference`]};function i(e){return t()?`## Chain of Thought [#chain-of-thought]

Test-time compute (inference-time compute):
prompting models to generate intermediate [reasoning steps](https://arxiv.org/abs/2201.11903)
dramatically improved performance on [hard problems](https://cameronrwolfe.substack.com/p/demystifying-reasoning-models):

- Long \`CoT\` and inference-time scaling:
  推理模型不是直接生成最终答案, 而是生成一个详细描述其推理过程的长 \`CoT\`.
  通过控制长 \`CoT\` 的长度, 可以控制计算成本, 动态控制推理能力.
- Reasoning model can self-evolution with RL and need less supervision.

:::tip

Thinking tokens are model's only persistent memory during reasoning.

:::

## Inference Acceleration [#inference-acceleration]

- Quantization: 改变模型权重和激活值的精度.
- Distillation: data, knowledge, on policy.
- Flash attention: minimize data move between slow \`HBM\` to faster memory tier (\`SRAM\`/\`VMEM\`).
- Prefix caching: avoid recalculating attention scores for input on each auto-regressive decode step.
- Speculative decoding: generate multiple candidates with drafter model (much smaller).
- Batching and parallelization: sequence, pipeline, tensor.
`:null}var a=e=>[{content:`Chain of Thought`,id:`chain-of-thought`},{content:`Test-time compute (inference-time compute):
prompting models to generate intermediate reasoning steps
dramatically improved performance on hard problems:`},{content:"Long `CoT` and inference-time scaling:\n推理模型不是直接生成最终答案, 而是生成一个详细描述其推理过程的长 `CoT`.\n通过控制长 `CoT` 的长度, 可以控制计算成本, 动态控制推理能力."},{content:`Reasoning model can self-evolution with RL and need less supervision.`},{content:`Thinking tokens are model's only persistent memory during reasoning.`},{content:`Inference Acceleration`,id:`inference-acceleration`},{content:`Quantization: 改变模型权重和激活值的精度.`},{content:`Distillation: data, knowledge, on policy.`},{content:"Flash attention: minimize data move between slow `HBM` to faster memory tier (`SRAM`/`VMEM`)."},{content:`Prefix caching: avoid recalculating attention scores for input on each auto-regressive decode step.`},{content:`Speculative decoding: generate multiple candidates with drafter model (much smaller).`},{content:`Batching and parallelization: sequence, pipeline, tensor.`}],o=e=>[{depth:2,url:`#chain-of-thought`,title:n.jsx(n.Fragment,{children:`Chain of Thought`})},{depth:2,url:`#inference-acceleration`,title:n.jsx(n.Fragment,{children:`Inference Acceleration`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`chain-of-thought`,children:`Chain of Thought`}),`
`,n.jsxs(t.p,{children:[`Test-time compute (inference-time compute):
prompting models to generate intermediate `,n.jsx(t.a,{href:`https://arxiv.org/abs/2201.11903`,children:`reasoning steps`}),`
dramatically improved performance on `,n.jsx(t.a,{href:`https://cameronrwolfe.substack.com/p/demystifying-reasoning-models`,children:`hard problems`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Long `,n.jsx(t.code,{children:`CoT`}),` and inference-time scaling:
推理模型不是直接生成最终答案, 而是生成一个详细描述其推理过程的长 `,n.jsx(t.code,{children:`CoT`}),`.
通过控制长 `,n.jsx(t.code,{children:`CoT`}),` 的长度, 可以控制计算成本, 动态控制推理能力.`]}),`
`,n.jsx(t.li,{children:`Reasoning model can self-evolution with RL and need less supervision.`}),`
`]}),`
`,n.jsx(r,{type:`info`,children:n.jsx(i,{children:n.jsx(t.p,{children:`Thinking tokens are model's only persistent memory during reasoning.`})})}),`
`,n.jsx(t.h2,{id:`inference-acceleration`,children:`Inference Acceleration`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Quantization: 改变模型权重和激活值的精度.`}),`
`,n.jsx(t.li,{children:`Distillation: data, knowledge, on policy.`}),`
`,n.jsxs(t.li,{children:[`Flash attention: minimize data move between slow `,n.jsx(t.code,{children:`HBM`}),` to faster memory tier (`,n.jsx(t.code,{children:`SRAM`}),`/`,n.jsx(t.code,{children:`VMEM`}),`).`]}),`
`,n.jsx(t.li,{children:`Prefix caching: avoid recalculating attention scores for input on each auto-regressive decode step.`}),`
`,n.jsx(t.li,{children:`Speculative decoding: generate multiple candidates with drafter model (much smaller).`}),`
`,n.jsx(t.li,{children:`Batching and parallelization: sequence, pipeline, tensor.`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};