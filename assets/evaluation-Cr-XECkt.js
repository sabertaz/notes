import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Evaluation`,tags:[`AI`,`Generative AI`,`LLM`,`Evaluation`]};function i(e){return t()?`## Metrics [#metrics]

| 类别   | 指标               | 优点         | 缺点           |
| :----- | :----------------- | :----------- | :------------- |
| 准确性 | Accuracy           | 简单直观     | 过于粗糙       |
| 准确性 | Accuracy@K         | 反映潜力     | 需要多次采样   |
| 准确性 | Numerical Error    | 细粒度       | 仅适用数值任务 |
| 效率   | Avg Length         | 反映成本     | 不考虑质量     |
| 效率   | Avg Steps          | 反映推理风格 | 难以量化       |
| 质量   | Format Correctness | 易于检测     | 不保证正确性   |
| 质量   | Coherence          | 全面评估     | 需要人工       |
`:null}var a=e=>[{content:`Metrics`,id:`metrics`},{content:`| 类别  | 指标       | 优点   | 缺点   |
| --- | -------- | ---- | ---- |
| 准确性 | Accuracy | 简单直观 | 过于粗糙 |`,table:`table-0`},{content:`| 类别  | 指标         | 优点   | 缺点     |
| --- | ---------- | ---- | ------ |
| 准确性 | Accuracy@K | 反映潜力 | 需要多次采样 |`,table:`table-0`},{content:`| 类别  | 指标              | 优点  | 缺点      |
| --- | --------------- | --- | ------- |
| 准确性 | Numerical Error | 细粒度 | 仅适用数值任务 |`,table:`table-0`},{content:`| 类别  | 指标         | 优点   | 缺点    |
| --- | ---------- | ---- | ----- |
| 效率  | Avg Length | 反映成本 | 不考虑质量 |`,table:`table-0`},{content:`| 类别  | 指标        | 优点     | 缺点   |
| --- | --------- | ------ | ---- |
| 效率  | Avg Steps | 反映推理风格 | 难以量化 |`,table:`table-0`},{content:`| 类别  | 指标                 | 优点   | 缺点     |
| --- | ------------------ | ---- | ------ |
| 质量  | Format Correctness | 易于检测 | 不保证正确性 |`,table:`table-0`},{content:`| 类别  | 指标        | 优点   | 缺点   |
| --- | --------- | ---- | ---- |
| 质量  | Coherence | 全面评估 | 需要人工 |`,table:`table-0`}],o=e=>[{depth:2,url:`#metrics`,title:n.jsx(n.Fragment,{children:`Metrics`})}];function s(e){let t={h2:`h2`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`metrics`,children:`Metrics`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`类别`}),n.jsx(t.th,{style:{textAlign:`left`},children:`指标`}),n.jsx(t.th,{style:{textAlign:`left`},children:`优点`}),n.jsx(t.th,{style:{textAlign:`left`},children:`缺点`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`准确性`}),n.jsx(t.td,{style:{textAlign:`left`},children:`Accuracy`}),n.jsx(t.td,{style:{textAlign:`left`},children:`简单直观`}),n.jsx(t.td,{style:{textAlign:`left`},children:`过于粗糙`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`准确性`}),n.jsx(t.td,{style:{textAlign:`left`},children:`Accuracy@K`}),n.jsx(t.td,{style:{textAlign:`left`},children:`反映潜力`}),n.jsx(t.td,{style:{textAlign:`left`},children:`需要多次采样`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`准确性`}),n.jsx(t.td,{style:{textAlign:`left`},children:`Numerical Error`}),n.jsx(t.td,{style:{textAlign:`left`},children:`细粒度`}),n.jsx(t.td,{style:{textAlign:`left`},children:`仅适用数值任务`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`效率`}),n.jsx(t.td,{style:{textAlign:`left`},children:`Avg Length`}),n.jsx(t.td,{style:{textAlign:`left`},children:`反映成本`}),n.jsx(t.td,{style:{textAlign:`left`},children:`不考虑质量`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`效率`}),n.jsx(t.td,{style:{textAlign:`left`},children:`Avg Steps`}),n.jsx(t.td,{style:{textAlign:`left`},children:`反映推理风格`}),n.jsx(t.td,{style:{textAlign:`left`},children:`难以量化`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`质量`}),n.jsx(t.td,{style:{textAlign:`left`},children:`Format Correctness`}),n.jsx(t.td,{style:{textAlign:`left`},children:`易于检测`}),n.jsx(t.td,{style:{textAlign:`left`},children:`不保证正确性`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`质量`}),n.jsx(t.td,{style:{textAlign:`left`},children:`Coherence`}),n.jsx(t.td,{style:{textAlign:`left`},children:`全面评估`}),n.jsx(t.td,{style:{textAlign:`left`},children:`需要人工`})]})]})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};