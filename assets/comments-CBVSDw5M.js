import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Comments`,tags:[`Language`,`Java`,`Style Guide`,`Comments`]};function i(e){return t()?`## Javadoc [#javadoc]

Java 除了可以采用我们常见的注释方式 (\`//\`、\`/* */\` (二型注释不可嵌套)) 之外,
Java 语言规范还定义了一种特殊的 Javadoc 注释:

\`\`\`java
/**
*@author    对类的说明              标明开发该类模块的作者
*@version   对类的说明              标明该类模块的版本
*@see      对类、属性、方法的说明  参考转向, 也就是相关主题
*@param    对方法的说明            对方法中某参数的说明
*@return    对方法的说明             对方法返回值的说明
*@exception 对方法的说明            对方法可能抛出的异常进行说明
*@Override   对方法覆盖的说明
*@FunctionalInterface 函数式接口: 包含不超过一个abstract方法 (可以有其他非abstract方法)
*/
\`\`\`

## Class [#class]

位于类定义前:

\`\`\`java
/**
*整体性描述
*
* @author 作者
* @version 1.0, 05/22/07
* @since version1.0
*/
\`\`\`

## Method [#method]

位于方法定义前:

\`\`\`java
/**
*整体性描述
*
*@param             对方法的说明            对方法中某参数的说明
*@return            对方法的说明             对方法返回值的说明
*@exception/throws 对方法的说明            对方法可能抛出的异常进行说明
*/
\`\`\`

## Field [#field]

位于实例域定义前:

\`\`\`java
/**
 * 备注信息
 */
\`\`\`

## Link [#link]

\`@see\` 与 \`@link\`:

可在文档中看到引用(文本、类/方法/变量、超链接)

- \`@see\`/\`@link\` \`package.class#feature\` label
- \`@see\`/\`@link\` \`<a href = "……">\` label \`</a>\`
- \`@see\`/\`@link\` "text"

:::tip[区别]

- \`@link\` 注释可在任意位置
- \`@see\` 注释需在类/方法/变量定义前

:::

## Package [#package]

新建 \`package-info.java\` 源文件:

\`\`\`java
package 包路径
/**
 * 包注释
 */
\`\`\`
`:null}var a=e=>[{content:`Javadoc`,id:`javadoc`},{content:"Java 除了可以采用我们常见的注释方式 (`//`、`/* */` (二型注释不可嵌套)) 之外,\nJava 语言规范还定义了一种特殊的 Javadoc 注释:"},{content:`Class`,id:`class`},{content:`位于类定义前:`},{content:`Method`,id:`method`},{content:`位于方法定义前:`},{content:`Field`,id:`field`},{content:`位于实例域定义前:`},{content:`Link`,id:`link`},{content:"`@see` 与 `@link`:"},{content:`可在文档中看到引用(文本、类/方法/变量、超链接)`},{content:"`@see`/`@link` `package.class#feature` label"},{content:'`@see`/`@link` `<a href = "……">` label `</a>`'},{content:'`@see`/`@link` "text"'},{content:"`@link` 注释可在任意位置"},{content:"`@see` 注释需在类/方法/变量定义前"},{content:`Package`,id:`package`},{content:"新建 `package-info.java` 源文件:"}],o=e=>[{depth:2,url:`#javadoc`,title:n.jsx(n.Fragment,{children:`Javadoc`})},{depth:2,url:`#class`,title:n.jsx(n.Fragment,{children:`Class`})},{depth:2,url:`#method`,title:n.jsx(n.Fragment,{children:`Method`})},{depth:2,url:`#field`,title:n.jsx(n.Fragment,{children:`Field`})},{depth:2,url:`#link`,title:n.jsx(n.Fragment,{children:`Link`})},{depth:2,url:`#package`,title:n.jsx(n.Fragment,{children:`Package`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`javadoc`,children:`Javadoc`}),`
`,n.jsxs(t.p,{children:[`Java 除了可以采用我们常见的注释方式 (`,n.jsx(t.code,{children:`//`}),`、`,n.jsx(t.code,{children:`/* */`}),` (二型注释不可嵌套)) 之外,
Java 语言规范还定义了一种特殊的 Javadoc 注释:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*@author    对类的说明              标明开发该类模块的作者</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*@version   对类的说明              标明该类模块的版本</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*@see      对类、属性、方法的说明  参考转向, 也就是相关主题</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*@param    对方法的说明            对方法中某参数的说明</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*@return    对方法的说明             对方法返回值的说明</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*@exception 对方法的说明            对方法可能抛出的异常进行说明</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*@Override   对方法覆盖的说明</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*@FunctionalInterface 函数式接口: 包含不超过一个abstract方法 (可以有其他非abstract方法)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*/</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`class`,children:`Class`}),`
`,n.jsx(t.p,{children:`位于类定义前:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*整体性描述</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">* @author 作者</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">* @version 1.0, 05/22/07</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">* @since version1.0</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*/</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`method`,children:`Method`}),`
`,n.jsx(t.p,{children:`位于方法定义前:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*整体性描述</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*@param             对方法的说明            对方法中某参数的说明</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*@return            对方法的说明             对方法返回值的说明</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*@exception/throws 对方法的说明            对方法可能抛出的异常进行说明</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">*/</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`field`,children:`Field`}),`
`,n.jsx(t.p,{children:`位于实例域定义前:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * 备注信息</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`link`,children:`Link`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`@see`}),` 与 `,n.jsx(t.code,{children:`@link`}),`:`]}),`
`,n.jsx(t.p,{children:`可在文档中看到引用(文本、类/方法/变量、超链接)`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`@see`}),`/`,n.jsx(t.code,{children:`@link`}),` `,n.jsx(t.code,{children:`package.class#feature`}),` label`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`@see`}),`/`,n.jsx(t.code,{children:`@link`}),` `,n.jsx(t.code,{children:`<a href = "……">`}),` label `,n.jsx(t.code,{children:`</a>`})]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`@see`}),`/`,n.jsx(t.code,{children:`@link`}),` "text"`]}),`
`]}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`区别`}),n.jsx(i,{children:n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`@link`}),` 注释可在任意位置`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`@see`}),` 注释需在类/方法/变量定义前`]}),`
`]})})]}),`
`,n.jsx(t.h2,{id:`package`,children:`Package`}),`
`,n.jsxs(t.p,{children:[`新建 `,n.jsx(t.code,{children:`package-info.java`}),` 源文件:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">package </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">包路径</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * 包注释</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};