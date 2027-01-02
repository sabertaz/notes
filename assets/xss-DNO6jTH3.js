import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`XSS`,tags:[`Web`,`Security`,`XSS`,`Vulnerability`]};function i(e){return t()?'## Attack [#attack]\n\nCross-site scripting (跨站脚本):\n\n- Reflected XSS:\n  url input (search pages)\n  `http://localhost:8080/test?name=<script>alert(\'attack\')<\/script>`.\n- Stored XSS:\n  store script into database.\n- Inject script in HTML/CSS/JavaScript/JSON/HTTP:\n  - `<a href=javascript:...>`.\n  - `<base href=javascript:...>`.\n  - `<bgsound src=javascript:...>`.\n  - `<body background=javascript:...>`.\n  - `<frameset><frame src="javascript:..."></frameset>`.\n  - `<iframe src=javascript:...>`.\n  - `<img src=x onerror=...>`.\n  - `<input type=image src=javascript:...>`.\n  - `<layer src=...>`.\n  - `<link href="javascript:..." rel="stylesheet" type="text/css">`.\n  - `<meta http-equiv="refresh" content="0;url=javascript:...">`.\n  - `<object type=text/x-scriptlet data=...>`.\n  - `<script>...<\/script>`.\n  - `<style type=text/javascript>alert(\'xss\')</style>`.\n  - `<table background=javascript:...>`.\n  - `<td background=javascript:...>`.\n  - `<button onmouseover="alert(/1/)" onclick="alert(/2/)"></button>`.\n  - `<button form="test" formaction="javascript:alert(1)">`.\n  - `<button form=test onformchange=alert(2)>`.\n  - `<input onfocus=write(1) autofocus>`.\n  - `<form id=test onforminput=alert(1)><input></form>`.\n  - `<audio onerror=javascript:alert(1)>`.\n  - `<audio><source onerror="javascript:alert(1)"></audio>`.\n  - `<video onerror=javascript:alert(1)>`.\n  - `<video><source onerror="javascript:alert(1)"></video>`.\n  - `@import ""`.\n  - `background: url("")`.\n  - `window.name`.\n  - `window.location`.\n  - `document.domain`.\n  - `document.referrer`.\n  - `document.location.assign()`.\n  - `document.location.replace()`.\n  - `document.write()`.\n  - `element.innerHTML`.\n  - `element.outerHTML`.\n  - `cookie`.\n  - `localStorage`.\n\n## Protection [#protection]\n\nDon\'t trust user:\n\n- Escape control characters (输入校验):\n  - `"` -> `&quot;`, `&` -> `&amp;`, `\'` -> `&apos;`, `<` -> `&lt;`, `>` -> `&gt;`.\n  - `input.trim()`.\n  - Use a well-vetted HTML sanitization library,\n    e.g. `DOMPurify.sanitize(input)`, instead of ad-hoc regex replacements.\n  - React DOM escapes any values embedded in JSX before rendering them.\n- Secure encode output result (输出编码):\n  保证**编码方式一致**, e.g. 混用单字节编码与多字节编码, 导致攻击者绕过 `\\` 系统转义符.\n- 任何用户提供的 URL 在进一步处理前 (e.g. 保存到数据库),\n  应先做无害化处理 (`SanitizeUrl`).\n- Check HTTP `Content-Type` header.\n- Content security policy: `script-src \'self\' https://apis.google.com`.\n- Use mature template engine: built-in XSS protection feature.\n\n## mXSS [#mxss]\n\n[Mutation XSS](https://www.sonarsource.com/blog/mxss-the-vulnerability-hiding-in-your-code)\nutilize mutation in HTML is any kind of change made to the markup:\n\n- When a parser fixes a broken markup: `<p>test` → `<p>test</p>`.\n- Normalizing attribute quotes: `<a alt=test>` → `<a alt=”test”>`.\n- Rearranging elements: `<table><a>` → `<a></a><table></table>`.\n':null}var a=e=>[{content:`Attack`,id:`attack`},{content:`Cross-site scripting (跨站脚本):`},{content:`Reflected XSS:
url input (search pages)
\`http://localhost:8080/test?name=<script>alert('attack')<\/script>\`.`},{content:`Stored XSS:
store script into database.`},{content:`Inject script in HTML/CSS/JavaScript/JSON/HTTP:`},{content:"`<a href=javascript:...>`."},{content:"`<base href=javascript:...>`."},{content:"`<bgsound src=javascript:...>`."},{content:"`<body background=javascript:...>`."},{content:'`<frameset><frame src="javascript:..."></frameset>`.'},{content:"`<iframe src=javascript:...>`."},{content:"`<img src=x onerror=...>`."},{content:"`<input type=image src=javascript:...>`."},{content:"`<layer src=...>`."},{content:'`<link href="javascript:..." rel="stylesheet" type="text/css">`.'},{content:'`<meta http-equiv="refresh" content="0;url=javascript:...">`.'},{content:"`<object type=text/x-scriptlet data=...>`."},{content:"`<script>...<\/script>`."},{content:"`<style type=text/javascript>alert('xss')</style>`."},{content:"`<table background=javascript:...>`."},{content:"`<td background=javascript:...>`."},{content:'`<button onmouseover="alert(/1/)" onclick="alert(/2/)"></button>`.'},{content:'`<button form="test" formaction="javascript:alert(1)">`.'},{content:"`<button form=test onformchange=alert(2)>`."},{content:"`<input onfocus=write(1) autofocus>`."},{content:"`<form id=test onforminput=alert(1)><input></form>`."},{content:"`<audio onerror=javascript:alert(1)>`."},{content:'`<audio><source onerror="javascript:alert(1)"></audio>`.'},{content:"`<video onerror=javascript:alert(1)>`."},{content:'`<video><source onerror="javascript:alert(1)"></video>`.'},{content:'`@import ""`.'},{content:'`background: url("")`.'},{content:"`window.name`."},{content:"`window.location`."},{content:"`document.domain`."},{content:"`document.referrer`."},{content:"`document.location.assign()`."},{content:"`document.location.replace()`."},{content:"`document.write()`."},{content:"`element.innerHTML`."},{content:"`element.outerHTML`."},{content:"`cookie`."},{content:"`localStorage`."},{content:`Protection`,id:`protection`},{content:`Don't trust user:`},{content:`Escape control characters (输入校验):`},{content:"`\"` -> `&quot;`, `&` -> `&amp;`, `'` -> `&apos;`, `<` -> `&lt;`, `>` -> `&gt;`."},{content:"`input.trim()`."},{content:"Use a well-vetted HTML sanitization library,\ne.g. `DOMPurify.sanitize(input)`, instead of ad-hoc regex replacements."},{content:`React DOM escapes any values embedded in JSX before rendering them.`},{content:"Secure encode output result (输出编码):\n保证**编码方式一致**, e.g. 混用单字节编码与多字节编码, 导致攻击者绕过 `\\` 系统转义符."},{content:"任何用户提供的 URL 在进一步处理前 (e.g. 保存到数据库),\n应先做无害化处理 (`SanitizeUrl`)."},{content:"Check HTTP `Content-Type` header."},{content:"Content security policy: `script-src 'self' https://apis.google.com`."},{content:`Use mature template engine: built-in XSS protection feature.`},{content:`mXSS`,id:`mxss`},{content:`Mutation XSS
utilize mutation in HTML is any kind of change made to the markup:`},{content:"When a parser fixes a broken markup: `<p>test` → `<p>test</p>`."},{content:"Normalizing attribute quotes: `<a alt=test>` → `<a alt=”test”>`."},{content:"Rearranging elements: `<table><a>` → `<a></a><table></table>`."}],o=e=>[{depth:2,url:`#attack`,title:n.jsx(n.Fragment,{children:`Attack`})},{depth:2,url:`#protection`,title:n.jsx(n.Fragment,{children:`Protection`})},{depth:2,url:`#mxss`,title:n.jsx(n.Fragment,{children:`mXSS`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`attack`,children:`Attack`}),`
`,n.jsx(t.p,{children:`Cross-site scripting (跨站脚本):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Reflected XSS:
url input (search pages)
`,n.jsx(t.code,{children:`http://localhost:8080/test?name=<script>alert('attack')<\/script>`}),`.`]}),`
`,n.jsx(t.li,{children:`Stored XSS:
store script into database.`}),`
`,n.jsxs(t.li,{children:[`Inject script in HTML/CSS/JavaScript/JSON/HTTP:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<a href=javascript:...>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<base href=javascript:...>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<bgsound src=javascript:...>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<body background=javascript:...>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<frameset><frame src="javascript:..."></frameset>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<iframe src=javascript:...>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<img src=x onerror=...>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<input type=image src=javascript:...>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<layer src=...>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<link href="javascript:..." rel="stylesheet" type="text/css">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<meta http-equiv="refresh" content="0;url=javascript:...">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<object type=text/x-scriptlet data=...>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<script>...<\/script>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<style type=text/javascript>alert('xss')</style>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<table background=javascript:...>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<td background=javascript:...>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<button onmouseover="alert(/1/)" onclick="alert(/2/)"></button>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<button form="test" formaction="javascript:alert(1)">`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<button form=test onformchange=alert(2)>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<input onfocus=write(1) autofocus>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<form id=test onforminput=alert(1)><input></form>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<audio onerror=javascript:alert(1)>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<audio><source onerror="javascript:alert(1)"></audio>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<video onerror=javascript:alert(1)>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<video><source onerror="javascript:alert(1)"></video>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`@import ""`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`background: url("")`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`window.name`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`window.location`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`document.domain`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`document.referrer`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`document.location.assign()`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`document.location.replace()`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`document.write()`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`element.innerHTML`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`element.outerHTML`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`cookie`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`localStorage`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`protection`,children:`Protection`}),`
`,n.jsx(t.p,{children:`Don't trust user:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Escape control characters (输入校验):`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`"`}),` -> `,n.jsx(t.code,{children:`&quot;`}),`, `,n.jsx(t.code,{children:`&`}),` -> `,n.jsx(t.code,{children:`&amp;`}),`, `,n.jsx(t.code,{children:`'`}),` -> `,n.jsx(t.code,{children:`&apos;`}),`, `,n.jsx(t.code,{children:`<`}),` -> `,n.jsx(t.code,{children:`&lt;`}),`, `,n.jsx(t.code,{children:`>`}),` -> `,n.jsx(t.code,{children:`&gt;`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`input.trim()`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Use a well-vetted HTML sanitization library,
e.g. `,n.jsx(t.code,{children:`DOMPurify.sanitize(input)`}),`, instead of ad-hoc regex replacements.`]}),`
`,n.jsx(t.li,{children:`React DOM escapes any values embedded in JSX before rendering them.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Secure encode output result (输出编码):
保证`,n.jsx(t.strong,{children:`编码方式一致`}),`, e.g. 混用单字节编码与多字节编码, 导致攻击者绕过 `,n.jsx(t.code,{children:`\\`}),` 系统转义符.`]}),`
`,n.jsxs(t.li,{children:[`任何用户提供的 URL 在进一步处理前 (e.g. 保存到数据库),
应先做无害化处理 (`,n.jsx(t.code,{children:`SanitizeUrl`}),`).`]}),`
`,n.jsxs(t.li,{children:[`Check HTTP `,n.jsx(t.code,{children:`Content-Type`}),` header.`]}),`
`,n.jsxs(t.li,{children:[`Content security policy: `,n.jsx(t.code,{children:`script-src 'self' https://apis.google.com`}),`.`]}),`
`,n.jsx(t.li,{children:`Use mature template engine: built-in XSS protection feature.`}),`
`]}),`
`,n.jsx(t.h2,{id:`mxss`,children:`mXSS`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://www.sonarsource.com/blog/mxss-the-vulnerability-hiding-in-your-code`,children:`Mutation XSS`}),`
utilize mutation in HTML is any kind of change made to the markup:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`When a parser fixes a broken markup: `,n.jsx(t.code,{children:`<p>test`}),` → `,n.jsx(t.code,{children:`<p>test</p>`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Normalizing attribute quotes: `,n.jsx(t.code,{children:`<a alt=test>`}),` → `,n.jsx(t.code,{children:`<a alt=”test”>`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Rearranging elements: `,n.jsx(t.code,{children:`<table><a>`}),` → `,n.jsx(t.code,{children:`<a></a><table></table>`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};