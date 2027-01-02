import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Grammar`,tags:[`CS`,`Compiler`,`Grammar`]};function i(e){return t()?`:::tip

\`\`\`mermaid
flowchart LR
    A["Program Code"] -->|Compiler| B["Executable"]
    C["Data"] -->|Executable| D["Output"]
\`\`\`

:::

## Structure [#structure]

Front-end:

\`\`\`mermaid
flowchart LR
    A["Src"] -->|Lexical Analysis| B["Tokens"]
    B -->|Syntax Analysis/Parsing| C["AST"]
    C -->|Semantic Analysis| D["Intermediate"]
\`\`\`

Back-end:

\`\`\`mermaid
flowchart LR
    A["Intermediate"] -->|Optimization| B["Optimized"]
    B -->|Optimization| C["Further Optimized"]
    C -->|Code Generation| D["Dist"]
\`\`\`

Details:

- Lexical analysis (词法分析)
- Syntax analysis/parsing (语法分析)
- Semantic analysis (语义分析): type and scope
- Optimization
- Code generation: translate to other high level language/assembly code/machine code

## 符号与符号串 [#符号与符号串]

- 字母表/符号集: 元素的非空有穷集合
- 符号串: 字母表中的符号组成的任何有穷序列
- 固有头/尾: 非空首/尾子串
- 闭包: \`Σ* = Σ0 U Σ1 U ... U Σn ...\`.
- 正闭包: \`Σ* = Σ1 U ... U Σn ...\`.

## 文法与语言的形式化表示 [#文法与语言的形式化表示]

- 文法 (Grammar): \`G = (Vn, Vt, P, S)\`, 非终结符集, 终结符集, 规则/产生式集, 开始符号.
- 语言 (Language): \`L(G) = {x | S -> x, x <- Vt}\` 文法 G 一切句子的集合.
- 句型: rhs of P, 句子: 不含非终结符的右部
- 直接推导: \`v -> w\`, 闭包推导: \`v -*> w\`, 正闭包推导: \`v -+> w\`.

## 乔姆斯基文法体系 [#乔姆斯基文法体系]

- ((((3)2)1)0)
- 0 型文法: 任意文法
- 1 型文法: 上下文有关文法(context sensitive) αAβ -> αηβ
- 2 型文法(语法工具): 上下文无关文法 A -> α
- 3 型文法(词法工具): 正规文法

## 上下文无关文法 [#上下文无关文法]

### 文法表示 [#文法表示]

G = (S, N, T, P):

- S: 开始符
- N: 非终结符集合
- T: 终结符集合
- P: 产生式规则集合 X \`->\` beta1, beta2, ..., betaN, X \`<-\` N, beta \`<-\` N+T

### 形式化表示 [#形式化表示]

#### 简易表示 [#简易表示]

\`\`\`cpp
Sentence -> Noun Verb Noun
Noun -> sheep
  | tiger
  | grass
  | water
Verb -> eat
  | drink
\`\`\`

> S: Sentence, N: Sentence/Verb/Noun, T: sheep/tiger/grass/water/eat/drink

\`\`\`cpp
E -> num
  |id
  |E + E
  |E \`*\` E
\`\`\`

\`S: E\`, \`N: E\`, \`T: num/id/+/*\`.

#### 巴科斯范式 [#巴科斯范式]

Backus-Naur Form:

- \`::=\`: \`被定义为\`.
- \`word\`: 字符本身.
- 双引号外的字: 语法部分.
- 尖括号(\`< >\`): 必选项(非终结符).
- 方括号(\`[ ]\`) : 0/1.
- 大括号(\`{ }\`) : 0/n.
- 竖线(\`|\`) : \`OR\`.

## 正规文法 [#正规文法]

正规文法可与正则语言相互转化:

- A -> aB|Ba
- A -> a

## Regular Expressions [#regular-expressions]

### 基本定义 [#基本定义]

对于给定的字符集 C:

- 空串 \`"\\0"\` 是正则表达式.
- 任意 \`char <- C\` 是正则表达式.
- 若 \`M\`, \`N\` 是正则表达式, 则 \`M|N = {M, N}\`,
  \`MN = {mn|m <- M, n <- N}\`,
  \`M* = {"\\0", M, MM, MMM, ...}\` (选择/连接/闭包) 也是正则表达式.

### 形式表示 [#形式表示]

\`\`\`bash
# 具有顺序性
e -> "\\0" # basic definition
  | c # basic definition
  | e | e # recursive definition
  | ee # recursive definition
  | e* # recursive definition
\`\`\`

### 正则语法糖 [#正则语法糖]

- \`[a-z]\` : a|...|z
- c? : 0/1 个 c
- c+ : 1/n 个 c
- \`c{i, j}\` : i-j 个 c
- "a*" : a* 自身(非 Kleene Closure)
- . : 除 '\\n' 外的任意字符

\`\`\`ts
// 标识符
const identifier = /[a-z_]\\w*/gi

// decimal integer
const integer = /(\\+|-)?(0|[1-9]\\d*)/g

// decimal float
const float = /(\\+|-)?(0|[1-9]\\d*)?\\.\\d+/g
\`\`\`

## 分析树 [#分析树]

进行文法推导时生成的树:

- 根 : 开始符
- 内部结点 : 非终结符
- 叶子结点 : 终结符
- 层 : 一步推导(优先级影响推导顺序)
- 叶子结点串: 最终表达式
- 后序遍历 : 最终结果

### 推导类型 [#推导类型]

- 最左推导(leftmost)
- 最右推导(rightmost)(**规范推导**)

### 句型分析 [#句型分析]

- 短语: 若 \`S -*> Aβ, A -+> α\`, 则称 α 是句型 αβ 相对于非终结符 A 的短语
- 直接短语: \`S -*> Aβ, A -> α\`.
- 一个右句型的直接短语称为该句型的句柄(用于**自下而上**的归约分析)
- 最左归约: 归约最左的句柄, 最右归约: 归约最右的句柄

### Meaning Function [#meaning-function]

多对一:

L(syntax) = semantic: 多个语法对应一个语义(不同形式的表达式对应同一个意思)

### 二义性文法 [#二义性文法]

一对多:

- 最左推导与最右推导得出的分析树不一致
- 若给定文法 G, 对于句子 s, 其有 2 种不同的分析树, 则称 G 是二义性文法
- 若一个上下文无关语言的所有文法都是二义性文法, 则称此语言是先天二义语言

#### 文法重写 [#文法重写]

\`\`\`cpp
E -> E + T
  |T
T -> T * F
  |F
F -> num
  |id
\`\`\`

> 消除 + 与 \`*\` 的二义性, 如 3+4\`*\`5

#### 优先级与结合性 [#优先级与结合性]

声明优先级与结合性可在一定程度上消除文法的二义性

## 文法规则 [#文法规则]

- 有害规则: 使文法产生二义性的规则
- 多余规则: 不可达/不可终止的规则
- 2 型文法的 ε 规则: 当语言中不含有 ε 符号串, 则一定存在终结符集不含有 ε 的等价文法(代入法消除 ε)
- 保证非终结符 A 的有效性: \`S -*> αAβ, A -+> t\`.
`:null}var a=e=>[{content:`Structure`,id:`structure`},{content:`Front-end:`},{content:`Back-end:`},{content:`Details:`},{content:`Lexical analysis (词法分析)`},{content:`Syntax analysis/parsing (语法分析)`},{content:`Semantic analysis (语义分析): type and scope`},{content:`Optimization`},{content:`Code generation: translate to other high level language/assembly code/machine code`},{content:`符号与符号串`,id:`符号与符号串`},{content:`字母表/符号集: 元素的非空有穷集合`},{content:`符号串: 字母表中的符号组成的任何有穷序列`},{content:`固有头/尾: 非空首/尾子串`},{content:"闭包: `Σ* = Σ0 U Σ1 U ... U Σn ...`."},{content:"正闭包: `Σ* = Σ1 U ... U Σn ...`."},{content:`文法与语言的形式化表示`,id:`文法与语言的形式化表示`},{content:"文法 (Grammar): `G = (Vn, Vt, P, S)`, 非终结符集, 终结符集, 规则/产生式集, 开始符号."},{content:"语言 (Language): `L(G) = {x | S -> x, x <- Vt}` 文法 G 一切句子的集合."},{content:`句型: rhs of P, 句子: 不含非终结符的右部`},{content:"直接推导: `v -> w`, 闭包推导: `v -*> w`, 正闭包推导: `v -+> w`."},{content:`乔姆斯基文法体系`,id:`乔姆斯基文法体系`},{content:`((((3)2)1)0)`},{content:`0 型文法: 任意文法`},{content:`1 型文法: 上下文有关文法(context sensitive) αAβ -> αηβ`},{content:`2 型文法(语法工具): 上下文无关文法 A -> α`},{content:`3 型文法(词法工具): 正规文法`},{content:`上下文无关文法`,id:`上下文无关文法`},{content:`文法表示`,id:`文法表示`},{content:`G = (S, N, T, P):`},{content:`S: 开始符`},{content:`N: 非终结符集合`},{content:`T: 终结符集合`},{content:"P: 产生式规则集合 X `->` beta1, beta2, ..., betaN, X `<-` N, beta `<-` N+T"},{content:`形式化表示`,id:`形式化表示`},{content:`简易表示`,id:`简易表示`},{content:`> S: Sentence, N: Sentence/Verb/Noun, T: sheep/tiger/grass/water/eat/drink`},{content:"`S: E`, `N: E`, `T: num/id/+/*`."},{content:`巴科斯范式`,id:`巴科斯范式`},{content:`Backus-Naur Form:`},{content:"`::=`: `被定义为`."},{content:"`word`: 字符本身."},{content:`双引号外的字: 语法部分.`},{content:"尖括号(`< >`): 必选项(非终结符)."},{content:"方括号(`[ ]`) : 0/1."},{content:"大括号(`{ }`) : 0/n."},{content:"竖线(`|`) : `OR`."},{content:`正规文法`,id:`正规文法`},{content:`正规文法可与正则语言相互转化:`},{content:`A -> aB|Ba`},{content:`A -> a`},{content:`Regular Expressions`,id:`regular-expressions`},{content:`基本定义`,id:`基本定义`},{content:`对于给定的字符集 C:`},{content:'空串 `"\\0"` 是正则表达式.'},{content:"任意 `char <- C` 是正则表达式."},{content:'若 `M`, `N` 是正则表达式, 则 `M|N = {M, N}`,\n`MN = {mn|m <- M, n <- N}`,\n`M* = {"\\0", M, MM, MMM, ...}` (选择/连接/闭包) 也是正则表达式.'},{content:`形式表示`,id:`形式表示`},{content:`正则语法糖`,id:`正则语法糖`},{content:"`[a-z]` : a|...|z"},{content:`c? : 0/1 个 c`},{content:`c+ : 1/n 个 c`},{content:"`c{i, j}` : i-j 个 c"},{content:`"a*" : a* 自身(非 Kleene Closure)`},{content:`. : 除 '\\n' 外的任意字符`},{content:`分析树`,id:`分析树`},{content:`进行文法推导时生成的树:`},{content:`根 : 开始符`},{content:`内部结点 : 非终结符`},{content:`叶子结点 : 终结符`},{content:`层 : 一步推导(优先级影响推导顺序)`},{content:`叶子结点串: 最终表达式`},{content:`后序遍历 : 最终结果`},{content:`推导类型`,id:`推导类型`},{content:`最左推导(leftmost)`},{content:`最右推导(rightmost)(**规范推导**)`},{content:`句型分析`,id:`句型分析`},{content:"短语: 若 `S -*> Aβ, A -+> α`, 则称 α 是句型 αβ 相对于非终结符 A 的短语"},{content:"直接短语: `S -*> Aβ, A -> α`."},{content:`一个右句型的直接短语称为该句型的句柄(用于**自下而上**的归约分析)`},{content:`最左归约: 归约最左的句柄, 最右归约: 归约最右的句柄`},{content:`Meaning Function`,id:`meaning-function`},{content:`多对一:`},{content:`L(syntax) = semantic: 多个语法对应一个语义(不同形式的表达式对应同一个意思)`},{content:`二义性文法`,id:`二义性文法`},{content:`一对多:`},{content:`最左推导与最右推导得出的分析树不一致`},{content:`若给定文法 G, 对于句子 s, 其有 2 种不同的分析树, 则称 G 是二义性文法`},{content:`若一个上下文无关语言的所有文法都是二义性文法, 则称此语言是先天二义语言`},{content:`文法重写`,id:`文法重写`},{content:"> 消除 + 与 `*` 的二义性, 如 3+4`*`5"},{content:`优先级与结合性`,id:`优先级与结合性`},{content:`声明优先级与结合性可在一定程度上消除文法的二义性`},{content:`文法规则`,id:`文法规则`},{content:`有害规则: 使文法产生二义性的规则`},{content:`多余规则: 不可达/不可终止的规则`},{content:`2 型文法的 ε 规则: 当语言中不含有 ε 符号串, 则一定存在终结符集不含有 ε 的等价文法(代入法消除 ε)`},{content:"保证非终结符 A 的有效性: `S -*> αAβ, A -+> t`."}],o=e=>[{depth:2,url:`#structure`,title:n.jsx(n.Fragment,{children:`Structure`})},{depth:2,url:`#符号与符号串`,title:n.jsx(n.Fragment,{children:`符号与符号串`})},{depth:2,url:`#文法与语言的形式化表示`,title:n.jsx(n.Fragment,{children:`文法与语言的形式化表示`})},{depth:2,url:`#乔姆斯基文法体系`,title:n.jsx(n.Fragment,{children:`乔姆斯基文法体系`})},{depth:2,url:`#上下文无关文法`,title:n.jsx(n.Fragment,{children:`上下文无关文法`})},{depth:3,url:`#文法表示`,title:n.jsx(n.Fragment,{children:`文法表示`})},{depth:3,url:`#形式化表示`,title:n.jsx(n.Fragment,{children:`形式化表示`})},{depth:4,url:`#简易表示`,title:n.jsx(n.Fragment,{children:`简易表示`})},{depth:4,url:`#巴科斯范式`,title:n.jsx(n.Fragment,{children:`巴科斯范式`})},{depth:2,url:`#正规文法`,title:n.jsx(n.Fragment,{children:`正规文法`})},{depth:2,url:`#regular-expressions`,title:n.jsx(n.Fragment,{children:`Regular Expressions`})},{depth:3,url:`#基本定义`,title:n.jsx(n.Fragment,{children:`基本定义`})},{depth:3,url:`#形式表示`,title:n.jsx(n.Fragment,{children:`形式表示`})},{depth:3,url:`#正则语法糖`,title:n.jsx(n.Fragment,{children:`正则语法糖`})},{depth:2,url:`#分析树`,title:n.jsx(n.Fragment,{children:`分析树`})},{depth:3,url:`#推导类型`,title:n.jsx(n.Fragment,{children:`推导类型`})},{depth:3,url:`#句型分析`,title:n.jsx(n.Fragment,{children:`句型分析`})},{depth:3,url:`#meaning-function`,title:n.jsx(n.Fragment,{children:`Meaning Function`})},{depth:3,url:`#二义性文法`,title:n.jsx(n.Fragment,{children:`二义性文法`})},{depth:4,url:`#文法重写`,title:n.jsx(n.Fragment,{children:`文法重写`})},{depth:4,url:`#优先级与结合性`,title:n.jsx(n.Fragment,{children:`优先级与结合性`})},{depth:2,url:`#文法规则`,title:n.jsx(n.Fragment,{children:`文法规则`})}];function s(e){let t={blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,Mermaid:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`Mermaid`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r,{type:`info`,children:n.jsx(i,{children:n.jsx(a,{chart:`flowchart LR
    A["Program Code"] -->|Compiler| B["Executable"]
    C["Data"] -->|Executable| D["Output"]`})})}),`
`,n.jsx(t.h2,{id:`structure`,children:`Structure`}),`
`,n.jsx(t.p,{children:`Front-end:`}),`
`,n.jsx(a,{chart:`flowchart LR
    A["Src"] -->|Lexical Analysis| B["Tokens"]
    B -->|Syntax Analysis/Parsing| C["AST"]
    C -->|Semantic Analysis| D["Intermediate"]`}),`
`,n.jsx(t.p,{children:`Back-end:`}),`
`,n.jsx(a,{chart:`flowchart LR
    A["Intermediate"] -->|Optimization| B["Optimized"]
    B -->|Optimization| C["Further Optimized"]
    C -->|Code Generation| D["Dist"]`}),`
`,n.jsx(t.p,{children:`Details:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Lexical analysis (词法分析)`}),`
`,n.jsx(t.li,{children:`Syntax analysis/parsing (语法分析)`}),`
`,n.jsx(t.li,{children:`Semantic analysis (语义分析): type and scope`}),`
`,n.jsx(t.li,{children:`Optimization`}),`
`,n.jsx(t.li,{children:`Code generation: translate to other high level language/assembly code/machine code`}),`
`]}),`
`,n.jsx(t.h2,{id:`符号与符号串`,children:`符号与符号串`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`字母表/符号集: 元素的非空有穷集合`}),`
`,n.jsx(t.li,{children:`符号串: 字母表中的符号组成的任何有穷序列`}),`
`,n.jsx(t.li,{children:`固有头/尾: 非空首/尾子串`}),`
`,n.jsxs(t.li,{children:[`闭包: `,n.jsx(t.code,{children:`Σ* = Σ0 U Σ1 U ... U Σn ...`}),`.`]}),`
`,n.jsxs(t.li,{children:[`正闭包: `,n.jsx(t.code,{children:`Σ* = Σ1 U ... U Σn ...`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`文法与语言的形式化表示`,children:`文法与语言的形式化表示`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`文法 (Grammar): `,n.jsx(t.code,{children:`G = (Vn, Vt, P, S)`}),`, 非终结符集, 终结符集, 规则/产生式集, 开始符号.`]}),`
`,n.jsxs(t.li,{children:[`语言 (Language): `,n.jsx(t.code,{children:`L(G) = {x | S -> x, x <- Vt}`}),` 文法 G 一切句子的集合.`]}),`
`,n.jsx(t.li,{children:`句型: rhs of P, 句子: 不含非终结符的右部`}),`
`,n.jsxs(t.li,{children:[`直接推导: `,n.jsx(t.code,{children:`v -> w`}),`, 闭包推导: `,n.jsx(t.code,{children:`v -*> w`}),`, 正闭包推导: `,n.jsx(t.code,{children:`v -+> w`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`乔姆斯基文法体系`,children:`乔姆斯基文法体系`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`((((3)2)1)0)`}),`
`,n.jsx(t.li,{children:`0 型文法: 任意文法`}),`
`,n.jsx(t.li,{children:`1 型文法: 上下文有关文法(context sensitive) αAβ -> αηβ`}),`
`,n.jsx(t.li,{children:`2 型文法(语法工具): 上下文无关文法 A -> α`}),`
`,n.jsx(t.li,{children:`3 型文法(词法工具): 正规文法`}),`
`]}),`
`,n.jsx(t.h2,{id:`上下文无关文法`,children:`上下文无关文法`}),`
`,n.jsx(t.h3,{id:`文法表示`,children:`文法表示`}),`
`,n.jsx(t.p,{children:`G = (S, N, T, P):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`S: 开始符`}),`
`,n.jsx(t.li,{children:`N: 非终结符集合`}),`
`,n.jsx(t.li,{children:`T: 终结符集合`}),`
`,n.jsxs(t.li,{children:[`P: 产生式规则集合 X `,n.jsx(t.code,{children:`->`}),` beta1, beta2, ..., betaN, X `,n.jsx(t.code,{children:`<-`}),` N, beta `,n.jsx(t.code,{children:`<-`}),` N+T`]}),`
`]}),`
`,n.jsx(t.h3,{id:`形式化表示`,children:`形式化表示`}),`
`,n.jsx(t.h4,{id:`简易表示`,children:`简易表示`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Sentence </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Noun </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Verb Noun</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Noun </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">sheep</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  | </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tiger</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  | </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">grass</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  | </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">water</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Verb </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">eat</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  | </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">drink</span></span>`}})})}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`S: Sentence, N: Sentence/Verb/Noun, T: sheep/tiger/grass/water/eat/drink`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">E </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">num</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">id</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  |</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">E </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">E</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  |</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">E </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\`</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\` </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">E</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`S: E`}),`, `,n.jsx(t.code,{children:`N: E`}),`, `,n.jsx(t.code,{children:`T: num/id/+/*`}),`.`]}),`
`,n.jsx(t.h4,{id:`巴科斯范式`,children:`巴科斯范式`}),`
`,n.jsx(t.p,{children:`Backus-Naur Form:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`::=`}),`: `,n.jsx(t.code,{children:`被定义为`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`word`}),`: 字符本身.`]}),`
`,n.jsx(t.li,{children:`双引号外的字: 语法部分.`}),`
`,n.jsxs(t.li,{children:[`尖括号(`,n.jsx(t.code,{children:`< >`}),`): 必选项(非终结符).`]}),`
`,n.jsxs(t.li,{children:[`方括号(`,n.jsx(t.code,{children:`[ ]`}),`) : 0/1.`]}),`
`,n.jsxs(t.li,{children:[`大括号(`,n.jsx(t.code,{children:`{ }`}),`) : 0/n.`]}),`
`,n.jsxs(t.li,{children:[`竖线(`,n.jsx(t.code,{children:`|`}),`) : `,n.jsx(t.code,{children:`OR`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`正规文法`,children:`正规文法`}),`
`,n.jsx(t.p,{children:`正规文法可与正则语言相互转化:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`A -> aB|Ba`}),`
`,n.jsx(t.li,{children:`A -> a`}),`
`]}),`
`,n.jsx(t.h2,{id:`regular-expressions`,children:`Regular Expressions`}),`
`,n.jsx(t.h3,{id:`基本定义`,children:`基本定义`}),`
`,n.jsx(t.p,{children:`对于给定的字符集 C:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`空串 `,n.jsx(t.code,{children:`"\\0"`}),` 是正则表达式.`]}),`
`,n.jsxs(t.li,{children:[`任意 `,n.jsx(t.code,{children:`char <- C`}),` 是正则表达式.`]}),`
`,n.jsxs(t.li,{children:[`若 `,n.jsx(t.code,{children:`M`}),`, `,n.jsx(t.code,{children:`N`}),` 是正则表达式, 则 `,n.jsx(t.code,{children:`M|N = {M, N}`}),`,
`,n.jsx(t.code,{children:`MN = {mn|m <- M, n <- N}`}),`,
`,n.jsx(t.code,{children:`M* = {"\\0", M, MM, MMM, ...}`}),` (选择/连接/闭包) 也是正则表达式.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`形式表示`,children:`形式表示`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 具有顺序性</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">e </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;\\0&quot; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># basic definition</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">c </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># basic definition</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">e </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">e </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># recursive definition</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ee </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># recursive definition</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">e</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">* </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># recursive definition</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`正则语法糖`,children:`正则语法糖`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[a-z]`}),` : a|...|z`]}),`
`,n.jsx(t.li,{children:`c? : 0/1 个 c`}),`
`,n.jsx(t.li,{children:`c+ : 1/n 个 c`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`c{i, j}`}),` : i-j 个 c`]}),`
`,n.jsx(t.li,{children:`"a*" : a* 自身(非 Kleene Closure)`}),`
`,n.jsx(t.li,{children:`. : 除 '\\n' 外的任意字符`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 标识符</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">identifier </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/[a-z_]\\w*/gi</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// decimal integer</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">integer </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/(\\+|-)?(0|[1-9]\\d*)/g</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// decimal float</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">float </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/(\\+|-)?(0|[1-9]\\d*)?\\.\\d+/g</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`分析树`,children:`分析树`}),`
`,n.jsx(t.p,{children:`进行文法推导时生成的树:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`根 : 开始符`}),`
`,n.jsx(t.li,{children:`内部结点 : 非终结符`}),`
`,n.jsx(t.li,{children:`叶子结点 : 终结符`}),`
`,n.jsx(t.li,{children:`层 : 一步推导(优先级影响推导顺序)`}),`
`,n.jsx(t.li,{children:`叶子结点串: 最终表达式`}),`
`,n.jsx(t.li,{children:`后序遍历 : 最终结果`}),`
`]}),`
`,n.jsx(t.h3,{id:`推导类型`,children:`推导类型`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`最左推导(leftmost)`}),`
`,n.jsxs(t.li,{children:[`最右推导(rightmost)(`,n.jsx(t.strong,{children:`规范推导`}),`)`]}),`
`]}),`
`,n.jsx(t.h3,{id:`句型分析`,children:`句型分析`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`短语: 若 `,n.jsx(t.code,{children:`S -*> Aβ, A -+> α`}),`, 则称 α 是句型 αβ 相对于非终结符 A 的短语`]}),`
`,n.jsxs(t.li,{children:[`直接短语: `,n.jsx(t.code,{children:`S -*> Aβ, A -> α`}),`.`]}),`
`,n.jsxs(t.li,{children:[`一个右句型的直接短语称为该句型的句柄(用于`,n.jsx(t.strong,{children:`自下而上`}),`的归约分析)`]}),`
`,n.jsx(t.li,{children:`最左归约: 归约最左的句柄, 最右归约: 归约最右的句柄`}),`
`]}),`
`,n.jsx(t.h3,{id:`meaning-function`,children:`Meaning Function`}),`
`,n.jsx(t.p,{children:`多对一:`}),`
`,n.jsx(t.p,{children:`L(syntax) = semantic: 多个语法对应一个语义(不同形式的表达式对应同一个意思)`}),`
`,n.jsx(t.h3,{id:`二义性文法`,children:`二义性文法`}),`
`,n.jsx(t.p,{children:`一对多:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`最左推导与最右推导得出的分析树不一致`}),`
`,n.jsx(t.li,{children:`若给定文法 G, 对于句子 s, 其有 2 种不同的分析树, 则称 G 是二义性文法`}),`
`,n.jsx(t.li,{children:`若一个上下文无关语言的所有文法都是二义性文法, 则称此语言是先天二义语言`}),`
`]}),`
`,n.jsx(t.h4,{id:`文法重写`,children:`文法重写`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">E </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">E </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  |</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">T </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">F</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  |</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">F</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">F </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">num</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">id</span></span>`}})})}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsxs(t.p,{children:[`消除 + 与 `,n.jsx(t.code,{children:`*`}),` 的二义性, 如 3+4`,n.jsx(t.code,{children:`*`}),`5`]}),`
`]}),`
`,n.jsx(t.h4,{id:`优先级与结合性`,children:`优先级与结合性`}),`
`,n.jsx(t.p,{children:`声明优先级与结合性可在一定程度上消除文法的二义性`}),`
`,n.jsx(t.h2,{id:`文法规则`,children:`文法规则`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`有害规则: 使文法产生二义性的规则`}),`
`,n.jsx(t.li,{children:`多余规则: 不可达/不可终止的规则`}),`
`,n.jsx(t.li,{children:`2 型文法的 ε 规则: 当语言中不含有 ε 符号串, 则一定存在终结符集不含有 ε 的等价文法(代入法消除 ε)`}),`
`,n.jsxs(t.li,{children:[`保证非终结符 A 的有效性: `,n.jsx(t.code,{children:`S -*> αAβ, A -+> t`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};