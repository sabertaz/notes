import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Information Leakage`,tags:[`Web`,`Security`,`Leakage`,`Privacy`,`Vulnerability`]};function i(e){return t()?`## Attack [#attack]

- Server in response headers.
- Cookie: J_SESSION_ID -> Java.
- URL: \`.jsp\`, \`.php\`, \`.asp\`.
- Error message.
- AJAX responses.
- JSON/XML responses.
- Code information.

\`\`\`json
[
  {
    "Server": "Apache/1.3.23",
    "Accept-Ranges": "bytes",
    "Content-length": 196,
    "Connection": "close",
    "Content-Type": "text/html",
    "Cookie": "SESSION_ID=XXXXX"
  },
  {
    "Server": "Microsoft-IIS/5.0",
    "Content-Type": "text/html",
    "Accept-Ranges": "bytes",
    "ETag": "b0aac0542e25c31",
    "Content-Length": 7369
  }
]
\`\`\`

## Protection [#protection]

- \`NODE_ENV=production\`.
- 处理/混淆/加密原始数据 (raw data).
- 处理/混淆客户端代码.
- 去除工具库的版本信息.
- Disable \`Server\` HTTP header and similar headers.
- Use clean URLs without extensions.
- Use generic cookie parameters.
- Disable client-side error reporting.
- Sanitize data passed to client.
- Obfuscate JavaScript.
- Sanitize template files.
- Ensure correct configuration of Web root directory.
- 配置边界路由器和防火墙: 阻止从敏感来源发起的信息请求.
- 限制对所有敏感信息源的访问.
- 永远不要硬编码密码, 且不放在易暴露位置.
- 对任何敏感信息源使用双因素认证.
- 执行审核来查找潜在的漏洞.
- 使用评估工具来确定是否存在从指定位置外的任何位置访问敏感信息源的可能.

## References [#references]

- Leaked secrets in [forced commits and orphan commits](https://github.com/trufflesecurity/force-push-scanner).
`:null}var a=e=>[{content:`Attack`,id:`attack`},{content:`Server in response headers.`},{content:`Cookie: J_SESSION_ID -> Java.`},{content:"URL: `.jsp`, `.php`, `.asp`."},{content:`Error message.`},{content:`AJAX responses.`},{content:`JSON/XML responses.`},{content:`Code information.`},{content:`Protection`,id:`protection`},{content:"`NODE_ENV=production`."},{content:`处理/混淆/加密原始数据 (raw data).`},{content:`处理/混淆客户端代码.`},{content:`去除工具库的版本信息.`},{content:"Disable `Server` HTTP header and similar headers."},{content:`Use clean URLs without extensions.`},{content:`Use generic cookie parameters.`},{content:`Disable client-side error reporting.`},{content:`Sanitize data passed to client.`},{content:`Obfuscate JavaScript.`},{content:`Sanitize template files.`},{content:`Ensure correct configuration of Web root directory.`},{content:`配置边界路由器和防火墙: 阻止从敏感来源发起的信息请求.`},{content:`限制对所有敏感信息源的访问.`},{content:`永远不要硬编码密码, 且不放在易暴露位置.`},{content:`对任何敏感信息源使用双因素认证.`},{content:`执行审核来查找潜在的漏洞.`},{content:`使用评估工具来确定是否存在从指定位置外的任何位置访问敏感信息源的可能.`},{content:`References`,id:`references`},{content:`Leaked secrets in forced commits and orphan commits.`}],o=e=>[{depth:2,url:`#attack`,title:n.jsx(n.Fragment,{children:`Attack`})},{depth:2,url:`#protection`,title:n.jsx(n.Fragment,{children:`Protection`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`attack`,children:`Attack`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Server in response headers.`}),`
`,n.jsx(t.li,{children:`Cookie: J_SESSION_ID -> Java.`}),`
`,n.jsxs(t.li,{children:[`URL: `,n.jsx(t.code,{children:`.jsp`}),`, `,n.jsx(t.code,{children:`.php`}),`, `,n.jsx(t.code,{children:`.asp`}),`.`]}),`
`,n.jsx(t.li,{children:`Error message.`}),`
`,n.jsx(t.li,{children:`AJAX responses.`}),`
`,n.jsx(t.li,{children:`JSON/XML responses.`}),`
`,n.jsx(t.li,{children:`Code information.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;Server&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Apache/1.3.23&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;Accept-Ranges&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;bytes&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;Content-length&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">196</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;Connection&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;close&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;Content-Type&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;text/html&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;Cookie&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;SESSION_ID=XXXXX&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;Server&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Microsoft-IIS/5.0&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;Content-Type&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;text/html&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;Accept-Ranges&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;bytes&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;ETag&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;b0aac0542e25c31&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;Content-Length&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7369</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`protection`,children:`Protection`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`NODE_ENV=production`}),`.`]}),`
`,n.jsx(t.li,{children:`处理/混淆/加密原始数据 (raw data).`}),`
`,n.jsx(t.li,{children:`处理/混淆客户端代码.`}),`
`,n.jsx(t.li,{children:`去除工具库的版本信息.`}),`
`,n.jsxs(t.li,{children:[`Disable `,n.jsx(t.code,{children:`Server`}),` HTTP header and similar headers.`]}),`
`,n.jsx(t.li,{children:`Use clean URLs without extensions.`}),`
`,n.jsx(t.li,{children:`Use generic cookie parameters.`}),`
`,n.jsx(t.li,{children:`Disable client-side error reporting.`}),`
`,n.jsx(t.li,{children:`Sanitize data passed to client.`}),`
`,n.jsx(t.li,{children:`Obfuscate JavaScript.`}),`
`,n.jsx(t.li,{children:`Sanitize template files.`}),`
`,n.jsx(t.li,{children:`Ensure correct configuration of Web root directory.`}),`
`,n.jsx(t.li,{children:`配置边界路由器和防火墙: 阻止从敏感来源发起的信息请求.`}),`
`,n.jsx(t.li,{children:`限制对所有敏感信息源的访问.`}),`
`,n.jsx(t.li,{children:`永远不要硬编码密码, 且不放在易暴露位置.`}),`
`,n.jsx(t.li,{children:`对任何敏感信息源使用双因素认证.`}),`
`,n.jsx(t.li,{children:`执行审核来查找潜在的漏洞.`}),`
`,n.jsx(t.li,{children:`使用评估工具来确定是否存在从指定位置外的任何位置访问敏感信息源的可能.`}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Leaked secrets in `,n.jsx(t.a,{href:`https://github.com/trufflesecurity/force-push-scanner`,children:`forced commits and orphan commits`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};