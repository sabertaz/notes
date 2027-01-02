import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Web`,tags:[`Web`,`DevOps`,`Security`,`HTTP`,`Headers`,`Policy`,`CSP`,`Crypto`,`Privacy`,`Fingerprint`]};function i(e){return t()?`## Security Headers [#security-headers]

Security headers [list](https://web.dev/security-headers):

- [X-Content-Type-Options](https://developer.mozilla.org/docs/Web/HTTP/Headers/X-Content-Type-Options).
- [X-Frame-Options](https://developer.mozilla.org/docs/Web/HTTP/Headers/X-Frame-Options):
  - \`DENY\`: 禁止被加载进任何 frame.
  - \`SAMEORIGIN\`: 仅允许被加载进同域内的 frame.
- [X-XSS-Protection](https://developer.mozilla.org/docs/Web/HTTP/Headers/X-XSS-Protection):
  - \`0\` :表示禁用这个策略.
  - \`1\`: 默认, 对危险脚本做一些标志或修改, 以阻止在浏览器上渲染执行.
  - \`1; mode=block\`: 强制不渲染.
- Setting \`Content-Security-Policy\` header.
- Ensure all connections to be HTTPS.
- Avoid Clicking-jacking using \`X-Frame-Options\`.
- Disable \`X-Powered-By\` header.
- Not put sensitive data in URL query and \`Referer\` header.

## Same Origin Policy [#same-origin-policy]

\`origin\` = \`protocol\` + \`domain\` + \`port\`:

| \`http://www.foo.com\`      | Same Origin |            |
| ------------------------- | ----------- | ---------- |
| \`https://www.foo.com\`     | No          | \`protocol\` |
| \`http://app.foo.com\`      | No          | \`domain\`   |
| \`http://foo.com\`          | No          | \`domain\`   |
| \`http://www.foo.com:8080\` | No          | \`port\`     |
| \`http://www.foo.com/a/\`   | Yes         |            |

\`\`\`json
{
  "Access-Control-Allow-Origin": "https://api.foo.com"
}
\`\`\`

- 由客户端 HTML 标签等发出的跨域 \`GET\` 请求默认合法, 构成开放的 Web 世界:
  通过 \`src\` 属性加载的资源, 浏览器限制了 JavaScript 的权限, 使其不能读写返回的内容.
- \`XMLHttpRequest\` 受同源策略限制: 默认只能访问同源对象的内容.
- Cookie 受同源策略限制.
- Web storage 受同源策略限制:
  - Local storage.
  - Session storage.

## Content Security Policy [#content-security-policy]

[\`CSP\`](https://github.com/foundeo/content-security-policy.com)
help prevent from \`XSS\`:

\`\`\`bash
{
  "header": {
    "Content-Security-Policy":
      allow 'self';
      script-src 'nonce-random123' 'strict-dynamic' 'unsafe-eval' script.example.com;
      media-src media.example.com;
      img-src img.example.com;
      object-src 'none';
      base-uri 'none'
  }
}
\`\`\`

Basic CSP [usage](https://www.writesoftwarewell.com/content-security-policy):

\`\`\`html
<meta
  http-equiv="Content-Security-Policy"
  content="script-src 'self' https://safe-external-site.com; style-src 'self'"
/>
\`\`\`

\`upgrade-insecure-requests\`
指示浏览器在发出网络请求之前升级不安全的 \`URL\`:

\`\`\`html
<meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests" />
\`\`\`

\`block-all-mixed-content\`
指示浏览器永不加载混合内容,
所有混合内容资源请求都会被阻止,
包括主动和被动混合内容:

\`\`\`html
<meta http-equiv="Content-Security-Policy" content="block-all-mixed-content" />
\`\`\`

\`nonce\`-only \`CSP\` block 3rd scripts and dynamic scripts generate by trusted users:

\`\`\`html
<script nonce="random123">
  alert('this is fine!')
<\/script>
<script nonce="random123" src="https://cdnjs.com/lib.js"><\/script>
<!-- XSS injected by attacker - blocked by CSP -->
<script>
  alert('xss')
<\/script>
\`\`\`

\`strict-dynamic\` \`CSP\` allow dynamic scripts generate by trusted users:

\`\`\`html
<!-- Content-Security-Policy: script-src 'nonce-random123' 'strict-dynamic' -->
<script nonce="random123">
  const s = document.createElement('script')
  s.src = '/path/to/script.js'
  s.async = true
  document.head.appendChild(s) // can execute correctly
<\/script>
\`\`\`

\`domain\`-specific \`CSP\` block untrusted domain scripts:

\`\`\`html
<!-- Given this CSP header -->
<!-- Content-Security-Policy: script-src https://example.com/ -->
<!-- The following third-party script will not be loaded or executed -->
<script src="https://not-example.com/js/library.js"><\/script>
\`\`\`

## Trusted Types [#trusted-types]

- TrustedURL.
- TrustedHTML.
- TrustedScript.
- TrustedScriptURL.

\`\`\`ts
// fallback policy
TrustedTypes.createPolicy(
  'default',
  {
    createHTML(s) {
      console.error('Please fix! Insecure string assignment detected:', s)
      return s
    },
  },
  true
)
\`\`\`

\`\`\`ts
// Content-Security-Policy-Report-Only: trusted-types myPolicy; report-uri /cspReport
const SanitizingPolicy = TrustedTypes.createPolicy(
  'myPolicy',
  {
    createHTML: (s: string) => myCustomSanitizer(s),
  },
  false
)

const trustedHTML = SanitizingPolicy.createHTML(foo)
element.innerHTML = trustedHTML
\`\`\`

## Crypto [#crypto]

Web crypto [API](https://developer.mozilla.org/docs/Web/API/SubtleCrypto):

- 公钥加密私钥解密: 只有私钥拥有者可以获取信息, e.g. HTTPS 会话密钥传输.
- 公钥解密私钥加密: 只有私钥拥有者可以发布签名, e.g. 数字签名.

## User Privacy [#user-privacy]

### Browser Privacy [#browser-privacy]

- Browser [leaks](https://browserleaks.com).
- [Exposed](https://github.com/neberej/exposedbydefault) by default.

### User Fingerprint [#user-fingerprint]

[User fingerprint](https://github.com/neberej/exposedbydefault) can generate by:

- Use Canvas or WebGL to generate user
  [fingerprint](https://yinzhicao.org/TrackingFree/crossbrowsertracking_NDSS17.pdf).
- Location information:
  - Country.
  - Region.
  - City.
  - Zip code.
  - Latitude.
  - Longitude.
  - Timezone.
- Connection information:
  - IP address.
  - Internet service provider.
  - Organization.
  - ASN.
  - Tor browser detection.
- Software information:
  - Browser.
  - Browser plugins detection.
  - Operation system.
  - User agent.
  - Preferred language.
  - Cookie enabled detection.
  - Java enabled detection.
  - DNT header enabled detection.
  - Automated browser detection.
  - Content filters detection: Adblock detection.
- Hardware information:
  - Screen resolution.
  - Color resolution.
  - Device type.
  - Device memory.
  - CPU cores.
  - Max touch points.
  - WebGL vendor.
  - WebGL renderer.
  - Battery level.
  - Battery status.

\`\`\`ts
function getCanvasFingerprint() {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  context.font = '18pt Arial'
  context.textBaseline = 'top'
  context.fillText('Hello, user.', 2, 2)
  return canvas.toDataURL('image/jpeg')
}

getCanvasFingerprint()
\`\`\`
`:null}var a=e=>[{content:`Security Headers`,id:`security-headers`},{content:`Security headers list:`},{content:`X-Content-Type-Options.`},{content:`X-Frame-Options:`},{content:"`DENY`: 禁止被加载进任何 frame."},{content:"`SAMEORIGIN`: 仅允许被加载进同域内的 frame."},{content:`X-XSS-Protection:`},{content:"`0` :表示禁用这个策略."},{content:"`1`: 默认, 对危险脚本做一些标志或修改, 以阻止在浏览器上渲染执行."},{content:"`1; mode=block`: 强制不渲染."},{content:"Setting `Content-Security-Policy` header."},{content:`Ensure all connections to be HTTPS.`},{content:"Avoid Clicking-jacking using `X-Frame-Options`."},{content:"Disable `X-Powered-By` header."},{content:"Not put sensitive data in URL query and `Referer` header."},{content:`Same Origin Policy`,id:`same-origin-policy`},{content:"`origin` = `protocol` + `domain` + `port`:"},{content:"| `http://www.foo.com`  | Same Origin |            |\n| --------------------- | ----------- | ---------- |\n| `https://www.foo.com` | No          | `protocol` |",table:`table-0`},{content:"| `http://www.foo.com` | Same Origin |          |\n| -------------------- | ----------- | -------- |\n| `http://app.foo.com` | No          | `domain` |",table:`table-0`},{content:"| `http://www.foo.com` | Same Origin |          |\n| -------------------- | ----------- | -------- |\n| `http://foo.com`     | No          | `domain` |",table:`table-0`},{content:"| `http://www.foo.com`      | Same Origin |        |\n| ------------------------- | ----------- | ------ |\n| `http://www.foo.com:8080` | No          | `port` |",table:`table-0`},{content:"| `http://www.foo.com`    | Same Origin |     |\n| ----------------------- | ----------- | --- |\n| `http://www.foo.com/a/` | Yes         |     |",table:`table-0`},{content:"由客户端 HTML 标签等发出的跨域 `GET` 请求默认合法, 构成开放的 Web 世界:\n通过 `src` 属性加载的资源, 浏览器限制了 JavaScript 的权限, 使其不能读写返回的内容."},{content:"`XMLHttpRequest` 受同源策略限制: 默认只能访问同源对象的内容."},{content:`Cookie 受同源策略限制.`},{content:`Web storage 受同源策略限制:`},{content:`Local storage.`},{content:`Session storage.`},{content:`Content Security Policy`,id:`content-security-policy`},{content:"`CSP`\nhelp prevent from `XSS`:"},{content:`Basic CSP usage:`},{content:"`upgrade-insecure-requests`\n指示浏览器在发出网络请求之前升级不安全的 `URL`:"},{content:`\`block-all-mixed-content\`
指示浏览器永不加载混合内容,
所有混合内容资源请求都会被阻止,
包括主动和被动混合内容:`},{content:"`nonce`-only `CSP` block 3rd scripts and dynamic scripts generate by trusted users:"},{content:"`strict-dynamic` `CSP` allow dynamic scripts generate by trusted users:"},{content:"`domain`-specific `CSP` block untrusted domain scripts:"},{content:`Trusted Types`,id:`trusted-types`},{content:`TrustedURL.`},{content:`TrustedHTML.`},{content:`TrustedScript.`},{content:`TrustedScriptURL.`},{content:`Crypto`,id:`crypto`},{content:`Web crypto API:`},{content:`公钥加密私钥解密: 只有私钥拥有者可以获取信息, e.g. HTTPS 会话密钥传输.`},{content:`公钥解密私钥加密: 只有私钥拥有者可以发布签名, e.g. 数字签名.`},{content:`User Privacy`,id:`user-privacy`},{content:`Browser Privacy`,id:`browser-privacy`},{content:`Browser leaks.`},{content:`Exposed by default.`},{content:`User Fingerprint`,id:`user-fingerprint`},{content:`User fingerprint can generate by:`},{content:`Use Canvas or WebGL to generate user
fingerprint.`},{content:`Location information:`},{content:`Country.`},{content:`Region.`},{content:`City.`},{content:`Zip code.`},{content:`Latitude.`},{content:`Longitude.`},{content:`Timezone.`},{content:`Connection information:`},{content:`IP address.`},{content:`Internet service provider.`},{content:`Organization.`},{content:`ASN.`},{content:`Tor browser detection.`},{content:`Software information:`},{content:`Browser.`},{content:`Browser plugins detection.`},{content:`Operation system.`},{content:`User agent.`},{content:`Preferred language.`},{content:`Cookie enabled detection.`},{content:`Java enabled detection.`},{content:`DNT header enabled detection.`},{content:`Automated browser detection.`},{content:`Content filters detection: Adblock detection.`},{content:`Hardware information:`},{content:`Screen resolution.`},{content:`Color resolution.`},{content:`Device type.`},{content:`Device memory.`},{content:`CPU cores.`},{content:`Max touch points.`},{content:`WebGL vendor.`},{content:`WebGL renderer.`},{content:`Battery level.`},{content:`Battery status.`}],o=e=>[{depth:2,url:`#security-headers`,title:n.jsx(n.Fragment,{children:`Security Headers`})},{depth:2,url:`#same-origin-policy`,title:n.jsx(n.Fragment,{children:`Same Origin Policy`})},{depth:2,url:`#content-security-policy`,title:n.jsx(n.Fragment,{children:`Content Security Policy`})},{depth:2,url:`#trusted-types`,title:n.jsx(n.Fragment,{children:`Trusted Types`})},{depth:2,url:`#crypto`,title:n.jsx(n.Fragment,{children:`Crypto`})},{depth:2,url:`#user-privacy`,title:n.jsx(n.Fragment,{children:`User Privacy`})},{depth:3,url:`#browser-privacy`,title:n.jsx(n.Fragment,{children:`Browser Privacy`})},{depth:3,url:`#user-fingerprint`,title:n.jsx(n.Fragment,{children:`User Fingerprint`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`security-headers`,children:`Security Headers`}),`
`,n.jsxs(t.p,{children:[`Security headers `,n.jsx(t.a,{href:`https://web.dev/security-headers`,children:`list`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/HTTP/Headers/X-Content-Type-Options`,children:`X-Content-Type-Options`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/HTTP/Headers/X-Frame-Options`,children:`X-Frame-Options`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`DENY`}),`: 禁止被加载进任何 frame.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`SAMEORIGIN`}),`: 仅允许被加载进同域内的 frame.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/HTTP/Headers/X-XSS-Protection`,children:`X-XSS-Protection`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`0`}),` `,`:表示禁用这个策略`,`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`1`}),`: 默认, 对危险脚本做一些标志或修改, 以阻止在浏览器上渲染执行.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`1; mode=block`}),`: 强制不渲染.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Setting `,n.jsx(t.code,{children:`Content-Security-Policy`}),` header.`]}),`
`,n.jsx(t.li,{children:`Ensure all connections to be HTTPS.`}),`
`,n.jsxs(t.li,{children:[`Avoid Clicking-jacking using `,n.jsx(t.code,{children:`X-Frame-Options`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Disable `,n.jsx(t.code,{children:`X-Powered-By`}),` header.`]}),`
`,n.jsxs(t.li,{children:[`Not put sensitive data in URL query and `,n.jsx(t.code,{children:`Referer`}),` header.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`same-origin-policy`,children:`Same Origin Policy`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`origin`}),` = `,n.jsx(t.code,{children:`protocol`}),` + `,n.jsx(t.code,{children:`domain`}),` + `,n.jsx(t.code,{children:`port`}),`:`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:n.jsx(t.code,{children:`http://www.foo.com`})}),n.jsx(t.th,{children:`Same Origin`}),n.jsx(t.th,{})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`https://www.foo.com`})}),n.jsx(t.td,{children:`No`}),n.jsx(t.td,{children:n.jsx(t.code,{children:`protocol`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`http://app.foo.com`})}),n.jsx(t.td,{children:`No`}),n.jsx(t.td,{children:n.jsx(t.code,{children:`domain`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`http://foo.com`})}),n.jsx(t.td,{children:`No`}),n.jsx(t.td,{children:n.jsx(t.code,{children:`domain`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`http://www.foo.com:8080`})}),n.jsx(t.td,{children:`No`}),n.jsx(t.td,{children:n.jsx(t.code,{children:`port`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`http://www.foo.com/a/`})}),n.jsx(t.td,{children:`Yes`}),n.jsx(t.td,{})]})]})]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;Access-Control-Allow-Origin&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;https://api.foo.com&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`由客户端 HTML 标签等发出的跨域 `,n.jsx(t.code,{children:`GET`}),` 请求默认合法, 构成开放的 Web 世界:
通过 `,n.jsx(t.code,{children:`src`}),` 属性加载的资源, 浏览器限制了 JavaScript 的权限, 使其不能读写返回的内容.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`XMLHttpRequest`}),` 受同源策略限制: 默认只能访问同源对象的内容.`]}),`
`,n.jsx(t.li,{children:`Cookie 受同源策略限制.`}),`
`,n.jsxs(t.li,{children:[`Web storage 受同源策略限制:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Local storage.`}),`
`,n.jsx(t.li,{children:`Session storage.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`content-security-policy`,children:`Content Security Policy`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/foundeo/content-security-policy.com`,children:n.jsx(t.code,{children:`CSP`})}),`
help prevent from `,n.jsx(t.code,{children:`XSS`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &quot;header&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &quot;Content-Security-Policy&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      allow </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;self&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      script-src </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;nonce-random123&#x27; &#x27;strict-dynamic&#x27; &#x27;unsafe-eval&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">script.example.com</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      media-src </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">media.example.com</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      img-src </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">img.example.com</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      object-src </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;none&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      base-uri </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;none&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Basic CSP `,n.jsx(t.a,{href:`https://www.writesoftwarewell.com/content-security-policy`,children:`usage`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">meta</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  http-equiv</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Content-Security-Policy&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;script-src &#x27;self&#x27; https://safe-external-site.com; style-src &#x27;self&#x27;&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`upgrade-insecure-requests`}),`
指示浏览器在发出网络请求之前升级不安全的 `,n.jsx(t.code,{children:`URL`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">meta </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">http-equiv</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Content-Security-Policy&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;upgrade-insecure-requests&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`block-all-mixed-content`}),`
指示浏览器永不加载混合内容,
所有混合内容资源请求都会被阻止,
包括主动和被动混合内容:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">meta </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">http-equiv</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Content-Security-Policy&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;block-all-mixed-content&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`nonce`}),`-only `,n.jsx(t.code,{children:`CSP`}),` block 3rd scripts and dynamic scripts generate by trusted users:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nonce</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;random123&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  alert</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;this is fine!&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nonce</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;random123&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;https://cdnjs.com/lib.js&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- XSS injected by attacker - blocked by CSP --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  alert</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;xss&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`strict-dynamic`}),` `,n.jsx(t.code,{children:`CSP`}),` allow dynamic scripts generate by trusted users:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- Content-Security-Policy: script-src &#x27;nonce-random123&#x27; &#x27;strict-dynamic&#x27; --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nonce</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;random123&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createElement</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;script&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">src </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/path/to/script.js&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">async </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">head</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">appendChild</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// can execute correctly</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`domain`}),`-specific `,n.jsx(t.code,{children:`CSP`}),` block untrusted domain scripts:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- Given this CSP header --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- Content-Security-Policy: script-src https://example.com/ --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- The following third-party script will not be loaded or executed --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;https://not-example.com/js/library.js&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`trusted-types`,children:`Trusted Types`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`TrustedURL.`}),`
`,n.jsx(t.li,{children:`TrustedHTML.`}),`
`,n.jsx(t.li,{children:`TrustedScript.`}),`
`,n.jsx(t.li,{children:`TrustedScriptURL.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// fallback policy</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">TrustedTypes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createPolicy</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;default&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    createHTML</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">error</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Please fix! Insecure string assignment detected:&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  true</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Content-Security-Policy-Report-Only: trusted-types myPolicy; report-uri /cspReport</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SanitizingPolicy </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">TrustedTypes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createPolicy</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;myPolicy&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    createHTML</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">string</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">myCustomSanitizer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  false</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">trustedHTML </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SanitizingPolicy</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createHTML</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">foo</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">element</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">innerHTML </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">trustedHTML</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`crypto`,children:`Crypto`}),`
`,n.jsxs(t.p,{children:[`Web crypto `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/API/SubtleCrypto`,children:`API`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`公钥加密私钥解密: 只有私钥拥有者可以获取信息, e.g. HTTPS 会话密钥传输.`}),`
`,n.jsx(t.li,{children:`公钥解密私钥加密: 只有私钥拥有者可以发布签名, e.g. 数字签名.`}),`
`]}),`
`,n.jsx(t.h2,{id:`user-privacy`,children:`User Privacy`}),`
`,n.jsx(t.h3,{id:`browser-privacy`,children:`Browser Privacy`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Browser `,n.jsx(t.a,{href:`https://browserleaks.com`,children:`leaks`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/neberej/exposedbydefault`,children:`Exposed`}),` by default.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`user-fingerprint`,children:`User Fingerprint`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/neberej/exposedbydefault`,children:`User fingerprint`}),` can generate by:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Use Canvas or WebGL to generate user
`,n.jsx(t.a,{href:`https://yinzhicao.org/TrackingFree/crossbrowsertracking_NDSS17.pdf`,children:`fingerprint`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Location information:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Country.`}),`
`,n.jsx(t.li,{children:`Region.`}),`
`,n.jsx(t.li,{children:`City.`}),`
`,n.jsx(t.li,{children:`Zip code.`}),`
`,n.jsx(t.li,{children:`Latitude.`}),`
`,n.jsx(t.li,{children:`Longitude.`}),`
`,n.jsx(t.li,{children:`Timezone.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Connection information:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`IP address.`}),`
`,n.jsx(t.li,{children:`Internet service provider.`}),`
`,n.jsx(t.li,{children:`Organization.`}),`
`,n.jsx(t.li,{children:`ASN.`}),`
`,n.jsx(t.li,{children:`Tor browser detection.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Software information:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Browser.`}),`
`,n.jsx(t.li,{children:`Browser plugins detection.`}),`
`,n.jsx(t.li,{children:`Operation system.`}),`
`,n.jsx(t.li,{children:`User agent.`}),`
`,n.jsx(t.li,{children:`Preferred language.`}),`
`,n.jsx(t.li,{children:`Cookie enabled detection.`}),`
`,n.jsx(t.li,{children:`Java enabled detection.`}),`
`,n.jsx(t.li,{children:`DNT header enabled detection.`}),`
`,n.jsx(t.li,{children:`Automated browser detection.`}),`
`,n.jsx(t.li,{children:`Content filters detection: Adblock detection.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Hardware information:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Screen resolution.`}),`
`,n.jsx(t.li,{children:`Color resolution.`}),`
`,n.jsx(t.li,{children:`Device type.`}),`
`,n.jsx(t.li,{children:`Device memory.`}),`
`,n.jsx(t.li,{children:`CPU cores.`}),`
`,n.jsx(t.li,{children:`Max touch points.`}),`
`,n.jsx(t.li,{children:`WebGL vendor.`}),`
`,n.jsx(t.li,{children:`WebGL renderer.`}),`
`,n.jsx(t.li,{children:`Battery level.`}),`
`,n.jsx(t.li,{children:`Battery status.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getCanvasFingerprint</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">canvas </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createElement</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;canvas&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">context </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">canvas</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getContext</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;2d&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  context</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">font </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;18pt Arial&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  context</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">textBaseline </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;top&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  context</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fillText</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Hello, user.&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">canvas</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">toDataURL</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;image/jpeg&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getCanvasFingerprint</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};