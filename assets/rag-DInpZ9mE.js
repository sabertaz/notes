import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/retrieval-augmented-generation-CNWkEE25.webp`,i=`/notes/assets/rag-chat-3p37_Sfc.webp`,a=`/notes/assets/word-embedding-BaHIcIcB.png`,o=`/notes/assets/embedding-model-B59wyRXR.png`,s=`/notes/assets/vector-similarity-C4NMi8H_.png`,c={title:`Retrieval-Augmented Generation`,tags:[`AI`,`Generative AI`,`LLM`,`RAG`]};function l(e){return t()?n.jsxs(n.Fragment,{children:[`检索增强生成, 通常称为 RAG (Retrieval-Augmented Generation),
是一种强大的聊天机器人的设计模式.
其中, 检索系统实时获取与查询相关的经过验证的源 / 文档,
并将其输入生成模型 (例如 GPT-4) 以生成响应.

1. 数据处理阶段:
   - 对原始数据进行清洗和处理
   - 将处理后的数据转化为检索模型可以使用的格式
   - 将处理后的数据存储在对应的数据库中
2. 检索阶段:
   将用户的问题输入到检索系统中, 从数据库中检索相关信息
3. 增强阶段:
   对检索到的信息进行处理和增强, 以便生成模型可以更好地理解和使用
4. 生成阶段:
   将增强后的信息输入到生成模型中, 生成模型根据这些信息生成答案

![Retrieval-Augmented Generation](<`,r.src??r,`> "Retrieval-Augmented Generation")

![RAG Chat](<`,i.src??i,`> "RAG Chat")

:::tip

- Effect: reduce hallucination.
- Cost: avoid retraining.

:::

## Embeddings [#embeddings]

词嵌入是自然语言处理 (NLP) 中的一种技术,
将词汇映射到实数向量空间, 使得词汇之间的语义关系可以通过向量空间中的距离来表示.

