import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`HTTP Injection`,tags:[`Web`,`Security`,`HTTP`,`Injection`,`Vulnerability`]};function i(e){return t()?`## Malicious Redirect [#malicious-redirect]

\`\`\`json
{
  "query": "?redirect=google.com%3BEcho%20%22Hacked%22"
}
\`\`\`

- 检查第三方网站 \`URL\`, 显示第三方地址跳转警告页面:
  - Remove sensitive data in URL query and \`Referer\` header.
  - \`<a href="https://3rd.com" target="_blank" rel="noopener noreferrer nofollow">\`.
- Check \`?url=\`/\`?redirect\` data:
  - Escape control character.
  - Limit redirect range.
- Check \`Referrer\` header when doing redirect.

\`\`\`ts
function isRelative(url) {
  return url && url.match(/^\\/[^/\\\\]/)
}
\`\`\`

## Header Injection [#header-injection]

通过截断 HTTP 响应头 (换行符/空字符),
覆盖 \`Location\`/\`Referer\` 响应头,
注入攻击者设置的 HTTP 响应头:

- 不将外部输入作为 HTTP 响应头.
- 检验 HTTP 响应头特殊字符: e.g. 换行符.
- 使用成熟的库生成 HTTP 响应头, 禁止简单字符拼接.
`:null}var a=e=>[{content:`Malicious Redirect`,id:`malicious-redirect`},{content:"检查第三方网站 `URL`, 显示第三方地址跳转警告页面:"},{content:"Remove sensitive data in URL query and `Referer` header."},{content:'`<a href="https://3rd.com" target="_blank" rel="noopener noreferrer nofollow">`.'},{content:"Check `?url=`/`?redirect` data:"},{content:`Escape control character.`},{content:`Limit redirect range.`},{content:"Check `Referrer` header when doing redirect."},{content:`Header Injection`,id:`header-injection`},{content:"通过截断 HTTP 响应头 (换行符/空字符),\n覆盖 `Location`/`Referer` 响应头,\n注入攻击者设置的 HTTP 响应头:"},{content:`不将外部输入作为 HTTP 响应头.`},{content:`检验 HTTP 响应头特殊字符: e.g. 换行符.`},{content:`使用成熟的库生成 HTTP 响应头, 禁止简单字符拼接.`}],o=e=>[{depth:2,url:`#malicious-redirect`,title:n.jsx(n.Fragment,{children:`Malicious Redirect`})},{depth:2,url:`#header-injection`,title:n.jsx(n.Fragment,{children:`Header Injection`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`malicious-redirect`,children:`Malicious Redirect`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;query&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;?redirect=google.com%3BEcho%20%22Hacked%22&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`检查第三方网站 `,n.jsx(t.code,{children:`URL`}),`, 显示第三方地址跳转警告页面:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Remove sensitive data in URL query and `,n.jsx(t.code,{children:`Referer`}),` header.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<a href="https://3rd.com" target="_blank" rel="noopener noreferrer nofollow">`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Check `,n.jsx(t.code,{children:`?url=`}),`/`,n.jsx(t.code,{children:`?redirect`}),` data:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Escape control character.`}),`
`,n.jsx(t.li,{children:`Limit redirect range.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Check `,n.jsx(t.code,{children:`Referrer`}),` header when doing redirect.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">isRelative</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">url </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">url</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">match</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/^\\/[^/\\\\]/</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`header-injection`,children:`Header Injection`}),`
`,n.jsxs(t.p,{children:[`通过截断 HTTP 响应头 (换行符/空字符),
覆盖 `,n.jsx(t.code,{children:`Location`}),`/`,n.jsx(t.code,{children:`Referer`}),` 响应头,
注入攻击者设置的 HTTP 响应头:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`不将外部输入作为 HTTP 响应头.`}),`
`,n.jsx(t.li,{children:`检验 HTTP 响应头特殊字符: e.g. 换行符.`}),`
`,n.jsx(t.li,{children:`使用成熟的库生成 HTTP 响应头, 禁止简单字符拼接.`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};