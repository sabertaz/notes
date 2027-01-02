import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/http2-binary-frame-Cf0zXFDf.png`,i=`/notes/assets/http2-stream-yu5kfZ7z.png`,a={title:`HTTP 2`,tags:[`Web`,`Network`,`HTTP`]};function o(e){return t()?n.jsxs(n.Fragment,{children:[`在 HTTP/1.x 中, 每次请求都会建立一次 HTTP 连接:

- 串行的文件传输. 当请求 a 文件时, b 文件只能等待.
- 连接数过多.

HTTP/2 的多路复用就是为了解决上述的两个性能问题.
在 HTTP/2 中, 有两个非常重要的概念, 分别是帧 (frame) 和流 (stream).
帧代表着最小的数据单位, 每个帧会标识出该帧属于哪个流, 流也就是多个帧组成的数据流.
多路复用, 就是在一个 TCP 连接中可以存在多条流, 避免队头阻塞问题和连接数过多问题.

![HTTP 2.0 Binary Frame](<`,r.src??r,`> "HTTP 2.0 Binary Frame")

![HTTP 2.0 Stream](<`,i.src??i,`> "HTTP 2.0 Stream")

HTTP/2 = \`HTTP\` + \`HPack / Stream\` + \`TLS 1.2+\` + \`TCP\`:

- HTTP 2.0 的主要目标是改进传输性能, 实现低延迟和高吞吐量.
- 二进制传输 (乱序二进制帧 Stream):
  HTTP/1.1 不是二进制传输, 而是通过文本进行传输.
  由于没有流的概念, 在并行传输数据时,
  接收端无法区分多个响应分别对应的请求,
  无法将多个响应的结果重新进行组装,
  无法实现多路复用.
- Multiplexing (多路复用): more parallelized requests.
- Header compression (HPack): 降低协议字节开销占比 (尤其是 \`Cookie\` 带来的性能瓶颈).
- 双向流量控制 (\`WINDOW_UPDATE\` 帧更新).
- Server push:
  - 客户端可以缓存推送过来的资源.
  - 客户端可以拒绝推送过来的资源.
  - 推送资源可以由不同的页面共享.
  - 服务器可以按照优先级推送资源.
- HTTPS guaranteed: 事实加密 (Chrome/Firefox 只支持 HTTP/2 over TLS 1.2+).

:::caution[Cons]

HTTP/2 虽然通过多路复用解决了 HTTP 层的队头阻塞,
但仍然存在 TCP 层的队头阻塞 (\`Head-of-line Blocking\`):

- 由于 TCP 不支持乱序确认, 当没有收到队头 (滑动窗口最左端) 的 ACK 确认报文时,
  发送窗口无法往前移动, 此时发送方将无法继续发送后面的数据, 产生发送窗口的队头阻塞问题.
- 同样地, 当接收窗口接收有序数据时, 当没有收到队头 (滑动窗口最左端) 的数据时,
  接收窗口无法往前移动, 此时接收方将直接丢弃所有滑动窗口右侧的数据, 产生接收窗口的队头阻塞问题.

QUIC (Quick UDP Internet Connections)
给每一个 Stream 都分配了一个独立的滑动窗口,
使得一个连接上的多个 Stream 之间没有依赖关系,
拥有相互独立各自控制的滑动窗口.

:::

## Optimization [#optimization]

HTTP 2 performance:

- Reducing HTTP requests:
  - 重用 TCP 连接.
  - 多路复用.
  - 减少传输冗余资源.
- Caching and reducing DNS lookups:
  - Remove too much domains.
  - HTML5 DNS prefetch.
- Avoid HTTP redirects.
- CDN: minimize RTT.
- Web caches.
- Resources minification.

Due to asset granularity and **caching effectiveness**:

- No need for 域名分区 (no need for multiple HTTP connection).
- No need for CSS/Image sprites.
- Less need for resources bundling and inlining.

## HTTP 3 [#http-3]

HTTP/3 = \`HTTP\` + \`QPack / Stream\` + \`QUIC / TLS 1.3+\` + \`UDP\`:

- QUIC 实现快速握手, 解决多次握手高延迟问题:
  - Establishing connection in HTTP/2 requires 3 RTT.
  - Establishing connection in HTTP/3 only requires 2 RTT.
- QUIC 协议保证传输可靠: packet loss handling.
- QUIC 给每个请求流 (Stream ID) 都分配一个独立的滑动窗口, 同时进行队头压缩,
  实现传输层**无队头阻塞的多路复用**, 解决队头 (数据重传) 阻塞 (后续数据) 问题:
  - Stream prioritization.
  - Header compression.
- QUIC 集成 TLS 加密.
- HTTP/3 brings tunable congestion control and connection migration.

For a new domain,
browser connects using H/1 or H/2.
Server sends back an [\`alternative services\`](https://developer.mozilla.org/docs/Web/HTTP/Headers/Alt-Svc)
header indicating H/3 support.
Browser stores [\`alt-svc\`](https://developer.mozilla.org/docs/Web/HTTP/Headers/Alt-Svc)
info in alt-svc cache.
From then on,
browser tries HTTP/3 in parallel with HTTP/1 and 2
so that there's an immediate fallback if network blocks.
`]}):null}var s=e=>[{content:`在 HTTP/1.x 中, 每次请求都会建立一次 HTTP 连接:`},{content:`串行的文件传输. 当请求 a 文件时, b 文件只能等待.`},{content:`连接数过多.`},{content:`HTTP/2 的多路复用就是为了解决上述的两个性能问题.
在 HTTP/2 中, 有两个非常重要的概念, 分别是帧 (frame) 和流 (stream).
帧代表着最小的数据单位, 每个帧会标识出该帧属于哪个流, 流也就是多个帧组成的数据流.
多路复用, 就是在一个 TCP 连接中可以存在多条流, 避免队头阻塞问题和连接数过多问题.`},{content:"HTTP/2 = `HTTP` + `HPack / Stream` + `TLS 1.2+` + `TCP`:"},{content:`HTTP 2.0 的主要目标是改进传输性能, 实现低延迟和高吞吐量.`},{content:`二进制传输 (乱序二进制帧 Stream):
HTTP/1.1 不是二进制传输, 而是通过文本进行传输.
由于没有流的概念, 在并行传输数据时,
接收端无法区分多个响应分别对应的请求,
无法将多个响应的结果重新进行组装,
无法实现多路复用.`},{content:`Multiplexing (多路复用): more parallelized requests.`},{content:"Header compression (HPack): 降低协议字节开销占比 (尤其是 `Cookie` 带来的性能瓶颈)."},{content:"双向流量控制 (`WINDOW_UPDATE` 帧更新)."},{content:`Server push:`},{content:`客户端可以缓存推送过来的资源.`},{content:`客户端可以拒绝推送过来的资源.`},{content:`推送资源可以由不同的页面共享.`},{content:`服务器可以按照优先级推送资源.`},{content:`HTTPS guaranteed: 事实加密 (Chrome/Firefox 只支持 HTTP/2 over TLS 1.2+).`},{content:"HTTP/2 虽然通过多路复用解决了 HTTP 层的队头阻塞,\n但仍然存在 TCP 层的队头阻塞 (`Head-of-line Blocking`):"},{content:`由于 TCP 不支持乱序确认, 当没有收到队头 (滑动窗口最左端) 的 ACK 确认报文时,
发送窗口无法往前移动, 此时发送方将无法继续发送后面的数据, 产生发送窗口的队头阻塞问题.`},{content:`同样地, 当接收窗口接收有序数据时, 当没有收到队头 (滑动窗口最左端) 的数据时,
接收窗口无法往前移动, 此时接收方将直接丢弃所有滑动窗口右侧的数据, 产生接收窗口的队头阻塞问题.`},{content:`QUIC (Quick UDP Internet Connections)
给每一个 Stream 都分配了一个独立的滑动窗口,
使得一个连接上的多个 Stream 之间没有依赖关系,
拥有相互独立各自控制的滑动窗口.`},{content:`Optimization`,id:`optimization`},{content:`HTTP 2 performance:`},{content:`Reducing HTTP requests:`},{content:`重用 TCP 连接.`},{content:`多路复用.`},{content:`减少传输冗余资源.`},{content:`Caching and reducing DNS lookups:`},{content:`Remove too much domains.`},{content:`HTML5 DNS prefetch.`},{content:`Avoid HTTP redirects.`},{content:`CDN: minimize RTT.`},{content:`Web caches.`},{content:`Resources minification.`},{content:`Due to asset granularity and **caching effectiveness**:`},{content:`No need for 域名分区 (no need for multiple HTTP connection).`},{content:`No need for CSS/Image sprites.`},{content:`Less need for resources bundling and inlining.`},{content:`HTTP 3`,id:`http-3`},{content:"HTTP/3 = `HTTP` + `QPack / Stream` + `QUIC / TLS 1.3+` + `UDP`:"},{content:`QUIC 实现快速握手, 解决多次握手高延迟问题:`},{content:`Establishing connection in HTTP/2 requires 3 RTT.`},{content:`Establishing connection in HTTP/3 only requires 2 RTT.`},{content:`QUIC 协议保证传输可靠: packet loss handling.`},{content:`QUIC 给每个请求流 (Stream ID) 都分配一个独立的滑动窗口, 同时进行队头压缩,
实现传输层**无队头阻塞的多路复用**, 解决队头 (数据重传) 阻塞 (后续数据) 问题:`},{content:`Stream prioritization.`},{content:`Header compression.`},{content:`QUIC 集成 TLS 加密.`},{content:`HTTP/3 brings tunable congestion control and connection migration.`},{content:`For a new domain,
browser connects using H/1 or H/2.
Server sends back an \`alternative services\`
header indicating H/3 support.
Browser stores \`alt-svc\`
info in alt-svc cache.
From then on,
browser tries HTTP/3 in parallel with HTTP/1 and 2
so that there's an immediate fallback if network blocks.`}],c=e=>[{depth:2,url:`#optimization`,title:n.jsx(n.Fragment,{children:`Optimization`})},{depth:2,url:`#http-3`,title:n.jsx(n.Fragment,{children:`HTTP 3`})}];function l(e){let t={a:`a`,code:`code`,h2:`h2`,img:`img`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:a,CalloutDescription:o,CalloutTitle:s}=t;return a||d(`CalloutContainer`,!0),o||d(`CalloutDescription`,!0),s||d(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`在 HTTP/1.x 中, 每次请求都会建立一次 HTTP 连接:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`串行的文件传输. 当请求 a 文件时, b 文件只能等待.`}),`
`,n.jsx(t.li,{children:`连接数过多.`}),`
`]}),`
`,n.jsx(t.p,{children:`HTTP/2 的多路复用就是为了解决上述的两个性能问题.
在 HTTP/2 中, 有两个非常重要的概念, 分别是帧 (frame) 和流 (stream).
帧代表着最小的数据单位, 每个帧会标识出该帧属于哪个流, 流也就是多个帧组成的数据流.
多路复用, 就是在一个 TCP 连接中可以存在多条流, 避免队头阻塞问题和连接数过多问题.`}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`HTTP 2.0 Binary Frame`,src:r,title:`HTTP 2.0 Binary Frame`})}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`HTTP 2.0 Stream`,src:i,title:`HTTP 2.0 Stream`})}),`
`,n.jsxs(t.p,{children:[`HTTP/2 = `,n.jsx(t.code,{children:`HTTP`}),` + `,n.jsx(t.code,{children:`HPack / Stream`}),` + `,n.jsx(t.code,{children:`TLS 1.2+`}),` + `,n.jsx(t.code,{children:`TCP`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`HTTP 2.0 的主要目标是改进传输性能, 实现低延迟和高吞吐量.`}),`
`,n.jsx(t.li,{children:`二进制传输 (乱序二进制帧 Stream):
HTTP/1.1 不是二进制传输, 而是通过文本进行传输.
由于没有流的概念, 在并行传输数据时,
接收端无法区分多个响应分别对应的请求,
无法将多个响应的结果重新进行组装,
无法实现多路复用.`}),`
`,n.jsx(t.li,{children:`Multiplexing (多路复用): more parallelized requests.`}),`
`,n.jsxs(t.li,{children:[`Header compression (HPack): 降低协议字节开销占比 (尤其是 `,n.jsx(t.code,{children:`Cookie`}),` 带来的性能瓶颈).`]}),`
`,n.jsxs(t.li,{children:[`双向流量控制 (`,n.jsx(t.code,{children:`WINDOW_UPDATE`}),` 帧更新).`]}),`
`,n.jsxs(t.li,{children:[`Server push:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`客户端可以缓存推送过来的资源.`}),`
`,n.jsx(t.li,{children:`客户端可以拒绝推送过来的资源.`}),`
`,n.jsx(t.li,{children:`推送资源可以由不同的页面共享.`}),`
`,n.jsx(t.li,{children:`服务器可以按照优先级推送资源.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`HTTPS guaranteed: 事实加密 (Chrome/Firefox 只支持 HTTP/2 over TLS 1.2+).`}),`
`]}),`
`,n.jsxs(a,{type:`warning`,children:[n.jsx(s,{children:`Cons`}),n.jsxs(o,{children:[n.jsxs(t.p,{children:[`HTTP/2 虽然通过多路复用解决了 HTTP 层的队头阻塞,
但仍然存在 TCP 层的队头阻塞 (`,n.jsx(t.code,{children:`Head-of-line Blocking`}),`):`]}),n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`由于 TCP 不支持乱序确认, 当没有收到队头 (滑动窗口最左端) 的 ACK 确认报文时,
发送窗口无法往前移动, 此时发送方将无法继续发送后面的数据, 产生发送窗口的队头阻塞问题.`}),`
`,n.jsx(t.li,{children:`同样地, 当接收窗口接收有序数据时, 当没有收到队头 (滑动窗口最左端) 的数据时,
接收窗口无法往前移动, 此时接收方将直接丢弃所有滑动窗口右侧的数据, 产生接收窗口的队头阻塞问题.`}),`
`]}),n.jsx(t.p,{children:`QUIC (Quick UDP Internet Connections)
给每一个 Stream 都分配了一个独立的滑动窗口,
使得一个连接上的多个 Stream 之间没有依赖关系,
拥有相互独立各自控制的滑动窗口.`})]})]}),`
`,n.jsx(t.h2,{id:`optimization`,children:`Optimization`}),`
`,n.jsx(t.p,{children:`HTTP 2 performance:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Reducing HTTP requests:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`重用 TCP 连接.`}),`
`,n.jsx(t.li,{children:`多路复用.`}),`
`,n.jsx(t.li,{children:`减少传输冗余资源.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Caching and reducing DNS lookups:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Remove too much domains.`}),`
`,n.jsx(t.li,{children:`HTML5 DNS prefetch.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`Avoid HTTP redirects.`}),`
`,n.jsx(t.li,{children:`CDN: minimize RTT.`}),`
`,n.jsx(t.li,{children:`Web caches.`}),`
`,n.jsx(t.li,{children:`Resources minification.`}),`
`]}),`
`,n.jsxs(t.p,{children:[`Due to asset granularity and `,n.jsx(t.strong,{children:`caching effectiveness`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`No need for 域名分区 (no need for multiple HTTP connection).`}),`
`,n.jsx(t.li,{children:`No need for CSS/Image sprites.`}),`
`,n.jsx(t.li,{children:`Less need for resources bundling and inlining.`}),`
`]}),`
`,n.jsx(t.h2,{id:`http-3`,children:`HTTP 3`}),`
`,n.jsxs(t.p,{children:[`HTTP/3 = `,n.jsx(t.code,{children:`HTTP`}),` + `,n.jsx(t.code,{children:`QPack / Stream`}),` + `,n.jsx(t.code,{children:`QUIC / TLS 1.3+`}),` + `,n.jsx(t.code,{children:`UDP`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`QUIC 实现快速握手, 解决多次握手高延迟问题:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Establishing connection in HTTP/2 requires 3 RTT.`}),`
`,n.jsx(t.li,{children:`Establishing connection in HTTP/3 only requires 2 RTT.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`QUIC 协议保证传输可靠: packet loss handling.`}),`
`,n.jsxs(t.li,{children:[`QUIC 给每个请求流 (Stream ID) 都分配一个独立的滑动窗口, 同时进行队头压缩,
实现传输层`,n.jsx(t.strong,{children:`无队头阻塞的多路复用`}),`, 解决队头 (数据重传) 阻塞 (后续数据) 问题:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Stream prioritization.`}),`
`,n.jsx(t.li,{children:`Header compression.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`QUIC 集成 TLS 加密.`}),`
`,n.jsx(t.li,{children:`HTTP/3 brings tunable congestion control and connection migration.`}),`
`]}),`
`,n.jsxs(t.p,{children:[`For a new domain,
browser connects using H/1 or H/2.
Server sends back an `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/HTTP/Headers/Alt-Svc`,children:n.jsx(t.code,{children:`alternative services`})}),`
header indicating H/3 support.
Browser stores `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/HTTP/Headers/Alt-Svc`,children:n.jsx(t.code,{children:`alt-svc`})}),`
info in alt-svc cache.
From then on,
browser tries HTTP/3 in parallel with HTTP/1 and 2
so that there's an immediate fallback if network blocks.`]})]})}function u(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(l,{...e})}):l(e)}function d(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var f=new Date(1798796683e3);export{o as _markdown,u as default,a as frontmatter,f as lastModified,s as structuredData,c as toc};