import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/http-redirect-DaPbixtG.png`,i={title:`HTTP`,tags:[`Web`,`Network`,`HTTP`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`Application layer protocol defines:

- Types of messages exchanged.
- Syntax of various message types(fields definition).
- Semantics of fields.
- Rules for when/how to send/respond to messages.

## Protocol [#protocol]

Hypertext Transfer Protocol (RFC 2068):

- HTTP -> Socket Interface -> TCP.
- Stateless protocol.
- HTTP/1.0 默认不开启长连接: 客户端与服务端必须同时发送 \`Connection: Keep-Alive\`.
- HTTP/1.1 默认开启长连接:
  - \`Keep-Alive: timeout=5, max=100\`:
    表示 TCP 通道保持 5 秒, 最多接收 100 次请求.
  - \`Keep-Alive\` 无法保证客户端和服务器之间的连接一定活跃.
- HTTP 为无状态协议: 每个请求相互独立.

## Connections [#connections]

- Non-persistent connections: 1 http request with 1 tcp connection.
- Persistent connections: multiple http request with 1 tcp connection.

## Message Format [#message-format]

HTTP request format:

\`\`\`bash
request line -> (method field, object url field, protocol version)
header lines -> Host/Connections(close -> non-persistent connection)/User-agent/Accept-language
\\r\\n
entity body
\`\`\`

HTTP response format:

\`\`\`bash
status line -> (protocol version, status code, corresponding status message)
header lines -> Connections/Date/Server/Last-Modified/Content-Length(bytes)/Content-Type
\\r\\n
entity body
\`\`\`

:::tip[Headers]

[HTTP;Colon](https://github.com/hyfather/httpcolon)
help to learn and master HTTP headers.

:::

## Process [#process]

### Port to Transport Layer [#port-to-transport-layer]

- Bandwidth-sensitive application: UDP.
- Reliable-sensitive application: TCP.

| Application            | Application Layer | Transport Layer |
| ---------------------- | ----------------- | --------------- |
| Email                  | SMTP              | TCP             |
| Remote terminal access | Telnet            | TCP             |
| Web                    | HTTP/HTTPS        | TCP             |
| File transfer          | FTP               | TCP             |
| Streaming multimedia   | HTTP/HTTPS/RTP    | TCP/UDP         |
| Internet telephony     | SIP/RTP           | UDP             |

### Address [#address]

- IP (32 bits network layer): find specific host/end-system.
- Port (16 bits transport layer): find specific process.

## Status Codes [#status-codes]

[RFC 2616](https://developer.mozilla.org/docs/Web/HTTP/Status)
defines the following
[status codes](https://evertpot.com/http):

- Informational responses: 100–199.
- Successful responses: 200–299.
  - 200 OK.
  - 201 Created.
  - 202 Accepted.
- Redirects: 300–399.
  - 301 Moved Permanently.
  - 302 Found.
  - 304 Not Modified.
  - 307 Temporary Redirect.
  - 308 Permanent Redirect.
- Client errors: 400–499.
  - 400 Bad Request.
  - 401 Unauthorized.
  - 403 Forbidden.
  - 404 Not Found.
  - 405 Method Not Allowed.
  - 406 Not Acceptable.
- Server errors: 500–599.
  - 500 Internal Server Error.
  - 501 Not Implemented.
  - 502 Bad Gateway.
  - 503 Service Unavailable.
  - 504 Gateway Timeout.

Use reasonable HTTP status codes:

- 200: general success.
- 201: successful creation.
- 301: moved permanently (SEO friendly).
- 302: moved temporarily.
- 304: not modified (HTTP cache).
- 400: bad requests from client.
- 401: unauthorized requests.
- 403: missing permissions.
- 404: missing resources.
- 429: too many requests.
- 5xx: internal errors (these should be avoided at all costs).

![HTTP Redirect](<`,r.src??r,`> "HTTP Redirect")

:::tip[HTTP 402]

HTTP 402 \`Payment Required\`
embeds payments directly into HTTP.
Based on [x402](https://github.com/coinbase/x402),
agent payments protocol (AP2) designed to [agentic commerce](https://www.msuiche.com/posts/when-machines-pay-machines-the-economics-of-agentic-ai).

\`\`\`mermaid
graph TD
  subgraph Agentic Web
    AI[AI Agent]
    DP[Data Provider]
    EU[End User/System]

    AI -- Micropayment --> DP
    DP -- "API + 402" --> AI
    AI -- Results --> EU
  end
\`\`\`

:::

## Performance [#performance]

限制 Web 性能的主要因素是客户端与服务器之间的网络往返延迟 (RTT):

- 持久化连接以支持连接重用: \`N\` 次 HTTP 请求节省的总延迟时间为 \`(N-1) * RTT\`.
- 分块传输编码以支持流式响应.
- 请求管道以支持并行请求处理 (局限性较大):
  - FIFO 管道, 队头请求会阻塞后续请求.
  - 应用必须处理中断的连接并恢复.
  - 应用必须处理中断请求的幂等问题.
  - 应用必须保护自身不受出问题的代理的影响.
- 模拟多路复用: 并行使用多个 TCP 连接 (大多数现代浏览器支持每个主机打开 6 个连接).
- 利用多个 TCP 连接进行域名分区.
- Resources bundling and inlining (但一定程度上放弃缓存粒度).
- 改进的更好的缓存机制.
`]}):null}var o=e=>[{content:`Application layer protocol defines:`},{content:`Types of messages exchanged.`},{content:`Syntax of various message types(fields definition).`},{content:`Semantics of fields.`},{content:`Rules for when/how to send/respond to messages.`},{content:`Protocol`,id:`protocol`},{content:`Hypertext Transfer Protocol (RFC 2068):`},{content:`HTTP -> Socket Interface -> TCP.`},{content:`Stateless protocol.`},{content:"HTTP/1.0 默认不开启长连接: 客户端与服务端必须同时发送 `Connection: Keep-Alive`."},{content:`HTTP/1.1 默认开启长连接:`},{content:"`Keep-Alive: timeout=5, max=100`:\n表示 TCP 通道保持 5 秒, 最多接收 100 次请求."},{content:"`Keep-Alive` 无法保证客户端和服务器之间的连接一定活跃."},{content:`HTTP 为无状态协议: 每个请求相互独立.`},{content:`Connections`,id:`connections`},{content:`Non-persistent connections: 1 http request with 1 tcp connection.`},{content:`Persistent connections: multiple http request with 1 tcp connection.`},{content:`Message Format`,id:`message-format`},{content:`HTTP request format:`},{content:`HTTP response format:`},{content:`HTTP;Colon
help to learn and master HTTP headers.`},{content:`Process`,id:`process`},{content:`Port to Transport Layer`,id:`port-to-transport-layer`},{content:`Bandwidth-sensitive application: UDP.`},{content:`Reliable-sensitive application: TCP.`},{content:`| Application | Application Layer | Transport Layer |
| ----------- | ----------------- | --------------- |
| Email       | SMTP              | TCP             |`,table:`table-0`},{content:`| Application            | Application Layer | Transport Layer |
| ---------------------- | ----------------- | --------------- |
| Remote terminal access | Telnet            | TCP             |`,table:`table-0`},{content:`| Application | Application Layer | Transport Layer |
| ----------- | ----------------- | --------------- |
| Web         | HTTP/HTTPS        | TCP             |`,table:`table-0`},{content:`| Application   | Application Layer | Transport Layer |
| ------------- | ----------------- | --------------- |
| File transfer | FTP               | TCP             |`,table:`table-0`},{content:`| Application          | Application Layer | Transport Layer |
| -------------------- | ----------------- | --------------- |
| Streaming multimedia | HTTP/HTTPS/RTP    | TCP/UDP         |`,table:`table-0`},{content:`| Application        | Application Layer | Transport Layer |
| ------------------ | ----------------- | --------------- |
| Internet telephony | SIP/RTP           | UDP             |`,table:`table-0`},{content:`Address`,id:`address`},{content:`IP (32 bits network layer): find specific host/end-system.`},{content:`Port (16 bits transport layer): find specific process.`},{content:`Status Codes`,id:`status-codes`},{content:`RFC 2616
defines the following
status codes:`},{content:`Informational responses: 100–199.`},{content:`Successful responses: 200–299.`},{content:`200 OK.`},{content:`201 Created.`},{content:`202 Accepted.`},{content:`Redirects: 300–399.`},{content:`301 Moved Permanently.`},{content:`302 Found.`},{content:`304 Not Modified.`},{content:`307 Temporary Redirect.`},{content:`308 Permanent Redirect.`},{content:`Client errors: 400–499.`},{content:`400 Bad Request.`},{content:`401 Unauthorized.`},{content:`403 Forbidden.`},{content:`404 Not Found.`},{content:`405 Method Not Allowed.`},{content:`406 Not Acceptable.`},{content:`Server errors: 500–599.`},{content:`500 Internal Server Error.`},{content:`501 Not Implemented.`},{content:`502 Bad Gateway.`},{content:`503 Service Unavailable.`},{content:`504 Gateway Timeout.`},{content:`Use reasonable HTTP status codes:`},{content:`200: general success.`},{content:`201: successful creation.`},{content:`301: moved permanently (SEO friendly).`},{content:`302: moved temporarily.`},{content:`304: not modified (HTTP cache).`},{content:`400: bad requests from client.`},{content:`401: unauthorized requests.`},{content:`403: missing permissions.`},{content:`404: missing resources.`},{content:`429: too many requests.`},{content:`5xx: internal errors (these should be avoided at all costs).`},{content:`HTTP 402 \`Payment Required\`
embeds payments directly into HTTP.
Based on x402,
agent payments protocol (AP2) designed to agentic commerce.`},{content:`Performance`,id:`performance`},{content:`限制 Web 性能的主要因素是客户端与服务器之间的网络往返延迟 (RTT):`},{content:"持久化连接以支持连接重用: `N` 次 HTTP 请求节省的总延迟时间为 `(N-1) * RTT`."},{content:`分块传输编码以支持流式响应.`},{content:`请求管道以支持并行请求处理 (局限性较大):`},{content:`FIFO 管道, 队头请求会阻塞后续请求.`},{content:`应用必须处理中断的连接并恢复.`},{content:`应用必须处理中断请求的幂等问题.`},{content:`应用必须保护自身不受出问题的代理的影响.`},{content:`模拟多路复用: 并行使用多个 TCP 连接 (大多数现代浏览器支持每个主机打开 6 个连接).`},{content:`利用多个 TCP 连接进行域名分区.`},{content:`Resources bundling and inlining (但一定程度上放弃缓存粒度).`},{content:`改进的更好的缓存机制.`}],s=e=>[{depth:2,url:`#protocol`,title:n.jsx(n.Fragment,{children:`Protocol`})},{depth:2,url:`#connections`,title:n.jsx(n.Fragment,{children:`Connections`})},{depth:2,url:`#message-format`,title:n.jsx(n.Fragment,{children:`Message Format`})},{depth:2,url:`#process`,title:n.jsx(n.Fragment,{children:`Process`})},{depth:3,url:`#port-to-transport-layer`,title:n.jsx(n.Fragment,{children:`Port to Transport Layer`})},{depth:3,url:`#address`,title:n.jsx(n.Fragment,{children:`Address`})},{depth:2,url:`#status-codes`,title:n.jsx(n.Fragment,{children:`Status Codes`})},{depth:2,url:`#performance`,title:n.jsx(n.Fragment,{children:`Performance`})}];function c(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{CalloutContainer:i,CalloutDescription:a,CalloutTitle:o,Mermaid:s}=t;return i||u(`CalloutContainer`,!0),a||u(`CalloutDescription`,!0),o||u(`CalloutTitle`,!0),s||u(`Mermaid`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`Application layer protocol defines:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Types of messages exchanged.`}),`
`,n.jsx(t.li,{children:`Syntax of various message types(fields definition).`}),`
`,n.jsx(t.li,{children:`Semantics of fields.`}),`
`,n.jsx(t.li,{children:`Rules for when/how to send/respond to messages.`}),`
`]}),`
`,n.jsx(t.h2,{id:`protocol`,children:`Protocol`}),`
`,n.jsx(t.p,{children:`Hypertext Transfer Protocol (RFC 2068):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`HTTP -> Socket Interface -> TCP.`}),`
`,n.jsx(t.li,{children:`Stateless protocol.`}),`
`,n.jsxs(t.li,{children:[`HTTP/1.0 默认不开启长连接: 客户端与服务端必须同时发送 `,n.jsx(t.code,{children:`Connection: Keep-Alive`}),`.`]}),`
`,n.jsxs(t.li,{children:[`HTTP/1.1 默认开启长连接:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Keep-Alive: timeout=5, max=100`}),`:
表示 TCP 通道保持 5 秒, 最多接收 100 次请求.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Keep-Alive`}),` 无法保证客户端和服务器之间的连接一定活跃.`]}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`HTTP 为无状态协议: 每个请求相互独立.`}),`
`]}),`
`,n.jsx(t.h2,{id:`connections`,children:`Connections`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Non-persistent connections: 1 http request with 1 tcp connection.`}),`
`,n.jsx(t.li,{children:`Persistent connections: multiple http request with 1 tcp connection.`}),`
`]}),`
`,n.jsx(t.h2,{id:`message-format`,children:`Message Format`}),`
`,n.jsx(t.p,{children:`HTTP request format:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">request </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">line </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">method field</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">object url field</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">protocol version</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">header </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lines </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Host/Connections</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">close </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">non-persistent connection</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/User-agent/Accept-language</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">\\r</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\n</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">entity </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">body</span></span>`}})})}),`
`,n.jsx(t.p,{children:`HTTP response format:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">status </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">line </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">protocol version</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">status code</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">corresponding status message</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">header </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lines </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Connections/Date/Server/Last-Modified/Content-Length</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bytes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/Content-Type</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">\\r</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\n</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">entity </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">body</span></span>`}})})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(o,{children:`Headers`}),n.jsx(a,{children:n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/hyfather/httpcolon`,children:`HTTP;Colon`}),`
help to learn and master HTTP headers.`]})})]}),`
`,n.jsx(t.h2,{id:`process`,children:`Process`}),`
`,n.jsx(t.h3,{id:`port-to-transport-layer`,children:`Port to Transport Layer`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Bandwidth-sensitive application: UDP.`}),`
`,n.jsx(t.li,{children:`Reliable-sensitive application: TCP.`}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:`Application`}),n.jsx(t.th,{children:`Application Layer`}),n.jsx(t.th,{children:`Transport Layer`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Email`}),n.jsx(t.td,{children:`SMTP`}),n.jsx(t.td,{children:`TCP`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Remote terminal access`}),n.jsx(t.td,{children:`Telnet`}),n.jsx(t.td,{children:`TCP`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Web`}),n.jsx(t.td,{children:`HTTP/HTTPS`}),n.jsx(t.td,{children:`TCP`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`File transfer`}),n.jsx(t.td,{children:`FTP`}),n.jsx(t.td,{children:`TCP`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Streaming multimedia`}),n.jsx(t.td,{children:`HTTP/HTTPS/RTP`}),n.jsx(t.td,{children:`TCP/UDP`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Internet telephony`}),n.jsx(t.td,{children:`SIP/RTP`}),n.jsx(t.td,{children:`UDP`})]})]})]}),`
`,n.jsx(t.h3,{id:`address`,children:`Address`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`IP (32 bits network layer): find specific host/end-system.`}),`
`,n.jsx(t.li,{children:`Port (16 bits transport layer): find specific process.`}),`
`]}),`
`,n.jsx(t.h2,{id:`status-codes`,children:`Status Codes`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/HTTP/Status`,children:`RFC 2616`}),`
defines the following
`,n.jsx(t.a,{href:`https://evertpot.com/http`,children:`status codes`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Informational responses: 100–199.`}),`
`,n.jsxs(t.li,{children:[`Successful responses: 200–299.`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`200 OK.`}),`
`,n.jsx(t.li,{children:`201 Created.`}),`
`,n.jsx(t.li,{children:`202 Accepted.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Redirects: 300–399.`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`301 Moved Permanently.`}),`
`,n.jsx(t.li,{children:`302 Found.`}),`
`,n.jsx(t.li,{children:`304 Not Modified.`}),`
`,n.jsx(t.li,{children:`307 Temporary Redirect.`}),`
`,n.jsx(t.li,{children:`308 Permanent Redirect.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Client errors: 400–499.`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`400 Bad Request.`}),`
`,n.jsx(t.li,{children:`401 Unauthorized.`}),`
`,n.jsx(t.li,{children:`403 Forbidden.`}),`
`,n.jsx(t.li,{children:`404 Not Found.`}),`
`,n.jsx(t.li,{children:`405 Method Not Allowed.`}),`
`,n.jsx(t.li,{children:`406 Not Acceptable.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Server errors: 500–599.`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`500 Internal Server Error.`}),`
`,n.jsx(t.li,{children:`501 Not Implemented.`}),`
`,n.jsx(t.li,{children:`502 Bad Gateway.`}),`
`,n.jsx(t.li,{children:`503 Service Unavailable.`}),`
`,n.jsx(t.li,{children:`504 Gateway Timeout.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.p,{children:`Use reasonable HTTP status codes:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`200: general success.`}),`
`,n.jsx(t.li,{children:`201: successful creation.`}),`
`,n.jsx(t.li,{children:`301: moved permanently (SEO friendly).`}),`
`,n.jsx(t.li,{children:`302: moved temporarily.`}),`
`,n.jsx(t.li,{children:`304: not modified (HTTP cache).`}),`
`,n.jsx(t.li,{children:`400: bad requests from client.`}),`
`,n.jsx(t.li,{children:`401: unauthorized requests.`}),`
`,n.jsx(t.li,{children:`403: missing permissions.`}),`
`,n.jsx(t.li,{children:`404: missing resources.`}),`
`,n.jsx(t.li,{children:`429: too many requests.`}),`
`,n.jsx(t.li,{children:`5xx: internal errors (these should be avoided at all costs).`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`HTTP Redirect`,src:r,title:`HTTP Redirect`})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(o,{children:`HTTP 402`}),n.jsxs(a,{children:[n.jsxs(t.p,{children:[`HTTP 402 `,n.jsx(t.code,{children:`Payment Required`}),`
embeds payments directly into HTTP.
Based on `,n.jsx(t.a,{href:`https://github.com/coinbase/x402`,children:`x402`}),`,
agent payments protocol (AP2) designed to `,n.jsx(t.a,{href:`https://www.msuiche.com/posts/when-machines-pay-machines-the-economics-of-agentic-ai`,children:`agentic commerce`}),`.`]}),n.jsx(s,{chart:`graph TD
  subgraph Agentic Web
    AI[AI Agent]
    DP[Data Provider]
    EU[End User/System]

    AI -- Micropayment --> DP
    DP -- "API + 402" --> AI
    AI -- Results --> EU
  end`})]})]}),`
`,n.jsx(t.h2,{id:`performance`,children:`Performance`}),`
`,n.jsx(t.p,{children:`限制 Web 性能的主要因素是客户端与服务器之间的网络往返延迟 (RTT):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`持久化连接以支持连接重用: `,n.jsx(t.code,{children:`N`}),` 次 HTTP 请求节省的总延迟时间为 `,n.jsx(t.code,{children:`(N-1) * RTT`}),`.`]}),`
`,n.jsx(t.li,{children:`分块传输编码以支持流式响应.`}),`
`,n.jsxs(t.li,{children:[`请求管道以支持并行请求处理 (局限性较大):`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`FIFO 管道, 队头请求会阻塞后续请求.`}),`
`,n.jsx(t.li,{children:`应用必须处理中断的连接并恢复.`}),`
`,n.jsx(t.li,{children:`应用必须处理中断请求的幂等问题.`}),`
`,n.jsx(t.li,{children:`应用必须保护自身不受出问题的代理的影响.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`模拟多路复用: 并行使用多个 TCP 连接 (大多数现代浏览器支持每个主机打开 6 个连接).`}),`
`,n.jsx(t.li,{children:`利用多个 TCP 连接进行域名分区.`}),`
`,n.jsx(t.li,{children:`Resources bundling and inlining (但一定程度上放弃缓存粒度).`}),`
`,n.jsx(t.li,{children:`改进的更好的缓存机制.`}),`
`]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}function u(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var d=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,d as lastModified,o as structuredData,s as toc};