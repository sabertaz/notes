import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Depth-First Search`,tags:[`CS`,`Algorithm`,`Graph`,`Search`,`DFS`]};function i(e){return t()?`Using recursion/stack.\r
\r
## Color [#color]\r
\r
- white: 未被发现/访问\r
- gray: 已被发现, 未二次访问\r
- black: 已被发现, 二次访问(比其深的所有结点皆被发现)\r
\r
当第一个访问 edge(u,v) 时:\r
\r
- v.color == white: 树边\r
- v.color == gray : 后向边(v 为 深度优先*森林*的祖父结点)\r
- v.color == black: 前向边/横向边(v 为较深的结点/子结点)\r
- 无向图深度优先遍历不会出现 前向边/横向边\r
\r
## Parent [#parent]\r
\r
比 v 浅的结点(比 v 更早被发现的结点)\r
\r
## Distance [#distance]\r
\r
- v.d = ++time: 被发现的时间戳(入栈)\r
- v.f = ++time: 被二次访问的时间戳(出栈)\r
- time\`<\`v.d, white; v.d\`<\`time\`<\`v.f, gray: time\`>\`v.f, black\r
\r
## Mark and Recursion [#mark-and-recursion]\r
\r
Using mark array, mark stack, and recursion:\r
\r
- Longest Paths.
`:null}var a=e=>[{content:`Using recursion/stack.`},{content:`Color`,id:`color`},{content:`white: 未被发现/访问`},{content:`gray: 已被发现, 未二次访问`},{content:`black: 已被发现, 二次访问(比其深的所有结点皆被发现)`},{content:`当第一个访问 edge(u,v) 时:`},{content:`v.color == white: 树边`},{content:`v.color == gray : 后向边(v 为 深度优先*森林*的祖父结点)`},{content:`v.color == black: 前向边/横向边(v 为较深的结点/子结点)`},{content:`无向图深度优先遍历不会出现 前向边/横向边`},{content:`Parent`,id:`parent`},{content:`比 v 浅的结点(比 v 更早被发现的结点)`},{content:`Distance`,id:`distance`},{content:`v.d = ++time: 被发现的时间戳(入栈)`},{content:`v.f = ++time: 被二次访问的时间戳(出栈)`},{content:"time`<`v.d, white; v.d`<`time`<`v.f, gray: time`>`v.f, black"},{content:`Mark and Recursion`,id:`mark-and-recursion`},{content:`Using mark array, mark stack, and recursion:`},{content:`Longest Paths.`}],o=e=>[{depth:2,url:`#color`,title:n.jsx(n.Fragment,{children:`Color`})},{depth:2,url:`#parent`,title:n.jsx(n.Fragment,{children:`Parent`})},{depth:2,url:`#distance`,title:n.jsx(n.Fragment,{children:`Distance`})},{depth:2,url:`#mark-and-recursion`,title:n.jsx(n.Fragment,{children:`Mark and Recursion`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`Using recursion/stack.`}),`
`,n.jsx(t.h2,{id:`color`,children:`Color`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`white: 未被发现/访问`}),`
`,n.jsx(t.li,{children:`gray: 已被发现, 未二次访问`}),`
`,n.jsx(t.li,{children:`black: 已被发现, 二次访问(比其深的所有结点皆被发现)`}),`
`]}),`
`,n.jsx(t.p,{children:`当第一个访问 edge(u,v) 时:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`v.color == white: 树边`}),`
`,n.jsxs(t.li,{children:[`v.color == gray : 后向边(v 为 深度优先`,n.jsx(t.em,{children:`森林`}),`的祖父结点)`]}),`
`,n.jsx(t.li,{children:`v.color == black: 前向边/横向边(v 为较深的结点/子结点)`}),`
`,n.jsx(t.li,{children:`无向图深度优先遍历不会出现 前向边/横向边`}),`
`]}),`
`,n.jsx(t.h2,{id:`parent`,children:`Parent`}),`
`,n.jsx(t.p,{children:`比 v 浅的结点(比 v 更早被发现的结点)`}),`
`,n.jsx(t.h2,{id:`distance`,children:`Distance`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`v.d = ++time: 被发现的时间戳(入栈)`}),`
`,n.jsx(t.li,{children:`v.f = ++time: 被二次访问的时间戳(出栈)`}),`
`,n.jsxs(t.li,{children:[`time`,n.jsx(t.code,{children:`<`}),`v.d, white; v.d`,n.jsx(t.code,{children:`<`}),`time`,n.jsx(t.code,{children:`<`}),`v.f, gray: time`,n.jsx(t.code,{children:`>`}),`v.f, black`]}),`
`]}),`
`,n.jsx(t.h2,{id:`mark-and-recursion`,children:`Mark and Recursion`}),`
`,n.jsx(t.p,{children:`Using mark array, mark stack, and recursion:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Longest Paths.`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};