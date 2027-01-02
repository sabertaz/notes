import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`GraphQL`,tags:[`Web`,`GraphQL`]};function i(e){return t()?`## Better REST [#better-rest]

Comparing to RESTful API, GraphQL has several advantages:

- No over-fetching.
- No under-fetching: need multiple RESTful request.
- Flexible: clients can specify their exact data requirements.
- Strong \`Schema\` and \`Type System\`.

GraphQL [solves](https://mxstbr.com/thoughts/graphql):

- Mobile apps break periodically after API changes:
  GraphQL only returns the fields the client explicitly requests,
  so new capabilities can be added by adding new types or fields,
  which is never a breaking change for existing clients.
- Slow loading times because of request waterfalls and/or over-fetching:
  With GraphQL, a client sends one request for all the data it needs,
  and the server resolves all of it and sends it back in one response.
- Difficult maintenance and endpoint discovery
  due to hundreds of duplicated one-off endpoints:
  GraphQL centralizes the data access of each entity/resource.
- Security and performance are a game of whack-a-mole:
  GraphQL is the central data access layer for clients,
  so you can enforce security and performance SLAs
  at as fine-grained a level as you need.

## Client [#client]

- \`Ctrl + Enter\`: run query.
- \`Ctrl + Space\`: auto complete in \`()\` or \`{}\`.
- \`Ctrl + Shift + P\`: prettify.

## Query Syntax [#query-syntax]

\`\`\`sql
{
  site {
    id
    siteMetadata {
      author
    }
    host
    port
    pathPrefix
    buildTime
  }
}
\`\`\`

\`\`\`json
{
  "data": {
    "site": {
      "id": "Site",
      "siteMetadata": {
        "author": "sabertaz"
      },
      "host": "localhost",
      "port": "8000",
      "pathPrefix": "/blog",
      "buildTime": "2019-03-05T13:40:39.129Z"
    }
  }
}
\`\`\`

\`\`\`sql
query {
  allFile(filter: {sourceInstanceName: {eq: "posts"}}) {
    edges {
      node {
        relativePath
        prettySize
        root
        dir
        name
        ext
        internal {
          mediaType
        }
        publicURL
      }
    }
  }
}
\`\`\`

\`\`\`json
{
  "data": {
    "allFile": {
      "edges": [
        {
          "node": {
            "relativePath": "git.md",
            "prettySize": "28.1 kB",
            "root": "D:/",
            "dir": "D:/workspace/blog/gatsby/_posts",
            "name": "git",
            "ext": ".md",
            "internal": {
              "mediaType": "text/markdown"
            },
            "publicURL": "/static/git-f4bad03605183759bb31c2db3ba69e53.md"
          }
        },
        {
          "node": {
            "relativePath": "react.md",
            "prettySize": "5.87 kB",
            "root": "D:/",
            "dir": "D:/workspace/blog/gatsby/_posts",
            "name": "react",
            "ext": ".md",
            "internal": {
              "mediaType": "text/markdown"
            },
            "publicURL": "/static/react-a1d04d35063f3e13e6e7302aa40ef1ce.md"
          }
        }
      ]
    }
  }
}
\`\`\`
`:null}var a=e=>[{content:`Better REST`,id:`better-rest`},{content:`Comparing to RESTful API, GraphQL has several advantages:`},{content:`No over-fetching.`},{content:`No under-fetching: need multiple RESTful request.`},{content:`Flexible: clients can specify their exact data requirements.`},{content:"Strong `Schema` and `Type System`."},{content:`GraphQL solves:`},{content:`Mobile apps break periodically after API changes:
GraphQL only returns the fields the client explicitly requests,
so new capabilities can be added by adding new types or fields,
which is never a breaking change for existing clients.`},{content:`Slow loading times because of request waterfalls and/or over-fetching:
With GraphQL, a client sends one request for all the data it needs,
and the server resolves all of it and sends it back in one response.`},{content:`Difficult maintenance and endpoint discovery
due to hundreds of duplicated one-off endpoints:
GraphQL centralizes the data access of each entity/resource.`},{content:`Security and performance are a game of whack-a-mole:
GraphQL is the central data access layer for clients,
so you can enforce security and performance SLAs
at as fine-grained a level as you need.`},{content:`Client`,id:`client`},{content:"`Ctrl + Enter`: run query."},{content:"`Ctrl + Space`: auto complete in `()` or `{}`."},{content:"`Ctrl + Shift + P`: prettify."},{content:`Query Syntax`,id:`query-syntax`}],o=e=>[{depth:2,url:`#better-rest`,title:n.jsx(n.Fragment,{children:`Better REST`})},{depth:2,url:`#client`,title:n.jsx(n.Fragment,{children:`Client`})},{depth:2,url:`#query-syntax`,title:n.jsx(n.Fragment,{children:`Query Syntax`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`better-rest`,children:`Better REST`}),`
`,n.jsx(t.p,{children:`Comparing to RESTful API, GraphQL has several advantages:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`No over-fetching.`}),`
`,n.jsx(t.li,{children:`No under-fetching: need multiple RESTful request.`}),`
`,n.jsx(t.li,{children:`Flexible: clients can specify their exact data requirements.`}),`
`,n.jsxs(t.li,{children:[`Strong `,n.jsx(t.code,{children:`Schema`}),` and `,n.jsx(t.code,{children:`Type System`}),`.`]}),`
`]}),`
`,n.jsxs(t.p,{children:[`GraphQL `,n.jsx(t.a,{href:`https://mxstbr.com/thoughts/graphql`,children:`solves`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Mobile apps break periodically after API changes:
GraphQL only returns the fields the client explicitly requests,
so new capabilities can be added by adding new types or fields,
which is never a breaking change for existing clients.`}),`
`,n.jsx(t.li,{children:`Slow loading times because of request waterfalls and/or over-fetching:
With GraphQL, a client sends one request for all the data it needs,
and the server resolves all of it and sends it back in one response.`}),`
`,n.jsx(t.li,{children:`Difficult maintenance and endpoint discovery
due to hundreds of duplicated one-off endpoints:
GraphQL centralizes the data access of each entity/resource.`}),`
`,n.jsx(t.li,{children:`Security and performance are a game of whack-a-mole:
GraphQL is the central data access layer for clients,
so you can enforce security and performance SLAs
at as fine-grained a level as you need.`}),`
`]}),`
`,n.jsx(t.h2,{id:`client`,children:`Client`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + Enter`}),`: run query.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + Space`}),`: auto complete in `,n.jsx(t.code,{children:`()`}),` or `,n.jsx(t.code,{children:`{}`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + Shift + P`}),`: prettify.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`query-syntax`,children:`Query Syntax`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  site </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    id</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    siteMetadata </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      author</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    }</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    host</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    port</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    pathPrefix</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    buildTime</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  }</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;data&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;site&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;id&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Site&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;siteMetadata&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &quot;author&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sabertaz&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;host&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;localhost&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;port&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;8000&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;pathPrefix&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/blog&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;buildTime&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;2019-03-05T13:40:39.129Z&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">query </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  allFile</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filter</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sourceInstanceName</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">eq</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;posts&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}}</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    edges </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      node </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        relativePath</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        prettySize</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        root</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        dir</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        name</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        ext</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        internal </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">          mediaType</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        }</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        publicURL</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      }</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    }</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  }</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;data&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;allFile&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;edges&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          &quot;node&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &quot;relativePath&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;git.md&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &quot;prettySize&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;28.1 kB&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &quot;root&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;D:/&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &quot;dir&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;D:/workspace/blog/gatsby/_posts&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &quot;name&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;git&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &quot;ext&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;.md&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &quot;internal&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">              &quot;mediaType&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;text/markdown&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &quot;publicURL&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/static/git-f4bad03605183759bb31c2db3ba69e53.md&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          &quot;node&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &quot;relativePath&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;react.md&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &quot;prettySize&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;5.87 kB&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &quot;root&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;D:/&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &quot;dir&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;D:/workspace/blog/gatsby/_posts&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &quot;name&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;react&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &quot;ext&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;.md&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &quot;internal&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">              &quot;mediaType&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;text/markdown&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &quot;publicURL&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/static/react-a1d04d35063f3e13e6e7302aa40ef1ce.md&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      ]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};