import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/cors-D4s1KhC7.png`,i={title:`HTTPS`,tags:[`Web`,`Network`,`HTTPS`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`HyperText Transfer Protocol (HTTP) + Transport Layer Security (TLS):

- 验证身份 (不可抵赖性):
  - 通过证书认证客户端, 保证访问的是正确的服务器, 而不是伪造的公钥.
  - CA (Certificate Authority) 认证体系是 HTTPS 防止中间人攻击 (HTTP 明文传输) 的核心,
    客户端需要对服务器发来的证书进行安全性校验 (使得中间人无法替换证书和公私钥).
  - 通过 CA 认证体系避免了中间人窃取 AES 密钥并发起拦截和修改 HTTP 通讯的报文.
- 内容加密 (保密性):
  - 采用混合加密技术 (结合对称加密和非对称加密技术), 中间者无法直接查看明文内容.
  - 会话密钥传输使用非对称加密: 服务器公钥加密, 服务器私钥解密.
  - 会话内容传输使用对称加密: 对称密钥为上一步获取的会话密钥, 性能优于非对称加密.
- 保护数据 (完整性):
  采用单向 Hash 算法, 防止传输的内容被中间人冒充或者篡改.

\`\`\`bash
server {
  listen 443 ssl;
  server_name www.example.com;
  ssl_certificate www.example.com.crt;
  ssl_certificate_key www.example.com.key;
  ssl_protocols TLSv1.2 TLSv1.3;
  ssl_ciphers HIGH:!aNULL:!MD5;
}

server {
  listen 80 default_server;
  server_name _;
  return 301 https://$host$request_uri;
}

server {
  add_header Strict-Transport-Security "max-age=31536000" always;
}
\`\`\`

## Workflow [#workflow]

证书获取及验证过程 (CA 认证体系):

- 客户端发送一个 \`ClientHello\` 消息到服务器端,
  消息中同时包含了它的 Transport Layer Security (TLS) 版本,
  可用的加密算法和压缩算法.
- 服务器端向客户端返回一个 \`ServerHello\` 消息,
  消息中包含了服务器端的 TLS 版本,
  服务器所选择的加密和压缩算法,
  以及数字证书认证机构 (Certificate Authority) 签发的服务器公开证书,
  证书中包含了**公钥**, 域名范围 (Common Name), 用于客户端验证身份.
- 客户端通过 CA 认证体系 (CA 服务器) 验证证书是否合法 (浏览器地址栏进行相应提示):
  CA 私钥加密签名, 浏览器公钥解密验证.
  - 浏览器读取证书中的证书所有者与证书有效期等信息进行校验,
    校验证书的网站域名是否与证书颁发的域名一致,
    校验证书是否在有效期内.
  - 浏览器查找操作系统中已内置的受信任的证书发布机构 CA,
    与服务器发来的证书中的颁发者 CA 比对,
    用于校验证书是否为合法机构颁发.
  - 若查找失败, 则浏览器会报错, 服务器发来的证书不可信任.
  - 若查找成功, 则浏览器会从本地取出颁发者 CA 的公钥
    (多数浏览器开发商发布版本时, 会事先在内部植入常用认证机关的公开密钥),
    对服务器发来的证书里包含的签名进行解密.
  - 浏览器使用相同的 Hash 算法计算出服务器发来的证书的 Hash 值,
    将这个计算的 Hash 值与证书中签名做对比.
  - 若对比结果一致, 则证明服务器发来的证书合法, 没有被冒充.

加密密钥传输 (B 端公钥加密 - 传输 - S 端私钥解密):

- 浏览器端生成一个随机数 (**会话密钥**) 并通过**公钥加密**, 传输给服务器.
- 服务器使用**私钥解密**此随机数, 并存储随机数作为对称加密的密钥.

加密报文传输 (S 端对称加密 - 传输 - B 端对称解密):

- 服务器使用随机数对数据进行**对称加密**, 并将加密信息返回给客户端.
- 客户端获得加密数据, 使用随机数作为密钥基于对称加密算法对报文进行**对称解密**.

## Security [#security]

- 当浏览器获验证假公钥不合法时, 会对用户进行风险提示, 但用户仍可以授权信任证书继续操作.
- HTTPS 重点关注传输安全, 无法保证本地随机数的存储安全 (木马, 浏览器漏洞).

## CORS [#cors]

Cross origin resource sharing:

- Same origin:
  URLs (Uniform Resource Locator) with same \`protocol + host + port\`.
- CORS-safeListed response header:
  \`Cache-Control\`, \`Content-Language\`, \`Content-Length\`, \`Content-Type\`,
  \`Expires\`, \`Last-Modified\`, \`Pragma\`.
- 由客户端 HTML 标签等发出的跨域 \`GET\` 请求默认合法, 构成开放的 Web 世界:
  通过 \`src\` 属性加载的资源, 浏览器限制了 JavaScript 的权限, 使其不能读写返回的内容.

![Cross Origin Resource Sharing](<`,r.src??r,`> "Cross Origin Resource Sharing")

\`\`\`bash
OPTIONS /resource.js HTTP/1.1
Host: third-party.com
Origin: http://example.com
Access-Control-Request-Method: POST
Access-Control-Request-Headers: My-Custom-Header

------

HTTP/1.1 200 OK
Access-Control-Allow-Origin: http://example.com
Access-Control-Allow-Methods: GET, POST, PUT
Access-Control-Allow-Headers: My-Custom-Header
\`\`\`

\`\`\`bash
Access-Control-Allow-Origin: *
\`\`\`

\`\`\`bash
Access-Control-Expose-Headers: X-Custom-Header, Content-Encoding
Access-Control-Expose-Headers: *
\`\`\`

\`\`\`bash
Access-Control-Allow-Credentials: true
Access-Control-Allow-Origin: https://example.com
Vary: Cookie, Origin
\`\`\`

\`\`\`bash
Access-Control-Max-Age: 600
Access-Control-Allow-Methods: Custom-Method, CUSTOM-METHOD
Access-Control-Allow-Headers: X-Custom-Header
\`\`\`
`]}):null}var o=e=>[{content:`HyperText Transfer Protocol (HTTP) + Transport Layer Security (TLS):`},{content:`验证身份 (不可抵赖性):`},{content:`通过证书认证客户端, 保证访问的是正确的服务器, 而不是伪造的公钥.`},{content:`CA (Certificate Authority) 认证体系是 HTTPS 防止中间人攻击 (HTTP 明文传输) 的核心,
客户端需要对服务器发来的证书进行安全性校验 (使得中间人无法替换证书和公私钥).`},{content:`通过 CA 认证体系避免了中间人窃取 AES 密钥并发起拦截和修改 HTTP 通讯的报文.`},{content:`内容加密 (保密性):`},{content:`采用混合加密技术 (结合对称加密和非对称加密技术), 中间者无法直接查看明文内容.`},{content:`会话密钥传输使用非对称加密: 服务器公钥加密, 服务器私钥解密.`},{content:`会话内容传输使用对称加密: 对称密钥为上一步获取的会话密钥, 性能优于非对称加密.`},{content:`保护数据 (完整性):
采用单向 Hash 算法, 防止传输的内容被中间人冒充或者篡改.`},{content:`Workflow`,id:`workflow`},{content:`证书获取及验证过程 (CA 认证体系):`},{content:`客户端发送一个 \`ClientHello\` 消息到服务器端,
消息中同时包含了它的 Transport Layer Security (TLS) 版本,
可用的加密算法和压缩算法.`},{content:`服务器端向客户端返回一个 \`ServerHello\` 消息,
消息中包含了服务器端的 TLS 版本,
服务器所选择的加密和压缩算法,
以及数字证书认证机构 (Certificate Authority) 签发的服务器公开证书,
证书中包含了**公钥**, 域名范围 (Common Name), 用于客户端验证身份.`},{content:`客户端通过 CA 认证体系 (CA 服务器) 验证证书是否合法 (浏览器地址栏进行相应提示):
CA 私钥加密签名, 浏览器公钥解密验证.`},{content:`浏览器读取证书中的证书所有者与证书有效期等信息进行校验,
校验证书的网站域名是否与证书颁发的域名一致,
校验证书是否在有效期内.`},{content:`浏览器查找操作系统中已内置的受信任的证书发布机构 CA,
与服务器发来的证书中的颁发者 CA 比对,
用于校验证书是否为合法机构颁发.`},{content:`若查找失败, 则浏览器会报错, 服务器发来的证书不可信任.`},{content:`若查找成功, 则浏览器会从本地取出颁发者 CA 的公钥
(多数浏览器开发商发布版本时, 会事先在内部植入常用认证机关的公开密钥),
对服务器发来的证书里包含的签名进行解密.`},{content:`浏览器使用相同的 Hash 算法计算出服务器发来的证书的 Hash 值,
将这个计算的 Hash 值与证书中签名做对比.`},{content:`若对比结果一致, 则证明服务器发来的证书合法, 没有被冒充.`},{content:`加密密钥传输 (B 端公钥加密 - 传输 - S 端私钥解密):`},{content:`浏览器端生成一个随机数 (**会话密钥**) 并通过**公钥加密**, 传输给服务器.`},{content:`服务器使用**私钥解密**此随机数, 并存储随机数作为对称加密的密钥.`},{content:`加密报文传输 (S 端对称加密 - 传输 - B 端对称解密):`},{content:`服务器使用随机数对数据进行**对称加密**, 并将加密信息返回给客户端.`},{content:`客户端获得加密数据, 使用随机数作为密钥基于对称加密算法对报文进行**对称解密**.`},{content:`Security`,id:`security`},{content:`当浏览器获验证假公钥不合法时, 会对用户进行风险提示, 但用户仍可以授权信任证书继续操作.`},{content:`HTTPS 重点关注传输安全, 无法保证本地随机数的存储安全 (木马, 浏览器漏洞).`},{content:`CORS`,id:`cors`},{content:`Cross origin resource sharing:`},{content:"Same origin:\nURLs (Uniform Resource Locator) with same `protocol + host + port`."},{content:"CORS-safeListed response header:\n`Cache-Control`, `Content-Language`, `Content-Length`, `Content-Type`,\n`Expires`, `Last-Modified`, `Pragma`."},{content:"由客户端 HTML 标签等发出的跨域 `GET` 请求默认合法, 构成开放的 Web 世界:\n通过 `src` 属性加载的资源, 浏览器限制了 JavaScript 的权限, 使其不能读写返回的内容."}],s=e=>[{depth:2,url:`#workflow`,title:n.jsx(n.Fragment,{children:`Workflow`})},{depth:2,url:`#security`,title:n.jsx(n.Fragment,{children:`Security`})},{depth:2,url:`#cors`,title:n.jsx(n.Fragment,{children:`CORS`})}];function c(e){let t={code:`code`,h2:`h2`,img:`img`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`HyperText Transfer Protocol (HTTP) + Transport Layer Security (TLS):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`验证身份 (不可抵赖性):`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`通过证书认证客户端, 保证访问的是正确的服务器, 而不是伪造的公钥.`}),`
`,n.jsx(t.li,{children:`CA (Certificate Authority) 认证体系是 HTTPS 防止中间人攻击 (HTTP 明文传输) 的核心,
客户端需要对服务器发来的证书进行安全性校验 (使得中间人无法替换证书和公私钥).`}),`
`,n.jsx(t.li,{children:`通过 CA 认证体系避免了中间人窃取 AES 密钥并发起拦截和修改 HTTP 通讯的报文.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`内容加密 (保密性):`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`采用混合加密技术 (结合对称加密和非对称加密技术), 中间者无法直接查看明文内容.`}),`
`,n.jsx(t.li,{children:`会话密钥传输使用非对称加密: 服务器公钥加密, 服务器私钥解密.`}),`
`,n.jsx(t.li,{children:`会话内容传输使用对称加密: 对称密钥为上一步获取的会话密钥, 性能优于非对称加密.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`保护数据 (完整性):
采用单向 Hash 算法, 防止传输的内容被中间人冒充或者篡改.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">server </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  listen </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">443 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ssl</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  server_name </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">www.example.com</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  ssl_certificate </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">www.example.com.crt</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  ssl_certificate_key </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">www.example.com.key</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  ssl_protocols </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">TLSv1.2 TLSv1.3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  ssl_ciphers </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">HIGH</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">aNULL</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">MD5</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">server </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  listen </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">80 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">default_server</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  server_name </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">_</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">301 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//$host$request_uri</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">server </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  add_header </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Strict-Transport-Security </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;max-age=31536000&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">always</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`workflow`,children:`Workflow`}),`
`,n.jsx(t.p,{children:`证书获取及验证过程 (CA 认证体系):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`客户端发送一个 `,n.jsx(t.code,{children:`ClientHello`}),` 消息到服务器端,
消息中同时包含了它的 Transport Layer Security (TLS) 版本,
可用的加密算法和压缩算法.`]}),`
`,n.jsxs(t.li,{children:[`服务器端向客户端返回一个 `,n.jsx(t.code,{children:`ServerHello`}),` 消息,
消息中包含了服务器端的 TLS 版本,
服务器所选择的加密和压缩算法,
以及数字证书认证机构 (Certificate Authority) 签发的服务器公开证书,
证书中包含了`,n.jsx(t.strong,{children:`公钥`}),`, 域名范围 (Common Name), 用于客户端验证身份.`]}),`
`,n.jsxs(t.li,{children:[`客户端通过 CA 认证体系 (CA 服务器) 验证证书是否合法 (浏览器地址栏进行相应提示):
CA 私钥加密签名, 浏览器公钥解密验证.`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`浏览器读取证书中的证书所有者与证书有效期等信息进行校验,
校验证书的网站域名是否与证书颁发的域名一致,
校验证书是否在有效期内.`}),`
`,n.jsx(t.li,{children:`浏览器查找操作系统中已内置的受信任的证书发布机构 CA,
与服务器发来的证书中的颁发者 CA 比对,
用于校验证书是否为合法机构颁发.`}),`
`,n.jsx(t.li,{children:`若查找失败, 则浏览器会报错, 服务器发来的证书不可信任.`}),`
`,n.jsx(t.li,{children:`若查找成功, 则浏览器会从本地取出颁发者 CA 的公钥
(多数浏览器开发商发布版本时, 会事先在内部植入常用认证机关的公开密钥),
对服务器发来的证书里包含的签名进行解密.`}),`
`,n.jsx(t.li,{children:`浏览器使用相同的 Hash 算法计算出服务器发来的证书的 Hash 值,
将这个计算的 Hash 值与证书中签名做对比.`}),`
`,n.jsx(t.li,{children:`若对比结果一致, 则证明服务器发来的证书合法, 没有被冒充.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.p,{children:`加密密钥传输 (B 端公钥加密 - 传输 - S 端私钥解密):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`浏览器端生成一个随机数 (`,n.jsx(t.strong,{children:`会话密钥`}),`) 并通过`,n.jsx(t.strong,{children:`公钥加密`}),`, 传输给服务器.`]}),`
`,n.jsxs(t.li,{children:[`服务器使用`,n.jsx(t.strong,{children:`私钥解密`}),`此随机数, 并存储随机数作为对称加密的密钥.`]}),`
`]}),`
`,n.jsx(t.p,{children:`加密报文传输 (S 端对称加密 - 传输 - B 端对称解密):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`服务器使用随机数对数据进行`,n.jsx(t.strong,{children:`对称加密`}),`, 并将加密信息返回给客户端.`]}),`
`,n.jsxs(t.li,{children:[`客户端获得加密数据, 使用随机数作为密钥基于对称加密算法对报文进行`,n.jsx(t.strong,{children:`对称解密`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`security`,children:`Security`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`当浏览器获验证假公钥不合法时, 会对用户进行风险提示, 但用户仍可以授权信任证书继续操作.`}),`
`,n.jsx(t.li,{children:`HTTPS 重点关注传输安全, 无法保证本地随机数的存储安全 (木马, 浏览器漏洞).`}),`
`]}),`
`,n.jsx(t.h2,{id:`cors`,children:`CORS`}),`
`,n.jsx(t.p,{children:`Cross origin resource sharing:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Same origin:
URLs (Uniform Resource Locator) with same `,n.jsx(t.code,{children:`protocol + host + port`}),`.`]}),`
`,n.jsxs(t.li,{children:[`CORS-safeListed response header:
`,n.jsx(t.code,{children:`Cache-Control`}),`, `,n.jsx(t.code,{children:`Content-Language`}),`, `,n.jsx(t.code,{children:`Content-Length`}),`, `,n.jsx(t.code,{children:`Content-Type`}),`,
`,n.jsx(t.code,{children:`Expires`}),`, `,n.jsx(t.code,{children:`Last-Modified`}),`, `,n.jsx(t.code,{children:`Pragma`}),`.`]}),`
`,n.jsxs(t.li,{children:[`由客户端 HTML 标签等发出的跨域 `,n.jsx(t.code,{children:`GET`}),` 请求默认合法, 构成开放的 Web 世界:
通过 `,n.jsx(t.code,{children:`src`}),` 属性加载的资源, 浏览器限制了 JavaScript 的权限, 使其不能读写返回的内容.`]}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Cross Origin Resource Sharing`,src:r,title:`Cross Origin Resource Sharing`})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">OPTIONS </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/resource.js HTTP/1.1</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Host</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">third-party.com</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Origin</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">http</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//example.com</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Access-Control-Request-Method</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">POST</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Access-Control-Request-Headers</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">My-Custom-Header</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">------</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">HTTP/1.1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">200 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">OK</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Access-Control-Allow-Origin</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">http</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//example.com</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Access-Control-Allow-Methods</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">GET</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">POST</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">PUT</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Access-Control-Allow-Headers</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">My-Custom-Header</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Access-Control-Allow-Origin</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: *</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Access-Control-Expose-Headers</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">X-Custom-Header</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Content-Encoding</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Access-Control-Expose-Headers</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: *</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Access-Control-Allow-Credentials</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">true</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Access-Control-Allow-Origin</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//example.com</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Vary</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Cookie</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Origin</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Access-Control-Max-Age</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">600</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Access-Control-Allow-Methods</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Custom-Method</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">CUSTOM-METHOD</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Access-Control-Allow-Headers</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">X-Custom-Header</span></span>`}})})})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}var u=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,u as lastModified,o as structuredData,s as toc};