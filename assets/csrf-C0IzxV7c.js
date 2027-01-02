import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`CSRF`,tags:[`Web`,`Security`,`CSRF`,`Vulnerability`]};function i(e){return t()?`## Attack [#attack]

Cross-site request forgery (跨站请求伪造)
挟制用户在当前已登录的 Web 应用程序上执行**非本意**的操作,
利用已认证用户 (长期本地 \`Cookie\`), 访问攻击者网站, 并被强制执行脚本,
在用户不知情的情况下提交 \`GET\`/\`POST\` request (长期本地 \`Cookie\`):

- \`<link href="">\`.
- \`<a href="">\`.
- \`<img src="">\`.
- \`<img lowsrc="">\`.
- \`<img dynsrc="">\`.
- \`<iframe src="">\`.
- \`<frame src="">\`.
- \`<meta http-equiv="refresh" content="0; url=">\`.
- \`<script src="">\`.
- \`<bgsound src="">\`.
- \`<embed src="">\`.
- \`<video src="">\`.
- \`<audio src="">\`.
- \`<table background="">\`.
- \`@import ""\`.
- \`background: url("")\`.

:::tip[XSS vs CSRF]

- XSS 利用的是网站对用户 (输入) 的信任.
- CSRF 利用的是网站对用户网页浏览器的信任.

:::

## Protection [#protection]

- \`REST\` (representational state transfer) 原则:
  - \`GET\` request: only read objects, 确保无副作用.
  - \`PUT\` request: only create new objects.
  - \`POST\` request: only modify objects.
  - \`DELETE\` request: only delete objects.
- 确保 \`request\` 正常发起渠道:
  - Anti-CSRF cookie:
    - 不可预测 salt token: \`Set-Cookie: _xsrf=5978e29d4ef434a1\`.
    - Hidden token check in \`<form>\`.
  - 开启同源策略: \`Set-Cookie: _xsrf=5978e29d4ef434a1; SameSite=Strict;\`.
  - 检查 HTTP \`Referer\` 请求头.
  - 检查第三方网站 \`URL\`, 显示第三方地址跳转警告页面:
    - Remove sensitive data in URL query and \`Referer\` header.
    - \`<a href="https://3rd.com" target="_blank" rel="noopener noreferrer nofollow">\`.
- Require re-authentication for sensitive action:
  支付账单, 修改邮箱, 删除账号.
- Use mature \`CSRF\` protection library:
  express.js \`csurf\` library.

\`\`\`python
# Reject cross-origin requests to protect from
# CSRF, XSSI & other bugs
def allow_request(req):
  # Allow requests from browsers which don't send Fetch Metadata
  if not req['sec-fetch-site']:
    return True

  # Allow same-site and browser-initiated requests
  if req['sec-fetch-site'] in ('same-origin', 'same-site', 'none'):
    return True

  # Allow simple top-level navigation from anywhere
  if req['sec-fetch-mode'] == 'navigate' and req.method == 'GET':
    return True

  return False
\`\`\`
`:null}var a=e=>[{content:`Attack`,id:`attack`},{content:"Cross-site request forgery (跨站请求伪造)\n挟制用户在当前已登录的 Web 应用程序上执行**非本意**的操作,\n利用已认证用户 (长期本地 `Cookie`), 访问攻击者网站, 并被强制执行脚本,\n在用户不知情的情况下提交 `GET`/`POST` request (长期本地 `Cookie`):"},{content:'`<link href="">`.'},{content:'`<a href="">`.'},{content:'`<img src="">`.'},{content:'`<img lowsrc="">`.'},{content:'`<img dynsrc="">`.'},{content:'`<iframe src="">`.'},{content:'`<frame src="">`.'},{content:'`<meta http-equiv="refresh" content="0; url=">`.'},{content:'`<script src="">`.'},{content:'`<bgsound src="">`.'},{content:'`<embed src="">`.'},{content:'`<video src="">`.'},{content:'`<audio src="">`.'},{content:'`<table background="">`.'},{content:'`@import ""`.'},{content:'`background: url("")`.'},{content:`XSS 利用的是网站对用户 (输入) 的信任.`},{content:`CSRF 利用的是网站对用户网页浏览器的信任.`},{content:`Protection`,id:`protection`},{content:"`REST` (representational state transfer) 原则:"},{content:"`GET` request: only read objects, 确保无副作用."},{content:"`PUT` request: only create new objects."},{content:"`POST` request: only modify objects."},{content:"`DELETE` request: only delete objects."},{content:"确保 `request` 正常发起渠道:"},{content:`Anti-CSRF cookie:`},{content:"不可预测 salt token: `Set-Cookie: _xsrf=5978e29d4ef434a1`."},{content:"Hidden token check in `<form>`."},{content:"开启同源策略: `Set-Cookie: _xsrf=5978e29d4ef434a1; SameSite=Strict;`."},{content:"检查 HTTP `Referer` 请求头."},{content:"检查第三方网站 `URL`, 显示第三方地址跳转警告页面:"},{content:"Remove sensitive data in URL query and `Referer` header."},{content:'`<a href="https://3rd.com" target="_blank" rel="noopener noreferrer nofollow">`.'},{content:`Require re-authentication for sensitive action:
支付账单, 修改邮箱, 删除账号.`},{content:"Use mature `CSRF` protection library:\nexpress.js `csurf` library."}],o=e=>[{depth:2,url:`#attack`,title:n.jsx(n.Fragment,{children:`Attack`})},{depth:2,url:`#protection`,title:n.jsx(n.Fragment,{children:`Protection`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`attack`,children:`Attack`}),`
`,n.jsxs(t.p,{children:[`Cross-site request forgery (跨站请求伪造)
挟制用户在当前已登录的 Web 应用程序上执行`,n.jsx(t.strong,{children:`非本意`}),`的操作,
利用已认证用户 (长期本地 `,n.jsx(t.code,{children:`Cookie`}),`), 访问攻击者网站, 并被强制执行脚本,
在用户不知情的情况下提交 `,n.jsx(t.code,{children:`GET`}),`/`,n.jsx(t.code,{children:`POST`}),` request (长期本地 `,n.jsx(t.code,{children:`Cookie`}),`):`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<link href="">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<a href="">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<img src="">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<img lowsrc="">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<img dynsrc="">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<iframe src="">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<frame src="">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<meta http-equiv="refresh" content="0; url=">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<script src="">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<bgsound src="">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<embed src="">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<video src="">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<audio src="">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<table background="">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`@import ""`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`background: url("")`}),`.`]}),`
`]}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`XSS vs CSRF`}),n.jsx(i,{children:n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`XSS 利用的是网站对用户 (输入) 的信任.`}),`
`,n.jsx(t.li,{children:`CSRF 利用的是网站对用户网页浏览器的信任.`}),`
`]})})]}),`
`,n.jsx(t.h2,{id:`protection`,children:`Protection`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`REST`}),` (representational state transfer) 原则:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`GET`}),` request: only read objects, 确保无副作用.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`PUT`}),` request: only create new objects.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`POST`}),` request: only modify objects.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`DELETE`}),` request: only delete objects.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`确保 `,n.jsx(t.code,{children:`request`}),` 正常发起渠道:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Anti-CSRF cookie:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`不可预测 salt token: `,n.jsx(t.code,{children:`Set-Cookie: _xsrf=5978e29d4ef434a1`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Hidden token check in `,n.jsx(t.code,{children:`<form>`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`开启同源策略: `,n.jsx(t.code,{children:`Set-Cookie: _xsrf=5978e29d4ef434a1; SameSite=Strict;`}),`.`]}),`
`,n.jsxs(t.li,{children:[`检查 HTTP `,n.jsx(t.code,{children:`Referer`}),` 请求头.`]}),`
`,n.jsxs(t.li,{children:[`检查第三方网站 `,n.jsx(t.code,{children:`URL`}),`, 显示第三方地址跳转警告页面:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Remove sensitive data in URL query and `,n.jsx(t.code,{children:`Referer`}),` header.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<a href="https://3rd.com" target="_blank" rel="noopener noreferrer nofollow">`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`Require re-authentication for sensitive action:
支付账单, 修改邮箱, 删除账号.`}),`
`,n.jsxs(t.li,{children:[`Use mature `,n.jsx(t.code,{children:`CSRF`}),` protection library:
express.js `,n.jsx(t.code,{children:`csurf`}),` library.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Reject cross-origin requests to protect from</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># CSRF, XSSI &amp; other bugs</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">def </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">allow_request</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">req</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  # Allow requests from browsers which don&#x27;t send Fetch Metadata</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">not </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">req</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;sec-fetch-site&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">True</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  # Allow same-site and browser-initiated requests</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">req</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;sec-fetch-site&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;same-origin&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;same-site&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;none&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">True</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  # Allow simple top-level navigation from anywhere</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">req</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;sec-fetch-mode&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;navigate&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">and </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">req</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">method </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;GET&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">True</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">False</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};