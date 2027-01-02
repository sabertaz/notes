import{t}from"./jsx-runtime-Cc41bMZE.js";import{t as e}from"./server.browser-1vc4CRSt.js";var n=t(),r={title:`Directory Traversal`,tags:[`Web`,`Security`,`Directory`,`Vulnerability`]};function i(t){return e()?`## Attack [#attack]

\`\`\`bash
GET /../../../passwd.key HTTP/1.1
\`\`\`

## Protection [#protection]

- 检查请求路径是否安全, 否则不返回响应.
- Use mature hosting service.
- Use indirect file reference.
- Sanitize file reference.
`:null}var a=t=>[{content:`Attack`,id:`attack`},{content:`Protection`,id:`protection`},{content:`检查请求路径是否安全, 否则不返回响应.`},{content:`Use mature hosting service.`},{content:`Use indirect file reference.`},{content:`Sanitize file reference.`}],o=t=>[{depth:2,url:`#attack`,title:n.jsx(n.Fragment,{children:`Attack`})},{depth:2,url:`#protection`,title:n.jsx(n.Fragment,{children:`Protection`})}];function s(t){let e={code:`code`,h2:`h2`,li:`li`,pre:`pre`,ul:`ul`,...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(e.h2,{id:`attack`,children:`Attack`}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">GET </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/../../../passwd.key HTTP/1.1</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`protection`,children:`Protection`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:`检查请求路径是否安全, 否则不返回响应.`}),`
`,n.jsx(e.li,{children:`Use mature hosting service.`}),`
`,n.jsx(e.li,{children:`Use indirect file reference.`}),`
`,n.jsx(e.li,{children:`Sanitize file reference.`}),`
`]})]})}function c(t={}){let{wrapper:e}=t.components||{};return e?n.jsx(e,{...t,children:n.jsx(s,{...t})}):s(t)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};