import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/tls-Dhb0NqZR.png`,i=`/notes/assets/tls-setup-Dq54fvY1.png`,a={title:`TLS`,tags:[`Web`,`Network`,`TLS`]};function o(e){return t()?n.jsxs(n.Fragment,{children:[`![Transport Layer Security](<`,r.src??r,`> "Transport Layer Security")

## Protocol [#protocol]

- SSL 1.0 (Security Sockets Layer) (Netscape).
- SSL 2.0.
- SSL 3.0.
- TLS 1.0 (RFC 2246).
- TLS 1.1.
- TLS 1.2.
- 加密:
  通过密钥协商, 混淆数据的机制.
- 身份验证:
  通过建立认证机构信任链 (Chain of Trust and Certificate Authorities), 验证身份标识有效性的机制.
- 完整性:
  通过 MAC (Message Authentication Code) 签署消息, 检测消息是否被篡改或伪造的机制.

![TLS Setup](<`,i.src??i,`> "TLS Setup")

## Performance [#performance]

- 在支持的客户端中使用会话记录单 (Session Ticket, RFC 5077),
  在不支持的客户端中使用会话标识符 (Session Identifier, RFC 5246).
- 支持多进程或工作进程的服务器应该使用共享的会话缓存.
- 共享的会话缓存的大小应该根据流量调整.
- 应该设置会话超时时间.
- 在多台服务器并存的情况下,
  把相同的客户端 IP 或相同的 TLS 会话 ID 路由到同一台服务器可以最好地利用会话缓存.
- 在不适宜使用单一负载均衡策略的情况下,
  应该为多台服务器配置共享缓存, 以便最好地利用会话缓存.
- 检查和监控 SSL/TLS 会话缓存的使用情况, 以之作为性能调优的依据.
- 小记录会造成浪费, 大记录会导致延迟:
  一方面不要让 TLS 记录分成多个 TCP 分组, 另一方面又要尽量在一条记录中多发送数据
  (e.g. 1400 bytes).
- 尽量减少中间证书颁发机构的数量 (确保证书链不会超过拥塞窗口的大小):
  理想情况下, 发送的证书链应该只包含两个证书,
  即站点证书和中间证书颁发机构的书 (根证书颁发机构的证书由浏览器内置提供).
