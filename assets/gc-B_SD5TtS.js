import{t}from"./jsx-runtime-Cc41bMZE.js";import{t as e}from"./server.browser-1vc4CRSt.js";var n=t(),r={title:`Garbage Collection`,tags:[`CS`,`Compiler`,`GC`,`Memory`]};function i(t){return e()?`## Mark and Sweep [#mark-and-sweep]

- mark phase: traces reachable objects (mark_bit |= 1)

\`\`\`haskell
let todo = {all roots}
while todo != nil do
    pick v <- todo
    todo -= {v}
    if mark(v) == 0 then
        mark(v) |= 1
        let v1, ..., vn be the pointers contained in v
        todo += {v1, ..., vn}
    fi
od
\`\`\`

- sweep phase: collects garbage objects (mark_bit == 0)

\`\`\`haskell
p = bottom of heap
while p < top of heap do
    if mark(p) == 1 then
        mark(p) = 0
    else
        add block p...(p + sizeof(p) - 1)  to freeList
    fi
    p += sizeof(p)
od
\`\`\`

## Stop and Copy [#stop-and-copy]

Copy all reachable objects in old space to new space(reserved for GC):

- Copied objects
- Scanned objects: pointers have been restored
`:null}var a=t=>[{content:`Mark and Sweep`,id:`mark-and-sweep`},{content:`mark phase: traces reachable objects (mark_bit |= 1)`},{content:`sweep phase: collects garbage objects (mark_bit == 0)`},{content:`Stop and Copy`,id:`stop-and-copy`},{content:`Copy all reachable objects in old space to new space(reserved for GC):`},{content:`Copied objects`},{content:`Scanned objects: pointers have been restored`}],o=t=>[{depth:2,url:`#mark-and-sweep`,title:n.jsx(n.Fragment,{children:`Mark and Sweep`})},{depth:2,url:`#stop-and-copy`,title:n.jsx(n.Fragment,{children:`Stop and Copy`})}];function s(t){let e={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(e.h2,{id:`mark-and-sweep`,children:`Mark and Sweep`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:`mark phase: traces reachable objects (mark_bit |= 1)`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">todo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">all roots</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">while </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">todo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nil </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    pick </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">todo</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    todo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mark</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        mark</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        let </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vn be the pointers contained </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        todo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vn</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    fi</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">od</span></span>`}})})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:`sweep phase: collects garbage objects (mark_bit == 0)`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">p </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bottom </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">of </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">heap</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">while </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">p </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">top </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">of </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">heap </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mark</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        mark</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    else</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        add </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">block p</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">p </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sizeof</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)  </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">to freeList</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    fi</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    p </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sizeof</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">od</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`stop-and-copy`,children:`Stop and Copy`}),`
`,n.jsx(e.p,{children:`Copy all reachable objects in old space to new space(reserved for GC):`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:`Copied objects`}),`
`,n.jsx(e.li,{children:`Scanned objects: pointers have been restored`}),`
`]})]})}function c(t={}){let{wrapper:e}=t.components||{};return e?n.jsx(e,{...t,children:n.jsx(s,{...t})}):s(t)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};