[Various types](https://kaggle.com/whitepaper-embeddings-and-vector-stores):

- Continuous bag of words (\`CBOW\`):
  Predict middle word, with embeddings of surrounding words as input.
  Fast to train and accurate for frequent words.
- Skip-gram:
  predict surrounding words in certain range, with middle word as input.
  Slower to train but accurate for rare words.
- \`GloVe\`/SWIVEL:
  Capture both global and local information about words with co-occurrence matrix.
- Shallow \`BoW\`.
- Deeper pre-trained.
- Multimodal: image.
- Structured data.
- Graph.

![Word Embeddings](<`,a.src??a,`> "Word Embeddings")

![Embedding Models](<`,o.src??o,`> "Embedding Models")

:::tip[Recommendation Systems]

Maps two sets of data (user dataset, item/product/etc dataset)
into the same embedding space.

:::

Embeddings + \`ANN\` (approximate nearest neighbor) vector stores
(\`ScaNN\`, \`FAISS\`, \`LSH\`, \`KD-Tree\`, and \`Ball-Tree\`):

- Retrieval augmented generation (RAG).
- Semantic text similarity.
- Few shot classification.
- Clustering.
- Recommendation systems.
- Anomaly detection.

![Vector Similarity](<`,s.src??s,`> "Vector Similarity")

## Context [#context]

Context is everything when it comes to getting the most out of an AI tool.
[Improve the relevance and quality of the input](https://github.blog/2024-04-04-what-is-retrieval-augmented-generation-and-what-does-it-do-for-generative-ai),
to improve the relevance and quality of a generative AI output.

:::tip

[Quality in, quality out.](https://github.blog/2024-04-04-what-is-retrieval-augmented-generation-and-what-does-it-do-for-generative-ai)

:::

## Diversity [#diversity]

最大边际相关模型 (\`MMR\`, Maximal Marginal Relevance) 是实现多样性检索的常用算法:

它计算 \`fetch_k\` 个候选文档与查询的相关度,
并减去与已经选入结果集的文档的相似度,
这样更不相似的 \`k\` 个文档会有更高的得分.

## Constraint [#constraint]

实现约束化检索:

- Metadata: 利用文档的元数据 (如时间戳、来源、类别等) 进行结构化约束.
- Self-Query: 根据用户输入的问题, 模型自身生成适合检索系统使用的查询 (query), 而不是提前人工设计关键词或标签.

## Efficiency [#efficiency]

- Prompt compression: 去除冗余文本
- RAG cache: 复用计算结果

## Agentic [#agentic]

Agentic RAG (autonomous retrieval agents)
actively refine their search based on iterative reasoning:

- Multi-query expansion (\`MQE\`):
  利用 LLM 生成语义等价的多样化查询
- Context-aware query expansion:
  利用 LLM 生成与当前上下文相关的查询
- Hypothetical document embeddings (\`HyDE\`):
  利用 LLM 生成假设性的答案段落, 用假设段落去检索真实文档
- Multistep reasoning
- Adaptive source selection
- Validation and correction
`]}):null}var u=e=>[{content:`检索增强生成, 通常称为 RAG (Retrieval-Augmented Generation),
是一种强大的聊天机器人的设计模式.
其中, 检索系统实时获取与查询相关的经过验证的源 / 文档,
并将其输入生成模型 (例如 GPT-4) 以生成响应.`},{content:`数据处理阶段:`},{content:`对原始数据进行清洗和处理`},{content:`将处理后的数据转化为检索模型可以使用的格式`},{content:`将处理后的数据存储在对应的数据库中`},{content:`检索阶段:
将用户的问题输入到检索系统中, 从数据库中检索相关信息`},{content:`增强阶段:
对检索到的信息进行处理和增强, 以便生成模型可以更好地理解和使用`},{content:`生成阶段:
将增强后的信息输入到生成模型中, 生成模型根据这些信息生成答案`},{content:`Effect: reduce hallucination.`},{content:`Cost: avoid retraining.`},{content:`Embeddings`,id:`embeddings`},{content:`词嵌入是自然语言处理 (NLP) 中的一种技术,
将词汇映射到实数向量空间, 使得词汇之间的语义关系可以通过向量空间中的距离来表示.`},{content:`Various types:`},{content:`Continuous bag of words (\`CBOW\`):
Predict middle word, with embeddings of surrounding words as input.
Fast to train and accurate for frequent words.`},{content:`Skip-gram:
predict surrounding words in certain range, with middle word as input.
Slower to train but accurate for rare words.`},{content:"`GloVe`/SWIVEL:\nCapture both global and local information about words with co-occurrence matrix."},{content:"Shallow `BoW`."},{content:`Deeper pre-trained.`},{content:`Multimodal: image.`},{content:`Structured data.`},{content:`Graph.`},{content:`Maps two sets of data (user dataset, item/product/etc dataset)
into the same embedding space.`},{content:"Embeddings + `ANN` (approximate nearest neighbor) vector stores\n(`ScaNN`, `FAISS`, `LSH`, `KD-Tree`, and `Ball-Tree`):"},{content:`Retrieval augmented generation (RAG).`},{content:`Semantic text similarity.`},{content:`Few shot classification.`},{content:`Clustering.`},{content:`Recommendation systems.`},{content:`Anomaly detection.`},{content:`Context`,id:`context`},{content:`Context is everything when it comes to getting the most out of an AI tool.
Improve the relevance and quality of the input,
to improve the relevance and quality of a generative AI output.`},{content:`Quality in, quality out.`},{content:`Diversity`,id:`diversity`},{content:"最大边际相关模型 (`MMR`, Maximal Marginal Relevance) 是实现多样性检索的常用算法:"},{content:"它计算 `fetch_k` 个候选文档与查询的相关度,\n并减去与已经选入结果集的文档的相似度,\n这样更不相似的 `k` 个文档会有更高的得分."},{content:`Constraint`,id:`constraint`},{content:`实现约束化检索:`},{content:`Metadata: 利用文档的元数据 (如时间戳、来源、类别等) 进行结构化约束.`},{content:`Self-Query: 根据用户输入的问题, 模型自身生成适合检索系统使用的查询 (query), 而不是提前人工设计关键词或标签.`},{content:`Efficiency`,id:`efficiency`},{content:`Prompt compression: 去除冗余文本`},{content:`RAG cache: 复用计算结果`},{content:`Agentic`,id:`agentic`},{content:`Agentic RAG (autonomous retrieval agents)
actively refine their search based on iterative reasoning:`},{content:"Multi-query expansion (`MQE`):\n利用 LLM 生成语义等价的多样化查询"},{content:`Context-aware query expansion:
利用 LLM 生成与当前上下文相关的查询`},{content:"Hypothetical document embeddings (`HyDE`):\n利用 LLM 生成假设性的答案段落, 用假设段落去检索真实文档"},{content:`Multistep reasoning`},{content:`Adaptive source selection`},{content:`Validation and correction`}],d=e=>[{depth:2,url:`#embeddings`,title:n.jsx(n.Fragment,{children:`Embeddings`})},{depth:2,url:`#context`,title:n.jsx(n.Fragment,{children:`Context`})},{depth:2,url:`#diversity`,title:n.jsx(n.Fragment,{children:`Diversity`})},{depth:2,url:`#constraint`,title:n.jsx(n.Fragment,{children:`Constraint`})},{depth:2,url:`#efficiency`,title:n.jsx(n.Fragment,{children:`Efficiency`})},{depth:2,url:`#agentic`,title:n.jsx(n.Fragment,{children:`Agentic`})}];function f(e){let t={a:`a`,code:`code`,h2:`h2`,img:`img`,li:`li`,ol:`ol`,p:`p`,ul:`ul`,...e.components},{CalloutContainer:c,CalloutDescription:l,CalloutTitle:u}=t;return c||m(`CalloutContainer`,!0),l||m(`CalloutDescription`,!0),u||m(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`检索增强生成, 通常称为 RAG (Retrieval-Augmented Generation),
是一种强大的聊天机器人的设计模式.
其中, 检索系统实时获取与查询相关的经过验证的源 / 文档,
并将其输入生成模型 (例如 GPT-4) 以生成响应.`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`数据处理阶段:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`对原始数据进行清洗和处理`}),`
`,n.jsx(t.li,{children:`将处理后的数据转化为检索模型可以使用的格式`}),`
`,n.jsx(t.li,{children:`将处理后的数据存储在对应的数据库中`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`检索阶段:
将用户的问题输入到检索系统中, 从数据库中检索相关信息`}),`
`,n.jsx(t.li,{children:`增强阶段:
对检索到的信息进行处理和增强, 以便生成模型可以更好地理解和使用`}),`
`,n.jsx(t.li,{children:`生成阶段:
将增强后的信息输入到生成模型中, 生成模型根据这些信息生成答案`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Retrieval-Augmented Generation`,src:r,title:`Retrieval-Augmented Generation`})}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`RAG Chat`,src:i,title:`RAG Chat`})}),`
`,n.jsx(c,{type:`info`,children:n.jsx(l,{children:n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Effect: reduce hallucination.`}),`
`,n.jsx(t.li,{children:`Cost: avoid retraining.`}),`
`]})})}),`
`,n.jsx(t.h2,{id:`embeddings`,children:`Embeddings`}),`
`,n.jsx(t.p,{children:`词嵌入是自然语言处理 (NLP) 中的一种技术,
将词汇映射到实数向量空间, 使得词汇之间的语义关系可以通过向量空间中的距离来表示.`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://kaggle.com/whitepaper-embeddings-and-vector-stores`,children:`Various types`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Continuous bag of words (`,n.jsx(t.code,{children:`CBOW`}),`):
Predict middle word, with embeddings of surrounding words as input.
Fast to train and accurate for frequent words.`]}),`
`,n.jsx(t.li,{children:`Skip-gram:
predict surrounding words in certain range, with middle word as input.
Slower to train but accurate for rare words.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`GloVe`}),`/SWIVEL:
Capture both global and local information about words with co-occurrence matrix.`]}),`
`,n.jsxs(t.li,{children:[`Shallow `,n.jsx(t.code,{children:`BoW`}),`.`]}),`
`,n.jsx(t.li,{children:`Deeper pre-trained.`}),`
`,n.jsx(t.li,{children:`Multimodal: image.`}),`
`,n.jsx(t.li,{children:`Structured data.`}),`
`,n.jsx(t.li,{children:`Graph.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Word Embeddings`,src:a,title:`Word Embeddings`})}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Embedding Models`,src:o,title:`Embedding Models`})}),`
`,n.jsxs(c,{type:`info`,children:[n.jsx(u,{children:`Recommendation Systems`}),n.jsx(l,{children:n.jsx(t.p,{children:`Maps two sets of data (user dataset, item/product/etc dataset)
into the same embedding space.`})})]}),`
`,n.jsxs(t.p,{children:[`Embeddings + `,n.jsx(t.code,{children:`ANN`}),` (approximate nearest neighbor) vector stores
(`,n.jsx(t.code,{children:`ScaNN`}),`, `,n.jsx(t.code,{children:`FAISS`}),`, `,n.jsx(t.code,{children:`LSH`}),`, `,n.jsx(t.code,{children:`KD-Tree`}),`, and `,n.jsx(t.code,{children:`Ball-Tree`}),`):`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Retrieval augmented generation (RAG).`}),`
`,n.jsx(t.li,{children:`Semantic text similarity.`}),`
`,n.jsx(t.li,{children:`Few shot classification.`}),`
`,n.jsx(t.li,{children:`Clustering.`}),`
`,n.jsx(t.li,{children:`Recommendation systems.`}),`
`,n.jsx(t.li,{children:`Anomaly detection.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Vector Similarity`,src:s,title:`Vector Similarity`})}),`
`,n.jsx(t.h2,{id:`context`,children:`Context`}),`
`,n.jsxs(t.p,{children:[`Context is everything when it comes to getting the most out of an AI tool.
`,n.jsx(t.a,{href:`https://github.blog/2024-04-04-what-is-retrieval-augmented-generation-and-what-does-it-do-for-generative-ai`,children:`Improve the relevance and quality of the input`}),`,
to improve the relevance and quality of a generative AI output.`]}),`
`,n.jsx(c,{type:`info`,children:n.jsx(l,{children:n.jsx(t.p,{children:n.jsx(t.a,{href:`https://github.blog/2024-04-04-what-is-retrieval-augmented-generation-and-what-does-it-do-for-generative-ai`,children:`Quality in, quality out.`})})})}),`
`,n.jsx(t.h2,{id:`diversity`,children:`Diversity`}),`
`,n.jsxs(t.p,{children:[`最大边际相关模型 (`,n.jsx(t.code,{children:`MMR`}),`, Maximal Marginal Relevance) 是实现多样性检索的常用算法:`]}),`
`,n.jsxs(t.p,{children:[`它计算 `,n.jsx(t.code,{children:`fetch_k`}),` 个候选文档与查询的相关度,
并减去与已经选入结果集的文档的相似度,
这样更不相似的 `,n.jsx(t.code,{children:`k`}),` 个文档会有更高的得分.`]}),`
`,n.jsx(t.h2,{id:`constraint`,children:`Constraint`}),`
`,n.jsx(t.p,{children:`实现约束化检索:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Metadata: 利用文档的元数据 (如时间戳、来源、类别等) 进行结构化约束.`}),`
`,n.jsx(t.li,{children:`Self-Query: 根据用户输入的问题, 模型自身生成适合检索系统使用的查询 (query), 而不是提前人工设计关键词或标签.`}),`
`]}),`
`,n.jsx(t.h2,{id:`efficiency`,children:`Efficiency`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Prompt compression: 去除冗余文本`}),`
`,n.jsx(t.li,{children:`RAG cache: 复用计算结果`}),`
`]}),`
`,n.jsx(t.h2,{id:`agentic`,children:`Agentic`}),`
`,n.jsx(t.p,{children:`Agentic RAG (autonomous retrieval agents)
actively refine their search based on iterative reasoning:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Multi-query expansion (`,n.jsx(t.code,{children:`MQE`}),`):
利用 LLM 生成语义等价的多样化查询`]}),`
`,n.jsx(t.li,{children:`Context-aware query expansion:
利用 LLM 生成与当前上下文相关的查询`}),`
`,n.jsxs(t.li,{children:[`Hypothetical document embeddings (`,n.jsx(t.code,{children:`HyDE`}),`):
利用 LLM 生成假设性的答案段落, 用假设段落去检索真实文档`]}),`
`,n.jsx(t.li,{children:`Multistep reasoning`}),`
`,n.jsx(t.li,{children:`Adaptive source selection`}),`
`,n.jsx(t.li,{children:`Validation and correction`}),`
`]})]})}function p(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(f,{...e})}):f(e)}function m(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var h=new Date(1798796683e3);export{l as _markdown,p as default,c as frontmatter,h as lastModified,u as structuredData,d as toc};