import{t}from"./jsx-runtime-Cc41bMZE.js";import{t as e}from"./server.browser-1vc4CRSt.js";var n=t(),r={title:`Message Queue`,tags:[`Web`,`Message Queue`]};function i(t){return e()?`:::tip[Pros]

- 解耦: 客户端和服务端解耦, 都只需操作消息队列
- 广播: 发布-订阅模式, 生产者-消费者模式
- 提速: 跨系统异步通信, 系统内同步变异步
- 削峰: 服务端无需一次性处理大量请求, 可以匀速地从消息队列中取出消息进行处理

:::

:::caution[Cons]

- 系统复杂度提升
- 造成系统的暂时不一致性

:::
`:null}var a=t=>[{content:`解耦: 客户端和服务端解耦, 都只需操作消息队列`},{content:`广播: 发布-订阅模式, 生产者-消费者模式`},{content:`提速: 跨系统异步通信, 系统内同步变异步`},{content:`削峰: 服务端无需一次性处理大量请求, 可以匀速地从消息队列中取出消息进行处理`},{content:`系统复杂度提升`},{content:`造成系统的暂时不一致性`}],o=t=>[];function s(t){let e={li:`li`,ul:`ul`,...t.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=e;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Pros`}),n.jsx(i,{children:n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:`解耦: 客户端和服务端解耦, 都只需操作消息队列`}),`
`,n.jsx(e.li,{children:`广播: 发布-订阅模式, 生产者-消费者模式`}),`
`,n.jsx(e.li,{children:`提速: 跨系统异步通信, 系统内同步变异步`}),`
`,n.jsx(e.li,{children:`削峰: 服务端无需一次性处理大量请求, 可以匀速地从消息队列中取出消息进行处理`}),`
`]})})]}),`
`,n.jsxs(r,{type:`warning`,children:[n.jsx(a,{children:`Cons`}),n.jsx(i,{children:n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:`系统复杂度提升`}),`
`,n.jsx(e.li,{children:`造成系统的暂时不一致性`}),`
`]})})]})]})}function c(t={}){let{wrapper:e}=t.components||{};return e?n.jsx(e,{...t,children:n.jsx(s,{...t})}):s(t)}function l(t,e){throw Error(`Expected `+(e?`component`:`object`)+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};