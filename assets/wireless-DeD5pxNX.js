import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/lte-CnEZ6n4P.png`,i=`/notes/assets/lte-request-C4V4fNDS.png`,a=`/notes/assets/lte-response-BowmXrdp.png`,o={title:`Wireless Network`,tags:[`Web`,`Network`,`Wireless`]};function s(e){return t()?n.jsxs(n.Fragment,{children:[`影响数据传输速度因素:

- 可用带宽 (Hz).
- 信号强度 (SNR, Signal Noise Ratio).

## Types [#types]

无线标准:

- WLAN (Wireless LAN):
  IEEE 802.11, CSMA/CA (Carrier Sense Multiple Access/Collision Avoidance).
- LTE (Long Term Evolution) / HSPA+ (High Speed Packet Access): 4G.

![LTE Radio Resource Controller State Machine](<`,r.src??r,`> "LTE Radio Resource Controller State Machine")

![LTE Request](<`,i.src??i,`> "LTE Request")

![LTE Response](<`,a.src??a,`> "LTE Response")

## Performance [#performance]

Battery power save optimization:

- 轮询在移动网络中代价极高 (Energy Tail), 少用: e.g. heart beat, round beacon.
- 尽可能使用推送和通知.
- 消除不必要的长连接.
- 出站和入站请求应该合并和汇总.
- 非关键性请求应该推迟到无线模块活动时进行.
- 把请求分组, 尽可能多和快地下载数据, 然后让无线模块转为空闲:
  既可以获得最大的网络吞吐量, 也能节约电量.
- 把负载转移到 Wi-Fi 网络:
  可以建议用户打开 Wi-Fi 连接, 以提升体验和节省电量.

Offline optimization:

- 不要缓存或试图猜测网络状态.
- 调度请求, 监听并诊断错误.
- 瞬态错误总会发生, 不可忽视, 可以采取重试策略.
- 监听连接状态, 以便采用最佳请求方式.
- 对重试请求采用补偿算法, 不要永远循环.
- 离线时, 尽可能记录并在将来发送请求.
- 利用 Web Storage API (App Cache/Local Storage/Service Worker) 实现离线应用.
`]}):null}var c=e=>[{content:`影响数据传输速度因素:`},{content:`可用带宽 (Hz).`},{content:`信号强度 (SNR, Signal Noise Ratio).`},{content:`Types`,id:`types`},{content:`无线标准:`},{content:`WLAN (Wireless LAN):
IEEE 802.11, CSMA/CA (Carrier Sense Multiple Access/Collision Avoidance).`},{content:`LTE (Long Term Evolution) / HSPA+ (High Speed Packet Access): 4G.`},{content:`Performance`,id:`performance`},{content:`Battery power save optimization:`},{content:`轮询在移动网络中代价极高 (Energy Tail), 少用: e.g. heart beat, round beacon.`},{content:`尽可能使用推送和通知.`},{content:`消除不必要的长连接.`},{content:`出站和入站请求应该合并和汇总.`},{content:`非关键性请求应该推迟到无线模块活动时进行.`},{content:`把请求分组, 尽可能多和快地下载数据, 然后让无线模块转为空闲:
既可以获得最大的网络吞吐量, 也能节约电量.`},{content:`把负载转移到 Wi-Fi 网络:
可以建议用户打开 Wi-Fi 连接, 以提升体验和节省电量.`},{content:`Offline optimization:`},{content:`不要缓存或试图猜测网络状态.`},{content:`调度请求, 监听并诊断错误.`},{content:`瞬态错误总会发生, 不可忽视, 可以采取重试策略.`},{content:`监听连接状态, 以便采用最佳请求方式.`},{content:`对重试请求采用补偿算法, 不要永远循环.`},{content:`离线时, 尽可能记录并在将来发送请求.`},{content:`利用 Web Storage API (App Cache/Local Storage/Service Worker) 实现离线应用.`}],l=e=>[{depth:2,url:`#types`,title:n.jsx(n.Fragment,{children:`Types`})},{depth:2,url:`#performance`,title:n.jsx(n.Fragment,{children:`Performance`})}];function u(e){let t={h2:`h2`,img:`img`,li:`li`,p:`p`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`影响数据传输速度因素:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`可用带宽 (Hz).`}),`
`,n.jsx(t.li,{children:`信号强度 (SNR, Signal Noise Ratio).`}),`
`]}),`
`,n.jsx(t.h2,{id:`types`,children:`Types`}),`
`,n.jsx(t.p,{children:`无线标准:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`WLAN (Wireless LAN):
IEEE 802.11, CSMA/CA (Carrier Sense Multiple Access/Collision Avoidance).`}),`
`,n.jsx(t.li,{children:`LTE (Long Term Evolution) / HSPA+ (High Speed Packet Access): 4G.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`LTE Radio Resource Controller State Machine`,src:r,title:`LTE Radio Resource Controller State Machine`})}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`LTE Request`,src:i,title:`LTE Request`})}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`LTE Response`,src:a,title:`LTE Response`})}),`
`,n.jsx(t.h2,{id:`performance`,children:`Performance`}),`
`,n.jsx(t.p,{children:`Battery power save optimization:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`轮询在移动网络中代价极高 (Energy Tail), 少用: e.g. heart beat, round beacon.`}),`
`,n.jsx(t.li,{children:`尽可能使用推送和通知.`}),`
`,n.jsx(t.li,{children:`消除不必要的长连接.`}),`
`,n.jsx(t.li,{children:`出站和入站请求应该合并和汇总.`}),`
`,n.jsx(t.li,{children:`非关键性请求应该推迟到无线模块活动时进行.`}),`
`,n.jsx(t.li,{children:`把请求分组, 尽可能多和快地下载数据, 然后让无线模块转为空闲:
既可以获得最大的网络吞吐量, 也能节约电量.`}),`
`,n.jsx(t.li,{children:`把负载转移到 Wi-Fi 网络:
可以建议用户打开 Wi-Fi 连接, 以提升体验和节省电量.`}),`
`]}),`
`,n.jsx(t.p,{children:`Offline optimization:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`不要缓存或试图猜测网络状态.`}),`
`,n.jsx(t.li,{children:`调度请求, 监听并诊断错误.`}),`
`,n.jsx(t.li,{children:`瞬态错误总会发生, 不可忽视, 可以采取重试策略.`}),`
`,n.jsx(t.li,{children:`监听连接状态, 以便采用最佳请求方式.`}),`
`,n.jsx(t.li,{children:`对重试请求采用补偿算法, 不要永远循环.`}),`
`,n.jsx(t.li,{children:`离线时, 尽可能记录并在将来发送请求.`}),`
`,n.jsx(t.li,{children:`利用 Web Storage API (App Cache/Local Storage/Service Worker) 实现离线应用.`}),`
`]})]})}function d(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(u,{...e})}):u(e)}var f=new Date(1798796683e3);export{s as _markdown,d as default,o as frontmatter,f as lastModified,c as structuredData,l as toc};