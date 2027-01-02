import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/browser-cache-DuqdrZRr.webp`,i=`/notes/assets/http-cache-BJgcph4O.webp`,a=`/notes/assets/cache-control-rfmmhpRQ.webp`,o={title:`Cache`,tags:[`Web`,`Performance`,`Cache`]};function s(e){return t()?n.jsxs(n.Fragment,{children:[`[Browser caches](https://github.com/ljianshu/Blog/issues/23)
从缓存位置上来说分为四种, 并且各自有优先级,
当依次查找缓存且都没有命中的时候, 才会去请求网络:

- Service Worker: PWA.
- (In-) Memory Cache: reload Tab page.
- (On-) Disk Cache: big files.
- Push Cache: HTTP/2.

[![Browser Cache](<`,r.src??r,`>)](https://web.dev/service-worker-caching-and-http-caching)

\`\`\`ts
globalThis.addEventListener('install', (event) => {
  async function buildCache() {
    const cache = await caches.open(cacheName)
    return cache.addAll(['/main.css', '/main.mjs', '/offline.html'])
  }
  event.waitUntil(buildCache())
})

globalThis.addEventListener('fetch', (event) => {
  async function cachedFetch(event) {
    const cache = await caches.open(cacheName)
    let response = await cache.match(event.request)

    if (response) {
      return response
    }

    response = await fetch(event.request)
    cache.put(event.request, response.clone())
    return response
  }
  event.respondWith(cachedFetch(event))
})
\`\`\`

## HTTP [#http]

浏览器缓存, 也称 [HTTP 缓存](https://web.dev/http-cache),
分为强缓存和协商缓存.
优先级较高的是强缓存,
在命中强缓存失败的情况下或者
\`Cache-Control: no-cache\` (\`no-cache\` allows caches but requires revalidate) 时,
才会走协商缓存.

[![HTTP Cache](<`,i.src??i,">)](https://developer.mozilla.org/docs/Web/HTTP/Caching)\n\n### Local [#local]\n\n强缓存是利用 HTTP 头中的 `Expires` 和 `Cache-Control` 两个字段来控制的.\n强缓存中, 当请求再次发出时, 浏览器会根据其中的 `Expires` 和 `Cache-Control` 判断目标资源是否 `命中` 强缓存,\n若命中则直接从缓存中获取资源, 不会再与服务端发生通信.\n`Cache-Control` 相对于 `Expires` 更加准确, 它的优先级也更高,\n当 `Cache-Control` 与 `Expires` 同时出现时, 以 `Cache-Control` 为准.\n\n```bash\nExpires: Wed, 12 Sep 2019 06:12:18 GMT\nCache-Control: max-age=31536000\n```\n\n`Cache-Control` directives:\n\n- `public`: 允许代理服务器缓存资源.\n- `private`: 不允许代理服务器缓存资源, 只有浏览器可以缓存.\n- `immutable`: 就算过期了也不用协商, 资源就是不变的.\n- `max-age=<time>`: 资源过期时间 (浏览器计算), 比 `Expires` 精准 (服务器计算).\n- `s-maxage=<time>`: 代理服务器的资源过期时间.\n- `max-stale=<time>`: 允许使用过期资源, 指定允许时间.\n- `stale-while-revalidate=<time>`:\n  在验证 (协商) 期间, 返回过期的资源.\n  If the cached page has expired,\n  then it will send a stale version while it revalidate the page in the background.\n  The page load is never blocked for the user,\n  though it won't be perfectly fresh for everyone.\n- `stale-if-error=<time>`: 验证 (协商) 出错的话, 返回过期的资源.\n- `must-revalidate`: 强缓存过期后, 强制等待协商缓存, 不允许使用过期资源.\n- `no-store`: 禁止强缓存和协商缓存.\n- `no-cache`: 禁止强缓存, 允许协商缓存.\n\n![Cache Control](<",a.src??a,`> "Cache Control")

Cache the response of the API request, serve the cached version to any visitor,
but automatically [revalidate the cached object in the background](https://developers.netlify.com/guides/how-to-make-edge-rendering-fast):

\`\`\`ts
export default async () => {
  const resp = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json')
  const ids = await resp.json()

  const stories = await Promise.all(
    ids.slice(0, 100).map(async (id) => {
      const story = await fetch(\`https://hacker-news.firebaseio.com/v0/item/\${id}.json\`)
      return story.json()
    }),
  )

  return new Response(JSON.stringify(stories), {
    headers: {
      'content-type': 'application/json',
      'netlify-cdn-cache-control': 'public, max-age=0, stale-while-revalidate=86400',
    },
  })
}
\`\`\`

Page is stale after 5 minutes,
but tells the CDN to return the stale response
and [regenerate it in the background unless it’s over a week old](https://developers.netlify.com/guides/how-to-do-advanced-caching-and-isr-with-astro).
A popular page will always be fresh, but a rarely-visited one will not keep re-rendering:

\`\`\`ts
// Tell the browser to always check the freshness of the cache
Astro.response.headers.set('Cache-Control', 'public, max-age=0, must-revalidate')

// Tell the CDN to treat it as fresh for 5 minutes,
// then return a stale version while it revalidate.
Astro.response.headers.set('Netlify-CDN-Cache-Control', 'public, s-maxage=604800, stale-while-revalidate=604800')
\`\`\`

### Server [#server]

协商缓存机制下,
浏览器需要向服务器去询问缓存的相关信息,
进而判断是重新发起请求/下载完整的响应,
还是从本地获取缓存的资源.
如果服务端提示缓存资源未改动 (\`Not Modified\`),
资源会被重定向到浏览器缓存,
这种情况下网络请求对应的状态码是 \`304\`.

\`Last-Modified\` 是一个时间戳,
如果启用了协商缓存,
它会在首次请求时随着 response headers 返回:

\`\`\`bash
Last-Modified: Fri, 27 Oct 2017 06:35:57 GMT
\`\`\`

随后每次请求时, 会带上一个叫 \`If-Modified-Since\` 的时间戳字段,
它的值正是上一次 response 返回给它的 \`Last-Modified\` 值:

\`\`\`bash
If-Modified-Since: Fri, 27 Oct 2017 06:35:57 GMT
\`\`\`

服务器可能无法正确感知文件的变化 (未实际改动或改动过快),
为了解决这样的问题, \`Etag\` 作为 \`Last-Modified\` 的补充出现了.
\`Etag\` 是由服务器为每个资源生成的唯一的标识字符串,
这个标识字符串可以是基于文件内容编码的,
因此 \`Etag\` 能够精准地感知文件的变化.

\`\`\`bash
GET /i/example.gif HTTP 1.1
Host: image.example.com

------

HTTP 1.1 200 OK
Last-Modified: Tue, 12 Dec 2022 03:03:03 GMT
ETag: "10c24bc-4ab-457e1c1f"
Content-Length: 1195
\`\`\`

\`\`\`bash
GET /i/example.gif HTTP 1.1
Host: image.example.com
If-Modified-Since: Tue, 12 Dec 2022 03:03:03 GMT
If-None-Match: "10c24bc-4ab-457e1c1f"

------

HTTP 1.1 304 Not Modified
\`\`\`

## Code [#code]

- Cold run: \`download -> compile -> store into on-disk cache\`
- Warm run: \`fetch from browser cache -> compile -> store metadata\`
- Hot run: \`fetch scripts and metadata from browser cache -> skip compile\`
- Positive case: IIFE function heuristics
- Passive case: too small (\`< 1KB\`) and inline scripts

## BFCache [#bfcache]

[What](https://calendar.perfplanet.com/2025/chasing-bfcache-navigations) prevents [BFCache](https://www.sabatino.dev/bfcache-explained/):

- \`Cache-Control: no-store\`.
- \`unload\` event on page and iframes: reaplce it with \`pagehide\` event.
- Unclosed modern APIs: \`IndexedDB\`, \`WebSocket\`, \`WebRTC\`, etc.
- SPA soft navigation.
`]}):null}var c=e=>[{content:`Browser caches
从缓存位置上来说分为四种, 并且各自有优先级,
当依次查找缓存且都没有命中的时候, 才会去请求网络:`},{content:`Service Worker: PWA.`},{content:`(In-) Memory Cache: reload Tab page.`},{content:`(On-) Disk Cache: big files.`},{content:`Push Cache: HTTP/2.`},{content:`HTTP`,id:`http`},{content:`浏览器缓存, 也称 HTTP 缓存,
分为强缓存和协商缓存.
优先级较高的是强缓存,
在命中强缓存失败的情况下或者
\`Cache-Control: no-cache\` (\`no-cache\` allows caches but requires revalidate) 时,
才会走协商缓存.`},{content:`Local`,id:`local`},{content:"强缓存是利用 HTTP 头中的 `Expires` 和 `Cache-Control` 两个字段来控制的.\n强缓存中, 当请求再次发出时, 浏览器会根据其中的 `Expires` 和 `Cache-Control` 判断目标资源是否 `命中` 强缓存,\n若命中则直接从缓存中获取资源, 不会再与服务端发生通信.\n`Cache-Control` 相对于 `Expires` 更加准确, 它的优先级也更高,\n当 `Cache-Control` 与 `Expires` 同时出现时, 以 `Cache-Control` 为准."},{content:"`Cache-Control` directives:"},{content:"`public`: 允许代理服务器缓存资源."},{content:"`private`: 不允许代理服务器缓存资源, 只有浏览器可以缓存."},{content:"`immutable`: 就算过期了也不用协商, 资源就是不变的."},{content:"`max-age=<time>`: 资源过期时间 (浏览器计算), 比 `Expires` 精准 (服务器计算)."},{content:"`s-maxage=<time>`: 代理服务器的资源过期时间."},{content:"`max-stale=<time>`: 允许使用过期资源, 指定允许时间."},{content:`\`stale-while-revalidate=<time>\`:
在验证 (协商) 期间, 返回过期的资源.
If the cached page has expired,
then it will send a stale version while it revalidate the page in the background.
The page load is never blocked for the user,
though it won't be perfectly fresh for everyone.`},{content:"`stale-if-error=<time>`: 验证 (协商) 出错的话, 返回过期的资源."},{content:"`must-revalidate`: 强缓存过期后, 强制等待协商缓存, 不允许使用过期资源."},{content:"`no-store`: 禁止强缓存和协商缓存."},{content:"`no-cache`: 禁止强缓存, 允许协商缓存."},{content:`Cache the response of the API request, serve the cached version to any visitor,
but automatically revalidate the cached object in the background:`},{content:`Page is stale after 5 minutes,
but tells the CDN to return the stale response
and regenerate it in the background unless it’s over a week old.
A popular page will always be fresh, but a rarely-visited one will not keep re-rendering:`},{content:`Server`,id:`server`},{content:`协商缓存机制下,
浏览器需要向服务器去询问缓存的相关信息,
进而判断是重新发起请求/下载完整的响应,
还是从本地获取缓存的资源.
如果服务端提示缓存资源未改动 (\`Not Modified\`),
资源会被重定向到浏览器缓存,
这种情况下网络请求对应的状态码是 \`304\`.`},{content:`\`Last-Modified\` 是一个时间戳,
如果启用了协商缓存,
它会在首次请求时随着 response headers 返回:`},{content:"随后每次请求时, 会带上一个叫 `If-Modified-Since` 的时间戳字段,\n它的值正是上一次 response 返回给它的 `Last-Modified` 值:"},{content:"服务器可能无法正确感知文件的变化 (未实际改动或改动过快),\n为了解决这样的问题, `Etag` 作为 `Last-Modified` 的补充出现了.\n`Etag` 是由服务器为每个资源生成的唯一的标识字符串,\n这个标识字符串可以是基于文件内容编码的,\n因此 `Etag` 能够精准地感知文件的变化."},{content:`Code`,id:`code`},{content:"Cold run: `download -> compile -> store into on-disk cache`"},{content:"Warm run: `fetch from browser cache -> compile -> store metadata`"},{content:"Hot run: `fetch scripts and metadata from browser cache -> skip compile`"},{content:`Positive case: IIFE function heuristics`},{content:"Passive case: too small (`< 1KB`) and inline scripts"},{content:`BFCache`,id:`bfcache`},{content:`What prevents BFCache:`},{content:"`Cache-Control: no-store`."},{content:"`unload` event on page and iframes: reaplce it with `pagehide` event."},{content:"Unclosed modern APIs: `IndexedDB`, `WebSocket`, `WebRTC`, etc."},{content:`SPA soft navigation.`}],l=e=>[{depth:2,url:`#http`,title:n.jsx(n.Fragment,{children:`HTTP`})},{depth:3,url:`#local`,title:n.jsx(n.Fragment,{children:`Local`})},{depth:3,url:`#server`,title:n.jsx(n.Fragment,{children:`Server`})},{depth:2,url:`#code`,title:n.jsx(n.Fragment,{children:`Code`})},{depth:2,url:`#bfcache`,title:n.jsx(n.Fragment,{children:`BFCache`})}];function u(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/ljianshu/Blog/issues/23`,children:`Browser caches`}),`
从缓存位置上来说分为四种, 并且各自有优先级,
当依次查找缓存且都没有命中的时候, 才会去请求网络:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Service Worker: PWA.`}),`
`,n.jsx(t.li,{children:`(In-) Memory Cache: reload Tab page.`}),`
`,n.jsx(t.li,{children:`(On-) Disk Cache: big files.`}),`
`,n.jsx(t.li,{children:`Push Cache: HTTP/2.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://web.dev/service-worker-caching-and-http-caching`,children:n.jsx(t.img,{alt:`Browser Cache`,src:r})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">globalThis</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">addEventListener</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;install&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  async </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">buildCache</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cache </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">caches</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">open</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cacheName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cache</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">addAll</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">([</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/main.css&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/main.mjs&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/offline.html&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  event</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">waitUntil</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">buildCache</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">())</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">globalThis</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">addEventListener</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;fetch&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  async </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cachedFetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cache </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">caches</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">open</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cacheName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cache</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">match</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">request</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    response </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">request</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    cache</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">put</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">request</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clone</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">())</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  event</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">respondWith</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cachedFetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`http`,children:`HTTP`}),`
`,n.jsxs(t.p,{children:[`浏览器缓存, 也称 `,n.jsx(t.a,{href:`https://web.dev/http-cache`,children:`HTTP 缓存`}),`,
分为强缓存和协商缓存.
优先级较高的是强缓存,
在命中强缓存失败的情况下或者
`,n.jsx(t.code,{children:`Cache-Control: no-cache`}),` (`,n.jsx(t.code,{children:`no-cache`}),` allows caches but requires revalidate) 时,
才会走协商缓存.`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/HTTP/Caching`,children:n.jsx(t.img,{alt:`HTTP Cache`,src:i})})}),`
`,n.jsx(t.h3,{id:`local`,children:`Local`}),`
`,n.jsxs(t.p,{children:[`强缓存是利用 HTTP 头中的 `,n.jsx(t.code,{children:`Expires`}),` 和 `,n.jsx(t.code,{children:`Cache-Control`}),` 两个字段来控制的.
强缓存中, 当请求再次发出时, 浏览器会根据其中的 `,n.jsx(t.code,{children:`Expires`}),` 和 `,n.jsx(t.code,{children:`Cache-Control`}),` 判断目标资源是否 `,n.jsx(t.code,{children:`命中`}),` 强缓存,
若命中则直接从缓存中获取资源, 不会再与服务端发生通信.
`,n.jsx(t.code,{children:`Cache-Control`}),` 相对于 `,n.jsx(t.code,{children:`Expires`}),` 更加准确, 它的优先级也更高,
当 `,n.jsx(t.code,{children:`Cache-Control`}),` 与 `,n.jsx(t.code,{children:`Expires`}),` 同时出现时, 以 `,n.jsx(t.code,{children:`Cache-Control`}),` 为准.`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Expires</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Wed</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">12 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Sep </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2019 06</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">12</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">18 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">GMT</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Cache-Control</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">max-age</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">31536000</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`Cache-Control`}),` directives:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`public`}),`: 允许代理服务器缓存资源.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`private`}),`: 不允许代理服务器缓存资源, 只有浏览器可以缓存.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`immutable`}),`: 就算过期了也不用协商, 资源就是不变的.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`max-age=<time>`}),`: 资源过期时间 (浏览器计算), 比 `,n.jsx(t.code,{children:`Expires`}),` 精准 (服务器计算).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`s-maxage=<time>`}),`: 代理服务器的资源过期时间.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`max-stale=<time>`}),`: 允许使用过期资源, 指定允许时间.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`stale-while-revalidate=<time>`}),`:
在验证 (协商) 期间, 返回过期的资源.
If the cached page has expired,
then it will send a stale version while it revalidate the page in the background.
The page load is never blocked for the user,
though it won't be perfectly fresh for everyone.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`stale-if-error=<time>`}),`: 验证 (协商) 出错的话, 返回过期的资源.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`must-revalidate`}),`: 强缓存过期后, 强制等待协商缓存, 不允许使用过期资源.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`no-store`}),`: 禁止强缓存和协商缓存.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`no-cache`}),`: 禁止强缓存, 允许协商缓存.`]}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Cache Control`,src:a,title:`Cache Control`})}),`
`,n.jsxs(t.p,{children:[`Cache the response of the API request, serve the cached version to any visitor,
but automatically `,n.jsx(t.a,{href:`https://developers.netlify.com/guides/how-to-make-edge-rendering-fast`,children:`revalidate the cached object in the background`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">default </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">async </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">resp </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;https://hacker-news.firebaseio.com/v0/topstories.json&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ids </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">resp</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">json</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stories </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Promise</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">all</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    ids</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">slice</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">map</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">async </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">id</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">story </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`https://hacker-news.firebaseio.com/v0/item/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">id</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">.json\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">story</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">json</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    })</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  )</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Response</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">JSON</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">stringify</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stories</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    headers</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">      &#x27;content-type&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;application/json&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">      &#x27;netlify-cdn-cache-control&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;public, max-age=0, stale-while-revalidate=86400&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Page is stale after 5 minutes,
but tells the CDN to return the stale response
and `,n.jsx(t.a,{href:`https://developers.netlify.com/guides/how-to-do-advanced-caching-and-isr-with-astro`,children:`regenerate it in the background unless it’s over a week old`}),`.
A popular page will always be fresh, but a rarely-visited one will not keep re-rendering:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Tell the browser to always check the freshness of the cache</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Astro</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">response</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">headers</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">set</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Cache-Control&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;public, max-age=0, must-revalidate&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Tell the CDN to treat it as fresh for 5 minutes,</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// then return a stale version while it revalidate.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Astro</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">response</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">headers</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">set</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Netlify-CDN-Cache-Control&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;public, s-maxage=604800, stale-while-revalidate=604800&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`server`,children:`Server`}),`
`,n.jsxs(t.p,{children:[`协商缓存机制下,
浏览器需要向服务器去询问缓存的相关信息,
进而判断是重新发起请求/下载完整的响应,
还是从本地获取缓存的资源.
如果服务端提示缓存资源未改动 (`,n.jsx(t.code,{children:`Not Modified`}),`),
资源会被重定向到浏览器缓存,
这种情况下网络请求对应的状态码是 `,n.jsx(t.code,{children:`304`}),`.`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`Last-Modified`}),` 是一个时间戳,
如果启用了协商缓存,
它会在首次请求时随着 response headers 返回:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Last-Modified</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Fri</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">27 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Oct </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2017 06</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">35</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">57 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">GMT</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`随后每次请求时, 会带上一个叫 `,n.jsx(t.code,{children:`If-Modified-Since`}),` 的时间戳字段,
它的值正是上一次 response 返回给它的 `,n.jsx(t.code,{children:`Last-Modified`}),` 值:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">If-Modified-Since</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Fri</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">27 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Oct </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2017 06</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">35</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">57 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">GMT</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`服务器可能无法正确感知文件的变化 (未实际改动或改动过快),
为了解决这样的问题, `,n.jsx(t.code,{children:`Etag`}),` 作为 `,n.jsx(t.code,{children:`Last-Modified`}),` 的补充出现了.
`,n.jsx(t.code,{children:`Etag`}),` 是由服务器为每个资源生成的唯一的标识字符串,
这个标识字符串可以是基于文件内容编码的,
因此 `,n.jsx(t.code,{children:`Etag`}),` 能够精准地感知文件的变化.`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">GET </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/i/example.gif HTTP </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.1</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Host</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">image.example.com</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">------</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">HTTP </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.1 200 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">OK</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Last-Modified</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Tue</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">12 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Dec </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2022 03</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">03</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">03 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">GMT</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ETag</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;10c24bc-4ab-457e1c1f&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Content-Length</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1195</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">GET </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/i/example.gif HTTP </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.1</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Host</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">image.example.com</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">If-Modified-Since</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Tue</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">12 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Dec </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2022 03</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">03</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">03 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">GMT</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">If-None-Match</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;10c24bc-4ab-457e1c1f&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">------</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">HTTP </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.1 304 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Not Modified</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`code`,children:`Code`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Cold run: `,n.jsx(t.code,{children:`download -> compile -> store into on-disk cache`})]}),`
`,n.jsxs(t.li,{children:[`Warm run: `,n.jsx(t.code,{children:`fetch from browser cache -> compile -> store metadata`})]}),`
`,n.jsxs(t.li,{children:[`Hot run: `,n.jsx(t.code,{children:`fetch scripts and metadata from browser cache -> skip compile`})]}),`
`,n.jsx(t.li,{children:`Positive case: IIFE function heuristics`}),`
`,n.jsxs(t.li,{children:[`Passive case: too small (`,n.jsx(t.code,{children:`< 1KB`}),`) and inline scripts`]}),`
`]}),`
`,n.jsx(t.h2,{id:`bfcache`,children:`BFCache`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://calendar.perfplanet.com/2025/chasing-bfcache-navigations`,children:`What`}),` prevents `,n.jsx(t.a,{href:`https://www.sabatino.dev/bfcache-explained/`,children:`BFCache`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Cache-Control: no-store`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`unload`}),` event on page and iframes: reaplce it with `,n.jsx(t.code,{children:`pagehide`}),` event.`]}),`
`,n.jsxs(t.li,{children:[`Unclosed modern APIs: `,n.jsx(t.code,{children:`IndexedDB`}),`, `,n.jsx(t.code,{children:`WebSocket`}),`, `,n.jsx(t.code,{children:`WebRTC`}),`, etc.`]}),`
`,n.jsx(t.li,{children:`SPA soft navigation.`}),`
`]})]})}function d(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(u,{...e})}):u(e)}var f=new Date(1798796683e3);export{s as _markdown,d as default,o as frontmatter,f as lastModified,c as structuredData,l as toc};