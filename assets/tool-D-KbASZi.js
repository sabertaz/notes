import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Tool`,tags:[`AI`,`Generative AI`,`LLM`,`Agent`,`Tool`]};function i(e){return t()?`## Taxonomy [#taxonomy]

[Tool execution](https://www.youtube.com/watch?v=TqC1qOfiVcQ):

1. Built-in: atomic toolkit.
2. Function calling.
3. Bash: composable static scripts.
4. Codegen: dynamic programs.
5. Agent calling: agent tools, subagents, multi-agent systems.

## Documentation [#documentation]

Documentation is important:

- Use clear name and description.
- Simplify parameter lists, describe input and output parameters.
- Add targeted examples.
- Provide default values.

\`\`\`python
def get_product_information(product_id: str) -> dict:
    """
    Retrieves comprehensive information about a product based on the unique product ID.

    Args:
        product_id: The unique identifier for the product.

    Returns:
        A dictionary containing product details. Expected keys include:
            'product_name': The name of the product.
            'brand': The brand name of the product
            'description': A paragraph of text describing the product.
            'category': The category of the product.
            'status': The current status of the product (e.g., 'active', 'inactive', 'suspended').

    Example return value:
        {
            'product_name': 'Astro Zoom Kid's Trainers',
            'brand': 'Cymbal Athletic Shoes',
            'description': '...',
            'category': 'Children's Shoes',
            'status': 'active'
        }
    """
\`\`\`

## Agentic [#agentic]

Describe actions, not implementations:

- What over how.
- Explain tool interactions over dictate (规定) workflows.
- Don't duplicate instructions.

## Granularity [#granularity]

- Define clear responsibilities.
- Don't create multi-tools (❌多功能工具❌).

## Output [#output]

Concise output:

- Don't return large responses.
- Use external data storage for long-term memory.
- Provide descriptive error messages.

## Security [#security]

- Allow list: 只允许安全的命令
- Sandboxing: 在受控环境中执行工具, e.g. 只能访问指定的工作目录
- Timeout: 超时控制, 防止无限循环或资源耗尽
- Output: 限制输出的大小, 防止内存溢出

## References [#references]

- Agent tools and interoperability [whitepaper](https://www.kaggle.com/whitepaper-agent-tools-and-interoperability-with-mcp).
`:null}var a=e=>[{content:`Taxonomy`,id:`taxonomy`},{content:`Tool execution:`},{content:`Built-in: atomic toolkit.`},{content:`Function calling.`},{content:`Bash: composable static scripts.`},{content:`Codegen: dynamic programs.`},{content:`Agent calling: agent tools, subagents, multi-agent systems.`},{content:`Documentation`,id:`documentation`},{content:`Documentation is important:`},{content:`Use clear name and description.`},{content:`Simplify parameter lists, describe input and output parameters.`},{content:`Add targeted examples.`},{content:`Provide default values.`},{content:`Agentic`,id:`agentic`},{content:`Describe actions, not implementations:`},{content:`What over how.`},{content:`Explain tool interactions over dictate (规定) workflows.`},{content:`Don't duplicate instructions.`},{content:`Granularity`,id:`granularity`},{content:`Define clear responsibilities.`},{content:`Don't create multi-tools (❌多功能工具❌).`},{content:`Output`,id:`output`},{content:`Concise output:`},{content:`Don't return large responses.`},{content:`Use external data storage for long-term memory.`},{content:`Provide descriptive error messages.`},{content:`Security`,id:`security`},{content:`Allow list: 只允许安全的命令`},{content:`Sandboxing: 在受控环境中执行工具, e.g. 只能访问指定的工作目录`},{content:`Timeout: 超时控制, 防止无限循环或资源耗尽`},{content:`Output: 限制输出的大小, 防止内存溢出`},{content:`References`,id:`references`},{content:`Agent tools and interoperability whitepaper.`}],o=e=>[{depth:2,url:`#taxonomy`,title:n.jsx(n.Fragment,{children:`Taxonomy`})},{depth:2,url:`#documentation`,title:n.jsx(n.Fragment,{children:`Documentation`})},{depth:2,url:`#agentic`,title:n.jsx(n.Fragment,{children:`Agentic`})},{depth:2,url:`#granularity`,title:n.jsx(n.Fragment,{children:`Granularity`})},{depth:2,url:`#output`,title:n.jsx(n.Fragment,{children:`Output`})},{depth:2,url:`#security`,title:n.jsx(n.Fragment,{children:`Security`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`taxonomy`,children:`Taxonomy`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://www.youtube.com/watch?v=TqC1qOfiVcQ`,children:`Tool execution`}),`:`]}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Built-in: atomic toolkit.`}),`
`,n.jsx(t.li,{children:`Function calling.`}),`
`,n.jsx(t.li,{children:`Bash: composable static scripts.`}),`
`,n.jsx(t.li,{children:`Codegen: dynamic programs.`}),`
`,n.jsx(t.li,{children:`Agent calling: agent tools, subagents, multi-agent systems.`}),`
`]}),`
`,n.jsx(t.h2,{id:`documentation`,children:`Documentation`}),`
`,n.jsx(t.p,{children:`Documentation is important:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Use clear name and description.`}),`
`,n.jsx(t.li,{children:`Simplify parameter lists, describe input and output parameters.`}),`
`,n.jsx(t.li,{children:`Add targeted examples.`}),`
`,n.jsx(t.li,{children:`Provide default values.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">def </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">get_product_information</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">product_id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">str</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">dict</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &quot;&quot;&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    Retrieves comprehensive information about a product based on the unique product ID.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    Args:</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        product_id: The unique identifier for the product.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    Returns:</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        A dictionary containing product details. Expected keys include:</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            &#x27;product_name&#x27;: The name of the product.</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            &#x27;brand&#x27;: The brand name of the product</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            &#x27;description&#x27;: A paragraph of text describing the product.</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            &#x27;category&#x27;: The category of the product.</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            &#x27;status&#x27;: The current status of the product (e.g., &#x27;active&#x27;, &#x27;inactive&#x27;, &#x27;suspended&#x27;).</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    Example return value:</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        {</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            &#x27;product_name&#x27;: &#x27;Astro Zoom Kid&#x27;s Trainers&#x27;,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            &#x27;brand&#x27;: &#x27;Cymbal Athletic Shoes&#x27;,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            &#x27;description&#x27;: &#x27;...&#x27;,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            &#x27;category&#x27;: &#x27;Children&#x27;s Shoes&#x27;,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            &#x27;status&#x27;: &#x27;active&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        }</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &quot;&quot;&quot;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`agentic`,children:`Agentic`}),`
`,n.jsx(t.p,{children:`Describe actions, not implementations:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`What over how.`}),`
`,n.jsx(t.li,{children:`Explain tool interactions over dictate (规定) workflows.`}),`
`,n.jsx(t.li,{children:`Don't duplicate instructions.`}),`
`]}),`
`,n.jsx(t.h2,{id:`granularity`,children:`Granularity`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Define clear responsibilities.`}),`
`,n.jsx(t.li,{children:`Don't create multi-tools (❌多功能工具❌).`}),`
`]}),`
`,n.jsx(t.h2,{id:`output`,children:`Output`}),`
`,n.jsx(t.p,{children:`Concise output:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Don't return large responses.`}),`
`,n.jsx(t.li,{children:`Use external data storage for long-term memory.`}),`
`,n.jsx(t.li,{children:`Provide descriptive error messages.`}),`
`]}),`
`,n.jsx(t.h2,{id:`security`,children:`Security`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Allow list: 只允许安全的命令`}),`
`,n.jsx(t.li,{children:`Sandboxing: 在受控环境中执行工具, e.g. 只能访问指定的工作目录`}),`
`,n.jsx(t.li,{children:`Timeout: 超时控制, 防止无限循环或资源耗尽`}),`
`,n.jsx(t.li,{children:`Output: 限制输出的大小, 防止内存溢出`}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Agent tools and interoperability `,n.jsx(t.a,{href:`https://www.kaggle.com/whitepaper-agent-tools-and-interoperability-with-mcp`,children:`whitepaper`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};