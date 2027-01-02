import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/mac-header-L48WeZDI.png`,i=`/notes/assets/switch-B1SSNEvD.png`,a=`/notes/assets/switch-circuit-DRroPlxj.png`,o={title:`Ethernet`,tags:[`Web`,`Network`,`Ethernet`]};function s(e){return t()?n.jsxs(n.Fragment,{children:[`## Media Access Control [#media-access-control]

![MAC Header](<`,r.src??r,`> "MAC Header")

## Switch [#switch]

交换机的作用为包的转发,
它自己不会成为发送方或者接收方,
各个端口不具有 MAC 地址.

![Switch](<`,i.src??i,`> "Switch")

交换机内部有一张 MAC 地址与对应网线端口的 MAC 地址表:

- 当交换机接收到包时,
  会将相应的端口号与发送方 MAC 地址写入表中,
  交换机可以根据该地址表进行包的转发.
- 当交换机发现一个包要发回到原端口时,
  会直接丢弃该包, 防止接收方收到重复包.
- 当地址表中找不到指定的 MAC 地址时,
  交换机会将包转发到除了源端口之外的所有端口.
  目标设备收到包后会返回响应包,
  交换机此时可以更新地址表, 下次转发时无需广播发包.

![Switch Circuit](<`,a.src??a,`> "Switch Circuit")

## Hub [#hub]

以太网集线器 (Ethernet Hub):

- 中继式集线器: 广播以太帧, 接收方网卡根据 MAC 地址决定接收或丢弃报文.
- 交换式集线器: 信号只会根据 MAC 地址流到指定设备, 不会到达其他设备.

## ARP [#arp]

Address resolution protocol:

- 通过 ARP 广播查询对方 MAC 地址, 填写至 MAC 头部, 传入网卡 (link layer).
- generates mappings between link layer and network layer addresses cached in nodes
- request-reply protocol: who has network address X => I have network address X
- request sent to link layer broadcast address, reply sent to requesting address
- when request to dest ARP packet header
  with empty DEST HARDWARE ADDRESS field and opcode 1(request)
- when reply to src ARP packet header
  with dest hardware address as SRC HARDWARE ADDRESS field,
  src hardware address as DEST HARDWARE ADDRESS field and opcode 2(reply)
- if A and B aren't in same sub-net,
  they delivery ARP broadcast with third public gateway
