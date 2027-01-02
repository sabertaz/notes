import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Patterns`,tags:[`AI`,`Generative AI`,`LLM`,`Pattern`]};function i(e){return t()?`## Scaling Law [#scaling-law]

现有的预训练语言模型对于数据的需求量远高于扩展法则
(e.g. [Chinchilla](https://nips.cc/virtual/2022/53031)) 中所给出的估计规模.
很多更小的模型也能够通过使用超大规模的预训练数据获得较大的模型性能提升.
这种现象的一个重要原因是由于 Transformer 架构具有较好的数据扩展性.
目前为止, 还没有实验能够有效验证特定参数规模语言模型的饱和数据规模
(即随着数据规模的扩展, 模型性能不再提升).

## Emergent Ability [#emergent-ability]

大语言模型的涌现能力被非形式化定义为
\`在小型模型中不存在但在大模型中出现的能力\`:

- In-context learning.
- Instruction following.
- Step-by-step reasoning.

## Hallucination [#hallucination]

Reduce factual, faithfulness, and intrinsic hallucinations:

1. Data: high quality and factual data.
2. RAG.
3. Validation: multistep reasoning, fact-checking, consistency checking, etc.
4. External tools: search engine, calculator, interpreter, etc.

## Recursive Language Models [#recursive-language-models]

[\`RLM\`](https://www.primeintellect.ai/blog/rlm)
通过分治与递归, 实现多跳推理代码, 解决长文本带来的 \`Context Rot\` 问题.

## References [#references]

- 大语言模型[综述](https://github.com/LLMBook-zh/LLMBook-zh.github.io).
- Efficient LLM architectures [survey](https://github.com/weigao266/Awesome-Efficient-Arch).
- Foundational LLM [whitepaper](https://www.kaggle.com/whitepaper-foundational-llm-and-text-generation).
- Text-to-video generation [survey](https://arxiv.org/abs/2403.05131).
- LLMs safety [survey](http://github.com/XSafeAI/AI-safety-report).
`:null}var a=e=>[{content:`Scaling Law`,id:`scaling-law`},{content:`现有的预训练语言模型对于数据的需求量远高于扩展法则
(e.g. Chinchilla) 中所给出的估计规模.
很多更小的模型也能够通过使用超大规模的预训练数据获得较大的模型性能提升.
这种现象的一个重要原因是由于 Transformer 架构具有较好的数据扩展性.
目前为止, 还没有实验能够有效验证特定参数规模语言模型的饱和数据规模
(即随着数据规模的扩展, 模型性能不再提升).`},{content:`Emergent Ability`,id:`emergent-ability`},{content:"大语言模型的涌现能力被非形式化定义为\n`在小型模型中不存在但在大模型中出现的能力`:"},{content:`In-context learning.`},{content:`Instruction following.`},{content:`Step-by-step reasoning.`},{content:`Hallucination`,id:`hallucination`},{content:`Reduce factual, faithfulness, and intrinsic hallucinations:`},{content:`Data: high quality and factual data.`},{content:`RAG.`},{content:`Validation: multistep reasoning, fact-checking, consistency checking, etc.`},{content:`External tools: search engine, calculator, interpreter, etc.`},{content:`Recursive Language Models`,id:`recursive-language-models`},{content:"`RLM`\n通过分治与递归, 实现多跳推理代码, 解决长文本带来的 `Context Rot` 问题."},{content:`References`,id:`references`},{content:`大语言模型综述.`},{content:`Efficient LLM architectures survey.`},{content:`Foundational LLM whitepaper.`},{content:`Text-to-video generation survey.`},{content:`LLMs safety survey.`}],o=e=>[{depth:2,url:`#scaling-law`,title:n.jsx(n.Fragment,{children:`Scaling Law`})},{depth:2,url:`#emergent-ability`,title:n.jsx(n.Fragment,{children:`Emergent Ability`})},{depth:2,url:`#hallucination`,title:n.jsx(n.Fragment,{children:`Hallucination`})},{depth:2,url:`#recursive-language-models`,title:n.jsx(n.Fragment,{children:`Recursive Language Models`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`scaling-law`,children:`Scaling Law`}),`
`,n.jsxs(t.p,{children:[`现有的预训练语言模型对于数据的需求量远高于扩展法则
(e.g. `,n.jsx(t.a,{href:`https://nips.cc/virtual/2022/53031`,children:`Chinchilla`}),`) 中所给出的估计规模.
很多更小的模型也能够通过使用超大规模的预训练数据获得较大的模型性能提升.
这种现象的一个重要原因是由于 Transformer 架构具有较好的数据扩展性.
目前为止, 还没有实验能够有效验证特定参数规模语言模型的饱和数据规模
(即随着数据规模的扩展, 模型性能不再提升).`]}),`
`,n.jsx(t.h2,{id:`emergent-ability`,children:`Emergent Ability`}),`
`,n.jsxs(t.p,{children:[`大语言模型的涌现能力被非形式化定义为
`,n.jsx(t.code,{children:`在小型模型中不存在但在大模型中出现的能力`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`In-context learning.`}),`
`,n.jsx(t.li,{children:`Instruction following.`}),`
`,n.jsx(t.li,{children:`Step-by-step reasoning.`}),`
`]}),`
`,n.jsx(t.h2,{id:`hallucination`,children:`Hallucination`}),`
`,n.jsx(t.p,{children:`Reduce factual, faithfulness, and intrinsic hallucinations:`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Data: high quality and factual data.`}),`
`,n.jsx(t.li,{children:`RAG.`}),`
`,n.jsx(t.li,{children:`Validation: multistep reasoning, fact-checking, consistency checking, etc.`}),`
`,n.jsx(t.li,{children:`External tools: search engine, calculator, interpreter, etc.`}),`
`]}),`
`,n.jsx(t.h2,{id:`recursive-language-models`,children:`Recursive Language Models`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://www.primeintellect.ai/blog/rlm`,children:n.jsx(t.code,{children:`RLM`})}),`
通过分治与递归, 实现多跳推理代码, 解决长文本带来的 `,n.jsx(t.code,{children:`Context Rot`}),` 问题.`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`大语言模型`,n.jsx(t.a,{href:`https://github.com/LLMBook-zh/LLMBook-zh.github.io`,children:`综述`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Efficient LLM architectures `,n.jsx(t.a,{href:`https://github.com/weigao266/Awesome-Efficient-Arch`,children:`survey`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Foundational LLM `,n.jsx(t.a,{href:`https://www.kaggle.com/whitepaper-foundational-llm-and-text-generation`,children:`whitepaper`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Text-to-video generation `,n.jsx(t.a,{href:`https://arxiv.org/abs/2403.05131`,children:`survey`}),`.`]}),`
`,n.jsxs(t.li,{children:[`LLMs safety `,n.jsx(t.a,{href:`http://github.com/XSafeAI/AI-safety-report`,children:`survey`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};