import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Denial of Service`,tags:[`Web`,`Security`,`DoS`,`DDoS`,`ReDoS`,`Vulnerability`]};function i(e){return t()?`## DoS [#dos]

DoS 攻击, 攻击者不断地提出服务请求, 让合法用户的请求无法及时处理,
包括但不限于 DNS, Email, FTP, ICMP, TCP, Telnet, Web, 即时通讯服务:

- Application firewall.
- Intrusion prevention system.
- 购买专门设计用来对抗 DoS 攻击的设备.
- 依靠网络服务提供商 (ISP) 来检测并消除 DoS 攻击.
- 获取云缓存提供商的服务: mature CDN service support DDoS protection.
- Scalable job queue.

## DDoS [#ddos]

Distributed denial of service:

- SYN flood:
  伪造 IP 不应答服务器 \`SYN/ACK\` 报文, 导致服务器消耗资源 (retry time) 处理这种半连接.
- UDP flood.
- ICMP flood.
- Slow connection attack: 构造 \`Content-Length\` 大值, 低速度发包 (10s ~ 100s 发送一个字节), 占用服务器资源.
- Redirect: 入侵了一个大网站后, 通过篡改页面, 将巨大的用户流量分流到目标网站.

加固服务器:

- SYN cookie: 每个 IP 地址分配一个 cookie, 限制访问频率, 超过一定频率后不响应 IP.
- 限制请求频率与请求力度:
  - 客户端:
    CAPTCHA (Completely Automated Pub-lic Turing Test to Tell Computers and HumansApart).
  - 服务端:
    建立应用防火墙与服务器安全模块, e.g. 过滤网关防护.
- 提升带宽最大负荷.
  - 缩短超时 (SYN Timeout) 时间.
  - 增加最大半连接数.
- 提升服务器性能:
  - Use mature memory cache library, e.g. \`Redis\`.
  - 负载均衡.
  - CDN.

## ReDoS [#redos]

正则表达式引擎采用回溯的方式匹配所有可能性, 导致性能问题:

- 不使用 NFA 实现的正则表达式引擎, 使用 DFA 实现的正则表达式引擎.
- 不定义性能消耗过大的正则表达式.
- 不动态构造正则表达式 \`new RegExp()\`.
- 禁止用户输入影响正则表达式构建/匹配.
`:null}var a=e=>[{content:`DoS`,id:`dos`},{content:`DoS 攻击, 攻击者不断地提出服务请求, 让合法用户的请求无法及时处理,
包括但不限于 DNS, Email, FTP, ICMP, TCP, Telnet, Web, 即时通讯服务:`},{content:`Application firewall.`},{content:`Intrusion prevention system.`},{content:`购买专门设计用来对抗 DoS 攻击的设备.`},{content:`依靠网络服务提供商 (ISP) 来检测并消除 DoS 攻击.`},{content:`获取云缓存提供商的服务: mature CDN service support DDoS protection.`},{content:`Scalable job queue.`},{content:`DDoS`,id:`ddos`},{content:`Distributed denial of service:`},{content:"SYN flood:\n伪造 IP 不应答服务器 `SYN/ACK` 报文, 导致服务器消耗资源 (retry time) 处理这种半连接."},{content:`UDP flood.`},{content:`ICMP flood.`},{content:"Slow connection attack: 构造 `Content-Length` 大值, 低速度发包 (10s ~ 100s 发送一个字节), 占用服务器资源."},{content:`Redirect: 入侵了一个大网站后, 通过篡改页面, 将巨大的用户流量分流到目标网站.`},{content:`加固服务器:`},{content:`SYN cookie: 每个 IP 地址分配一个 cookie, 限制访问频率, 超过一定频率后不响应 IP.`},{content:`限制请求频率与请求力度:`},{content:`客户端:
CAPTCHA (Completely Automated Pub-lic Turing Test to Tell Computers and HumansApart).`},{content:`服务端:
建立应用防火墙与服务器安全模块, e.g. 过滤网关防护.`},{content:`提升带宽最大负荷.`},{content:`缩短超时 (SYN Timeout) 时间.`},{content:`增加最大半连接数.`},{content:`提升服务器性能:`},{content:"Use mature memory cache library, e.g. `Redis`."},{content:`负载均衡.`},{content:`CDN.`},{content:`ReDoS`,id:`redos`},{content:`正则表达式引擎采用回溯的方式匹配所有可能性, 导致性能问题:`},{content:`不使用 NFA 实现的正则表达式引擎, 使用 DFA 实现的正则表达式引擎.`},{content:`不定义性能消耗过大的正则表达式.`},{content:"不动态构造正则表达式 `new RegExp()`."},{content:`禁止用户输入影响正则表达式构建/匹配.`}],o=e=>[{depth:2,url:`#dos`,title:n.jsx(n.Fragment,{children:`DoS`})},{depth:2,url:`#ddos`,title:n.jsx(n.Fragment,{children:`DDoS`})},{depth:2,url:`#redos`,title:n.jsx(n.Fragment,{children:`ReDoS`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`dos`,children:`DoS`}),`
`,n.jsx(t.p,{children:`DoS 攻击, 攻击者不断地提出服务请求, 让合法用户的请求无法及时处理,
包括但不限于 DNS, Email, FTP, ICMP, TCP, Telnet, Web, 即时通讯服务:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Application firewall.`}),`
`,n.jsx(t.li,{children:`Intrusion prevention system.`}),`
`,n.jsx(t.li,{children:`购买专门设计用来对抗 DoS 攻击的设备.`}),`
`,n.jsx(t.li,{children:`依靠网络服务提供商 (ISP) 来检测并消除 DoS 攻击.`}),`
`,n.jsx(t.li,{children:`获取云缓存提供商的服务: mature CDN service support DDoS protection.`}),`
`,n.jsx(t.li,{children:`Scalable job queue.`}),`
`]}),`
`,n.jsx(t.h2,{id:`ddos`,children:`DDoS`}),`
`,n.jsx(t.p,{children:`Distributed denial of service:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`SYN flood:
伪造 IP 不应答服务器 `,n.jsx(t.code,{children:`SYN/ACK`}),` 报文, 导致服务器消耗资源 (retry time) 处理这种半连接.`]}),`
`,n.jsx(t.li,{children:`UDP flood.`}),`
`,n.jsx(t.li,{children:`ICMP flood.`}),`
`,n.jsxs(t.li,{children:[`Slow connection attack: 构造 `,n.jsx(t.code,{children:`Content-Length`}),` 大值, 低速度发包 (10s ~ 100s 发送一个字节), 占用服务器资源.`]}),`
`,n.jsx(t.li,{children:`Redirect: 入侵了一个大网站后, 通过篡改页面, 将巨大的用户流量分流到目标网站.`}),`
`]}),`
`,n.jsx(t.p,{children:`加固服务器:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`SYN cookie: 每个 IP 地址分配一个 cookie, 限制访问频率, 超过一定频率后不响应 IP.`}),`
`,n.jsxs(t.li,{children:[`限制请求频率与请求力度:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`客户端:
CAPTCHA (Completely Automated Pub-lic Turing Test to Tell Computers and HumansApart).`}),`
`,n.jsx(t.li,{children:`服务端:
建立应用防火墙与服务器安全模块, e.g. 过滤网关防护.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`提升带宽最大负荷.`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`缩短超时 (SYN Timeout) 时间.`}),`
`,n.jsx(t.li,{children:`增加最大半连接数.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`提升服务器性能:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Use mature memory cache library, e.g. `,n.jsx(t.code,{children:`Redis`}),`.`]}),`
`,n.jsx(t.li,{children:`负载均衡.`}),`
`,n.jsx(t.li,{children:`CDN.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`redos`,children:`ReDoS`}),`
`,n.jsx(t.p,{children:`正则表达式引擎采用回溯的方式匹配所有可能性, 导致性能问题:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`不使用 NFA 实现的正则表达式引擎, 使用 DFA 实现的正则表达式引擎.`}),`
`,n.jsx(t.li,{children:`不定义性能消耗过大的正则表达式.`}),`
`,n.jsxs(t.li,{children:[`不动态构造正则表达式 `,n.jsx(t.code,{children:`new RegExp()`}),`.`]}),`
`,n.jsx(t.li,{children:`禁止用户输入影响正则表达式构建/匹配.`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};