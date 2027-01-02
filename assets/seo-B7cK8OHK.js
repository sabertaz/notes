import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`SEO`,tags:[`Web`,`DevOps`,`SEO`,`JamStack`]};function i(e){return t()?`## Metadata [#metadata]

\`\`\`tsx
import { Helmet } from 'react-helmet'

export default function App() {
  const seo = {
    title: 'About',
    description:
      'This is an awesome site that you definitely should check out.',
    url: 'https://www.mydomain.com/about',
    image: 'https://mydomain.com/images/home/logo.png',
  }

  return (
    <Helmet
      title={\`\${seo.title} | Code Mochi\`}
      meta={[
        {
          name: 'description',
          property: 'og:description',
          content: seo.description,
        },
        { property: 'og:title', content: \`\${seo.title} | Code Mochi\` },
        { property: 'og:url', content: seo.url },
        { property: 'og:image', content: seo.image },
        { property: 'og:image:type', content: 'image/jpeg' },
        { property: 'twitter:image:src', content: seo.image },
        { property: 'twitter:title', content: \`\${seo.title} | Code Mochi\` },
        { property: 'twitter:description', content: seo.description },
      ]}
    />
  )
}
\`\`\`

## \`AEO\` [#aeo]

[Agent engine optimization](https://addyosmani.com/blog/agentic-engine-optimization):

Discovery

- [ ] \`llms.txt\` exists at root with structured index of all documentation
- [ ] \`robots.txt\` does not inadvertently block known AI agent user-agents
- [ ] \`agent-permissions.json\` defines access rules for automated clients
- [ ] \`AGENTS.md\` exists in code repositories linking to relevant docs

Content structure

- [ ] Documentation pages available as clean Markdown (not just rendered HTML)
- [ ] Each page leads with a clear outcome statement in the first 200 words
- [ ] Headings are consistent and hierarchically correct
- [ ] Code examples immediately follow their prose description
- [ ] Parameter references use tables, not nested prose

Token economics

- [ ] Token counts are tracked per documentation page
- [ ] No single page exceeds 30,000 tokens without chunking strategy
- [ ] Token counts exposed in \`llms.txt\` for key pages
- [ ] Token counts available as page metadata (meta tag or HTTP header)

Capability signaling

- [ ] \`Skill.md\` files describe what each service/API does, not just how to call it
- [ ] Each skill includes: capabilities, required inputs, constraints, key doc links
- [ ] MCP server available for direct agent integration (if applicable)

Analytics

- [ ] AI referral sources segmented in web analytics
- [ ] Server logs monitored for known AI agent HTTP fingerprints
- [ ] Baseline established for AI vs. human traffic ratio

UX bridge

- [ ] \`Copy for AI\` button available on documentation pages
- [ ] Markdown source accessible via URL convention (e.g. \`appending.md\`)

## Best Practices [#best-practices]

- [Server side rendering](https://css-tricks.com/server-side-react-rendering)
  (e.g. Next.js).
- [Pre-Rendering](https://github.com/chrisvfritz/prerender-spa-plugin)
- Mobile performance optimization
  (e.g. minify resources, code splitting, CDN, lazy loading, minimize reflows).
- SEO-friendly [routing](https://reacttraining.com/react-router) and URL management.
- [Google webmaster tools](https://www.google.com/webmasters)
- \`<title>\` and \`<meta>\` in \`<head>\` (with tool like \`react-helmet\`).
- Includes a \`robots.txt\` file.

## References [#references]

- Build your own [RSC framework](https://www.cmrg.me/blog/rsc-part-2-the-code).
- Build your own [Next.js](https://hire.jonasgalvez.com.br/2022/may/18/building-a-mini-next-js).
- Build your own [web framework](https://vercel.com/blog/build-your-own-web-framework).
- Modern websites building [patterns](https://dev.to/this-is-learning/patterns-for-building-javascript-websites-in-2022-5a93).
- Modern rendering [patterns](https://www.patterns.dev/posts/#rendering-patterns).
- Basic SEO [guide](https://developers.google.com/search/docs/guides/javascript-seo-basics).
- SPA SEO [guide](https://snipcart.com/spa-seo).
- Google SEO [guide](https://web.dev/google-search-tools).
`:null}var a=e=>[{content:`Metadata`,id:`metadata`},{content:"`AEO`",id:`aeo`},{content:`Agent engine optimization:`},{content:`Discovery`},{content:"[ ] `llms.txt` exists at root with structured index of all documentation"},{content:"[ ] `robots.txt` does not inadvertently block known AI agent user-agents"},{content:"[ ] `agent-permissions.json` defines access rules for automated clients"},{content:"[ ] `AGENTS.md` exists in code repositories linking to relevant docs"},{content:`Content structure`},{content:`Documentation pages available as clean Markdown (not just rendered HTML)`},{content:`Each page leads with a clear outcome statement in the first 200 words`},{content:`Headings are consistent and hierarchically correct`},{content:`Code examples immediately follow their prose description`},{content:`Parameter references use tables, not nested prose`},{content:`Token economics`},{content:`Token counts are tracked per documentation page`},{content:`No single page exceeds 30,000 tokens without chunking strategy`},{content:"Token counts exposed in `llms.txt` for key pages"},{content:`Token counts available as page metadata (meta tag or HTTP header)`},{content:`Capability signaling`},{content:"[ ] `Skill.md` files describe what each service/API does, not just how to call it"},{content:`Each skill includes: capabilities, required inputs, constraints, key doc links`},{content:`MCP server available for direct agent integration (if applicable)`},{content:`Analytics`},{content:`AI referral sources segmented in web analytics`},{content:`Server logs monitored for known AI agent HTTP fingerprints`},{content:`Baseline established for AI vs. human traffic ratio`},{content:`UX bridge`},{content:"[ ] `Copy for AI` button available on documentation pages"},{content:"Markdown source accessible via URL convention (e.g. `appending.md`)"},{content:`Best Practices`,id:`best-practices`},{content:`Server side rendering
(e.g. Next.js).`},{content:`Pre-Rendering`},{content:`Mobile performance optimization
(e.g. minify resources, code splitting, CDN, lazy loading, minimize reflows).`},{content:`SEO-friendly routing and URL management.`},{content:`Google webmaster tools`},{content:"`<title>` and `<meta>` in `<head>` (with tool like `react-helmet`)."},{content:"Includes a `robots.txt` file."},{content:`References`,id:`references`},{content:`Build your own RSC framework.`},{content:`Build your own Next.js.`},{content:`Build your own web framework.`},{content:`Modern websites building patterns.`},{content:`Modern rendering patterns.`},{content:`Basic SEO guide.`},{content:`SPA SEO guide.`},{content:`Google SEO guide.`}],o=e=>[{depth:2,url:`#metadata`,title:n.jsx(n.Fragment,{children:`Metadata`})},{depth:2,url:`#aeo`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`AEO`})})},{depth:2,url:`#best-practices`,title:n.jsx(n.Fragment,{children:`Best Practices`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,input:`input`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`metadata`,children:`Metadata`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Helmet </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;react-helmet&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">default </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">App</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">seo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    title</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;About&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    description</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">      &#x27;This is an awesome site that you definitely should check out.&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    url</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;https://www.mydomain.com/about&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    image</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;https://mydomain.com/images/home/logo.png&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Helmet</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      title</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">seo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">title</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"> | Code Mochi\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      meta</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{[</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;description&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          property</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;og:description&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">seo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">description</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        { </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">property</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;og:title&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">seo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">title</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"> | Code Mochi\` </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        { </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">property</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;og:url&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">seo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">url </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        { </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">property</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;og:image&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">seo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">image </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        { </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">property</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;og:image:type&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;image/jpeg&#x27; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        { </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">property</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;twitter:image:src&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">seo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">image </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        { </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">property</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;twitter:title&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">seo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">title</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"> | Code Mochi\` </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        { </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">property</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;twitter:description&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">seo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">description </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      ]}</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    /&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  )</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`aeo`,children:n.jsx(t.code,{children:`AEO`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://addyosmani.com/blog/agentic-engine-optimization`,children:`Agent engine optimization`}),`:`]}),`
`,n.jsx(t.p,{children:`Discovery`}),`
`,n.jsxs(t.ul,{className:`contains-task-list`,children:[`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,n.jsx(t.code,{children:`llms.txt`}),` exists at root with structured index of all documentation`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,n.jsx(t.code,{children:`robots.txt`}),` does not inadvertently block known AI agent user-agents`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,n.jsx(t.code,{children:`agent-permissions.json`}),` defines access rules for automated clients`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,n.jsx(t.code,{children:`AGENTS.md`}),` exists in code repositories linking to relevant docs`]}),`
`]}),`
`,n.jsx(t.p,{children:`Content structure`}),`
`,n.jsxs(t.ul,{className:`contains-task-list`,children:[`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Documentation pages available as clean Markdown (not just rendered HTML)`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Each page leads with a clear outcome statement in the first 200 words`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Headings are consistent and hierarchically correct`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Code examples immediately follow their prose description`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Parameter references use tables, not nested prose`]}),`
`]}),`
`,n.jsx(t.p,{children:`Token economics`}),`
`,n.jsxs(t.ul,{className:`contains-task-list`,children:[`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Token counts are tracked per documentation page`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`No single page exceeds 30,000 tokens without chunking strategy`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Token counts exposed in `,n.jsx(t.code,{children:`llms.txt`}),` for key pages`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Token counts available as page metadata (meta tag or HTTP header)`]}),`
`]}),`
`,n.jsx(t.p,{children:`Capability signaling`}),`
`,n.jsxs(t.ul,{className:`contains-task-list`,children:[`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,n.jsx(t.code,{children:`Skill.md`}),` files describe what each service/API does, not just how to call it`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Each skill includes: capabilities, required inputs, constraints, key doc links`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`MCP server available for direct agent integration (if applicable)`]}),`
`]}),`
`,n.jsx(t.p,{children:`Analytics`}),`
`,n.jsxs(t.ul,{className:`contains-task-list`,children:[`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`AI referral sources segmented in web analytics`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Server logs monitored for known AI agent HTTP fingerprints`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Baseline established for AI vs. human traffic ratio`]}),`
`]}),`
`,n.jsx(t.p,{children:`UX bridge`}),`
`,n.jsxs(t.ul,{className:`contains-task-list`,children:[`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,n.jsx(t.code,{children:`Copy for AI`}),` button available on documentation pages`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`Markdown source accessible via URL convention (e.g. `,n.jsx(t.code,{children:`appending.md`}),`)`]}),`
`]}),`
`,n.jsx(t.h2,{id:`best-practices`,children:`Best Practices`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://css-tricks.com/server-side-react-rendering`,children:`Server side rendering`}),`
(e.g. Next.js).`]}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/chrisvfritz/prerender-spa-plugin`,children:`Pre-Rendering`})}),`
`,n.jsx(t.li,{children:`Mobile performance optimization
(e.g. minify resources, code splitting, CDN, lazy loading, minimize reflows).`}),`
`,n.jsxs(t.li,{children:[`SEO-friendly `,n.jsx(t.a,{href:`https://reacttraining.com/react-router`,children:`routing`}),` and URL management.`]}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.google.com/webmasters`,children:`Google webmaster tools`})}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<title>`}),` and `,n.jsx(t.code,{children:`<meta>`}),` in `,n.jsx(t.code,{children:`<head>`}),` (with tool like `,n.jsx(t.code,{children:`react-helmet`}),`).`]}),`
`,n.jsxs(t.li,{children:[`Includes a `,n.jsx(t.code,{children:`robots.txt`}),` file.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Build your own `,n.jsx(t.a,{href:`https://www.cmrg.me/blog/rsc-part-2-the-code`,children:`RSC framework`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Build your own `,n.jsx(t.a,{href:`https://hire.jonasgalvez.com.br/2022/may/18/building-a-mini-next-js`,children:`Next.js`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Build your own `,n.jsx(t.a,{href:`https://vercel.com/blog/build-your-own-web-framework`,children:`web framework`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Modern websites building `,n.jsx(t.a,{href:`https://dev.to/this-is-learning/patterns-for-building-javascript-websites-in-2022-5a93`,children:`patterns`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Modern rendering `,n.jsx(t.a,{href:`https://www.patterns.dev/posts/#rendering-patterns`,children:`patterns`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Basic SEO `,n.jsx(t.a,{href:`https://developers.google.com/search/docs/guides/javascript-seo-basics`,children:`guide`}),`.`]}),`
`,n.jsxs(t.li,{children:[`SPA SEO `,n.jsx(t.a,{href:`https://snipcart.com/spa-seo`,children:`guide`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Google SEO `,n.jsx(t.a,{href:`https://web.dev/google-search-tools`,children:`guide`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};