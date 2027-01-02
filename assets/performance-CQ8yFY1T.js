import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Performance`,tags:[`Web`,`React`,`Redux`,`State Management`]};function i(e){return t()?"- Normal React performance tips: `React.memo`, `useMemo`, `useCallback` etc.\r\n- Normalize large array state via `createEntityAdapter` API:\r\n  - Use `Ids` array as minimal core data (other than whole `Data[]`).\r\n  - Fast element lookup in normalized state (other than slow `Array.find()`).\r\n- Create memorized selectors via `createSelector` API.\r\n\r\n## Code Splitting [#code-splitting]\r\n\r\n- [Redux Code Splitting Guide](https://redux.js.org/usage/code-splitting).\r\n- [Redux Dynamic Modules](https://github.com/microsoft/redux-dynamic-modules):\r\n  Modularize Redux by dynamically loading reducers and middlewares\r\n  (contribute to **code splitting**).\r\n\r\n## Pitfalls [#pitfalls]\r\n\r\n- All `reducers` are called to produce the `next` store state.\r\n- All `mapStateToProps`/`useSelectors` of mounted components are called.\r\n- As every `mapStateToProps`/`useSelector`\r\n  that returned a different reference\r\n  from the previous render,\r\n  the associated components are rendered\r\n  (**re-rendering** problem).\n":null}var a=e=>[{content:"Normal React performance tips: `React.memo`, `useMemo`, `useCallback` etc."},{content:"Normalize large array state via `createEntityAdapter` API:"},{content:"Use `Ids` array as minimal core data (other than whole `Data[]`)."},{content:"Fast element lookup in normalized state (other than slow `Array.find()`)."},{content:"Create memorized selectors via `createSelector` API."},{content:`Code Splitting`,id:`code-splitting`},{content:`Redux Code Splitting Guide.`},{content:`Redux Dynamic Modules:\r
Modularize Redux by dynamically loading reducers and middlewares\r
(contribute to **code splitting**).`},{content:`Pitfalls`,id:`pitfalls`},{content:"All `reducers` are called to produce the `next` store state."},{content:"All `mapStateToProps`/`useSelectors` of mounted components are called."},{content:`As every \`mapStateToProps\`/\`useSelector\`\r
that returned a different reference\r
from the previous render,\r
the associated components are rendered\r
(**re-rendering** problem).`}],o=e=>[{depth:2,url:`#code-splitting`,title:n.jsx(n.Fragment,{children:`Code Splitting`})},{depth:2,url:`#pitfalls`,title:n.jsx(n.Fragment,{children:`Pitfalls`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Normal React performance tips: `,n.jsx(t.code,{children:`React.memo`}),`, `,n.jsx(t.code,{children:`useMemo`}),`, `,n.jsx(t.code,{children:`useCallback`}),` etc.`]}),`
`,n.jsxs(t.li,{children:[`Normalize large array state via `,n.jsx(t.code,{children:`createEntityAdapter`}),` API:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Use `,n.jsx(t.code,{children:`Ids`}),` array as minimal core data (other than whole `,n.jsx(t.code,{children:`Data[]`}),`).`]}),`
`,n.jsxs(t.li,{children:[`Fast element lookup in normalized state (other than slow `,n.jsx(t.code,{children:`Array.find()`}),`).`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Create memorized selectors via `,n.jsx(t.code,{children:`createSelector`}),` API.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`code-splitting`,children:`Code Splitting`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://redux.js.org/usage/code-splitting`,children:`Redux Code Splitting Guide`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/microsoft/redux-dynamic-modules`,children:`Redux Dynamic Modules`}),`:\r
Modularize Redux by dynamically loading reducers and middlewares\r
(contribute to `,n.jsx(t.strong,{children:`code splitting`}),`).`]}),`
`]}),`
`,n.jsx(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`All `,n.jsx(t.code,{children:`reducers`}),` are called to produce the `,n.jsx(t.code,{children:`next`}),` store state.`]}),`
`,n.jsxs(t.li,{children:[`All `,n.jsx(t.code,{children:`mapStateToProps`}),`/`,n.jsx(t.code,{children:`useSelectors`}),` of mounted components are called.`]}),`
`,n.jsxs(t.li,{children:[`As every `,n.jsx(t.code,{children:`mapStateToProps`}),`/`,n.jsx(t.code,{children:`useSelector`}),`\r
that returned a different reference\r
from the previous render,\r
the associated components are rendered\r
(`,n.jsx(t.strong,{children:`re-rendering`}),` problem).`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};