import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Session`,tags:[`Web`,`Security`,`Session`,`Vulnerability`]};function i(e){return t()?`## Hijacking [#hijacking]

Same site cookie [recipe](https://web.dev/first-party-cookie-recipes),
\`Set-Cookie: session_id=278283910977381992837; HttpOnly; Secure; SameSite=Lax\`:

- Prevent XSS cookie theft,
  disable JavaScript access to cookie:
  \`Set-Cookie: session_id=278283910977381992837; HttpOnly\`.
- Prevent CSRF cookie theft,
  enable same-origin policy, only allow cookie on \`GET\` request (social media sharing):
  \`Set-Cookie: session_id=278283910977381992837; SameSite=Lax\`.
- Prevent man-in-the-middle attack,
  use HTTPS connection:
  \`Set-Cookie: session_id=278283910977381992837; Secure\`.

## Fixation [#fixation]

在 **HTTP Cookie** 中传输**复杂**的 session ID, 并在**成功连接**/**恶意篡改**后重置 session ID:

- Not passing session ID in \`queryString\`/\`requestBody\`:
  跳转至第三方链接时, 会在 \`Referer\` header 处泄露 session ID,
  passing them in **HTTP Cookie**.
  同样地, 不允许在 URL query 处放置任何其他敏感数据 (如 token).
- Generate complex session ID.
- 认证成功前不在会话变量中存储敏感信息.
- Reset session ID after set up session successfully.
- Reset session ID after it's been changed manually on client (\`Set-Cookie\`):
  - IP.
  - Device.
  - User agent.

\`\`\`ts
req.session.regenerate((err) => {
  process(err)
})

const generateSessionId = session => uid(24)
\`\`\`
`:null}var a=e=>[{content:`Hijacking`,id:`hijacking`},{content:"Same site cookie recipe,\n`Set-Cookie: session_id=278283910977381992837; HttpOnly; Secure; SameSite=Lax`:"},{content:`Prevent XSS cookie theft,
disable JavaScript access to cookie:
\`Set-Cookie: session_id=278283910977381992837; HttpOnly\`.`},{content:"Prevent CSRF cookie theft,\nenable same-origin policy, only allow cookie on `GET` request (social media sharing):\n`Set-Cookie: session_id=278283910977381992837; SameSite=Lax`."},{content:`Prevent man-in-the-middle attack,
use HTTPS connection:
\`Set-Cookie: session_id=278283910977381992837; Secure\`.`},{content:`Fixation`,id:`fixation`},{content:`在 **HTTP Cookie** 中传输**复杂**的 session ID, 并在**成功连接**/**恶意篡改**后重置 session ID:`},{content:"Not passing session ID in `queryString`/`requestBody`:\n跳转至第三方链接时, 会在 `Referer` header 处泄露 session ID,\npassing them in **HTTP Cookie**.\n同样地, 不允许在 URL query 处放置任何其他敏感数据 (如 token)."},{content:`Generate complex session ID.`},{content:`认证成功前不在会话变量中存储敏感信息.`},{content:`Reset session ID after set up session successfully.`},{content:"Reset session ID after it's been changed manually on client (`Set-Cookie`):"},{content:`IP.`},{content:`Device.`},{content:`User agent.`}],o=e=>[{depth:2,url:`#hijacking`,title:n.jsx(n.Fragment,{children:`Hijacking`})},{depth:2,url:`#fixation`,title:n.jsx(n.Fragment,{children:`Fixation`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`hijacking`,children:`Hijacking`}),`
`,n.jsxs(t.p,{children:[`Same site cookie `,n.jsx(t.a,{href:`https://web.dev/first-party-cookie-recipes`,children:`recipe`}),`,
`,n.jsx(t.code,{children:`Set-Cookie: session_id=278283910977381992837; HttpOnly; Secure; SameSite=Lax`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Prevent XSS cookie theft,
disable JavaScript access to cookie:
`,n.jsx(t.code,{children:`Set-Cookie: session_id=278283910977381992837; HttpOnly`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Prevent CSRF cookie theft,
enable same-origin policy, only allow cookie on `,n.jsx(t.code,{children:`GET`}),` request (social media sharing):
`,n.jsx(t.code,{children:`Set-Cookie: session_id=278283910977381992837; SameSite=Lax`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Prevent man-in-the-middle attack,
use HTTPS connection:
`,n.jsx(t.code,{children:`Set-Cookie: session_id=278283910977381992837; Secure`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`fixation`,children:`Fixation`}),`
`,n.jsxs(t.p,{children:[`在 `,n.jsx(t.strong,{children:`HTTP Cookie`}),` 中传输`,n.jsx(t.strong,{children:`复杂`}),`的 session ID, 并在`,n.jsx(t.strong,{children:`成功连接`}),`/`,n.jsx(t.strong,{children:`恶意篡改`}),`后重置 session ID:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Not passing session ID in `,n.jsx(t.code,{children:`queryString`}),`/`,n.jsx(t.code,{children:`requestBody`}),`:
跳转至第三方链接时, 会在 `,n.jsx(t.code,{children:`Referer`}),` header 处泄露 session ID,
passing them in `,n.jsx(t.strong,{children:`HTTP Cookie`}),`.
同样地, 不允许在 URL query 处放置任何其他敏感数据 (如 token).`]}),`
`,n.jsx(t.li,{children:`Generate complex session ID.`}),`
`,n.jsx(t.li,{children:`认证成功前不在会话变量中存储敏感信息.`}),`
`,n.jsx(t.li,{children:`Reset session ID after set up session successfully.`}),`
`,n.jsxs(t.li,{children:[`Reset session ID after it's been changed manually on client (`,n.jsx(t.code,{children:`Set-Cookie`}),`):`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`IP.`}),`
`,n.jsx(t.li,{children:`Device.`}),`
`,n.jsx(t.li,{children:`User agent.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">req</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">session</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">regenerate</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">err</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  process</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">err</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">generateSessionId </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">session </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uid</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">24</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};