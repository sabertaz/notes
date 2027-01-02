import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/ip-header-CEzfDABA.png`,i=`/notes/assets/icmp-header-BuZLNE_8.png`,a={title:`IP`,tags:[`Web`,`Network`,`IP`]};function o(e){return t()?n.jsxs(n.Fragment,{children:[`## Protocol [#protocol]

![IP Header](<`,r.src??r,`> "IP Header")

## Service Model [#service-model]

- Prevent packets looping forever(TTL/time to live field in header):
  if TTL gets decreased to zero, then drop this datagram.
- Limit fragment packets size(Packet ID, Flags, Fragment Offset).
- Reduce changes of wrong destination(Checksum, Destination Address).
- 操作系统协议栈的 IP 模块会检查 IP 报文头部:
  - 判断本机是否为接收方.
  - 判断网络包是否经过分片.
  - 将包转交给 TCP 模块或 UDP 模块.

:::tip[IP Layer]

IP 本身不负责包的传输,
而是委托各种通信技术将包传输到下一个路由器 (纯粹路由器).
极简的 IP Layer 设计,
可以根据需要灵活运用各种通信技术 (以太网, 无线网 etc),
从而构建出互联网这一规模巨大的网络.

:::

## Router [#router]

- 路由器的各个端口都具有 MAC 地址和 IP 地址.
- 路由器会忽略主机号, 只匹配网络号.
  通过路由聚合, 减少路由表记录数, 合并子网.

## IPv4 [#ipv4]

Address structure:

