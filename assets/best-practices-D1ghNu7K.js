import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Best Practices`,tags:[`Web`,`React`,`Hook`,`Best Practice`]};function i(e){return t()?`如果将一个函数任意地将其放在 useEffect Deps List 中
可能会导致重复无意义的 useEffect 执行
(因为每次 render 期间的此函数都会重新定义).
有两个解决办法:

- 对于被多次复用 Utils 函数 (且不依赖组件的任何值),
  应该提到组件外面的公共区域去定义.
- 对于只被特定 Effect Hook 调用的 Utils 函数,
  可以放到 useEffect 内部定义.
- 对于其他需要在组件内(或自定义 Hooks 内)定义的函数,
  可使用 useCallback 包裹函数, 并设置正确的 Deps List,
  尽可能地减少 render 时重新定义此函数.

\`\`\`ts
// ✅ Not affected by the data flow
function getFetchUrl(query) {
  return \`https://hn.algolia.com/api/v1/search?query=\${query}\`
}

function SearchResults() {
  useEffect(() => {
    const url = getFetchUrl('react')
    // ... Fetch data and do something ...
  }, []) // ✅ Deps are OK

  useEffect(() => {
    const url = getFetchUrl('redux')
    // ... Fetch data and do something ...
  }, []) // ✅ Deps are OK

  // ...
}
\`\`\`

- Don't forget to cleanup side effects (return function in useEffect)
- Set correct deps list for useEffect:
  - avoid object deps (should use object property).
  - enough deps list to avoid infinite loop rendering pitfall.
  - enough deps list to avoid stale closure.
- setState(state => state + 1) is better (avoid outdated state).
- Change \`useState\` to \`useRef\` when values not for rendering.
- Don't put any \`if\` statement before hooks function.
- Only call Hooks at the top level (don't inside loops, conditions or nested functions).
- Only call Hooks from React function components.
`:null}var a=e=>[{content:`如果将一个函数任意地将其放在 useEffect Deps List 中
可能会导致重复无意义的 useEffect 执行
(因为每次 render 期间的此函数都会重新定义).
有两个解决办法:`},{content:`对于被多次复用 Utils 函数 (且不依赖组件的任何值),
应该提到组件外面的公共区域去定义.`},{content:`对于只被特定 Effect Hook 调用的 Utils 函数,
可以放到 useEffect 内部定义.`},{content:`对于其他需要在组件内(或自定义 Hooks 内)定义的函数,
可使用 useCallback 包裹函数, 并设置正确的 Deps List,
尽可能地减少 render 时重新定义此函数.`},{content:`Don't forget to cleanup side effects (return function in useEffect)`},{content:`Set correct deps list for useEffect:`},{content:`avoid object deps (should use object property).`},{content:`enough deps list to avoid infinite loop rendering pitfall.`},{content:`enough deps list to avoid stale closure.`},{content:`setState(state => state + 1) is better (avoid outdated state).`},{content:"Change `useState` to `useRef` when values not for rendering."},{content:"Don't put any `if` statement before hooks function."},{content:`Only call Hooks at the top level (don't inside loops, conditions or nested functions).`},{content:`Only call Hooks from React function components.`}],o=e=>[];function s(e){let t={code:`code`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`如果将一个函数任意地将其放在 useEffect Deps List 中
可能会导致重复无意义的 useEffect 执行
(因为每次 render 期间的此函数都会重新定义).
有两个解决办法:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`对于被多次复用 Utils 函数 (且不依赖组件的任何值),
应该提到组件外面的公共区域去定义.`}),`
`,n.jsx(t.li,{children:`对于只被特定 Effect Hook 调用的 Utils 函数,
可以放到 useEffect 内部定义.`}),`
`,n.jsx(t.li,{children:`对于其他需要在组件内(或自定义 Hooks 内)定义的函数,
可使用 useCallback 包裹函数, 并设置正确的 Deps List,
尽可能地减少 render 时重新定义此函数.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// ✅ Not affected by the data flow</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getFetchUrl</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">query</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`https://hn.algolia.com/api/v1/search?query=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">query</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SearchResults</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  useEffect</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">url </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getFetchUrl</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;react&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // ... Fetch data and do something ...</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[]) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// ✅ Deps are OK</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  useEffect</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">url </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getFetchUrl</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;redux&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // ... Fetch data and do something ...</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[]) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// ✅ Deps are OK</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // ...</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Don't forget to cleanup side effects (return function in useEffect)`}),`
`,n.jsxs(t.li,{children:[`Set correct deps list for useEffect:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`avoid object deps (should use object property).`}),`
`,n.jsx(t.li,{children:`enough deps list to avoid infinite loop rendering pitfall.`}),`
`,n.jsx(t.li,{children:`enough deps list to avoid stale closure.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`setState(state => state + 1) is better (avoid outdated state).`}),`
`,n.jsxs(t.li,{children:[`Change `,n.jsx(t.code,{children:`useState`}),` to `,n.jsx(t.code,{children:`useRef`}),` when values not for rendering.`]}),`
`,n.jsxs(t.li,{children:[`Don't put any `,n.jsx(t.code,{children:`if`}),` statement before hooks function.`]}),`
`,n.jsx(t.li,{children:`Only call Hooks at the top level (don't inside loops, conditions or nested functions).`}),`
`,n.jsx(t.li,{children:`Only call Hooks from React function components.`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};