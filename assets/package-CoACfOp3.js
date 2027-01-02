import{t}from"./jsx-runtime-Cc41bMZE.js";import{t as e}from"./server.browser-1vc4CRSt.js";var n=t(),r={title:`Package`,tags:[`Language`,`Java`,`Package`]};function i(t){return e()?`## Structure [#structure]

\`\`\`java
package packageName;              //指定文件中的类所在的包, 0个或1个
import packageName.[className|*];   //指定引入的类/API, 0个或多个
public classDefinition                 //属性为public的类定义, 0个或1个
interfaceDefinition and classDefinition  //接口或类定义, 0个或多个
\`\`\`

## Import [#import]

包的导入:

\`\`\`java
import java.包路径.*   //导入指定包的所有类
\`\`\`

静态导入:

\`\`\`java
import static java.包路径.类名.*  //导入指令类的所有静态域和静态方法
\`\`\`

## 类路径 [#类路径]

\`\`\`java
package 语句
\`\`\`
`:null}var a=t=>[{content:`Structure`,id:`structure`},{content:`Import`,id:`import`},{content:`包的导入:`},{content:`静态导入:`},{content:`类路径`,id:`类路径`}],o=t=>[{depth:2,url:`#structure`,title:n.jsx(n.Fragment,{children:`Structure`})},{depth:2,url:`#import`,title:n.jsx(n.Fragment,{children:`Import`})},{depth:2,url:`#类路径`,title:n.jsx(n.Fragment,{children:`类路径`})}];function s(t){let e={code:`code`,h2:`h2`,p:`p`,pre:`pre`,...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(e.h2,{id:`structure`,children:`Structure`}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">package </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">packageName</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;              </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//指定文件中的类所在的包, 0个或1个</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">packageName</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">className</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;   </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//指定引入的类/API, 0个或多个</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">classDefinition                 </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//属性为public的类定义, 0个或1个</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">interfaceDefinition and classDefinition  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//接口或类定义, 0个或多个</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`import`,children:`Import`}),`
`,n.jsx(e.p,{children:`包的导入:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">java</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">包路径</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*   </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//导入指定包的所有类</span></span>`}})})}),`
`,n.jsx(e.p,{children:`静态导入:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">static </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">java</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">包路径</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">类名</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//导入指令类的所有静态域和静态方法</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`类路径`,children:`类路径`}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">package </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">语句</span></span>`}})})})]})}function c(t={}){let{wrapper:e}=t.components||{};return e?n.jsx(e,{...t,children:n.jsx(s,{...t})}):s(t)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};