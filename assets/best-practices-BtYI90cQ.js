import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Best Practices`,tags:[`Web`,`Performance`,`Best Practice`]};function i(e){return t()?`- Code optimization:
  - Fast CSS styles: \`CSS Performance\`.
  - Fast JavaScript code (\`Effective JavaScript\`):
    - DOM performance.
    - React performance.
    - Concurrency: asynchronous/web worker.
    - Use monomorphic objects due to shape and inline caches.
    - Use monomorphic function in hot code paths.
- Resources optimization (HTML/CSS/JS/Images/Audio/Video/Fonts):
  - Remove useless files: Chrome devtool code coverage panel.
  - Code splitting: Webpack \`splitChunks\`.
  - Tree shaking.
  - Gzip/Brotli (\`Accept-Encoding\`/\`Content-Encoding\`).
  - CDN: faster resources.
- Loading performance:
  - PreFetch/PreLoad/PreRendering (SSR).
  - Lazy loading: HTML/CSS/JS/Images/Audio/Video/Fonts.
  - Resources priority hints.
  - Resources loading hints.
- Web caching:
  - Offline caching: PWA.
  - HTTP caching: 强缓存与协商缓存.
  - CDN: shared public caches.
- Network protocols performance:
  - Reducing HTTP requests.
    - 重用 TCP 连接.
    - 多路复用.
    - 减少传输冗余资源.
  - Caching and reducing DNS lookups:
    - Remove too much domains.
    - HTML5 DNS prefetch.
  - Avoid HTTP redirects.
  - CDN: minimize RTT.

## Library [#library]

Speed tools [list](https://web.dev/speed-tools):

- [WebPageTest](https://www.webpagetest.org)
- [PageSpeed Insights](https://pagespeed.web.dev)
- Chrome UX [report](https://developer.chrome.com/docs/crux).
- Chrome [DevTools](https://developer.chrome.com/docs/devtools)
- LightHouse CI [action](https://github.com/treosh/lighthouse-ci-action).
- Chrome audit [tab](https://github.com/GoogleChrome/lighthouse):
  - Performance [audit](https://web.dev/lighthouse-performance).
  - PWA [audit](https://web.dev/lighthouse-pwa).
  - Best practices [audit](https://web.dev/lighthouse-best-practices).
  - Accessibility [audit](https://web.dev/lighthouse-accessibility).
  - SEO [audit](https://web.dev/lighthouse-seo).
- Chrome inspector: \`chrome://inspect/#devices\` to start inspecting.

## References [#references]

- \`web.dev\` performance optimization [guide](https://web.dev/explore/fast).
- \`web.dev\` performance newbie [course](https://web.dev/learn/performance).
- Performance [budgets](https://www.speedcurve.com/blog/performance-budgets).
- Next.js SEO [course](https://nextjs.org/learn/seo).
- The [anatomy](https://calendar.perfplanet.com/2025/the-anatomy-of-a-web-performance-report) of a web performance report.
`:null}var a=e=>[{content:`Code optimization:`},{content:"Fast CSS styles: `CSS Performance`."},{content:"Fast JavaScript code (`Effective JavaScript`):"},{content:`DOM performance.`},{content:`React performance.`},{content:`Concurrency: asynchronous/web worker.`},{content:`Use monomorphic objects due to shape and inline caches.`},{content:`Use monomorphic function in hot code paths.`},{content:`Resources optimization (HTML/CSS/JS/Images/Audio/Video/Fonts):`},{content:`Remove useless files: Chrome devtool code coverage panel.`},{content:"Code splitting: Webpack `splitChunks`."},{content:`Tree shaking.`},{content:"Gzip/Brotli (`Accept-Encoding`/`Content-Encoding`)."},{content:`CDN: faster resources.`},{content:`Loading performance:`},{content:`PreFetch/PreLoad/PreRendering (SSR).`},{content:`Lazy loading: HTML/CSS/JS/Images/Audio/Video/Fonts.`},{content:`Resources priority hints.`},{content:`Resources loading hints.`},{content:`Web caching:`},{content:`Offline caching: PWA.`},{content:`HTTP caching: 强缓存与协商缓存.`},{content:`CDN: shared public caches.`},{content:`Network protocols performance:`},{content:`Reducing HTTP requests.`},{content:`重用 TCP 连接.`},{content:`多路复用.`},{content:`减少传输冗余资源.`},{content:`Caching and reducing DNS lookups:`},{content:`Remove too much domains.`},{content:`HTML5 DNS prefetch.`},{content:`Avoid HTTP redirects.`},{content:`CDN: minimize RTT.`},{content:`Library`,id:`library`},{content:`Speed tools list:`},{content:`WebPageTest`},{content:`PageSpeed Insights`},{content:`Chrome UX report.`},{content:`Chrome DevTools`},{content:`LightHouse CI action.`},{content:`Chrome audit tab:`},{content:`Performance audit.`},{content:`PWA audit.`},{content:`Best practices audit.`},{content:`Accessibility audit.`},{content:`SEO audit.`},{content:"Chrome inspector: `chrome://inspect/#devices` to start inspecting."},{content:`References`,id:`references`},{content:"`web.dev` performance optimization guide."},{content:"`web.dev` performance newbie course."},{content:`Performance budgets.`},{content:`Next.js SEO course.`},{content:`The anatomy of a web performance report.`}],o=e=>[{depth:2,url:`#library`,title:n.jsx(n.Fragment,{children:`Library`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Code optimization:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Fast CSS styles: `,n.jsx(t.code,{children:`CSS Performance`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Fast JavaScript code (`,n.jsx(t.code,{children:`Effective JavaScript`}),`):`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`DOM performance.`}),`
`,n.jsx(t.li,{children:`React performance.`}),`
`,n.jsx(t.li,{children:`Concurrency: asynchronous/web worker.`}),`
`,n.jsx(t.li,{children:`Use monomorphic objects due to shape and inline caches.`}),`
`,n.jsx(t.li,{children:`Use monomorphic function in hot code paths.`}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Resources optimization (HTML/CSS/JS/Images/Audio/Video/Fonts):`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Remove useless files: Chrome devtool code coverage panel.`}),`
`,n.jsxs(t.li,{children:[`Code splitting: Webpack `,n.jsx(t.code,{children:`splitChunks`}),`.`]}),`
`,n.jsx(t.li,{children:`Tree shaking.`}),`
`,n.jsxs(t.li,{children:[`Gzip/Brotli (`,n.jsx(t.code,{children:`Accept-Encoding`}),`/`,n.jsx(t.code,{children:`Content-Encoding`}),`).`]}),`
`,n.jsx(t.li,{children:`CDN: faster resources.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Loading performance:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`PreFetch/PreLoad/PreRendering (SSR).`}),`
`,n.jsx(t.li,{children:`Lazy loading: HTML/CSS/JS/Images/Audio/Video/Fonts.`}),`
`,n.jsx(t.li,{children:`Resources priority hints.`}),`
`,n.jsx(t.li,{children:`Resources loading hints.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Web caching:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Offline caching: PWA.`}),`
`,n.jsx(t.li,{children:`HTTP caching: 强缓存与协商缓存.`}),`
`,n.jsx(t.li,{children:`CDN: shared public caches.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Network protocols performance:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Reducing HTTP requests.`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`重用 TCP 连接.`}),`
`,n.jsx(t.li,{children:`多路复用.`}),`
`,n.jsx(t.li,{children:`减少传输冗余资源.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Caching and reducing DNS lookups:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Remove too much domains.`}),`
`,n.jsx(t.li,{children:`HTML5 DNS prefetch.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`Avoid HTTP redirects.`}),`
`,n.jsx(t.li,{children:`CDN: minimize RTT.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`library`,children:`Library`}),`
`,n.jsxs(t.p,{children:[`Speed tools `,n.jsx(t.a,{href:`https://web.dev/speed-tools`,children:`list`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.webpagetest.org`,children:`WebPageTest`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://pagespeed.web.dev`,children:`PageSpeed Insights`})}),`
`,n.jsxs(t.li,{children:[`Chrome UX `,n.jsx(t.a,{href:`https://developer.chrome.com/docs/crux`,children:`report`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Chrome `,n.jsx(t.a,{href:`https://developer.chrome.com/docs/devtools`,children:`DevTools`})]}),`
`,n.jsxs(t.li,{children:[`LightHouse CI `,n.jsx(t.a,{href:`https://github.com/treosh/lighthouse-ci-action`,children:`action`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Chrome audit `,n.jsx(t.a,{href:`https://github.com/GoogleChrome/lighthouse`,children:`tab`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Performance `,n.jsx(t.a,{href:`https://web.dev/lighthouse-performance`,children:`audit`}),`.`]}),`
`,n.jsxs(t.li,{children:[`PWA `,n.jsx(t.a,{href:`https://web.dev/lighthouse-pwa`,children:`audit`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Best practices `,n.jsx(t.a,{href:`https://web.dev/lighthouse-best-practices`,children:`audit`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Accessibility `,n.jsx(t.a,{href:`https://web.dev/lighthouse-accessibility`,children:`audit`}),`.`]}),`
`,n.jsxs(t.li,{children:[`SEO `,n.jsx(t.a,{href:`https://web.dev/lighthouse-seo`,children:`audit`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Chrome inspector: `,n.jsx(t.code,{children:`chrome://inspect/#devices`}),` to start inspecting.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`web.dev`}),` performance optimization `,n.jsx(t.a,{href:`https://web.dev/explore/fast`,children:`guide`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`web.dev`}),` performance newbie `,n.jsx(t.a,{href:`https://web.dev/learn/performance`,children:`course`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Performance `,n.jsx(t.a,{href:`https://www.speedcurve.com/blog/performance-budgets`,children:`budgets`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Next.js SEO `,n.jsx(t.a,{href:`https://nextjs.org/learn/seo`,children:`course`}),`.`]}),`
`,n.jsxs(t.li,{children:[`The `,n.jsx(t.a,{href:`https://calendar.perfplanet.com/2025/the-anatomy-of-a-web-performance-report`,children:`anatomy`}),` of a web performance report.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};