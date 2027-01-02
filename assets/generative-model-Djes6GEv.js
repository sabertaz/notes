import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/self-supervised-learning-5f8J66D0.webp`,i=`/notes/assets/generative-model-B5Kt3Mz8.png`,a=`/notes/assets/diffusion-model-BsLMAD2a.png`,o=`/notes/assets/stable-diffusion-Dqsk3r7Y.png`,s={title:`Generative Model`,tags:[`AI`,`Generative AI`,`LLM`]};function c(e){return t()?n.jsxs(n.Fragment,{children:[`Pre-trained models + fine-tuning (downstream tasks):

- Cross lingual.
- Cross discipline.
- Pre-training with artificial data.
- Long context window.

![Self-supervised Learning](<`,r.src??r,'> "Self-supervised Learning")\n\n## `AR` and `NAR` [#ar-and-nar]\n\n- Autoregressive (`AR`) model:\n  generate output one token at a time, conditioned on previous tokens.\n- Non-autoregressive (`NAR`) model:\n  generate output all at once parallel, without conditioning on previous tokens.\n\n|             | `AR` Model | `NAR` Model |\n| ----------- | :--------: | :---------: |\n| Parallelism |    Low     |    High     |\n| Speed       |    Slow    |    Fast     |\n| Quality     |    High    |     Low     |\n\n结合上述两种方法 (Encoder + Decoder 架构):\n\n- 用 `AR` model 生成中间向量, 用 `NAR` model 生成最终输出.\n- 用 `NAR` model 多次生成, 逐步优化输出.\n- Speculative decoding:\n  用 `NAR` model 快速生成若干个预测输出, 作为 `AR` model 的后续输入,\n  使得 `AR` model 可以同时输出多个结果.\n\n![Generative Model](<',i.src??i,`> "Generative Model")

## ChatGPT [#chatgpt]

Fine-tuned GPT model on conversational data:

- Pre-training:
  学习文字接龙, 学习大规模资料 (self-supervised learning), 生成下一个单词.
