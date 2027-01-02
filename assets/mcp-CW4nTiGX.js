import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/model-context-protocol-CSksa8EV.png`,i={title:`Model Context Protocol`,tags:[`AI`,`Generative AI`,`LLM`,`Agent`,`MCP`,`Best Practice`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`[![Model Context Protocol](<`,r.src??r,`>)](https://www.kaggle.com/whitepaper-agent-tools-and-interoperability-with-mcp)

\`\`\`json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "get_weather",
    "arguments": {
      "location": "New York"
    }
  }
}
\`\`\`

## Tool [#tool]

- \`name\`
- \`title\`
- \`description\`
- \`inputSchema\`
- \`outputSchema\`
- \`annotations\`: \`destructiveHint\`, \`idempotentHint\`, \`openWorldHint\`, \`readOnlyHint\`.

\`\`\`json
{
  "name": "get_stock_price",
  "title": "Stock Price Retrieval Tool",
  "description": "Get stock price for a specific ticker symbol. If 'date' is provided, it will retrieve closing price.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "symbol": {
        "type": "string",
        "description": "Stock ticker symbol"
      },
      "date": {
        "type": "string",
        "description": "Date to retrieve (in YYYY-MM-DD format)"
      }
    },
    "required": ["symbol"]
  },
  "outputSchema": {
    "type": "object",
    "properties": {
      "price": {
        "type": "number",
        "description": "Stock price"
      },
      "date": {
        "type": "string",
        "description": "Stock price date"
      }
    },
    "required": ["price", "date"]
  },
  "annotations": {
    "readOnlyHint": "true"
  }
}
\`\`\`

## Error Handling [#error-handling]

\`\`\`json
{
  "jsonrpc": "2.0",
  "id": 3,
  "error": {
    "code": -32602,
    "message": "Unknown tool: invalid_tool_name. It may be misspelled, or the tool may not exist on this server."
  }
}
\`\`\`

\`\`\`json
{
  "jsonrpc": "2.0",
  "id": 4,
  "result": {
    "content": [
      {
        "type": "text",
        "text": "Failed to fetch weather data: API rate limit exceeded. Wait 15 seconds before calling this tool again."
      }
    ],
    "isError": true
  }
}
\`\`\`

## Security [#security]

- Explicit allowlist.
- Package pinning.
- Secure gateway.
- Controlled server environment.
- Prevent naming collisions.
- Lifecycle hooks.
- Require human-in-the-loop (HITL): long-running operations, high-risk operations.
- Input validation.
- Output sanitization.
- Separate system prompts.
- Least privilege.

## Best Practices [#best-practices]

Build [good](https://www.philschmid.de/mcp-best-practices) MCP servers:

- Outcomes over operations: don't convert REST APIs 1:1 into MCP tools.
- Flatten arguments.
- Fewer tools and tighter responses:
  - 5–15 tools per server.
  - One server, one job.
  - Delete unused tools.
  - Split by persona (Admin/user).
- Name for discovery \`{service}_{action}_{resource}\`: e.g. \`slack_send_message\`, \`linear_list_issues\`.
- Paginate large results.

:::tip[No MCP]

Use [MCPorter](https://github.com/steipete/mcporter) to wrap MCP servers into CLI tools.

:::

## Library [#library]

### SDK [#sdk]

- [FastMCP](https://github.com/jlowin/fastmcp):
  Build MCP servers and clients.

### API [#api]

- [Context7](https://github.com/upstash/context7).

### Browser [#browser]

- [Playwright](https://github.com/microsoft/playwright-mcp).
- [StageWise](https://github.com/stagewise-io/stagewise).

### Backend [#backend]

- [Database](https://github.com/Anarkh-Lee/universal-db-mcp).

### Integration [#integration]

- [Figma](https://github.com/figma/mcp-server-guide).
- [Notion](https://github.com/makenotion/claude-code-notion-plugin).
- [Blender](https://github.com/ahujasid/blender-mcp).
- [n8n](https://github.com/czlonkowski/n8n-mcp).

### Memory [#memory]

- [Memory](http://github.com/doobidoo/mcp-memory-service):
  Automatically captures project context, architecture decisions, and code patterns.

### Collections [#collections]

- [Registry](https://github.com/modelcontextprotocol/registry):
  Official registry.
- [Smithery](https://smithery.ai):
  Directory.
- [Awesome](https://github.com/punkpeye/awesome-mcp-servers):
  List.

## References [#references]

- MCP [specification](https://github.com/modelcontextprotocol/modelcontextprotocol).
- MCP [whitepaper](https://www.kaggle.com/whitepaper-agent-tools-and-interoperability-with-mcp).
`]}):null}var o=e=>[{content:`Tool`,id:`tool`},{content:"`name`"},{content:"`title`"},{content:"`description`"},{content:"`inputSchema`"},{content:"`outputSchema`"},{content:"`annotations`: `destructiveHint`, `idempotentHint`, `openWorldHint`, `readOnlyHint`."},{content:`Error Handling`,id:`error-handling`},{content:`Security`,id:`security`},{content:`Explicit allowlist.`},{content:`Package pinning.`},{content:`Secure gateway.`},{content:`Controlled server environment.`},{content:`Prevent naming collisions.`},{content:`Lifecycle hooks.`},{content:`Require human-in-the-loop (HITL): long-running operations, high-risk operations.`},{content:`Input validation.`},{content:`Output sanitization.`},{content:`Separate system prompts.`},{content:`Least privilege.`},{content:`Best Practices`,id:`best-practices`},{content:`Build good MCP servers:`},{content:`Outcomes over operations: don't convert REST APIs 1:1 into MCP tools.`},{content:`Flatten arguments.`},{content:`Fewer tools and tighter responses:`},{content:`5–15 tools per server.`},{content:`One server, one job.`},{content:`Delete unused tools.`},{content:`Split by persona (Admin/user).`},{content:"Name for discovery `{service}_{action}_{resource}`: e.g. `slack_send_message`, `linear_list_issues`."},{content:`Paginate large results.`},{content:`Use MCPorter to wrap MCP servers into CLI tools.`},{content:`Library`,id:`library`},{content:`SDK`,id:`sdk`},{content:`FastMCP:
Build MCP servers and clients.`},{content:`API`,id:`api`},{content:`Context7.`},{content:`Browser`,id:`browser`},{content:`Playwright.`},{content:`StageWise.`},{content:`Backend`,id:`backend`},{content:`Database.`},{content:`Integration`,id:`integration`},{content:`Figma.`},{content:`Notion.`},{content:`Blender.`},{content:`n8n.`},{content:`Memory`,id:`memory`},{content:`Memory:
Automatically captures project context, architecture decisions, and code patterns.`},{content:`Collections`,id:`collections`},{content:`Registry:
Official registry.`},{content:`Smithery:
Directory.`},{content:`Awesome:
List.`},{content:`References`,id:`references`},{content:`MCP specification.`},{content:`MCP whitepaper.`}],s=e=>[{depth:2,url:`#tool`,title:n.jsx(n.Fragment,{children:`Tool`})},{depth:2,url:`#error-handling`,title:n.jsx(n.Fragment,{children:`Error Handling`})},{depth:2,url:`#security`,title:n.jsx(n.Fragment,{children:`Security`})},{depth:2,url:`#best-practices`,title:n.jsx(n.Fragment,{children:`Best Practices`})},{depth:2,url:`#library`,title:n.jsx(n.Fragment,{children:`Library`})},{depth:3,url:`#sdk`,title:n.jsx(n.Fragment,{children:`SDK`})},{depth:3,url:`#api`,title:n.jsx(n.Fragment,{children:`API`})},{depth:3,url:`#browser`,title:n.jsx(n.Fragment,{children:`Browser`})},{depth:3,url:`#backend`,title:n.jsx(n.Fragment,{children:`Backend`})},{depth:3,url:`#integration`,title:n.jsx(n.Fragment,{children:`Integration`})},{depth:3,url:`#memory`,title:n.jsx(n.Fragment,{children:`Memory`})},{depth:3,url:`#collections`,title:n.jsx(n.Fragment,{children:`Collections`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function c(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components},{CalloutContainer:i,CalloutDescription:a,CalloutTitle:o}=t;return i||u(`CalloutContainer`,!0),a||u(`CalloutDescription`,!0),o||u(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:n.jsx(t.a,{href:`https://www.kaggle.com/whitepaper-agent-tools-and-interoperability-with-mcp`,children:n.jsx(t.img,{alt:`Model Context Protocol`,src:r})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;jsonrpc&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;2.0&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;id&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;method&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;tools/call&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;params&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;name&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;get_weather&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;arguments&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;location&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;New York&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`tool`,children:`Tool`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`name`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`title`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`description`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`inputSchema`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`outputSchema`})}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`annotations`}),`: `,n.jsx(t.code,{children:`destructiveHint`}),`, `,n.jsx(t.code,{children:`idempotentHint`}),`, `,n.jsx(t.code,{children:`openWorldHint`}),`, `,n.jsx(t.code,{children:`readOnlyHint`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;name&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;get_stock_price&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;title&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Stock Price Retrieval Tool&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;description&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Get stock price for a specific ticker symbol. If &#x27;date&#x27; is provided, it will retrieve closing price.&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;inputSchema&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;type&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;object&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;properties&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;symbol&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &quot;type&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;string&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &quot;description&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Stock ticker symbol&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;date&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &quot;type&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;string&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &quot;description&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Date to retrieve (in YYYY-MM-DD format)&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;required&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;symbol&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;outputSchema&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;type&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;object&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;properties&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;price&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &quot;type&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;number&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &quot;description&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Stock price&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;date&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &quot;type&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;string&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &quot;description&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Stock price date&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;required&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;price&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;date&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;annotations&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;readOnlyHint&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;true&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`error-handling`,children:`Error Handling`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;jsonrpc&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;2.0&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;id&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;error&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;code&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">-32602</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;message&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Unknown tool: invalid_tool_name. It may be misspelled, or the tool may not exist on this server.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;jsonrpc&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;2.0&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;id&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;result&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;content&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &quot;type&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;text&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &quot;text&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Failed to fetch weather data: API rate limit exceeded. Wait 15 seconds before calling this tool again.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    ]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;isError&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`security`,children:`Security`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Explicit allowlist.`}),`
`,n.jsx(t.li,{children:`Package pinning.`}),`
`,n.jsx(t.li,{children:`Secure gateway.`}),`
`,n.jsx(t.li,{children:`Controlled server environment.`}),`
`,n.jsx(t.li,{children:`Prevent naming collisions.`}),`
`,n.jsx(t.li,{children:`Lifecycle hooks.`}),`
`,n.jsx(t.li,{children:`Require human-in-the-loop (HITL): long-running operations, high-risk operations.`}),`
`,n.jsx(t.li,{children:`Input validation.`}),`
`,n.jsx(t.li,{children:`Output sanitization.`}),`
`,n.jsx(t.li,{children:`Separate system prompts.`}),`
`,n.jsx(t.li,{children:`Least privilege.`}),`
`]}),`
`,n.jsx(t.h2,{id:`best-practices`,children:`Best Practices`}),`
`,n.jsxs(t.p,{children:[`Build `,n.jsx(t.a,{href:`https://www.philschmid.de/mcp-best-practices`,children:`good`}),` MCP servers:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Outcomes over operations: don't convert REST APIs 1`,`:1`,` into MCP tools.`]}),`
`,n.jsx(t.li,{children:`Flatten arguments.`}),`
`,n.jsxs(t.li,{children:[`Fewer tools and tighter responses:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`5–15 tools per server.`}),`
`,n.jsx(t.li,{children:`One server, one job.`}),`
`,n.jsx(t.li,{children:`Delete unused tools.`}),`
`,n.jsx(t.li,{children:`Split by persona (Admin/user).`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Name for discovery `,n.jsx(t.code,{children:`{service}_{action}_{resource}`}),`: e.g. `,n.jsx(t.code,{children:`slack_send_message`}),`, `,n.jsx(t.code,{children:`linear_list_issues`}),`.`]}),`
`,n.jsx(t.li,{children:`Paginate large results.`}),`
`]}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(o,{children:`No MCP`}),n.jsx(a,{children:n.jsxs(t.p,{children:[`Use `,n.jsx(t.a,{href:`https://github.com/steipete/mcporter`,children:`MCPorter`}),` to wrap MCP servers into CLI tools.`]})})]}),`
`,n.jsx(t.h2,{id:`library`,children:`Library`}),`
`,n.jsx(t.h3,{id:`sdk`,children:`SDK`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/jlowin/fastmcp`,children:`FastMCP`}),`:
Build MCP servers and clients.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`api`,children:`API`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/upstash/context7`,children:`Context7`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`browser`,children:`Browser`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/microsoft/playwright-mcp`,children:`Playwright`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/stagewise-io/stagewise`,children:`StageWise`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`backend`,children:`Backend`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/Anarkh-Lee/universal-db-mcp`,children:`Database`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`integration`,children:`Integration`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/figma/mcp-server-guide`,children:`Figma`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/makenotion/claude-code-notion-plugin`,children:`Notion`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/ahujasid/blender-mcp`,children:`Blender`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/czlonkowski/n8n-mcp`,children:`n8n`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`memory`,children:`Memory`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`http://github.com/doobidoo/mcp-memory-service`,children:`Memory`}),`:
Automatically captures project context, architecture decisions, and code patterns.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`collections`,children:`Collections`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/modelcontextprotocol/registry`,children:`Registry`}),`:
Official registry.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://smithery.ai`,children:`Smithery`}),`:
Directory.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/punkpeye/awesome-mcp-servers`,children:`Awesome`}),`:
List.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`MCP `,n.jsx(t.a,{href:`https://github.com/modelcontextprotocol/modelcontextprotocol`,children:`specification`}),`.`]}),`
`,n.jsxs(t.li,{children:[`MCP `,n.jsx(t.a,{href:`https://www.kaggle.com/whitepaper-agent-tools-and-interoperability-with-mcp`,children:`whitepaper`}),`.`]}),`
`]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}function u(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var d=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,d as lastModified,o as structuredData,s as toc};