import{t}from"./jsx-runtime-Cc41bMZE.js";import{t as e}from"./server.browser-1vc4CRSt.js";var n=t(),r={title:`Breadth-First Search`,tags:[`CS`,`Algorithm`,`Graph`,`Search`,`BFS`]};function i(t){return e()?`## Color [#color]\r
\r
- white: 未被发现/访问\r
- gray: 已被发现(进入队列), 邻接结点未全部发现\r
- black: 已被发现, 邻接结点全部发现\r
\r
## Parent [#parent]\r
\r
广度优先树父结点\r
\r
## Distance [#distance]\r
\r
距离 = v.pi.d + 1\r
\r
## Queue [#queue]\r
\r
Using mark array and queue:\r
\r
- Shortest Paths.\r
- Diameter of Tree (树直径): two pass for BFS.
`:null}var a=t=>[{content:`Color`,id:`color`},{content:`white: 未被发现/访问`},{content:`gray: 已被发现(进入队列), 邻接结点未全部发现`},{content:`black: 已被发现, 邻接结点全部发现`},{content:`Parent`,id:`parent`},{content:`广度优先树父结点`},{content:`Distance`,id:`distance`},{content:`距离 = v.pi.d + 1`},{content:`Queue`,id:`queue`},{content:`Using mark array and queue:`},{content:`Shortest Paths.`},{content:`Diameter of Tree (树直径): two pass for BFS.`}],o=t=>[{depth:2,url:`#color`,title:n.jsx(n.Fragment,{children:`Color`})},{depth:2,url:`#parent`,title:n.jsx(n.Fragment,{children:`Parent`})},{depth:2,url:`#distance`,title:n.jsx(n.Fragment,{children:`Distance`})},{depth:2,url:`#queue`,title:n.jsx(n.Fragment,{children:`Queue`})}];function s(t){let e={h2:`h2`,li:`li`,p:`p`,ul:`ul`,...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(e.h2,{id:`color`,children:`Color`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:`white: 未被发现/访问`}),`
`,n.jsx(e.li,{children:`gray: 已被发现(进入队列), 邻接结点未全部发现`}),`
`,n.jsx(e.li,{children:`black: 已被发现, 邻接结点全部发现`}),`
`]}),`
`,n.jsx(e.h2,{id:`parent`,children:`Parent`}),`
`,n.jsx(e.p,{children:`广度优先树父结点`}),`
`,n.jsx(e.h2,{id:`distance`,children:`Distance`}),`
`,n.jsx(e.p,{children:`距离 = v.pi.d + 1`}),`
`,n.jsx(e.h2,{id:`queue`,children:`Queue`}),`
`,n.jsx(e.p,{children:`Using mark array and queue:`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:`Shortest Paths.`}),`
`,n.jsx(e.li,{children:`Diameter of Tree (树直径): two pass for BFS.`}),`
`]})]})}function c(t={}){let{wrapper:e}=t.components||{};return e?n.jsx(e,{...t,children:n.jsx(s,{...t})}):s(t)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};