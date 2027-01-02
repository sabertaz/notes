import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/tcp-setup-DrRywt9d.png`,i=`/notes/assets/tcp-header-CVrw77tb.png`,a=`/notes/assets/tcp-3-way-handshake-Be5MJLai.png`,o=`/notes/assets/tcp-4-way-handshake-DXPVGZbk.png`,s=`/notes/assets/tcp-congestion-control-CFRD-1Nw.png`,c=`/notes/assets/tcp-fast-retransmission-ClluRy4n.png`,l={title:`TCP`,tags:[`Web`,`Network`,`TCP`]};function u(e){return t()?n.jsxs(n.Fragment,{children:[`## Protocol [#protocol]

![TCP Setup](<`,r.src??r,`> "TCP Setup")

Transmission Control Protocol (RFC 793):

- 三次握手带来的延迟 (RTT: Round-trip Delay) 使得每创建一个新 TCP 连接都要付出很大代价.
  这决定了提高 TCP 应用性能的关键, 在于**重用连接**.
- TCP 提供一种面向连接的, 可靠的字节流服务:
  - Connection-oriented service.
  - Reliable delivery service.
  - In-sequence stream of bytes service.
- Connection-oriented service:
  在一个 TCP 连接中,
  仅有两方进行彼此通信,
  广播和多播不能用于 TCP.
- Reliable delivery service:
  - TCP 使用校验和, 确认和重传机制来保证可靠传输.
  - TCP 给数据分节进行排序,
    并使用累积确认保证数据的顺序不变和非重复.
- In-sequence stream of bytes service:
  TCP 是字节流协议, 没有任何 (协议上的) 记录边界.
- Flow control:
  TCP 使用滑动窗口机制来实现流量控制.
- Congestion control:
  TCP 通过动态改变窗口的大小进行拥塞控制.

![TCP Header](<`,i.src??i,'> "TCP Header")\n\n## Handshake [#handshake]\n\n- 3-way handshake:\n  `SYN (toB)` -> `SYN/ACK (toA)` -> `ACK (toB)`.\n- 4-way handshake:\n  `FIN (toB)` -> `[Data+]ACK (toA)` -> `FIN (toA)` -> `ACK (toB)`.\n\n![TCP 3-way Handshake](<',a.src??a,`> "TCP 3-way Handshake")
![TCP 4-way Handshake](<`,o.src??o,`> "TCP 4-way Handshake")

## Slide Window and Retransmission [#slide-window-and-retransmission]

- SWZ N and RWS 1: go back N.
- SWZ N and RWZ N: selective repeat.

## Flow Control [#flow-control]

流量控制:

