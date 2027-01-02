import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/adsl-BbPJqX91.png`,i=`/notes/assets/fiber-CoERqIxF.png`,a=`/notes/assets/ftth-I4HTth12.png`,o=`/notes/assets/pppoe-header-DSLcu6dD.png`,s=`/notes/assets/isp-D23fFUos.png`,c={title:`Access Network`,tags:[`Web`,`Network`,`Access`]};function l(e){return t()?n.jsxs(n.Fragment,{children:[`## ADSL [#adsl]

非对称数字用户线 (Asymmetric Digital Subscriber Line):

![Asymmetric Digital Subscriber Line](<`,r.src??r,`> "Asymmetric Digital Subscriber Line")

## FTTH [#ftth]

![Fiber](<`,i.src??i,`> "Fiber")

光纤到户 (Fiber to the Home):

![Fiber to the Home](<`,a.src??a,`> "Fiber to the Home")

## PPPoE [#pppoe]

- 互联网接入路由器通过 PPPoE 的发现机制
  查询 BAS (Broadband Access Server) 的 MAC 地址.
- BAS 下发的 TCP/IP 参数会被配置到
  互联网接入路由器的 BAS 端的端口上,
  路由器完成了接入互联网的准备.
- BAS 收到用户路由器发送的网络包后,
  会去掉 MAC 头部和 PPPoE 头部,
  然后用隧道机制将包发送给网络运营商的路由器.

![PPPoE Header](<`,o.src??o,`> "PPPoE Header")

## ISP [#isp]

- 网络包通过接入网后, 到达运营商 POP (Point of Presence) 的路由器.
- NOC (Network Operation Center) 是运营商的核心设备 (配备高性能的路由器),
  从 POP 传来的网络包会集中到此处,
  并从此处转发到离目的地更近的 POP 或者其他运营商.
- IX (Internet eXchange, 互联网交换中心) 是一个中心设备 (配备大型高速交换机),
  同时连接多个互联网运营商, 减少线路数量.
- 互联网内部使用 BGP (Border Gateway Protocol) 机制
  在运营商之间交换路由信息.

![Internet Service Provider](<`,s.src??s,`> "Internet Service Provider")
`]}):null}var u=e=>[{content:`ADSL`,id:`adsl`},{content:`非对称数字用户线 (Asymmetric Digital Subscriber Line):`},{content:`FTTH`,id:`ftth`},{content:`光纤到户 (Fiber to the Home):`},{content:`PPPoE`,id:`pppoe`},{content:`互联网接入路由器通过 PPPoE 的发现机制
查询 BAS (Broadband Access Server) 的 MAC 地址.`},{content:`BAS 下发的 TCP/IP 参数会被配置到
互联网接入路由器的 BAS 端的端口上,
路由器完成了接入互联网的准备.`},{content:`BAS 收到用户路由器发送的网络包后,
会去掉 MAC 头部和 PPPoE 头部,
然后用隧道机制将包发送给网络运营商的路由器.`},{content:`ISP`,id:`isp`},{content:`网络包通过接入网后, 到达运营商 POP (Point of Presence) 的路由器.`},{content:`NOC (Network Operation Center) 是运营商的核心设备 (配备高性能的路由器),
从 POP 传来的网络包会集中到此处,
并从此处转发到离目的地更近的 POP 或者其他运营商.`},{content:`IX (Internet eXchange, 互联网交换中心) 是一个中心设备 (配备大型高速交换机),
同时连接多个互联网运营商, 减少线路数量.`},{content:`互联网内部使用 BGP (Border Gateway Protocol) 机制
在运营商之间交换路由信息.`}],d=e=>[{depth:2,url:`#adsl`,title:n.jsx(n.Fragment,{children:`ADSL`})},{depth:2,url:`#ftth`,title:n.jsx(n.Fragment,{children:`FTTH`})},{depth:2,url:`#pppoe`,title:n.jsx(n.Fragment,{children:`PPPoE`})},{depth:2,url:`#isp`,title:n.jsx(n.Fragment,{children:`ISP`})}];function f(e){let t={h2:`h2`,img:`img`,li:`li`,p:`p`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`adsl`,children:`ADSL`}),`
`,n.jsx(t.p,{children:`非对称数字用户线 (Asymmetric Digital Subscriber Line):`}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Asymmetric Digital Subscriber Line`,src:r,title:`Asymmetric Digital Subscriber Line`})}),`
`,n.jsx(t.h2,{id:`ftth`,children:`FTTH`}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Fiber`,src:i,title:`Fiber`})}),`
`,n.jsx(t.p,{children:`光纤到户 (Fiber to the Home):`}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Fiber to the Home`,src:a,title:`Fiber to the Home`})}),`
`,n.jsx(t.h2,{id:`pppoe`,children:`PPPoE`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`互联网接入路由器通过 PPPoE 的发现机制
查询 BAS (Broadband Access Server) 的 MAC 地址.`}),`
`,n.jsx(t.li,{children:`BAS 下发的 TCP/IP 参数会被配置到
互联网接入路由器的 BAS 端的端口上,
路由器完成了接入互联网的准备.`}),`
`,n.jsx(t.li,{children:`BAS 收到用户路由器发送的网络包后,
会去掉 MAC 头部和 PPPoE 头部,
然后用隧道机制将包发送给网络运营商的路由器.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`PPPoE Header`,src:o,title:`PPPoE Header`})}),`
`,n.jsx(t.h2,{id:`isp`,children:`ISP`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`网络包通过接入网后, 到达运营商 POP (Point of Presence) 的路由器.`}),`
`,n.jsx(t.li,{children:`NOC (Network Operation Center) 是运营商的核心设备 (配备高性能的路由器),
从 POP 传来的网络包会集中到此处,
并从此处转发到离目的地更近的 POP 或者其他运营商.`}),`
`,n.jsx(t.li,{children:`IX (Internet eXchange, 互联网交换中心) 是一个中心设备 (配备大型高速交换机),
同时连接多个互联网运营商, 减少线路数量.`}),`
`,n.jsx(t.li,{children:`互联网内部使用 BGP (Border Gateway Protocol) 机制
在运营商之间交换路由信息.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Internet Service Provider`,src:s,title:`Internet Service Provider`})})]})}function p(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(f,{...e})}):f(e)}var m=new Date(1798796683e3);export{l as _markdown,p as default,c as frontmatter,m as lastModified,u as structuredData,d as toc};