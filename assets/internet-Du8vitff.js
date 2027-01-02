import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Internet`,tags:[`Web`,`Network`,`Internet`]};function i(e){return t()?`## Consist [#consist]

Internet Service Provider -> Packet Switch/Communication Link -> Host/End System.

## Delay [#delay]

nodal = proc + queue + trans + prop: 总时延 = 产生/到达时延 + 排队时延 + 传输时延 + 传播时延.

## Layer [#layer]

End-to-end principle: implement features in the end-system/hosts where possible.

:::tip

Congestion implemented on transport layer.

:::

Internet layer:

- Application layer protocol: HTTP SMTP (message, stream of data).
- Transport layer protocol: TCP UDP (segment, segment of data).
- Network layer protocol: IP (因特网的粘合剂) (**unreliable** datagram, packet of data).
- Data link layer protocol: WiFi PPP(点对点) 以太网 (frame).
- Physical layer protocol.

Layering principles:

- Modularity.
- Well defined service: simple service model provided by lower level,
  providing for higher level.
- Reuse.
- Separation of concerns.
- Continuous improvement: change inner structure of layer independently.
`:null}var a=e=>[{content:`Consist`,id:`consist`},{content:`Internet Service Provider -> Packet Switch/Communication Link -> Host/End System.`},{content:`Delay`,id:`delay`},{content:`nodal = proc + queue + trans + prop: 总时延 = 产生/到达时延 + 排队时延 + 传输时延 + 传播时延.`},{content:`Layer`,id:`layer`},{content:`End-to-end principle: implement features in the end-system/hosts where possible.`},{content:`Congestion implemented on transport layer.`},{content:`Internet layer:`},{content:`Application layer protocol: HTTP SMTP (message, stream of data).`},{content:`Transport layer protocol: TCP UDP (segment, segment of data).`},{content:`Network layer protocol: IP (因特网的粘合剂) (**unreliable** datagram, packet of data).`},{content:`Data link layer protocol: WiFi PPP(点对点) 以太网 (frame).`},{content:`Physical layer protocol.`},{content:`Layering principles:`},{content:`Modularity.`},{content:`Well defined service: simple service model provided by lower level,
providing for higher level.`},{content:`Reuse.`},{content:`Separation of concerns.`},{content:`Continuous improvement: change inner structure of layer independently.`}],o=e=>[{depth:2,url:`#consist`,title:n.jsx(n.Fragment,{children:`Consist`})},{depth:2,url:`#delay`,title:n.jsx(n.Fragment,{children:`Delay`})},{depth:2,url:`#layer`,title:n.jsx(n.Fragment,{children:`Layer`})}];function s(e){let t={h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`consist`,children:`Consist`}),`
`,n.jsx(t.p,{children:`Internet Service Provider -> Packet Switch/Communication Link -> Host/End System.`}),`
`,n.jsx(t.h2,{id:`delay`,children:`Delay`}),`
`,n.jsx(t.p,{children:`nodal = proc + queue + trans + prop: 总时延 = 产生/到达时延 + 排队时延 + 传输时延 + 传播时延.`}),`
`,n.jsx(t.h2,{id:`layer`,children:`Layer`}),`
`,n.jsx(t.p,{children:`End-to-end principle: implement features in the end-system/hosts where possible.`}),`
`,n.jsx(r,{type:`info`,children:n.jsx(i,{children:n.jsx(t.p,{children:`Congestion implemented on transport layer.`})})}),`
`,n.jsx(t.p,{children:`Internet layer:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Application layer protocol: HTTP SMTP (message, stream of data).`}),`
`,n.jsx(t.li,{children:`Transport layer protocol: TCP UDP (segment, segment of data).`}),`
`,n.jsxs(t.li,{children:[`Network layer protocol: IP (因特网的粘合剂) (`,n.jsx(t.strong,{children:`unreliable`}),` datagram, packet of data).`]}),`
`,n.jsx(t.li,{children:`Data link layer protocol: WiFi PPP(点对点) 以太网 (frame).`}),`
`,n.jsx(t.li,{children:`Physical layer protocol.`}),`
`]}),`
`,n.jsx(t.p,{children:`Layering principles:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Modularity.`}),`
`,n.jsx(t.li,{children:`Well defined service: simple service model provided by lower level,
providing for higher level.`}),`
`,n.jsx(t.li,{children:`Reuse.`}),`
`,n.jsx(t.li,{children:`Separation of concerns.`}),`
`,n.jsx(t.li,{children:`Continuous improvement: change inner structure of layer independently.`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};