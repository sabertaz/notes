import{t}from"./jsx-runtime-Cc41bMZE.js";import{t as e}from"./server.browser-1vc4CRSt.js";var n=t(),r={title:`Timing`,tags:[`Language`,`Verilog`,`Timing`]};function i(t){return e()?`## Combination Circuit [#combination-circuit]

- contamination delay (\`t_cd\`): minimum path in circuits, outputs start to change
- propagation delay (\`t_pd\`): maximum path in circuits, outputs complete change
- (delay) heavy dependence on **voltage** and **temperature**

## Sequential Circuit [#sequential-circuit]

minimize clock skew time:
requires intelligent **clock network** across a chip,
making clock arrives at all locations at roughly the same time.

\`\`\`verilog
T_clock >= T_pcq + T_pd + (T_setup + T_skew)
T_ccq + T_cd > (T_hold + T_skew)
\`\`\`
`:null}var a=t=>[{content:`Combination Circuit`,id:`combination-circuit`},{content:"contamination delay (`t_cd`): minimum path in circuits, outputs start to change"},{content:"propagation delay (`t_pd`): maximum path in circuits, outputs complete change"},{content:`(delay) heavy dependence on **voltage** and **temperature**`},{content:`Sequential Circuit`,id:`sequential-circuit`},{content:`minimize clock skew time:
requires intelligent **clock network** across a chip,
making clock arrives at all locations at roughly the same time.`}],o=t=>[{depth:2,url:`#combination-circuit`,title:n.jsx(n.Fragment,{children:`Combination Circuit`})},{depth:2,url:`#sequential-circuit`,title:n.jsx(n.Fragment,{children:`Sequential Circuit`})}];function s(t){let e={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(e.h2,{id:`combination-circuit`,children:`Combination Circuit`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[`contamination delay (`,n.jsx(e.code,{children:`t_cd`}),`): minimum path in circuits, outputs start to change`]}),`
`,n.jsxs(e.li,{children:[`propagation delay (`,n.jsx(e.code,{children:`t_pd`}),`): maximum path in circuits, outputs complete change`]}),`
`,n.jsxs(e.li,{children:[`(delay) heavy dependence on `,n.jsx(e.strong,{children:`voltage`}),` and `,n.jsx(e.strong,{children:`temperature`})]}),`
`]}),`
`,n.jsx(e.h2,{id:`sequential-circuit`,children:`Sequential Circuit`}),`
`,n.jsxs(e.p,{children:[`minimize clock skew time:
requires intelligent `,n.jsx(e.strong,{children:`clock network`}),` across a chip,
making clock arrives at all locations at roughly the same time.`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">T_clock </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">T_pcq </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">T_pd </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">T_setup </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">T_skew</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">T_ccq </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">T_cd </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">T_hold </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">T_skew</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})})]})}function c(t={}){let{wrapper:e}=t.components||{};return e?n.jsx(e,{...t,children:n.jsx(s,{...t})}):s(t)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};