- 禁用 TLS 压缩: 防止 \`CRIME\` 攻击 (2012), 防止双重压缩 (Gzip).
- 启用服务器对 SNI (Server Name Indication) 的支持.
- 启用服务器的 OCSP (Online Certificate Status Protocol) 封套功能.
- 追加 HTTP 严格传输 (HSTS, HTTP Strict Transport Security) 安全首部.
- 降低 TLS 延迟:
  - 服务器应该通过 ALPN (Application Layer Protocol Negotiation) 协商支持 TLS.
  - 服务器应该支持 TLS 恢复以最小化握手延迟.
- TLS testing [toolkit](https://www.ssllabs.com/ssltest/index.html).

\`\`\`bash
openssl s_client -state -CAfile start-ssl.ca.crt -connect server.com:443
\`\`\`
`]}):null}var s=e=>[{content:`Protocol`,id:`protocol`},{content:`SSL 1.0 (Security Sockets Layer) (Netscape).`},{content:`SSL 2.0.`},{content:`SSL 3.0.`},{content:`TLS 1.0 (RFC 2246).`},{content:`TLS 1.1.`},{content:`TLS 1.2.`},{content:`加密:
通过密钥协商, 混淆数据的机制.`},{content:`身份验证:
通过建立认证机构信任链 (Chain of Trust and Certificate Authorities), 验证身份标识有效性的机制.`},{content:`完整性:
通过 MAC (Message Authentication Code) 签署消息, 检测消息是否被篡改或伪造的机制.`},{content:`Performance`,id:`performance`},{content:`在支持的客户端中使用会话记录单 (Session Ticket, RFC 5077),
在不支持的客户端中使用会话标识符 (Session Identifier, RFC 5246).`},{content:`支持多进程或工作进程的服务器应该使用共享的会话缓存.`},{content:`共享的会话缓存的大小应该根据流量调整.`},{content:`应该设置会话超时时间.`},{content:`在多台服务器并存的情况下,
把相同的客户端 IP 或相同的 TLS 会话 ID 路由到同一台服务器可以最好地利用会话缓存.`},{content:`在不适宜使用单一负载均衡策略的情况下,
应该为多台服务器配置共享缓存, 以便最好地利用会话缓存.`},{content:`检查和监控 SSL/TLS 会话缓存的使用情况, 以之作为性能调优的依据.`},{content:`小记录会造成浪费, 大记录会导致延迟:
一方面不要让 TLS 记录分成多个 TCP 分组, 另一方面又要尽量在一条记录中多发送数据
(e.g. 1400 bytes).`},{content:`尽量减少中间证书颁发机构的数量 (确保证书链不会超过拥塞窗口的大小):
理想情况下, 发送的证书链应该只包含两个证书,
即站点证书和中间证书颁发机构的书 (根证书颁发机构的证书由浏览器内置提供).`},{content:"禁用 TLS 压缩: 防止 `CRIME` 攻击 (2012), 防止双重压缩 (Gzip)."},{content:`启用服务器对 SNI (Server Name Indication) 的支持.`},{content:`启用服务器的 OCSP (Online Certificate Status Protocol) 封套功能.`},{content:`追加 HTTP 严格传输 (HSTS, HTTP Strict Transport Security) 安全首部.`},{content:`降低 TLS 延迟:`},{content:`服务器应该通过 ALPN (Application Layer Protocol Negotiation) 协商支持 TLS.`},{content:`服务器应该支持 TLS 恢复以最小化握手延迟.`},{content:`TLS testing toolkit.`}],c=e=>[{depth:2,url:`#protocol`,title:n.jsx(n.Fragment,{children:`Protocol`})},{depth:2,url:`#performance`,title:n.jsx(n.Fragment,{children:`Performance`})}];function l(e){let t={a:`a`,code:`code`,h2:`h2`,img:`img`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:n.jsx(t.img,{alt:`Transport Layer Security`,src:r,title:`Transport Layer Security`})}),`
`,n.jsx(t.h2,{id:`protocol`,children:`Protocol`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`SSL 1.0 (Security Sockets Layer) (Netscape).`}),`
`,n.jsx(t.li,{children:`SSL 2.0.`}),`
`,n.jsx(t.li,{children:`SSL 3.0.`}),`
`,n.jsx(t.li,{children:`TLS 1.0 (RFC 2246).`}),`
`,n.jsx(t.li,{children:`TLS 1.1.`}),`
`,n.jsx(t.li,{children:`TLS 1.2.`}),`
`,n.jsx(t.li,{children:`加密:
通过密钥协商, 混淆数据的机制.`}),`
`,n.jsx(t.li,{children:`身份验证:
通过建立认证机构信任链 (Chain of Trust and Certificate Authorities), 验证身份标识有效性的机制.`}),`
`,n.jsx(t.li,{children:`完整性:
通过 MAC (Message Authentication Code) 签署消息, 检测消息是否被篡改或伪造的机制.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`TLS Setup`,src:i,title:`TLS Setup`})}),`
`,n.jsx(t.h2,{id:`performance`,children:`Performance`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`在支持的客户端中使用会话记录单 (Session Ticket, RFC 5077),
在不支持的客户端中使用会话标识符 (Session Identifier, RFC 5246).`}),`
`,n.jsx(t.li,{children:`支持多进程或工作进程的服务器应该使用共享的会话缓存.`}),`
`,n.jsx(t.li,{children:`共享的会话缓存的大小应该根据流量调整.`}),`
`,n.jsx(t.li,{children:`应该设置会话超时时间.`}),`
`,n.jsx(t.li,{children:`在多台服务器并存的情况下,
把相同的客户端 IP 或相同的 TLS 会话 ID 路由到同一台服务器可以最好地利用会话缓存.`}),`
`,n.jsx(t.li,{children:`在不适宜使用单一负载均衡策略的情况下,
应该为多台服务器配置共享缓存, 以便最好地利用会话缓存.`}),`
`,n.jsx(t.li,{children:`检查和监控 SSL/TLS 会话缓存的使用情况, 以之作为性能调优的依据.`}),`
`,n.jsx(t.li,{children:`小记录会造成浪费, 大记录会导致延迟:
一方面不要让 TLS 记录分成多个 TCP 分组, 另一方面又要尽量在一条记录中多发送数据
(e.g. 1400 bytes).`}),`
`,n.jsx(t.li,{children:`尽量减少中间证书颁发机构的数量 (确保证书链不会超过拥塞窗口的大小):
理想情况下, 发送的证书链应该只包含两个证书,
即站点证书和中间证书颁发机构的书 (根证书颁发机构的证书由浏览器内置提供).`}),`
`,n.jsxs(t.li,{children:[`禁用 TLS 压缩: 防止 `,n.jsx(t.code,{children:`CRIME`}),` 攻击 (2012), 防止双重压缩 (Gzip).`]}),`
`,n.jsx(t.li,{children:`启用服务器对 SNI (Server Name Indication) 的支持.`}),`
`,n.jsx(t.li,{children:`启用服务器的 OCSP (Online Certificate Status Protocol) 封套功能.`}),`
`,n.jsx(t.li,{children:`追加 HTTP 严格传输 (HSTS, HTTP Strict Transport Security) 安全首部.`}),`
`,n.jsxs(t.li,{children:[`降低 TLS 延迟:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`服务器应该通过 ALPN (Application Layer Protocol Negotiation) 协商支持 TLS.`}),`
`,n.jsx(t.li,{children:`服务器应该支持 TLS 恢复以最小化握手延迟.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`TLS testing `,n.jsx(t.a,{href:`https://www.ssllabs.com/ssltest/index.html`,children:`toolkit`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">openssl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s_client -state -CAfile start-ssl.ca.crt -connect server.com</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">443</span></span>`}})})})]})}function u(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(l,{...e})}):l(e)}var d=new Date(1798796683e3);export{o as _markdown,u as default,a as frontmatter,d as lastModified,s as structuredData,c as toc};