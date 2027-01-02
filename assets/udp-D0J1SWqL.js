import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/udp-header-DKeG-XDx.png`,i={title:`UDP`,tags:[`Web`,`Network`,`UDP`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`## Protocol [#protocol]

User Datagram Protocol (RFC 768):

- 数据报是一个完整, 独立的数据实体,
  携带着从源节点到目的地节点的足够信息,
  对这些节点间之前的数据交换和传输网络没有任何依赖.
- 无协议服务:
  UDP 仅仅是在 IP 层 (IP 源地址/目标地址) 之上通过嵌入应用程序的源端口和目标端口,
  提供了一个\`应用程序多路复用\`机制.
- 不可靠的服务传输:
  - 不保证消息交付: 不确认, 不重传, 无超时.
  - 不保证交付顺序: 不设置包序号, 不重排, 不会发生队头阻塞.
  - 不跟踪连接状态: 不必建立连接或重启状态机.
  - 不需要拥塞控制: 不内置客户端或网络反馈机制.
- Lightweight and connectionless service:
  - UDP 客户端和服务器之前不必存在长期的关系.
  - UDP 发送数据报之前无需经过握手创建连接的过程.
  - UDP 支持多播和广播.
- Unreliable delivery service:
  - UDP 本身不提供确认, 序列号, 超时重传等机制.
  - UDP 数据报可能在网络中被复制, 被重新排序.
  - UDP 不保证数据报会到达其最终目的地,
    也不保证各个数据报的先后顺序,
    也不保证每个数据报只到达一次.
- Datagram service:
  每个 UDP 数据报都有长度,
  若一个数据报正确地到达目的地,
  则该数据报的长度将随数据一起传递给接收方.
- UDP header:
  source port(16 bit), destination port(16 bit),
  checksum(16 bit), length(16 bit).

![UDP Header](<`,r.src??r,`> "UDP Header")

## Performance [#performance]

基于 UDP 的应用程序:

- 必须容忍各种因特网路径条件.
- 应该控制传输速度.
- 应该对所有流量进行拥塞控制.
- 应该使用与 TCP 相近的带宽.
- 应该准备基于丢包的重发计数器.
- 应该不发送大于路径 MTU 的数据报.
- 应该处理数据报丢失, 重复与重排.
- 应该足够稳定以支持 2 分钟以上的交付延迟.
- 应该支持 IPv4 UDP 校验和, 必须支持 IPv6 校验和.
- 可以在需要时使用 \`Keep-Alive\` (最小间隔 15 秒).
- 基于 UDP 的 P2P 程序必须考虑 [NAT (Network Address Translator) 穿透](https://tailscale.com/blog/how-nat-traversal-works):
  - ICE: Interactive Connectivity Establishment.
  - STUN: Session Traversal Utilities for NAT.
  - TURN: Traversal Using Relays around NAT.

:::tip[WebRTC]

WebRTC 是符合上述要求的框架.

:::
`]}):null}var o=e=>[{content:`Protocol`,id:`protocol`},{content:`User Datagram Protocol (RFC 768):`},{content:`数据报是一个完整, 独立的数据实体,
携带着从源节点到目的地节点的足够信息,
对这些节点间之前的数据交换和传输网络没有任何依赖.`},{content:`无协议服务:
UDP 仅仅是在 IP 层 (IP 源地址/目标地址) 之上通过嵌入应用程序的源端口和目标端口,
提供了一个\`应用程序多路复用\`机制.`},{content:`不可靠的服务传输:`},{content:`不保证消息交付: 不确认, 不重传, 无超时.`},{content:`不保证交付顺序: 不设置包序号, 不重排, 不会发生队头阻塞.`},{content:`不跟踪连接状态: 不必建立连接或重启状态机.`},{content:`不需要拥塞控制: 不内置客户端或网络反馈机制.`},{content:`Lightweight and connectionless service:`},{content:`UDP 客户端和服务器之前不必存在长期的关系.`},{content:`UDP 发送数据报之前无需经过握手创建连接的过程.`},{content:`UDP 支持多播和广播.`},{content:`Unreliable delivery service:`},{content:`UDP 本身不提供确认, 序列号, 超时重传等机制.`},{content:`UDP 数据报可能在网络中被复制, 被重新排序.`},{content:`UDP 不保证数据报会到达其最终目的地,
也不保证各个数据报的先后顺序,
也不保证每个数据报只到达一次.`},{content:`Datagram service:
每个 UDP 数据报都有长度,
若一个数据报正确地到达目的地,
则该数据报的长度将随数据一起传递给接收方.`},{content:`UDP header:
source port(16 bit), destination port(16 bit),
checksum(16 bit), length(16 bit).`},{content:`Performance`,id:`performance`},{content:`基于 UDP 的应用程序:`},{content:`必须容忍各种因特网路径条件.`},{content:`应该控制传输速度.`},{content:`应该对所有流量进行拥塞控制.`},{content:`应该使用与 TCP 相近的带宽.`},{content:`应该准备基于丢包的重发计数器.`},{content:`应该不发送大于路径 MTU 的数据报.`},{content:`应该处理数据报丢失, 重复与重排.`},{content:`应该足够稳定以支持 2 分钟以上的交付延迟.`},{content:`应该支持 IPv4 UDP 校验和, 必须支持 IPv6 校验和.`},{content:"可以在需要时使用 `Keep-Alive` (最小间隔 15 秒)."},{content:`基于 UDP 的 P2P 程序必须考虑 NAT (Network Address Translator) 穿透:`},{content:`ICE: Interactive Connectivity Establishment.`},{content:`STUN: Session Traversal Utilities for NAT.`},{content:`TURN: Traversal Using Relays around NAT.`},{content:`WebRTC 是符合上述要求的框架.`}],s=e=>[{depth:2,url:`#protocol`,title:n.jsx(n.Fragment,{children:`Protocol`})},{depth:2,url:`#performance`,title:n.jsx(n.Fragment,{children:`Performance`})}];function c(e){let t={a:`a`,code:`code`,h2:`h2`,img:`img`,li:`li`,p:`p`,ul:`ul`,...e.components},{CalloutContainer:i,CalloutDescription:a,CalloutTitle:o}=t;return i||u(`CalloutContainer`,!0),a||u(`CalloutDescription`,!0),o||u(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`protocol`,children:`Protocol`}),`
`,n.jsx(t.p,{children:`User Datagram Protocol (RFC 768):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`数据报是一个完整, 独立的数据实体,
携带着从源节点到目的地节点的足够信息,
对这些节点间之前的数据交换和传输网络没有任何依赖.`}),`
`,n.jsxs(t.li,{children:[`无协议服务:
UDP 仅仅是在 IP 层 (IP 源地址/目标地址) 之上通过嵌入应用程序的源端口和目标端口,
提供了一个`,n.jsx(t.code,{children:`应用程序多路复用`}),`机制.`]}),`
`,n.jsxs(t.li,{children:[`不可靠的服务传输:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`不保证消息交付: 不确认, 不重传, 无超时.`}),`
`,n.jsx(t.li,{children:`不保证交付顺序: 不设置包序号, 不重排, 不会发生队头阻塞.`}),`
`,n.jsx(t.li,{children:`不跟踪连接状态: 不必建立连接或重启状态机.`}),`
`,n.jsx(t.li,{children:`不需要拥塞控制: 不内置客户端或网络反馈机制.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Lightweight and connectionless service:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`UDP 客户端和服务器之前不必存在长期的关系.`}),`
`,n.jsx(t.li,{children:`UDP 发送数据报之前无需经过握手创建连接的过程.`}),`
`,n.jsx(t.li,{children:`UDP 支持多播和广播.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Unreliable delivery service:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`UDP 本身不提供确认, 序列号, 超时重传等机制.`}),`
`,n.jsx(t.li,{children:`UDP 数据报可能在网络中被复制, 被重新排序.`}),`
`,n.jsx(t.li,{children:`UDP 不保证数据报会到达其最终目的地,
也不保证各个数据报的先后顺序,
也不保证每个数据报只到达一次.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`Datagram service:
每个 UDP 数据报都有长度,
若一个数据报正确地到达目的地,
则该数据报的长度将随数据一起传递给接收方.`}),`
`,n.jsx(t.li,{children:`UDP header:
source port(16 bit), destination port(16 bit),
checksum(16 bit), length(16 bit).`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`UDP Header`,src:r,title:`UDP Header`})}),`
`,n.jsx(t.h2,{id:`performance`,children:`Performance`}),`
`,n.jsx(t.p,{children:`基于 UDP 的应用程序:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`必须容忍各种因特网路径条件.`}),`
`,n.jsx(t.li,{children:`应该控制传输速度.`}),`
`,n.jsx(t.li,{children:`应该对所有流量进行拥塞控制.`}),`
`,n.jsx(t.li,{children:`应该使用与 TCP 相近的带宽.`}),`
`,n.jsx(t.li,{children:`应该准备基于丢包的重发计数器.`}),`
`,n.jsx(t.li,{children:`应该不发送大于路径 MTU 的数据报.`}),`
`,n.jsx(t.li,{children:`应该处理数据报丢失, 重复与重排.`}),`
`,n.jsx(t.li,{children:`应该足够稳定以支持 2 分钟以上的交付延迟.`}),`
`,n.jsx(t.li,{children:`应该支持 IPv4 UDP 校验和, 必须支持 IPv6 校验和.`}),`
`,n.jsxs(t.li,{children:[`可以在需要时使用 `,n.jsx(t.code,{children:`Keep-Alive`}),` (最小间隔 15 秒).`]}),`
`,n.jsxs(t.li,{children:[`基于 UDP 的 P2P 程序必须考虑 `,n.jsx(t.a,{href:`https://tailscale.com/blog/how-nat-traversal-works`,children:`NAT (Network Address Translator) 穿透`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`ICE: Interactive Connectivity Establishment.`}),`
`,n.jsx(t.li,{children:`STUN: Session Traversal Utilities for NAT.`}),`
`,n.jsx(t.li,{children:`TURN: Traversal Using Relays around NAT.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(o,{children:`WebRTC`}),n.jsx(a,{children:n.jsx(t.p,{children:`WebRTC 是符合上述要求的框架.`})})]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}function u(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var d=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,d as lastModified,o as structuredData,s as toc};