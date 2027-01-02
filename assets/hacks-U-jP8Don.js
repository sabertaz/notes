import{t}from"./jsx-runtime-Cc41bMZE.js";import{t as e}from"./server.browser-1vc4CRSt.js";var n=t(),r={title:`Hacks`,tags:[`Web`,`CSS`,`Internals`]};function i(t){return e()?`## Property [#property]

利用低版本浏览器无法识别新的属性值:

\`\`\`css
.loading {
  background: url('/images/loading.gif');
  background: url('/images/loading.png'), linear-gradient(transparent, transparent);
}

.shadow {
  border: 1px solid #ddd;
  border: 1px solid rgb(0 0 0 / 0%);
  box-shadow: 2px 2px;
}
\`\`\`

## Selector [#selector]

利用低版本浏览器无法识别新的选择器 (\`,\`):

\`\`\`css
/* Webkit */
:is(tag-not-found),
.class {
  font-size: 1rem;
}

/* Firefox */
tag-not-found::-moz-progress-bar,
.class {
  font-size: 1rem;
}

/* Chromium Edge */
tag-not-found::-ms-any,
.class {
  font-size: 1rem;
}

/* IE9+ */
:checked,
:disabled,
tag-not-found::before,
tag-not-found::after,
tag-not-found::selection,
.class {
  font-size: 1rem;
}

/* IE10+ */
:valid,
:invalid,
:required,
:optional,
.class {
  font-size: 1rem;
}

/* IE11+ */
tag-not-found::backdrop,
.class {
  font-size: 1rem;
}
\`\`\`

## Background [#background]

\`\`\`css
.container {
  /* for IE8 */

  /* background: url('data:image/png;base64,iVB...g=='); */

  /* for IE9+ */

  /* background: rgb(0 0 0 / 50%), none; */
}
\`\`\`

## References [#references]

- Browser [hacks](https://github.com/4ae9b8/browserhacks).
`:null}var a=t=>[{content:`Property`,id:`property`},{content:`利用低版本浏览器无法识别新的属性值:`},{content:`Selector`,id:`selector`},{content:"利用低版本浏览器无法识别新的选择器 (`,`):"},{content:`Background`,id:`background`},{content:`References`,id:`references`},{content:`Browser hacks.`}],o=t=>[{depth:2,url:`#property`,title:n.jsx(n.Fragment,{children:`Property`})},{depth:2,url:`#selector`,title:n.jsx(n.Fragment,{children:`Selector`})},{depth:2,url:`#background`,title:n.jsx(n.Fragment,{children:`Background`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(t){let e={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(e.h2,{id:`property`,children:`Property`}),`
`,n.jsx(e.p,{children:`利用低版本浏览器无法识别新的属性值:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.loading </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/images/loading.gif&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/images/loading.png&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">linear-gradient</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">transparent</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">transparent</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.shadow </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#ddd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rgb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 0 0 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0%</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  box-shadow</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2px 2px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`selector`,children:`Selector`}),`
`,n.jsxs(e.p,{children:[`利用低版本浏览器无法识别新的选择器 (`,n.jsx(e.code,{children:`,`}),`):`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* Webkit */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:is</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">tag-not-found</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.class </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* Firefox */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">tag-not-found</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::-moz-progress-bar</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.class </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* Chromium Edge */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">tag-not-found</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::-ms-any</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.class </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* IE9+ */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:checked</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:disabled</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">tag-not-found</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::before</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">tag-not-found</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::after</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">tag-not-found</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::selection</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.class </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* IE10+ */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:valid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:invalid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:required</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:optional</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.class </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* IE11+ */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">tag-not-found</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::backdrop</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.class </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`background`,children:`Background`}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.container </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* for IE8 */</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* background: url(&#x27;data:image/png;base64,iVB...g==&#x27;); */</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* for IE9+ */</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* background: rgb(0 0 0 / 50%), none; */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`references`,children:`References`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[`Browser `,n.jsx(e.a,{href:`https://github.com/4ae9b8/browserhacks`,children:`hacks`}),`.`]}),`
`]})]})}function c(t={}){let{wrapper:e}=t.components||{};return e?n.jsx(e,{...t,children:n.jsx(s,{...t})}):s(t)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};