TCP 连接的每一方都要通告自己的接收窗口 (\`rwnd\` 字段),
两端动态调整数据流速,
使之适应发送端和接收端的容量及处理能力.
客户端与服务器最大可传输数据量为 min(\`rwnd\`, \`cwnd\`),
即接口窗口与拥塞窗口的最小值.

:::tip[理想窗口大小]

WindowSize = BandWidth \`*\` RTT (带宽延迟积)

:::

## Congestion Control [#congestion-control]

拥塞控制:

- 慢启动:
  \`cwnd\` 初始值为 \`1\`/\`4\`/\`10\` 个 TCP 段 (1460 字节).
  慢启动导致客户端与服务器之间经过几百 ms 才能达到接近最大速度.
- 指数增长:
  每收到一个 ACK 报文, \`cwnd\` 翻倍.
- 拥塞预防:
  拥塞预防算法把丢包作为网络拥塞的标志, 重置拥塞窗口,
  之后拥塞预防机制按照自己的算法来增大窗口以尽量避免丢包.
  e.g. TCP Tahoe, TCP Reno, TCP Vegas, TCP New Reno, TCP BIC, TCP CUBIC.
  AIMD (Multiplicative Decrease and Additive Increase, 倍减加增),
  PRR (Proportional Rate Reduction, 比例降速).
- 快速重传:
  若收到 3 个重复确认报文 (3ACK),
  则说明下一个报文段丢失,
  此时执行快速重传,
  立即重传下一个报文段.
- 快速恢复:
  只是丢失个别报文段,
  而不是整个网络拥塞时,
  此时执行快速恢复,
  \`ssthresh = cwnd / 2\`,
  \`cwnd = ssthresh\`
  (\`cwnd\` 很快可以达到接近最大速度),
  并进入拥塞避免状态.
- 慢启动和快速恢复的**快慢**指的是 \`cwnd\` 的设定值,
  而不是 \`cwnd\` 的增长速率.
  慢启动 \`cwnd = 1\`,
  快速恢复 \`cwnd = ssthresh\`.

![TCP Congestion Control](<`,s.src??s,`> "TCP Congestion Control")

![TCP Fast Retransmission](<`,c.src??c,`> "TCP Fast Retransmission")

:::tip[Flow Control vs Congestion Control]

- 流量控制是为了让双方适应容量与处理能力.
- 拥塞控制是为了降低整个网络的拥塞程度.

:::

:::tip[14kB Rule]

[14kB rule](https://endtimes.dev/why-your-website-should-be-under-14kb-in-size),
most web servers TCP slow start algorithm starts by sending 10 TCP packets:

\`10 x 1460 = 14600 bytes\`.

:::

## Performance [#performance]

- Upgrade kernel version.
- 增大 TCP 的初始拥塞窗口 (\`cwnd\` >= 10).
- 禁用空闲后的慢启动.
- 启用窗口缩放, 增大最大接收窗口大小.
- TCP 快速打开 (TCP Fast Open): 允许在第一个 SYN 分组中发送应用程序数据.
- 减少传输冗余资源.
- 压缩要传输的资源.
- CDN: 降低 RTT.
- 重用 TCP 连接.
`]}):null}var d=e=>[{content:`Protocol`,id:`protocol`},{content:`Transmission Control Protocol (RFC 793):`},{content:`三次握手带来的延迟 (RTT: Round-trip Delay) 使得每创建一个新 TCP 连接都要付出很大代价.
这决定了提高 TCP 应用性能的关键, 在于**重用连接**.`},{content:`TCP 提供一种面向连接的, 可靠的字节流服务:`},{content:`Connection-oriented service.`},{content:`Reliable delivery service.`},{content:`In-sequence stream of bytes service.`},{content:`Connection-oriented service:
在一个 TCP 连接中,
仅有两方进行彼此通信,
广播和多播不能用于 TCP.`},{content:`Reliable delivery service:`},{content:`TCP 使用校验和, 确认和重传机制来保证可靠传输.`},{content:`TCP 给数据分节进行排序,
并使用累积确认保证数据的顺序不变和非重复.`},{content:`In-sequence stream of bytes service:
TCP 是字节流协议, 没有任何 (协议上的) 记录边界.`},{content:`Flow control:
TCP 使用滑动窗口机制来实现流量控制.`},{content:`Congestion control:
TCP 通过动态改变窗口的大小进行拥塞控制.`},{content:`Handshake`,id:`handshake`},{content:"3-way handshake:\n`SYN (toB)` -> `SYN/ACK (toA)` -> `ACK (toB)`."},{content:"4-way handshake:\n`FIN (toB)` -> `[Data+]ACK (toA)` -> `FIN (toA)` -> `ACK (toB)`."},{content:`Slide Window and Retransmission`,id:`slide-window-and-retransmission`},{content:`SWZ N and RWS 1: go back N.`},{content:`SWZ N and RWZ N: selective repeat.`},{content:`Flow Control`,id:`flow-control`},{content:`流量控制:`},{content:"TCP 连接的每一方都要通告自己的接收窗口 (`rwnd` 字段),\n两端动态调整数据流速,\n使之适应发送端和接收端的容量及处理能力.\n客户端与服务器最大可传输数据量为 min(`rwnd`, `cwnd`),\n即接口窗口与拥塞窗口的最小值."},{content:"WindowSize = BandWidth `*` RTT (带宽延迟积)"},{content:`Congestion Control`,id:`congestion-control`},{content:`拥塞控制:`},{content:"慢启动:\n`cwnd` 初始值为 `1`/`4`/`10` 个 TCP 段 (1460 字节).\n慢启动导致客户端与服务器之间经过几百 ms 才能达到接近最大速度."},{content:"指数增长:\n每收到一个 ACK 报文, `cwnd` 翻倍."},{content:`拥塞预防:
拥塞预防算法把丢包作为网络拥塞的标志, 重置拥塞窗口,
之后拥塞预防机制按照自己的算法来增大窗口以尽量避免丢包.
e.g. TCP Tahoe, TCP Reno, TCP Vegas, TCP New Reno, TCP BIC, TCP CUBIC.
AIMD (Multiplicative Decrease and Additive Increase, 倍减加增),
PRR (Proportional Rate Reduction, 比例降速).`},{content:`快速重传:
若收到 3 个重复确认报文 (3ACK),
则说明下一个报文段丢失,
此时执行快速重传,
立即重传下一个报文段.`},{content:`快速恢复:
只是丢失个别报文段,
而不是整个网络拥塞时,
此时执行快速恢复,
\`ssthresh = cwnd / 2\`,
\`cwnd = ssthresh\`
(\`cwnd\` 很快可以达到接近最大速度),
并进入拥塞避免状态.`},{content:"慢启动和快速恢复的**快慢**指的是 `cwnd` 的设定值,\n而不是 `cwnd` 的增长速率.\n慢启动 `cwnd = 1`,\n快速恢复 `cwnd = ssthresh`."},{content:`流量控制是为了让双方适应容量与处理能力.`},{content:`拥塞控制是为了降低整个网络的拥塞程度.`},{content:`14kB rule,
most web servers TCP slow start algorithm starts by sending 10 TCP packets:`},{content:"`10 x 1460 = 14600 bytes`."},{content:`Performance`,id:`performance`},{content:`Upgrade kernel version.`},{content:"增大 TCP 的初始拥塞窗口 (`cwnd` >= 10)."},{content:`禁用空闲后的慢启动.`},{content:`启用窗口缩放, 增大最大接收窗口大小.`},{content:`TCP 快速打开 (TCP Fast Open): 允许在第一个 SYN 分组中发送应用程序数据.`},{content:`减少传输冗余资源.`},{content:`压缩要传输的资源.`},{content:`CDN: 降低 RTT.`},{content:`重用 TCP 连接.`}],f=e=>[{depth:2,url:`#protocol`,title:n.jsx(n.Fragment,{children:`Protocol`})},{depth:2,url:`#handshake`,title:n.jsx(n.Fragment,{children:`Handshake`})},{depth:2,url:`#slide-window-and-retransmission`,title:n.jsx(n.Fragment,{children:`Slide Window and Retransmission`})},{depth:2,url:`#flow-control`,title:n.jsx(n.Fragment,{children:`Flow Control`})},{depth:2,url:`#congestion-control`,title:n.jsx(n.Fragment,{children:`Congestion Control`})},{depth:2,url:`#performance`,title:n.jsx(n.Fragment,{children:`Performance`})}];function p(e){let t={a:`a`,code:`code`,h2:`h2`,img:`img`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:l,CalloutDescription:u,CalloutTitle:d}=t;return l||h(`CalloutContainer`,!0),u||h(`CalloutDescription`,!0),d||h(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`protocol`,children:`Protocol`}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`TCP Setup`,src:r,title:`TCP Setup`})}),`
`,n.jsx(t.p,{children:`Transmission Control Protocol (RFC 793):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`三次握手带来的延迟 (RTT: Round-trip Delay) 使得每创建一个新 TCP 连接都要付出很大代价.
这决定了提高 TCP 应用性能的关键, 在于`,n.jsx(t.strong,{children:`重用连接`}),`.`]}),`
`,n.jsxs(t.li,{children:[`TCP 提供一种面向连接的, 可靠的字节流服务:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Connection-oriented service.`}),`
`,n.jsx(t.li,{children:`Reliable delivery service.`}),`
`,n.jsx(t.li,{children:`In-sequence stream of bytes service.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`Connection-oriented service:
在一个 TCP 连接中,
仅有两方进行彼此通信,
广播和多播不能用于 TCP.`}),`
`,n.jsxs(t.li,{children:[`Reliable delivery service:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`TCP 使用校验和, 确认和重传机制来保证可靠传输.`}),`
`,n.jsx(t.li,{children:`TCP 给数据分节进行排序,
并使用累积确认保证数据的顺序不变和非重复.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`In-sequence stream of bytes service:
TCP 是字节流协议, 没有任何 (协议上的) 记录边界.`}),`
`,n.jsx(t.li,{children:`Flow control:
TCP 使用滑动窗口机制来实现流量控制.`}),`
`,n.jsx(t.li,{children:`Congestion control:
TCP 通过动态改变窗口的大小进行拥塞控制.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`TCP Header`,src:i,title:`TCP Header`})}),`
`,n.jsx(t.h2,{id:`handshake`,children:`Handshake`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`3-way handshake:
`,n.jsx(t.code,{children:`SYN (toB)`}),` -> `,n.jsx(t.code,{children:`SYN/ACK (toA)`}),` -> `,n.jsx(t.code,{children:`ACK (toB)`}),`.`]}),`
`,n.jsxs(t.li,{children:[`4-way handshake:
`,n.jsx(t.code,{children:`FIN (toB)`}),` -> `,n.jsx(t.code,{children:`[Data+]ACK (toA)`}),` -> `,n.jsx(t.code,{children:`FIN (toA)`}),` -> `,n.jsx(t.code,{children:`ACK (toB)`}),`.`]}),`
`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.img,{alt:`TCP 3-way Handshake`,src:a,title:`TCP 3-way Handshake`}),`
`,n.jsx(t.img,{alt:`TCP 4-way Handshake`,src:o,title:`TCP 4-way Handshake`})]}),`
`,n.jsx(t.h2,{id:`slide-window-and-retransmission`,children:`Slide Window and Retransmission`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`SWZ N and RWS 1: go back N.`}),`
`,n.jsx(t.li,{children:`SWZ N and RWZ N: selective repeat.`}),`
`]}),`
`,n.jsx(t.h2,{id:`flow-control`,children:`Flow Control`}),`
`,n.jsx(t.p,{children:`流量控制:`}),`
`,n.jsxs(t.p,{children:[`TCP 连接的每一方都要通告自己的接收窗口 (`,n.jsx(t.code,{children:`rwnd`}),` 字段),
两端动态调整数据流速,
使之适应发送端和接收端的容量及处理能力.
客户端与服务器最大可传输数据量为 min(`,n.jsx(t.code,{children:`rwnd`}),`, `,n.jsx(t.code,{children:`cwnd`}),`),
即接口窗口与拥塞窗口的最小值.`]}),`
`,n.jsxs(l,{type:`info`,children:[n.jsx(d,{children:`理想窗口大小`}),n.jsx(u,{children:n.jsxs(t.p,{children:[`WindowSize = BandWidth `,n.jsx(t.code,{children:`*`}),` RTT (带宽延迟积)`]})})]}),`
`,n.jsx(t.h2,{id:`congestion-control`,children:`Congestion Control`}),`
`,n.jsx(t.p,{children:`拥塞控制:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`慢启动:
`,n.jsx(t.code,{children:`cwnd`}),` 初始值为 `,n.jsx(t.code,{children:`1`}),`/`,n.jsx(t.code,{children:`4`}),`/`,n.jsx(t.code,{children:`10`}),` 个 TCP 段 (1460 字节).
慢启动导致客户端与服务器之间经过几百 ms 才能达到接近最大速度.`]}),`
`,n.jsxs(t.li,{children:[`指数增长:
每收到一个 ACK 报文, `,n.jsx(t.code,{children:`cwnd`}),` 翻倍.`]}),`
`,n.jsx(t.li,{children:`拥塞预防:
拥塞预防算法把丢包作为网络拥塞的标志, 重置拥塞窗口,
之后拥塞预防机制按照自己的算法来增大窗口以尽量避免丢包.
e.g. TCP Tahoe, TCP Reno, TCP Vegas, TCP New Reno, TCP BIC, TCP CUBIC.
AIMD (Multiplicative Decrease and Additive Increase, 倍减加增),
PRR (Proportional Rate Reduction, 比例降速).`}),`
`,n.jsx(t.li,{children:`快速重传:
若收到 3 个重复确认报文 (3ACK),
则说明下一个报文段丢失,
此时执行快速重传,
立即重传下一个报文段.`}),`
`,n.jsxs(t.li,{children:[`快速恢复:
只是丢失个别报文段,
而不是整个网络拥塞时,
此时执行快速恢复,
`,n.jsx(t.code,{children:`ssthresh = cwnd / 2`}),`,
`,n.jsx(t.code,{children:`cwnd = ssthresh`}),`
(`,n.jsx(t.code,{children:`cwnd`}),` 很快可以达到接近最大速度),
并进入拥塞避免状态.`]}),`
`,n.jsxs(t.li,{children:[`慢启动和快速恢复的`,n.jsx(t.strong,{children:`快慢`}),`指的是 `,n.jsx(t.code,{children:`cwnd`}),` 的设定值,
而不是 `,n.jsx(t.code,{children:`cwnd`}),` 的增长速率.
慢启动 `,n.jsx(t.code,{children:`cwnd = 1`}),`,
快速恢复 `,n.jsx(t.code,{children:`cwnd = ssthresh`}),`.`]}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`TCP Congestion Control`,src:s,title:`TCP Congestion Control`})}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`TCP Fast Retransmission`,src:c,title:`TCP Fast Retransmission`})}),`
`,n.jsxs(l,{type:`info`,children:[n.jsx(d,{children:`Flow Control vs Congestion Control`}),n.jsx(u,{children:n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`流量控制是为了让双方适应容量与处理能力.`}),`
`,n.jsx(t.li,{children:`拥塞控制是为了降低整个网络的拥塞程度.`}),`
`]})})]}),`
`,n.jsxs(l,{type:`info`,children:[n.jsx(d,{children:`14kB Rule`}),n.jsxs(u,{children:[n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://endtimes.dev/why-your-website-should-be-under-14kb-in-size`,children:`14kB rule`}),`,
most web servers TCP slow start algorithm starts by sending 10 TCP packets:`]}),n.jsxs(t.p,{children:[n.jsx(t.code,{children:`10 x 1460 = 14600 bytes`}),`.`]})]})]}),`
`,n.jsx(t.h2,{id:`performance`,children:`Performance`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Upgrade kernel version.`}),`
`,n.jsxs(t.li,{children:[`增大 TCP 的初始拥塞窗口 (`,n.jsx(t.code,{children:`cwnd`}),` >= 10).`]}),`
`,n.jsx(t.li,{children:`禁用空闲后的慢启动.`}),`
`,n.jsx(t.li,{children:`启用窗口缩放, 增大最大接收窗口大小.`}),`
`,n.jsx(t.li,{children:`TCP 快速打开 (TCP Fast Open): 允许在第一个 SYN 分组中发送应用程序数据.`}),`
`,n.jsx(t.li,{children:`减少传输冗余资源.`}),`
`,n.jsx(t.li,{children:`压缩要传输的资源.`}),`
`,n.jsx(t.li,{children:`CDN: 降低 RTT.`}),`
`,n.jsx(t.li,{children:`重用 TCP 连接.`}),`
`]})]})}function m(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(p,{...e})}):p(e)}function h(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var g=new Date(1798796683e3);export{u as _markdown,m as default,l as frontmatter,g as lastModified,d as structuredData,f as toc};