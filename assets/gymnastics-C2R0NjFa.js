import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Type Gymnastics`,tags:[`Web`,`TypeScript`,`Gymnastics`]};function i(e){return t()?`[Type programming](https://exploringjs.com/tackling-ts/ch_computing-with-types-overview.html):

| Level         | Environment  | Operands       | Operations    |
| ------------- | ------------ | -------------- | ------------- |
| Program level | Runtime      | Values         | Functions     |
| Type level    | Compile time | Specific types | Generic types |

| \`TypeScript\` Term         | Set Term                 |
| ------------------------- | ------------------------ |
| \`never\`                   | \`∅\` (Empty set)          |
| Literal type              | Single element set       |
| \`Value\` assignable to \`T\` | \`Value ∈ T\` (Member)     |
| \`T1\` assignable to \`T2\`   | \`T1 ⊆ T2\` (Subset)       |
| \`T1 extends T2\`           | \`T1 ⊆ T2\` (Subset)       |
| \`T1 \\| T2\`                | \`T1 ∪ T2\` (Union)        |
| \`T1 & T2\`                 | \`T1 ∩ T2\` (Intersection) |
| \`unknown\`                 | Universal set            |

## Types [#types]

- [Template literal types](./literal.md#template-literal).
- [Index signature](./signature.md#index-signature).
- [Mapped types](./mapped.md).
- [Conditional types](./conditional.md):
  - [Nested conditional types](./conditional.md#nested).
  - [Index conditional types](./conditional.md#index).
  - [Mapped conditional types](./conditional.md#mapped).
  - [Distributive conditional types](./conditional.md#distributive).
- \`infer\` [inference types](./narrowing.md#type-inference).
- \`...\` [rest types](./function.md#rest-parameters): \`Items extends [infer Head, ...infer Tail]\`.
- [Recursive types](./utility.md#recursive).

## Examples [#examples]

- \`PathOf<Form>\` complex recursive [types](https://mp.weixin.qq.com/s/KJdUdwbLN4g4M7xy34m-fA).
- Type-safe React router advanced [types](https://speakerdeck.com/zoontek/advanced-typescript-how-we-made-our-router-typesafe).

\`\`\`tsx
type PathSegments<Path extends string>
  = Path extends \`\${infer SegmentA}/\${infer SegmentB}\`
    ? ParamOnly<SegmentA> | PathSegments<SegmentB>
    : ParamOnly<Path>
type ParamOnly<Segment extends string> = Segment extends \`:\${infer Param}\`
  ? Param
  : never
type RouteParams<Path extends string> = {
  [Key in PathSegments<Path>]: string
}

interface RouteProps<Path extends string> {
  path: Path
  render: (routeProps: { match: { params: RouteParams<Path> } }) => void
}

export default function App() {
  return (
    <Route
      path="/user/:username"
      render={(routeProps) => {
        const params = routeProps.match.params
      }}
    />
  )
}
\`\`\`

## References [#references]

- Type [challenges](https://github.com/type-challenges/type-challenges).
- Type [gymnastics](https://github.com/g-plane/type-gymnastics).
- Type [trident](https://github.com/anuraghazra/type-trident).
`:null}var a=e=>[{content:`Type programming:`},{content:`| Level         | Environment | Operands | Operations |
| ------------- | ----------- | -------- | ---------- |
| Program level | Runtime     | Values   | Functions  |`,table:`table-0`},{content:`| Level      | Environment  | Operands       | Operations    |
| ---------- | ------------ | -------------- | ------------- |
| Type level | Compile time | Specific types | Generic types |`,table:`table-0`},{content:"| `TypeScript` Term | Set Term        |\n| ----------------- | --------------- |\n| `never`           | `∅` (Empty set) |",table:`table-1`},{content:`| \`TypeScript\` Term | Set Term           |
| ----------------- | ------------------ |
| Literal type      | Single element set |`,table:`table-1`},{content:"| `TypeScript` Term         | Set Term             |\n| ------------------------- | -------------------- |\n| `Value` assignable to `T` | `Value ∈ T` (Member) |",table:`table-1`},{content:"| `TypeScript` Term       | Set Term           |\n| ----------------------- | ------------------ |\n| `T1` assignable to `T2` | `T1 ⊆ T2` (Subset) |",table:`table-1`},{content:"| `TypeScript` Term | Set Term           |\n| ----------------- | ------------------ |\n| `T1 extends T2`   | `T1 ⊆ T2` (Subset) |",table:`table-1`},{content:"| `TypeScript` Term | Set Term          |\n| ----------------- | ----------------- |\n| `T1 \\| T2`        | `T1 ∪ T2` (Union) |",table:`table-1`},{content:"| `TypeScript` Term | Set Term                 |\n| ----------------- | ------------------------ |\n| `T1 & T2`         | `T1 ∩ T2` (Intersection) |",table:`table-1`},{content:"| `TypeScript` Term | Set Term      |\n| ----------------- | ------------- |\n| `unknown`         | Universal set |",table:`table-1`},{content:`Types`,id:`types`},{content:`Template literal types.`},{content:`Index signature.`},{content:`Mapped types.`},{content:`Conditional types:`},{content:`Nested conditional types.`},{content:`Index conditional types.`},{content:`Mapped conditional types.`},{content:`Distributive conditional types.`},{content:"`infer` inference types."},{content:"`...` rest types: `Items extends [infer Head, ...infer Tail]`."},{content:`Recursive types.`},{content:`Examples`,id:`examples`},{content:"`PathOf<Form>` complex recursive types."},{content:`Type-safe React router advanced types.`},{content:`References`,id:`references`},{content:`Type challenges.`},{content:`Type gymnastics.`},{content:`Type trident.`}],o=e=>[{depth:2,url:`#types`,title:n.jsx(n.Fragment,{children:`Types`})},{depth:2,url:`#examples`,title:n.jsx(n.Fragment,{children:`Examples`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://exploringjs.com/tackling-ts/ch_computing-with-types-overview.html`,children:`Type programming`}),`:`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:`Level`}),n.jsx(t.th,{children:`Environment`}),n.jsx(t.th,{children:`Operands`}),n.jsx(t.th,{children:`Operations`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Program level`}),n.jsx(t.td,{children:`Runtime`}),n.jsx(t.td,{children:`Values`}),n.jsx(t.td,{children:`Functions`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Type level`}),n.jsx(t.td,{children:`Compile time`}),n.jsx(t.td,{children:`Specific types`}),n.jsx(t.td,{children:`Generic types`})]})]})]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsxs(t.th,{children:[n.jsx(t.code,{children:`TypeScript`}),` Term`]}),n.jsx(t.th,{children:`Set Term`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`never`})}),n.jsxs(t.td,{children:[n.jsx(t.code,{children:`∅`}),` (Empty set)`]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`Literal type`}),n.jsx(t.td,{children:`Single element set`})]}),n.jsxs(t.tr,{children:[n.jsxs(t.td,{children:[n.jsx(t.code,{children:`Value`}),` assignable to `,n.jsx(t.code,{children:`T`})]}),n.jsxs(t.td,{children:[n.jsx(t.code,{children:`Value ∈ T`}),` (Member)`]})]}),n.jsxs(t.tr,{children:[n.jsxs(t.td,{children:[n.jsx(t.code,{children:`T1`}),` assignable to `,n.jsx(t.code,{children:`T2`})]}),n.jsxs(t.td,{children:[n.jsx(t.code,{children:`T1 ⊆ T2`}),` (Subset)`]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`T1 extends T2`})}),n.jsxs(t.td,{children:[n.jsx(t.code,{children:`T1 ⊆ T2`}),` (Subset)`]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`T1 | T2`})}),n.jsxs(t.td,{children:[n.jsx(t.code,{children:`T1 ∪ T2`}),` (Union)`]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`T1 & T2`})}),n.jsxs(t.td,{children:[n.jsx(t.code,{children:`T1 ∩ T2`}),` (Intersection)`]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`unknown`})}),n.jsx(t.td,{children:`Universal set`})]})]})]}),`
`,n.jsx(t.h2,{id:`types`,children:`Types`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/typescript/literal#template-literal`,children:`Template literal types`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/typescript/signature#index-signature`,children:`Index signature`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/typescript/mapped`,children:`Mapped types`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/typescript/conditional`,children:`Conditional types`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/typescript/conditional#nested`,children:`Nested conditional types`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/typescript/conditional#index`,children:`Index conditional types`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/typescript/conditional#mapped`,children:`Mapped conditional types`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/typescript/conditional#distributive`,children:`Distributive conditional types`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`infer`}),` `,n.jsx(t.a,{href:`/web/typescript/narrowing#type-inference`,children:`inference types`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`...`}),` `,n.jsx(t.a,{href:`/web/typescript/function#rest-parameters`,children:`rest types`}),`: `,n.jsx(t.code,{children:`Items extends [infer Head, ...infer Tail]`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/typescript/utility#recursive`,children:`Recursive types`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`PathOf<Form>`}),` complex recursive `,n.jsx(t.a,{href:`https://mp.weixin.qq.com/s/KJdUdwbLN4g4M7xy34m-fA`,children:`types`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Type-safe React router advanced `,n.jsx(t.a,{href:`https://speakerdeck.com/zoontek/advanced-typescript-how-we-made-our-router-typesafe`,children:`types`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">type </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">PathSegments</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Path </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">string</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  = </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Path </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">infer </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SegmentA</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">infer </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SegmentB</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    ? </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ParamOnly</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SegmentA</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">PathSegments</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SegmentB</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    : </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ParamOnly</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">type </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ParamOnly</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Segment </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">string</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; = </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Segment </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">infer </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Param</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  ? </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Param</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  : </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">never</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">type </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">RouteParams</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Path </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">string</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; = </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  [</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Key </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">PathSegments</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">string</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">interface </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">RouteProps</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Path </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">string</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  path</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Path</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  render</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">routeProps</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">match</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">params</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">RouteParams</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} }) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">void</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">default </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">App</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Route</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/user/:username&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      render</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">routeProps</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">params </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">routeProps</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">match</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">params</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      }}</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    /&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  )</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Type `,n.jsx(t.a,{href:`https://github.com/type-challenges/type-challenges`,children:`challenges`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Type `,n.jsx(t.a,{href:`https://github.com/g-plane/type-gymnastics`,children:`gymnastics`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Type `,n.jsx(t.a,{href:`https://github.com/anuraghazra/type-trident`,children:`trident`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};