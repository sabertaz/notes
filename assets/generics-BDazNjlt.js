import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Generics`,tags:[`Language`,`Java`,`Generic`]};function i(e){return t()?`## 类 [#类]

自定义类型 \`Class Person<T> {}\`

## 方法 [#方法]

自定义方法 \`[修饰符] <T> T PeronMethod(Param) {}\`

## 类型变量 [#类型变量]

\`\`\`java
<T extends SuperClass & Interface>
\`\`\`

类型变量用 \`,\` 分隔, 限定类型用 \`&\` 分隔(一个父类+多个接口)

\`\`\`java
<T extends Comparable & Serializable>
\`\`\`

## 数组列表 [#数组列表]

\`ArrayList<ClassName> VariableName = new ArrayList<>()\`;

- toArray(ArrayName)转化为同类型普通数组存至 ArrayName: 可以创建一个 ArrayList, 再转化为数组, 方便使用[]下标操作
- 插入、删除操作时间复杂度高(数据元素左/右移)

## 代码 [#代码]

翻译关键: 擦除类型参数, 用 Object/限定类型代换

- 虚拟机中没有泛型
- 多态性: 合成桥方法
- 类型安全性: 必要时插入强制类型转换

## 限制 [#限制]

- T 类型变量: 不可为基本类型, 必须为引用类型
- 类型查询(getClass()/instanceof): 返回原始类型(如 Person), 不返回 T 类型
- 不可创建参数化类型的数组(如 \`Person<T>[]\`)
- 不可实例化类型变量(如 new T()、new T[])
- 不可在静态域/方法中引用类型变量(如 private static T variableName)
- 泛型类不可扩展 Throwable 及其子类(因此泛型类不可被抛出/捕获)

## 通配符 [#通配符]

\`\`\`java
<? extends SuperClass>
<? super SubClass>
\`\`\`
`:null}var a=e=>[{content:`类`,id:`类`},{content:"自定义类型 `Class Person<T> {}`"},{content:`方法`,id:`方法`},{content:"自定义方法 `[修饰符] <T> T PeronMethod(Param) {}`"},{content:`类型变量`,id:`类型变量`},{content:"类型变量用 `,` 分隔, 限定类型用 `&` 分隔(一个父类+多个接口)"},{content:`数组列表`,id:`数组列表`},{content:"`ArrayList<ClassName> VariableName = new ArrayList<>()`;"},{content:`toArray(ArrayName)转化为同类型普通数组存至 ArrayName: 可以创建一个 ArrayList, 再转化为数组, 方便使用[]下标操作`},{content:`插入、删除操作时间复杂度高(数据元素左/右移)`},{content:`代码`,id:`代码`},{content:`翻译关键: 擦除类型参数, 用 Object/限定类型代换`},{content:`虚拟机中没有泛型`},{content:`多态性: 合成桥方法`},{content:`类型安全性: 必要时插入强制类型转换`},{content:`限制`,id:`限制`},{content:`T 类型变量: 不可为基本类型, 必须为引用类型`},{content:`类型查询(getClass()/instanceof): 返回原始类型(如 Person), 不返回 T 类型`},{content:"不可创建参数化类型的数组(如 `Person<T>[]`)"},{content:`不可实例化类型变量(如 new T()、new T[])`},{content:`不可在静态域/方法中引用类型变量(如 private static T variableName)`},{content:`泛型类不可扩展 Throwable 及其子类(因此泛型类不可被抛出/捕获)`},{content:`通配符`,id:`通配符`}],o=e=>[{depth:2,url:`#类`,title:n.jsx(n.Fragment,{children:`类`})},{depth:2,url:`#方法`,title:n.jsx(n.Fragment,{children:`方法`})},{depth:2,url:`#类型变量`,title:n.jsx(n.Fragment,{children:`类型变量`})},{depth:2,url:`#数组列表`,title:n.jsx(n.Fragment,{children:`数组列表`})},{depth:2,url:`#代码`,title:n.jsx(n.Fragment,{children:`代码`})},{depth:2,url:`#限制`,title:n.jsx(n.Fragment,{children:`限制`})},{depth:2,url:`#通配符`,title:n.jsx(n.Fragment,{children:`通配符`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`类`,children:`类`}),`
`,n.jsxs(t.p,{children:[`自定义类型 `,n.jsx(t.code,{children:`Class Person<T> {}`})]}),`
`,n.jsx(t.h2,{id:`方法`,children:`方法`}),`
`,n.jsxs(t.p,{children:[`自定义方法 `,n.jsx(t.code,{children:`[修饰符] <T> T PeronMethod(Param) {}`})]}),`
`,n.jsx(t.h2,{id:`类型变量`,children:`类型变量`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SuperClass </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Interface</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`类型变量用 `,n.jsx(t.code,{children:`,`}),` 分隔, 限定类型用 `,n.jsx(t.code,{children:`&`}),` 分隔(一个父类+多个接口)`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Comparable </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Serializable</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`数组列表`,children:`数组列表`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`ArrayList<ClassName> VariableName = new ArrayList<>()`}),`;`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`toArray(ArrayName)转化为同类型普通数组存至 ArrayName: 可以创建一个 ArrayList, 再转化为数组, 方便使用[]下标操作`}),`
`,n.jsx(t.li,{children:`插入、删除操作时间复杂度高(数据元素左/右移)`}),`
`]}),`
`,n.jsx(t.h2,{id:`代码`,children:`代码`}),`
`,n.jsx(t.p,{children:`翻译关键: 擦除类型参数, 用 Object/限定类型代换`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`虚拟机中没有泛型`}),`
`,n.jsx(t.li,{children:`多态性: 合成桥方法`}),`
`,n.jsx(t.li,{children:`类型安全性: 必要时插入强制类型转换`}),`
`]}),`
`,n.jsx(t.h2,{id:`限制`,children:`限制`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`T 类型变量: 不可为基本类型, 必须为引用类型`}),`
`,n.jsx(t.li,{children:`类型查询(getClass()/instanceof): 返回原始类型(如 Person), 不返回 T 类型`}),`
`,n.jsxs(t.li,{children:[`不可创建参数化类型的数组(如 `,n.jsx(t.code,{children:`Person<T>[]`}),`)`]}),`
`,n.jsx(t.li,{children:`不可实例化类型变量(如 new T()、new T[])`}),`
`,n.jsx(t.li,{children:`不可在静态域/方法中引用类型变量(如 private static T variableName)`}),`
`,n.jsx(t.li,{children:`泛型类不可扩展 Throwable 及其子类(因此泛型类不可被抛出/捕获)`}),`
`]}),`
`,n.jsx(t.h2,{id:`通配符`,children:`通配符`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;? </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SuperClass</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;? </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">super </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SubClass</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};