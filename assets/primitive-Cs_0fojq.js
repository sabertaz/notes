import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/tc39-C2c9jGX_.png`,i={title:`Primitives`,tags:[`Web`,`JavaScript`,`ECMAScript`,`Primitive`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`## TC39 [#tc39]

[![TC39](<`,r.src??r,`>)](https://github.com/tc39/proposals)

- [Technical Committees 39](https://www.ecma-international.org/technical-committees/tc39)
- [TC39 Process](http://tc39.github.io/process-document)
- [ES2015](https://exploringjs.com/es6/ch_overviews.html)
- [WinterCG: Web-interoperable Runtime Community Group](https://github.com/wintercg)

JavaScript = ECMAScript + DOM + BOM:

- ECMAScript: ECMA-262.
- DOM: DOM Core + DOM HTML (\`document\`).
- BOM: Browser Object Model API (HTML5)
  (\`window\`/\`navigator\`/\`location\`/\`screen\`/\`performance\` etc).

## Types [#types]

Primitive data types:

- Undefined.
- Null.
- Boolean.
- Number.
- String.
- Symbol.
- BigInt.

## Undefined [#undefined]

- 对象属性未定义时, 该属性值为 \`undefined\`.
- 未初始化变量的初值为 \`undefined\` (表示等待被赋值).

## Null [#null]

当引用为空或引用对象不存在时, 值为 \`null\`.
\`null\` 值表示一个空对象指针.

:::danger[Null]

\`typeof null\` -> \`object\`.

:::

## Boolean [#boolean]

### Zero Value [#zero-value]

零值表达式:

- \`undefined\`.
- \`null\`.
- \`false\`.
- \`NaN\`.
- \`0\`
- \`0n\`.
- \`''\`.

### Conversion [#conversion]

| \`x\`         | \`Boolean(x)\`                   |
| ----------- | ------------------------------ |
| \`undefined\` | \`false\`                        |
| \`null\`      | \`false\`                        |
| \`boolean\`   | \`x\`                            |
| \`number\`    | \`0\` → \`false\`, \`NaN\` → \`false\` |
|             | Other numbers → \`true\`         |
| \`bigint\`    | \`0n\` → \`false\`                 |
|             | Other numbers → \`true\`         |
| \`string\`    | \`''\` → \`false\`                 |
|             | Other strings → \`true\`         |
| \`symbol\`    | \`true\`                         |
| \`object\`    | \`true\`                         |

## Wrapper Objects [#wrapper-objects]

Using the wrapper function without the new keyword
is a useful way of coercing a value into a primitive type.

\`\`\`ts
// Not recommended (primitive object wrapper):
const objectType = typeof new String(37) // object

// Safe (type coercion with wrapper function):
const stringType = typeof String(37) // string

// Object-wrapped string:
const falsy = new String(37) === '37' // false

// Type-coerced string:
const truthy = String(37) === '37' // true

// BAD!
const falseObject = new Boolean(false)
const result = falseObject && true
console.log(result) // true
console.log(typeof falseObject) // object
console.log(falseObject instanceof Boolean) // true

const prim = true
assert.equal(typeof prim, 'boolean')
assert.equal(prim instanceof Boolean, false)

const wrapped = Object(prim)
assert.equal(typeof wrapped, 'object')
assert.equal(wrapped instanceof Boolean, true)
assert.equal(wrapped.valueOf(), prim) // unwrap
\`\`\`

**Box and Unbox** for primitive values:

- 自动创建的原始值包装对象可以让原始值拥有对象的行为.
- 自动创建的原始值包装对象只存在于访问它的那行代码执行期间.
- 常数值**加括号**可转化为对象.
- 可以对 primitive values 进行 ES6 解构语法.

\`\`\`ts
const s1 = 'some text'
const s2 = s1.substring(2) // Call method on primitive string.
// let _s1 = new String(s1);
// const s2 = _s1.substring(2);
// _s1 = null;

const s3 = 'some text'
s3.color = 'red'
console.log(s3.color) // undefined
\`\`\`

\`\`\`ts
// primitive string
const greet = 'Hello there'
// primitive is converted to an object
// in order to use the split() method
const hello = greet.split(' ')[0] // "Hello"
// attempting to augment a primitive is not an error
greet.smile = true
// but it doesn't actually work
const undef = typeof greet.smile // "undefined"
\`\`\`

不使用 new 关键字,包装类构造函数返回值为基本类型

\`\`\`ts
const numberType = typeof Number(1) // "number"
const numberType = typeof Number('1') // "number"
const numberType = typeof Number(new Number()) // "number"
const stringType = typeof String(1) // "string"
const booleanType = typeof Boolean(1) // "boolean"
\`\`\`
`]}):null}var o=e=>[{content:`TC39`,id:`tc39`},{content:`Technical Committees 39`},{content:`TC39 Process`},{content:`ES2015`},{content:`WinterCG: Web-interoperable Runtime Community Group`},{content:`JavaScript = ECMAScript + DOM + BOM:`},{content:`ECMAScript: ECMA-262.`},{content:"DOM: DOM Core + DOM HTML (`document`)."},{content:"BOM: Browser Object Model API (HTML5)\n(`window`/`navigator`/`location`/`screen`/`performance` etc)."},{content:`Types`,id:`types`},{content:`Primitive data types:`},{content:`Undefined.`},{content:`Null.`},{content:`Boolean.`},{content:`Number.`},{content:`String.`},{content:`Symbol.`},{content:`BigInt.`},{content:`Undefined`,id:`undefined`},{content:"对象属性未定义时, 该属性值为 `undefined`."},{content:"未初始化变量的初值为 `undefined` (表示等待被赋值)."},{content:`Null`,id:`null`},{content:"当引用为空或引用对象不存在时, 值为 `null`.\n`null` 值表示一个空对象指针."},{content:"`typeof null` -> `object`."},{content:`Boolean`,id:`boolean`},{content:`Zero Value`,id:`zero-value`},{content:`零值表达式:`},{content:"`undefined`."},{content:"`null`."},{content:"`false`."},{content:"`NaN`."},{content:"`0`"},{content:"`0n`."},{content:"`''`."},{content:`Conversion`,id:`conversion`},{content:"| `x`         | `Boolean(x)` |\n| ----------- | ------------ |\n| `undefined` | `false`      |",table:`table-0`},{content:"| `x`    | `Boolean(x)` |\n| ------ | ------------ |\n| `null` | `false`      |",table:`table-0`},{content:"| `x`       | `Boolean(x)` |\n| --------- | ------------ |\n| `boolean` | `x`          |",table:`table-0`},{content:"| `x`      | `Boolean(x)`                   |\n| -------- | ------------------------------ |\n| `number` | `0` → `false`, `NaN` → `false` |",table:`table-0`},{content:"| `x` | `Boolean(x)`           |\n| --- | ---------------------- |\n|     | Other numbers → `true` |",table:`table-0`},{content:"| `x`      | `Boolean(x)`   |\n| -------- | -------------- |\n| `bigint` | `0n` → `false` |",table:`table-0`},{content:"| `x` | `Boolean(x)`           |\n| --- | ---------------------- |\n|     | Other numbers → `true` |",table:`table-0`},{content:"| `x`      | `Boolean(x)`   |\n| -------- | -------------- |\n| `string` | `''` → `false` |",table:`table-0`},{content:"| `x` | `Boolean(x)`           |\n| --- | ---------------------- |\n|     | Other strings → `true` |",table:`table-0`},{content:"| `x`      | `Boolean(x)` |\n| -------- | ------------ |\n| `symbol` | `true`       |",table:`table-0`},{content:"| `x`      | `Boolean(x)` |\n| -------- | ------------ |\n| `object` | `true`       |",table:`table-0`},{content:`Wrapper Objects`,id:`wrapper-objects`},{content:`Using the wrapper function without the new keyword
is a useful way of coercing a value into a primitive type.`},{content:`**Box and Unbox** for primitive values:`},{content:`自动创建的原始值包装对象可以让原始值拥有对象的行为.`},{content:`自动创建的原始值包装对象只存在于访问它的那行代码执行期间.`},{content:`常数值**加括号**可转化为对象.`},{content:`可以对 primitive values 进行 ES6 解构语法.`},{content:`不使用 new 关键字,包装类构造函数返回值为基本类型`}],s=e=>[{depth:2,url:`#tc39`,title:n.jsx(n.Fragment,{children:`TC39`})},{depth:2,url:`#types`,title:n.jsx(n.Fragment,{children:`Types`})},{depth:2,url:`#undefined`,title:n.jsx(n.Fragment,{children:`Undefined`})},{depth:2,url:`#null`,title:n.jsx(n.Fragment,{children:`Null`})},{depth:2,url:`#boolean`,title:n.jsx(n.Fragment,{children:`Boolean`})},{depth:3,url:`#zero-value`,title:n.jsx(n.Fragment,{children:`Zero Value`})},{depth:3,url:`#conversion`,title:n.jsx(n.Fragment,{children:`Conversion`})},{depth:2,url:`#wrapper-objects`,title:n.jsx(n.Fragment,{children:`Wrapper Objects`})}];function c(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{CalloutContainer:i,CalloutDescription:a,CalloutTitle:o}=t;return i||u(`CalloutContainer`,!0),a||u(`CalloutDescription`,!0),o||u(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`tc39`,children:`TC39`}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://github.com/tc39/proposals`,children:n.jsx(t.img,{alt:`TC39`,src:r})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.ecma-international.org/technical-committees/tc39`,children:`Technical Committees 39`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`http://tc39.github.io/process-document`,children:`TC39 Process`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://exploringjs.com/es6/ch_overviews.html`,children:`ES2015`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/wintercg`,children:`WinterCG: Web-interoperable Runtime Community Group`})}),`
`]}),`
`,n.jsx(t.p,{children:`JavaScript = ECMAScript + DOM + BOM:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`ECMAScript: ECMA-262.`}),`
`,n.jsxs(t.li,{children:[`DOM: DOM Core + DOM HTML (`,n.jsx(t.code,{children:`document`}),`).`]}),`
`,n.jsxs(t.li,{children:[`BOM: Browser Object Model API (HTML5)
(`,n.jsx(t.code,{children:`window`}),`/`,n.jsx(t.code,{children:`navigator`}),`/`,n.jsx(t.code,{children:`location`}),`/`,n.jsx(t.code,{children:`screen`}),`/`,n.jsx(t.code,{children:`performance`}),` etc).`]}),`
`]}),`
`,n.jsx(t.h2,{id:`types`,children:`Types`}),`
`,n.jsx(t.p,{children:`Primitive data types:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Undefined.`}),`
`,n.jsx(t.li,{children:`Null.`}),`
`,n.jsx(t.li,{children:`Boolean.`}),`
`,n.jsx(t.li,{children:`Number.`}),`
`,n.jsx(t.li,{children:`String.`}),`
`,n.jsx(t.li,{children:`Symbol.`}),`
`,n.jsx(t.li,{children:`BigInt.`}),`
`]}),`
`,n.jsx(t.h2,{id:`undefined`,children:`Undefined`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`对象属性未定义时, 该属性值为 `,n.jsx(t.code,{children:`undefined`}),`.`]}),`
`,n.jsxs(t.li,{children:[`未初始化变量的初值为 `,n.jsx(t.code,{children:`undefined`}),` (表示等待被赋值).`]}),`
`]}),`
`,n.jsx(t.h2,{id:`null`,children:`Null`}),`
`,n.jsxs(t.p,{children:[`当引用为空或引用对象不存在时, 值为 `,n.jsx(t.code,{children:`null`}),`.
`,n.jsx(t.code,{children:`null`}),` 值表示一个空对象指针.`]}),`
`,n.jsxs(i,{type:`error`,children:[n.jsx(o,{children:`Null`}),n.jsx(a,{children:n.jsxs(t.p,{children:[n.jsx(t.code,{children:`typeof null`}),` -> `,n.jsx(t.code,{children:`object`}),`.`]})})]}),`
`,n.jsx(t.h2,{id:`boolean`,children:`Boolean`}),`
`,n.jsx(t.h3,{id:`zero-value`,children:`Zero Value`}),`
`,n.jsx(t.p,{children:`零值表达式:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`undefined`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`null`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`false`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`NaN`}),`.`]}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`0`})}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`0n`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`''`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`conversion`,children:`Conversion`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:n.jsx(t.code,{children:`x`})}),n.jsx(t.th,{children:n.jsx(t.code,{children:`Boolean(x)`})})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`undefined`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`false`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`null`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`false`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`boolean`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`x`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`number`})}),n.jsxs(t.td,{children:[n.jsx(t.code,{children:`0`}),` → `,n.jsx(t.code,{children:`false`}),`, `,n.jsx(t.code,{children:`NaN`}),` → `,n.jsx(t.code,{children:`false`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{}),n.jsxs(t.td,{children:[`Other numbers → `,n.jsx(t.code,{children:`true`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`bigint`})}),n.jsxs(t.td,{children:[n.jsx(t.code,{children:`0n`}),` → `,n.jsx(t.code,{children:`false`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{}),n.jsxs(t.td,{children:[`Other numbers → `,n.jsx(t.code,{children:`true`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`string`})}),n.jsxs(t.td,{children:[n.jsx(t.code,{children:`''`}),` → `,n.jsx(t.code,{children:`false`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{}),n.jsxs(t.td,{children:[`Other strings → `,n.jsx(t.code,{children:`true`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`symbol`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`true`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`object`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`true`})})]})]})]}),`
`,n.jsx(t.h2,{id:`wrapper-objects`,children:`Wrapper Objects`}),`
`,n.jsx(t.p,{children:`Using the wrapper function without the new keyword
is a useful way of coercing a value into a primitive type.`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Not recommended (primitive object wrapper):</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">objectType </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typeof new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">37</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// object</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Safe (type coercion with wrapper function):</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stringType </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typeof </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">37</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// string</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Object-wrapped string:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">falsy </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">37</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;37&#x27; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// false</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Type-coerced string:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">truthy </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">37</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;37&#x27; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// true</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// BAD!</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">falseObject </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Boolean</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">falseObject </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// true</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typeof </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">falseObject</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// object</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">falseObject </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instanceof </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Boolean</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// true</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prim </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">assert</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">equal</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typeof </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prim</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;boolean&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">assert</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">equal</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prim </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instanceof </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Boolean</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wrapped </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Object</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prim</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">assert</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">equal</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typeof </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wrapped</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;object&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">assert</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">equal</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wrapped </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instanceof </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Boolean</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">assert</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">equal</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wrapped</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">valueOf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prim</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// unwrap</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.strong,{children:`Box and Unbox`}),` for primitive values:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`自动创建的原始值包装对象可以让原始值拥有对象的行为.`}),`
`,n.jsx(t.li,{children:`自动创建的原始值包装对象只存在于访问它的那行代码执行期间.`}),`
`,n.jsxs(t.li,{children:[`常数值`,n.jsx(t.strong,{children:`加括号`}),`可转化为对象.`]}),`
`,n.jsx(t.li,{children:`可以对 primitive values 进行 ES6 解构语法.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;some text&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">substring</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Call method on primitive string.</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// let _s1 = new String(s1);</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// const s2 = _s1.substring(2);</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// _s1 = null;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s3 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;some text&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">color </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;red&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">color</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// undefined</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// primitive string</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">greet </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Hello there&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// primitive is converted to an object</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// in order to use the split() method</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">hello </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">greet</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">split</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; &#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// &quot;Hello&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// attempting to augment a primitive is not an error</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">greet</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">smile </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// but it doesn&#x27;t actually work</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">undef </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typeof </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">greet</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">smile </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// &quot;undefined&quot;</span></span>`}})})}),`
`,n.jsx(t.p,{children:`不使用 new 关键字,包装类构造函数返回值为基本类型`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">numberType </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typeof </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Number</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// &quot;number&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">numberType </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typeof </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Number</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;1&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// &quot;number&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">numberType </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typeof </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Number</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Number</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// &quot;number&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stringType </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typeof </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// &quot;string&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">booleanType </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typeof </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Boolean</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// &quot;boolean&quot;</span></span>`}})})})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}function u(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var d=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,d as lastModified,o as structuredData,s as toc};