- Supervised fine-tuning (\`SFT\`):
  人工文字接龙, 人工标注部分问题的答案 (supervised learning), 引导模型生成的方向.
- Reinforcement learning from human feedback
  ([\`RLHF\`](https://nips.cc/virtual/2022/52886)):
  训练一个 reward model, 负责评价模型生成的答案, 提供人类反馈.
  以 reward model 的评价分数为 reward, 通过强化学习优化模型.
  一般聚焦于三个方面: 有用性 (Helpfulness), 诚实性 (Honesty), 无害性 (Harmlessness).

:::tip[Alignment]

对齐的[最佳方法](https://cameronrwolfe.substack.com/p/understanding-and-using-supervised):

1. 在适中规模的高质量示例数据集上执行 \`SFT\`.
2. 将剩余精力投入到整理人类偏好数据, 以便通过 \`RLHF\` 进行微调.

:::

## Diffusion [#diffusion]

Forward process (diffusion) + reverse process (de-noise):

[![Diffusion Model](<`,a.src??a,`>)](https://nips.cc/virtual/2020/protected/poster_4c5bcfec8584af0d967f1ab10179ca4b.html)

Stable diffusion model:

[![Stable Diffusion](<`,o.src??o,`>)](https://ieeexplore.ieee.org/document/9878449)

## Video [#video]

Generative videos as world models simulator.
`]}):null}var l=e=>[{content:`Pre-trained models + fine-tuning (downstream tasks):`},{content:`Cross lingual.`},{content:`Cross discipline.`},{content:`Pre-training with artificial data.`},{content:`Long context window.`},{content:"`AR` and `NAR`",id:`ar-and-nar`},{content:"Autoregressive (`AR`) model:\ngenerate output one token at a time, conditioned on previous tokens."},{content:"Non-autoregressive (`NAR`) model:\ngenerate output all at once parallel, without conditioning on previous tokens."},{content:"|             | `AR` Model | `NAR` Model |\n| ----------- | ---------- | ----------- |\n| Parallelism | Low        | High        |",table:`table-0`},{content:"|       | `AR` Model | `NAR` Model |\n| ----- | ---------- | ----------- |\n| Speed | Slow       | Fast        |",table:`table-0`},{content:"|         | `AR` Model | `NAR` Model |\n| ------- | ---------- | ----------- |\n| Quality | High       | Low         |",table:`table-0`},{content:`结合上述两种方法 (Encoder + Decoder 架构):`},{content:"用 `AR` model 生成中间向量, 用 `NAR` model 生成最终输出."},{content:"用 `NAR` model 多次生成, 逐步优化输出."},{content:"Speculative decoding:\n用 `NAR` model 快速生成若干个预测输出, 作为 `AR` model 的后续输入,\n使得 `AR` model 可以同时输出多个结果."},{content:`ChatGPT`,id:`chatgpt`},{content:`Fine-tuned GPT model on conversational data:`},{content:`Pre-training:
学习文字接龙, 学习大规模资料 (self-supervised learning), 生成下一个单词.`},{content:"Supervised fine-tuning (`SFT`):\n人工文字接龙, 人工标注部分问题的答案 (supervised learning), 引导模型生成的方向."},{content:`Reinforcement learning from human feedback
(\`RLHF\`):
训练一个 reward model, 负责评价模型生成的答案, 提供人类反馈.
以 reward model 的评价分数为 reward, 通过强化学习优化模型.
一般聚焦于三个方面: 有用性 (Helpfulness), 诚实性 (Honesty), 无害性 (Harmlessness).`},{content:`对齐的最佳方法:`},{content:"在适中规模的高质量示例数据集上执行 `SFT`."},{content:"将剩余精力投入到整理人类偏好数据, 以便通过 `RLHF` 进行微调."},{content:`Diffusion`,id:`diffusion`},{content:`Forward process (diffusion) + reverse process (de-noise):`},{content:`Stable diffusion model:`},{content:`Video`,id:`video`},{content:`Generative videos as world models simulator.`}],u=e=>[{depth:2,url:`#ar-and-nar`,title:n.jsxs(n.Fragment,{children:[n.jsx(`code`,{children:`AR`}),` and `,n.jsx(`code`,{children:`NAR`})]})},{depth:2,url:`#chatgpt`,title:n.jsx(n.Fragment,{children:`ChatGPT`})},{depth:2,url:`#diffusion`,title:n.jsx(n.Fragment,{children:`Diffusion`})},{depth:2,url:`#video`,title:n.jsx(n.Fragment,{children:`Video`})}];function d(e){let t={a:`a`,code:`code`,h2:`h2`,img:`img`,li:`li`,ol:`ol`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{CalloutContainer:s,CalloutDescription:c,CalloutTitle:l}=t;return s||p(`CalloutContainer`,!0),c||p(`CalloutDescription`,!0),l||p(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`Pre-trained models + fine-tuning (downstream tasks):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Cross lingual.`}),`
`,n.jsx(t.li,{children:`Cross discipline.`}),`
`,n.jsx(t.li,{children:`Pre-training with artificial data.`}),`
`,n.jsx(t.li,{children:`Long context window.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Self-supervised Learning`,src:r,title:`Self-supervised Learning`})}),`
`,n.jsxs(t.h2,{id:`ar-and-nar`,children:[n.jsx(t.code,{children:`AR`}),` and `,n.jsx(t.code,{children:`NAR`})]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Autoregressive (`,n.jsx(t.code,{children:`AR`}),`) model:
generate output one token at a time, conditioned on previous tokens.`]}),`
`,n.jsxs(t.li,{children:[`Non-autoregressive (`,n.jsx(t.code,{children:`NAR`}),`) model:
generate output all at once parallel, without conditioning on previous tokens.`]}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{}),n.jsxs(t.th,{style:{textAlign:`center`},children:[n.jsx(t.code,{children:`AR`}),` Model`]}),n.jsxs(t.th,{style:{textAlign:`center`},children:[n.jsx(t.code,{children:`NAR`}),` Model`]})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Parallelism`}),n.jsx(t.td,{style:{textAlign:`center`},children:`Low`}),n.jsx(t.td,{style:{textAlign:`center`},children:`High`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Speed`}),n.jsx(t.td,{style:{textAlign:`center`},children:`Slow`}),n.jsx(t.td,{style:{textAlign:`center`},children:`Fast`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Quality`}),n.jsx(t.td,{style:{textAlign:`center`},children:`High`}),n.jsx(t.td,{style:{textAlign:`center`},children:`Low`})]})]})]}),`
`,n.jsx(t.p,{children:`结合上述两种方法 (Encoder + Decoder 架构):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`用 `,n.jsx(t.code,{children:`AR`}),` model 生成中间向量, 用 `,n.jsx(t.code,{children:`NAR`}),` model 生成最终输出.`]}),`
`,n.jsxs(t.li,{children:[`用 `,n.jsx(t.code,{children:`NAR`}),` model 多次生成, 逐步优化输出.`]}),`
`,n.jsxs(t.li,{children:[`Speculative decoding:
用 `,n.jsx(t.code,{children:`NAR`}),` model 快速生成若干个预测输出, 作为 `,n.jsx(t.code,{children:`AR`}),` model 的后续输入,
使得 `,n.jsx(t.code,{children:`AR`}),` model 可以同时输出多个结果.`]}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Generative Model`,src:i,title:`Generative Model`})}),`
`,n.jsx(t.h2,{id:`chatgpt`,children:`ChatGPT`}),`
`,n.jsx(t.p,{children:`Fine-tuned GPT model on conversational data:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Pre-training:
学习文字接龙, 学习大规模资料 (self-supervised learning), 生成下一个单词.`}),`
`,n.jsxs(t.li,{children:[`Supervised fine-tuning (`,n.jsx(t.code,{children:`SFT`}),`):
人工文字接龙, 人工标注部分问题的答案 (supervised learning), 引导模型生成的方向.`]}),`
`,n.jsxs(t.li,{children:[`Reinforcement learning from human feedback
(`,n.jsx(t.a,{href:`https://nips.cc/virtual/2022/52886`,children:n.jsx(t.code,{children:`RLHF`})}),`):
训练一个 reward model, 负责评价模型生成的答案, 提供人类反馈.
以 reward model 的评价分数为 reward, 通过强化学习优化模型.
一般聚焦于三个方面: 有用性 (Helpfulness), 诚实性 (Honesty), 无害性 (Harmlessness).`]}),`
`]}),`
`,n.jsxs(s,{type:`info`,children:[n.jsx(l,{children:`Alignment`}),n.jsxs(c,{children:[n.jsxs(t.p,{children:[`对齐的`,n.jsx(t.a,{href:`https://cameronrwolfe.substack.com/p/understanding-and-using-supervised`,children:`最佳方法`}),`:`]}),n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`在适中规模的高质量示例数据集上执行 `,n.jsx(t.code,{children:`SFT`}),`.`]}),`
`,n.jsxs(t.li,{children:[`将剩余精力投入到整理人类偏好数据, 以便通过 `,n.jsx(t.code,{children:`RLHF`}),` 进行微调.`]}),`
`]})]})]}),`
`,n.jsx(t.h2,{id:`diffusion`,children:`Diffusion`}),`
`,n.jsx(t.p,{children:`Forward process (diffusion) + reverse process (de-noise):`}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://nips.cc/virtual/2020/protected/poster_4c5bcfec8584af0d967f1ab10179ca4b.html`,children:n.jsx(t.img,{alt:`Diffusion Model`,src:a})})}),`
`,n.jsx(t.p,{children:`Stable diffusion model:`}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://ieeexplore.ieee.org/document/9878449`,children:n.jsx(t.img,{alt:`Stable Diffusion`,src:o})})}),`
`,n.jsx(t.h2,{id:`video`,children:`Video`}),`
`,n.jsx(t.p,{children:`Generative videos as world models simulator.`})]})}function f(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(d,{...e})}):d(e)}function p(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var m=new Date(1798796683e3);export{c as _markdown,f as default,s as frontmatter,m as lastModified,l as structuredData,u as toc};