`]}):null}var c=e=>[{content:`Media Access Control`,id:`media-access-control`},{content:`Switch`,id:`switch`},{content:`交换机的作用为包的转发,
它自己不会成为发送方或者接收方,
各个端口不具有 MAC 地址.`},{content:`交换机内部有一张 MAC 地址与对应网线端口的 MAC 地址表:`},{content:`当交换机接收到包时,
会将相应的端口号与发送方 MAC 地址写入表中,
交换机可以根据该地址表进行包的转发.`},{content:`当交换机发现一个包要发回到原端口时,
会直接丢弃该包, 防止接收方收到重复包.`},{content:`当地址表中找不到指定的 MAC 地址时,
交换机会将包转发到除了源端口之外的所有端口.
目标设备收到包后会返回响应包,
交换机此时可以更新地址表, 下次转发时无需广播发包.`},{content:`Hub`,id:`hub`},{content:`以太网集线器 (Ethernet Hub):`},{content:`中继式集线器: 广播以太帧, 接收方网卡根据 MAC 地址决定接收或丢弃报文.`},{content:`交换式集线器: 信号只会根据 MAC 地址流到指定设备, 不会到达其他设备.`},{content:`ARP`,id:`arp`},{content:`Address resolution protocol:`},{content:`通过 ARP 广播查询对方 MAC 地址, 填写至 MAC 头部, 传入网卡 (link layer).`},{content:`generates mappings between link layer and network layer addresses cached in nodes`},{content:`request-reply protocol: who has network address X => I have network address X`},{content:`request sent to link layer broadcast address, reply sent to requesting address`},{content:`when request to dest ARP packet header
with empty DEST HARDWARE ADDRESS field and opcode 1(request)`},{content:`when reply to src ARP packet header
with dest hardware address as SRC HARDWARE ADDRESS field,
src hardware address as DEST HARDWARE ADDRESS field and opcode 2(reply)`},{content:`if A and B aren't in same sub-net,
they delivery ARP broadcast with third public gateway`}],l=e=>[{depth:2,url:`#media-access-control`,title:n.jsx(n.Fragment,{children:`Media Access Control`})},{depth:2,url:`#switch`,title:n.jsx(n.Fragment,{children:`Switch`})},{depth:2,url:`#hub`,title:n.jsx(n.Fragment,{children:`Hub`})},{depth:2,url:`#arp`,title:n.jsx(n.Fragment,{children:`ARP`})}];function u(e){let t={h2:`h2`,img:`img`,li:`li`,p:`p`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`media-access-control`,children:`Media Access Control`}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`MAC Header`,src:r,title:`MAC Header`})}),`
`,n.jsx(t.h2,{id:`switch`,children:`Switch`}),`
`,n.jsx(t.p,{children:`交换机的作用为包的转发,
它自己不会成为发送方或者接收方,
各个端口不具有 MAC 地址.`}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Switch`,src:i,title:`Switch`})}),`
`,n.jsx(t.p,{children:`交换机内部有一张 MAC 地址与对应网线端口的 MAC 地址表:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`当交换机接收到包时,
会将相应的端口号与发送方 MAC 地址写入表中,
交换机可以根据该地址表进行包的转发.`}),`
`,n.jsx(t.li,{children:`当交换机发现一个包要发回到原端口时,
会直接丢弃该包, 防止接收方收到重复包.`}),`
`,n.jsx(t.li,{children:`当地址表中找不到指定的 MAC 地址时,
交换机会将包转发到除了源端口之外的所有端口.
目标设备收到包后会返回响应包,
交换机此时可以更新地址表, 下次转发时无需广播发包.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Switch Circuit`,src:a,title:`Switch Circuit`})}),`
`,n.jsx(t.h2,{id:`hub`,children:`Hub`}),`
`,n.jsx(t.p,{children:`以太网集线器 (Ethernet Hub):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`中继式集线器: 广播以太帧, 接收方网卡根据 MAC 地址决定接收或丢弃报文.`}),`
`,n.jsx(t.li,{children:`交换式集线器: 信号只会根据 MAC 地址流到指定设备, 不会到达其他设备.`}),`
`]}),`
`,n.jsx(t.h2,{id:`arp`,children:`ARP`}),`
`,n.jsx(t.p,{children:`Address resolution protocol:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`通过 ARP 广播查询对方 MAC 地址, 填写至 MAC 头部, 传入网卡 (link layer).`}),`
`,n.jsx(t.li,{children:`generates mappings between link layer and network layer addresses cached in nodes`}),`
`,n.jsx(t.li,{children:`request-reply protocol: who has network address X => I have network address X`}),`
`,n.jsx(t.li,{children:`request sent to link layer broadcast address, reply sent to requesting address`}),`
`,n.jsx(t.li,{children:`when request to dest ARP packet header
with empty DEST HARDWARE ADDRESS field and opcode 1(request)`}),`
`,n.jsx(t.li,{children:`when reply to src ARP packet header
with dest hardware address as SRC HARDWARE ADDRESS field,
src hardware address as DEST HARDWARE ADDRESS field and opcode 2(reply)`}),`
`,n.jsx(t.li,{children:`if A and B aren't in same sub-net,
they delivery ARP broadcast with third public gateway`}),`
`]})]})}function d(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(u,{...e})}):u(e)}var f=new Date(1798796683e3);export{s as _markdown,d as default,o as frontmatter,f as lastModified,c as structuredData,l as toc};