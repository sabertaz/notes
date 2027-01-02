import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Insert`,tags:[`Programming`,`Vim`]};function i(e){return t()?`## 模式转换 [#模式转换]

- \`<C-o>\`: 进入临时 normal 模式

## 插入 [#插入]

- \`<C-j>\`: 插入新行

### 特殊字符 [#特殊字符]

> :h digraphs-default
> :h digraph-table
> :digraphs

| 命令                  | 作用                                       |
| :-------------------- | :----------------------------------------- |
| \`<C-v>{123}\`          | 以十进制字符编码插入字符                   |
| \`<C-v>u{1234}\`        | 以十六进制字符编码插入字符                 |
| \`<C-v>{nonDigit}\`     | 按原义插入非数字字符                       |
| \`<C-k>{char1}{char2}\` | 插入以二合字母 \`{char1}{char2}\` 表示的字符 |

## 删除 [#删除]

| 命令    | 作用           |
| :------ | :------------- |
| \`<C-h>\` | 删除前一个字符 |
| \`<C-w>\` | 删除前一个单词 |
| \`<C-u>\` | 删至行首       |

## 粘贴 [#粘贴]

- \`<C-r>{register}\` 粘贴
- \`<C-r><C-p>{register}\` 智能粘贴

| 寄存器 | 作用                                            |
| :----- | :---------------------------------------------- |
| 0      | 普通寄存器                                      |
| =      | 算术寄存器: 在下方输入表达式后,自动粘贴运算结果 |
`:null}var a=e=>[{content:`模式转换`,id:`模式转换`},{content:"`<C-o>`: 进入临时 normal 模式"},{content:`插入`,id:`插入`},{content:"`<C-j>`: 插入新行"},{content:`特殊字符`,id:`特殊字符`},{content:`> :h digraphs-default
> :h digraph-table
> :digraphs`},{content:`| 命令           | 作用           |
| ------------ | ------------ |
| \`<C-v>{123}\` | 以十进制字符编码插入字符 |`,table:`table-0`},{content:`| 命令             | 作用            |
| -------------- | ------------- |
| \`<C-v>u{1234}\` | 以十六进制字符编码插入字符 |`,table:`table-0`},{content:`| 命令                | 作用         |
| ----------------- | ---------- |
| \`<C-v>{nonDigit}\` | 按原义插入非数字字符 |`,table:`table-0`},{content:"| 命令                    | 作用                             |\n| --------------------- | ------------------------------ |\n| `<C-k>{char1}{char2}` | 插入以二合字母 `{char1}{char2}` 表示的字符 |",table:`table-0`},{content:`删除`,id:`删除`},{content:`| 命令      | 作用      |
| ------- | ------- |
| \`<C-h>\` | 删除前一个字符 |`,table:`table-1`},{content:`| 命令      | 作用      |
| ------- | ------- |
| \`<C-w>\` | 删除前一个单词 |`,table:`table-1`},{content:`| 命令      | 作用   |
| ------- | ---- |
| \`<C-u>\` | 删至行首 |`,table:`table-1`},{content:`粘贴`,id:`粘贴`},{content:"`<C-r>{register}` 粘贴"},{content:"`<C-r><C-p>{register}` 智能粘贴"},{content:`| 寄存器 | 作用    |
| --- | ----- |
| 0   | 普通寄存器 |`,table:`table-2`},{content:`| 寄存器 | 作用                        |
| --- | ------------------------- |
| =   | 算术寄存器: 在下方输入表达式后,自动粘贴运算结果 |`,table:`table-2`}],o=e=>[{depth:2,url:`#模式转换`,title:n.jsx(n.Fragment,{children:`模式转换`})},{depth:2,url:`#插入`,title:n.jsx(n.Fragment,{children:`插入`})},{depth:3,url:`#特殊字符`,title:n.jsx(n.Fragment,{children:`特殊字符`})},{depth:2,url:`#删除`,title:n.jsx(n.Fragment,{children:`删除`})},{depth:2,url:`#粘贴`,title:n.jsx(n.Fragment,{children:`粘贴`})}];function s(e){let t={blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`模式转换`,children:`模式转换`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-o>`}),`: 进入临时 normal 模式`]}),`
`]}),`
`,n.jsx(t.h2,{id:`插入`,children:`插入`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-j>`}),`: 插入新行`]}),`
`]}),`
`,n.jsx(t.h3,{id:`特殊字符`,children:`特殊字符`}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsxs(t.p,{children:[`:h`,` digraphs-default
`,`:h`,` digraph-table
`,`:digraphs`]}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`命令`}),n.jsx(t.th,{style:{textAlign:`left`},children:`作用`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-v>{123}`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`以十进制字符编码插入字符`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-v>u{1234}`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`以十六进制字符编码插入字符`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-v>{nonDigit}`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`按原义插入非数字字符`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-k>{char1}{char2}`})}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`插入以二合字母 `,n.jsx(t.code,{children:`{char1}{char2}`}),` 表示的字符`]})]})]})]}),`
`,n.jsx(t.h2,{id:`删除`,children:`删除`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`命令`}),n.jsx(t.th,{style:{textAlign:`left`},children:`作用`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-h>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`删除前一个字符`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-w>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`删除前一个单词`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-u>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`删至行首`})]})]})]}),`
`,n.jsx(t.h2,{id:`粘贴`,children:`粘贴`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-r>{register}`}),` 粘贴`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-r><C-p>{register}`}),` 智能粘贴`]}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`寄存器`}),n.jsx(t.th,{style:{textAlign:`left`},children:`作用`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`0`}),n.jsx(t.td,{style:{textAlign:`left`},children:`普通寄存器`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`=`}),n.jsx(t.td,{style:{textAlign:`left`},children:`算术寄存器: 在下方输入表达式后,自动粘贴运算结果`})]})]})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};