- 32 bits long: \`a.b.c.d\`.
- Historical:
  - Class A: \`0-network(7 bits)-host(24 bits)\`.
  - Class B: \`10-network(14 bits)-host(16 bits)\`.
  - Class C: \`110-network(21 bits)-host(8 bits)\`.
- Today:
  \`171.64.0.0/16\` means \`171.64.0.0\` to \`171.64.255.255\`,
  \`A/24\` describes \`256\` addresses, \`A/20\` describes \`4096\` addresses.
- Longest prefix matching and netmask (\`A/16\`):
  e.g. \`0.0.0.0/0\` => matching all addresses.

## Packet Format [#packet-format]

- Network is big-endian.
- In x86 processor, use \`htons()/ntohs()/htonl()/ntohl()\` host:
  network \`short\`/\`long\` helper function to transform format.

\`\`\`cpp
#include <arpa/inet.h>

uint16_t http_port = 80;
uint16_t packet_port = ntohs(packet->port);

if (packet_port == http_port) {
    // OK
}
\`\`\`

## ICMP [#icmp]

- Report error conditions back.
- Help diagnose problems.
- Site above IP:
  ICMP 报文包含在 IP 数据报中, 属于 IP 的一个用户.
  一个 ICMP 报文包括 IP 头部 + ICMP 头部 + ICMP 报文.
  IP 头部的 Protocol 值为 1 表示这是一个 ICMP 报文.

![ICMP Header](<`,i.src??i,`> "ICMP Header")

- 0 type 0 code: echo reply(by ping)
- 3 type 0 code: destination network unreachable
- 3 type 1 code: destination host unreachable
- 3 type 3 code: destination port unreachable
- 8 type 0 code: echo request(by ping)
- 11 type 0 code: TTL(time to live) Expired(by ping)
`]}):null}var s=e=>[{content:`Protocol`,id:`protocol`},{content:`Service Model`,id:`service-model`},{content:`Prevent packets looping forever(TTL/time to live field in header):
if TTL gets decreased to zero, then drop this datagram.`},{content:`Limit fragment packets size(Packet ID, Flags, Fragment Offset).`},{content:`Reduce changes of wrong destination(Checksum, Destination Address).`},{content:`操作系统协议栈的 IP 模块会检查 IP 报文头部:`},{content:`判断本机是否为接收方.`},{content:`判断网络包是否经过分片.`},{content:`将包转交给 TCP 模块或 UDP 模块.`},{content:`IP 本身不负责包的传输,
而是委托各种通信技术将包传输到下一个路由器 (纯粹路由器).
极简的 IP Layer 设计,
可以根据需要灵活运用各种通信技术 (以太网, 无线网 etc),
从而构建出互联网这一规模巨大的网络.`},{content:`Router`,id:`router`},{content:`路由器的各个端口都具有 MAC 地址和 IP 地址.`},{content:`路由器会忽略主机号, 只匹配网络号.
通过路由聚合, 减少路由表记录数, 合并子网.`},{content:`IPv4`,id:`ipv4`},{content:`Address structure:`},{content:"32 bits long: `a.b.c.d`."},{content:`Historical:`},{content:"Class A: `0-network(7 bits)-host(24 bits)`."},{content:"Class B: `10-network(14 bits)-host(16 bits)`."},{content:"Class C: `110-network(21 bits)-host(8 bits)`."},{content:"Today:\n`171.64.0.0/16` means `171.64.0.0` to `171.64.255.255`,\n`A/24` describes `256` addresses, `A/20` describes `4096` addresses."},{content:"Longest prefix matching and netmask (`A/16`):\ne.g. `0.0.0.0/0` => matching all addresses."},{content:`Packet Format`,id:`packet-format`},{content:`Network is big-endian.`},{content:"In x86 processor, use `htons()/ntohs()/htonl()/ntohl()` host:\nnetwork `short`/`long` helper function to transform format."},{content:`ICMP`,id:`icmp`},{content:`Report error conditions back.`},{content:`Help diagnose problems.`},{content:`Site above IP:
ICMP 报文包含在 IP 数据报中, 属于 IP 的一个用户.
一个 ICMP 报文包括 IP 头部 + ICMP 头部 + ICMP 报文.
IP 头部的 Protocol 值为 1 表示这是一个 ICMP 报文.`},{content:`0 type 0 code: echo reply(by ping)`},{content:`3 type 0 code: destination network unreachable`},{content:`3 type 1 code: destination host unreachable`},{content:`3 type 3 code: destination port unreachable`},{content:`8 type 0 code: echo request(by ping)`},{content:`11 type 0 code: TTL(time to live) Expired(by ping)`}],c=e=>[{depth:2,url:`#protocol`,title:n.jsx(n.Fragment,{children:`Protocol`})},{depth:2,url:`#service-model`,title:n.jsx(n.Fragment,{children:`Service Model`})},{depth:2,url:`#router`,title:n.jsx(n.Fragment,{children:`Router`})},{depth:2,url:`#ipv4`,title:n.jsx(n.Fragment,{children:`IPv4`})},{depth:2,url:`#packet-format`,title:n.jsx(n.Fragment,{children:`Packet Format`})},{depth:2,url:`#icmp`,title:n.jsx(n.Fragment,{children:`ICMP`})}];function l(e){let t={code:`code`,h2:`h2`,img:`img`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components},{CalloutContainer:a,CalloutDescription:o,CalloutTitle:s}=t;return a||d(`CalloutContainer`,!0),o||d(`CalloutDescription`,!0),s||d(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`protocol`,children:`Protocol`}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`IP Header`,src:r,title:`IP Header`})}),`
`,n.jsx(t.h2,{id:`service-model`,children:`Service Model`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Prevent packets looping forever(TTL/time to live field in header):
if TTL gets decreased to zero, then drop this datagram.`}),`
`,n.jsx(t.li,{children:`Limit fragment packets size(Packet ID, Flags, Fragment Offset).`}),`
`,n.jsx(t.li,{children:`Reduce changes of wrong destination(Checksum, Destination Address).`}),`
`,n.jsxs(t.li,{children:[`操作系统协议栈的 IP 模块会检查 IP 报文头部:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`判断本机是否为接收方.`}),`
`,n.jsx(t.li,{children:`判断网络包是否经过分片.`}),`
`,n.jsx(t.li,{children:`将包转交给 TCP 模块或 UDP 模块.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(a,{type:`info`,children:[n.jsx(s,{children:`IP Layer`}),n.jsx(o,{children:n.jsx(t.p,{children:`IP 本身不负责包的传输,
而是委托各种通信技术将包传输到下一个路由器 (纯粹路由器).
极简的 IP Layer 设计,
可以根据需要灵活运用各种通信技术 (以太网, 无线网 etc),
从而构建出互联网这一规模巨大的网络.`})})]}),`
`,n.jsx(t.h2,{id:`router`,children:`Router`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`路由器的各个端口都具有 MAC 地址和 IP 地址.`}),`
`,n.jsx(t.li,{children:`路由器会忽略主机号, 只匹配网络号.
通过路由聚合, 减少路由表记录数, 合并子网.`}),`
`]}),`
`,n.jsx(t.h2,{id:`ipv4`,children:`IPv4`}),`
`,n.jsx(t.p,{children:`Address structure:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`32 bits long: `,n.jsx(t.code,{children:`a.b.c.d`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Historical:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Class A: `,n.jsx(t.code,{children:`0-network(7 bits)-host(24 bits)`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Class B: `,n.jsx(t.code,{children:`10-network(14 bits)-host(16 bits)`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Class C: `,n.jsx(t.code,{children:`110-network(21 bits)-host(8 bits)`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Today:
`,n.jsx(t.code,{children:`171.64.0.0/16`}),` means `,n.jsx(t.code,{children:`171.64.0.0`}),` to `,n.jsx(t.code,{children:`171.64.255.255`}),`,
`,n.jsx(t.code,{children:`A/24`}),` describes `,n.jsx(t.code,{children:`256`}),` addresses, `,n.jsx(t.code,{children:`A/20`}),` describes `,n.jsx(t.code,{children:`4096`}),` addresses.`]}),`
`,n.jsxs(t.li,{children:[`Longest prefix matching and netmask (`,n.jsx(t.code,{children:`A/16`}),`):
e.g. `,n.jsx(t.code,{children:`0.0.0.0/0`}),` => matching all addresses.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`packet-format`,children:`Packet Format`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Network is big-endian.`}),`
`,n.jsxs(t.li,{children:[`In x86 processor, use `,n.jsx(t.code,{children:`htons()/ntohs()/htonl()/ntohl()`}),` host:
network `,n.jsx(t.code,{children:`short`}),`/`,n.jsx(t.code,{children:`long`}),` helper function to transform format.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#include </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&lt;arpa/inet.h&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">uint16_t http_port </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">80</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">uint16_t packet_port </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ntohs</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">packet</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">port</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">packet_port </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">http_port</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // OK</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`icmp`,children:`ICMP`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Report error conditions back.`}),`
`,n.jsx(t.li,{children:`Help diagnose problems.`}),`
`,n.jsx(t.li,{children:`Site above IP:
ICMP 报文包含在 IP 数据报中, 属于 IP 的一个用户.
一个 ICMP 报文包括 IP 头部 + ICMP 头部 + ICMP 报文.
IP 头部的 Protocol 值为 1 表示这是一个 ICMP 报文.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`ICMP Header`,src:i,title:`ICMP Header`})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`0 type 0 code: echo reply(by ping)`}),`
`,n.jsx(t.li,{children:`3 type 0 code: destination network unreachable`}),`
`,n.jsx(t.li,{children:`3 type 1 code: destination host unreachable`}),`
`,n.jsx(t.li,{children:`3 type 3 code: destination port unreachable`}),`
`,n.jsx(t.li,{children:`8 type 0 code: echo request(by ping)`}),`
`,n.jsx(t.li,{children:`11 type 0 code: TTL(time to live) Expired(by ping)`}),`
`]})]})}function u(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(l,{...e})}):l(e)}function d(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var f=new Date(1798796683e3);export{o as _markdown,u as default,a as frontmatter,f as lastModified,s as structuredData,c as toc};