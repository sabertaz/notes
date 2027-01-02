import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Modules`,tags:[`Web`,`TypeScript`,`Module`]};function i(e){return t()?`[Module types search](https://microsoft.github.io/TypeSearch):

| Declaration Type | Namespace | Type | Value |
| :--------------- | :-------- | :--- | :---- |
| Namespace        | X         |      | X     |
| Class            |           | X    | X     |
| Enum             |           | X    | X     |
| Interface        |           | X    |       |
| Type Alias       |           | X    |       |
| Function         |           |      | X     |
| Variable         |           |      | X     |

> **Value** means truly output JavaScript.

## Globals Definition [#globals-definition]

\`\`\`json
{
  "include": ["./src/**/*", "globals.d.ts", "index.d.ts"]
}
\`\`\`

\`\`\`ts
declare module '*.css'
// => import * as foo from './some/file.css';

declare module '*.png' {
  const value: unknown
  export = value
}
// => import logo from './logo.png';
// <img src={logo as string} />

declare module '*.jpg' {
  const value: unknown
  export = value
}
\`\`\`

\`globals.d.ts\`:

\`\`\`ts
// npm i -D @types/react @types/react-dom
declare global {
  namespace JSX {
    interface Element extends React.ReactElement<any, any> {}
    interface ElementClass extends React.Component<any> {
      render: () => React.ReactNode
    }
  }
}
\`\`\`

## Library Definition [#library-definition]

\`lib.d.ts\`:

\`\`\`json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["es6", "dom"]
  }
}
\`\`\`

## Namespace [#namespace]

Namespace aliases:

\`\`\`ts
import polygons = Shapes.Polygons

namespace Shapes {
  export namespace Polygons {
    export class Triangle {}
    export class Square {}
  }
}

const sq = new polygons.Square() // Same as 'new Shapes.Polygons.Square()'
\`\`\`

Library namespace declaration
with [declaration merging](https://www.typescriptlang.org/docs/handbook/declaration-merging.html#merging-namespaces-with-classes-functions-and-enums):

\`\`\`ts
export = React
export as namespace React

declare namespace React {
  type ElementType<P = any>
    = | {
      [K in keyof JSX.IntrinsicElements]: P extends JSX.IntrinsicElements[K]
        ? K
        : never
    }[keyof JSX.IntrinsicElements]
    | ComponentType<P>
}
\`\`\`

\`namespace\` compiles to \`IIFE\` pattern:

\`\`\`ts
namespace Utility {
  export function log(msg) {
    console.log(msg)
  }
  export function error(msg) {
    console.log(msg)
  }
}

;(function (Utility) {
  Utility.log = log
  Utility.log = error
})(Utility || (Utility = {}))
\`\`\`

:::caution[No Namespace]

Unless authoring DefinitelyTyped type definitions for existing package,
**do not use namespaces**.

Namespaces do not match up to modern JavaScript module semantics,
their automatic member assignments can make code confusing to read.

:::

## Module Resolution [#module-resolution]

### Classic Module Resolution [#classic-module-resolution]

\`import { a } from './module'\`:

- \`/root/src/folder/module.ts\`.
- \`/root/src/folder/module.d.ts\`.

\`import { a } from 'module'\`:

- \`/root/src/folder/module.ts\`.
- \`/root/src/folder/module.d.ts\`.
- \`/root/src/module.ts\`.
- \`/root/src/module.d.ts\`.
- \`/root/module.ts\`.
- \`/root/module.d.ts\`.
- \`/module.ts\`.
- \`/module.d.ts\`.

### Node Module Resolution [#node-module-resolution]

\`const x = require('./module')\`:

- \`/root/src/module.ts\`.
- \`/root/src/module.tsx\`.
- \`/root/src/module.d.ts\`.
- \`/root/src/module/package.json\` + \`{ "types": "lib/mainModule.ts" }\`
  = \`/root/src/module/lib/mainModule.ts\`.
- \`/root/src/module/index.ts\`.
- \`/root/src/module/index.tsx\`.
- \`/root/src/module/index.d.ts\`.

\`const x = require('module')\`:

- \`/root/src/node_modules/module.ts\`.
- \`/root/src/node_modules/module.tsx\`.
- \`/root/src/node_modules/module.d.ts\`.
- \`/root/src/node_modules/module/package.json\` (if it specifies a \`types\` property).
- \`/root/src/node_modules/@types/module.d.ts\`.
- \`/root/src/node_modules/module/index.ts\`.
- \`/root/src/node_modules/module/index.tsx\`.
- \`/root/src/node_modules/module/index.d.ts\`.
- \`/root/node_modules/module.ts\`.
- \`/root/node_modules/module.tsx\`.
- \`/root/node_modules/module.d.ts\`.
- \`/root/node_modules/module/package.json\` (if it specifies a \`types\` property).
- \`/root/node_modules/@types/module.d.ts\`.
- \`/root/node_modules/module/index.ts\`.
- \`/root/node_modules/module/index.tsx\`.
- \`/root/node_modules/module/index.d.ts\`.
- \`/node_modules/module.ts\`.
- \`/node_modules/module.tsx\`.
- \`/node_modules/module.d.ts\`.
- \`/node_modules/module/package.json\` (if it specifies a \`types\` property).
- \`/node_modules/@types/module.d.ts\`.
- \`/node_modules/module/index.ts\`.
- \`/node_modules/module/index.tsx\`.
- \`/node_modules/module/index.d.ts\`.
`:null}var a=e=>[{content:`Module types search:`},{content:`| Declaration Type | Namespace | Type | Value |
| ---------------- | --------- | ---- | ----- |
| Namespace        | X         |      | X     |`,table:`table-0`},{content:`| Declaration Type | Namespace | Type | Value |
| ---------------- | --------- | ---- | ----- |
| Class            |           | X    | X     |`,table:`table-0`},{content:`| Declaration Type | Namespace | Type | Value |
| ---------------- | --------- | ---- | ----- |
| Enum             |           | X    | X     |`,table:`table-0`},{content:`| Declaration Type | Namespace | Type | Value |
| ---------------- | --------- | ---- | ----- |
| Interface        |           | X    |       |`,table:`table-0`},{content:`| Declaration Type | Namespace | Type | Value |
| ---------------- | --------- | ---- | ----- |
| Type Alias       |           | X    |       |`,table:`table-0`},{content:`| Declaration Type | Namespace | Type | Value |
| ---------------- | --------- | ---- | ----- |
| Function         |           |      | X     |`,table:`table-0`},{content:`| Declaration Type | Namespace | Type | Value |
| ---------------- | --------- | ---- | ----- |
| Variable         |           |      | X     |`,table:`table-0`},{content:`> **Value** means truly output JavaScript.`},{content:`Globals Definition`,id:`globals-definition`},{content:"`globals.d.ts`:"},{content:`Library Definition`,id:`library-definition`},{content:"`lib.d.ts`:"},{content:`Namespace`,id:`namespace`},{content:`Namespace aliases:`},{content:`Library namespace declaration
with declaration merging:`},{content:"`namespace` compiles to `IIFE` pattern:"},{content:`Unless authoring DefinitelyTyped type definitions for existing package,
**do not use namespaces**.`},{content:`Namespaces do not match up to modern JavaScript module semantics,
their automatic member assignments can make code confusing to read.`},{content:`Module Resolution`,id:`module-resolution`},{content:`Classic Module Resolution`,id:`classic-module-resolution`},{content:"`import { a } from './module'`:"},{content:"`/root/src/folder/module.ts`."},{content:"`/root/src/folder/module.d.ts`."},{content:"`import { a } from 'module'`:"},{content:"`/root/src/folder/module.ts`."},{content:"`/root/src/folder/module.d.ts`."},{content:"`/root/src/module.ts`."},{content:"`/root/src/module.d.ts`."},{content:"`/root/module.ts`."},{content:"`/root/module.d.ts`."},{content:"`/module.ts`."},{content:"`/module.d.ts`."},{content:`Node Module Resolution`,id:`node-module-resolution`},{content:"`const x = require('./module')`:"},{content:"`/root/src/module.ts`."},{content:"`/root/src/module.tsx`."},{content:"`/root/src/module.d.ts`."},{content:'`/root/src/module/package.json` + `{ "types": "lib/mainModule.ts" }`\n= `/root/src/module/lib/mainModule.ts`.'},{content:"`/root/src/module/index.ts`."},{content:"`/root/src/module/index.tsx`."},{content:"`/root/src/module/index.d.ts`."},{content:"`const x = require('module')`:"},{content:"`/root/src/node_modules/module.ts`."},{content:"`/root/src/node_modules/module.tsx`."},{content:"`/root/src/node_modules/module.d.ts`."},{content:"`/root/src/node_modules/module/package.json` (if it specifies a `types` property)."},{content:"`/root/src/node_modules/@types/module.d.ts`."},{content:"`/root/src/node_modules/module/index.ts`."},{content:"`/root/src/node_modules/module/index.tsx`."},{content:"`/root/src/node_modules/module/index.d.ts`."},{content:"`/root/node_modules/module.ts`."},{content:"`/root/node_modules/module.tsx`."},{content:"`/root/node_modules/module.d.ts`."},{content:"`/root/node_modules/module/package.json` (if it specifies a `types` property)."},{content:"`/root/node_modules/@types/module.d.ts`."},{content:"`/root/node_modules/module/index.ts`."},{content:"`/root/node_modules/module/index.tsx`."},{content:"`/root/node_modules/module/index.d.ts`."},{content:"`/node_modules/module.ts`."},{content:"`/node_modules/module.tsx`."},{content:"`/node_modules/module.d.ts`."},{content:"`/node_modules/module/package.json` (if it specifies a `types` property)."},{content:"`/node_modules/@types/module.d.ts`."},{content:"`/node_modules/module/index.ts`."},{content:"`/node_modules/module/index.tsx`."},{content:"`/node_modules/module/index.d.ts`."}],o=e=>[{depth:2,url:`#globals-definition`,title:n.jsx(n.Fragment,{children:`Globals Definition`})},{depth:2,url:`#library-definition`,title:n.jsx(n.Fragment,{children:`Library Definition`})},{depth:2,url:`#namespace`,title:n.jsx(n.Fragment,{children:`Namespace`})},{depth:2,url:`#module-resolution`,title:n.jsx(n.Fragment,{children:`Module Resolution`})},{depth:3,url:`#classic-module-resolution`,title:n.jsx(n.Fragment,{children:`Classic Module Resolution`})},{depth:3,url:`#node-module-resolution`,title:n.jsx(n.Fragment,{children:`Node Module Resolution`})}];function s(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://microsoft.github.io/TypeSearch`,children:`Module types search`}),`:`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`Declaration Type`}),n.jsx(t.th,{style:{textAlign:`left`},children:`Namespace`}),n.jsx(t.th,{style:{textAlign:`left`},children:`Type`}),n.jsx(t.th,{style:{textAlign:`left`},children:`Value`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Namespace`}),n.jsx(t.td,{style:{textAlign:`left`},children:`X`}),n.jsx(t.td,{style:{textAlign:`left`}}),n.jsx(t.td,{style:{textAlign:`left`},children:`X`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Class`}),n.jsx(t.td,{style:{textAlign:`left`}}),n.jsx(t.td,{style:{textAlign:`left`},children:`X`}),n.jsx(t.td,{style:{textAlign:`left`},children:`X`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Enum`}),n.jsx(t.td,{style:{textAlign:`left`}}),n.jsx(t.td,{style:{textAlign:`left`},children:`X`}),n.jsx(t.td,{style:{textAlign:`left`},children:`X`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Interface`}),n.jsx(t.td,{style:{textAlign:`left`}}),n.jsx(t.td,{style:{textAlign:`left`},children:`X`}),n.jsx(t.td,{style:{textAlign:`left`}})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Type Alias`}),n.jsx(t.td,{style:{textAlign:`left`}}),n.jsx(t.td,{style:{textAlign:`left`},children:`X`}),n.jsx(t.td,{style:{textAlign:`left`}})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Function`}),n.jsx(t.td,{style:{textAlign:`left`}}),n.jsx(t.td,{style:{textAlign:`left`}}),n.jsx(t.td,{style:{textAlign:`left`},children:`X`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Variable`}),n.jsx(t.td,{style:{textAlign:`left`}}),n.jsx(t.td,{style:{textAlign:`left`}}),n.jsx(t.td,{style:{textAlign:`left`},children:`X`})]})]})]}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsxs(t.p,{children:[n.jsx(t.strong,{children:`Value`}),` means truly output JavaScript.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`globals-definition`,children:`Globals Definition`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;include&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./src/**/*&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;globals.d.ts&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;index.d.ts&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">declare module </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;*.css&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// =&gt; import * as foo from &#x27;./some/file.css&#x27;;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">declare module </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;*.png&#x27; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unknown</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// =&gt; import logo from &#x27;./logo.png&#x27;;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// &lt;img src={logo as string} /&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">declare module </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;*.jpg&#x27; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unknown</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`globals.d.ts`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// npm i -D @types/react @types/react-dom</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">declare global </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  namespace </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">JSX </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    interface </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Element </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">React</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">ReactElement</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">any</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">any</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{}</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    interface </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ElementClass </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">React</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Component</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">any</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      render</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">React</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">ReactNode</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`library-definition`,children:`Library Definition`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`lib.d.ts`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;compilerOptions&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;target&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;es5&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;lib&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;es6&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dom&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`namespace`,children:`Namespace`}),`
`,n.jsx(t.p,{children:`Namespace aliases:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">polygons </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Shapes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Polygons</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Shapes </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Polygons </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Triangle </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{}</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Square </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{}</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sq </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">polygons</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Square</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Same as &#x27;new Shapes.Polygons.Square()&#x27;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Library namespace declaration
with `,n.jsx(t.a,{href:`https://www.typescriptlang.org/docs/handbook/declaration-merging.html#merging-namespaces-with-classes-functions-and-enums`,children:`declaration merging`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">React</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">as namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">React</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">declare namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">React </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  type </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ElementType</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">P </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">any</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    = | </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      [</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">K </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in keyof </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">JSX</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">IntrinsicElements</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">P </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">JSX</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">IntrinsicElements</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">K</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        ? </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">K</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        : </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">never</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }[</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">keyof </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">JSX</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">IntrinsicElements</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ComponentType</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">P</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`namespace`}),` compiles to `,n.jsx(t.code,{children:`IIFE`}),` pattern:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Utility </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">msg</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">msg</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">error</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">msg</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">msg</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Utility</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  Utility</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">log </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">log</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  Utility</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">log </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">error</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Utility </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Utility </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{}))</span></span>`}})})}),`
`,n.jsxs(r,{type:`warning`,children:[n.jsx(a,{children:`No Namespace`}),n.jsxs(i,{children:[n.jsxs(t.p,{children:[`Unless authoring DefinitelyTyped type definitions for existing package,
`,n.jsx(t.strong,{children:`do not use namespaces`}),`.`]}),n.jsx(t.p,{children:`Namespaces do not match up to modern JavaScript module semantics,
their automatic member assignments can make code confusing to read.`})]})]}),`
`,n.jsx(t.h2,{id:`module-resolution`,children:`Module Resolution`}),`
`,n.jsx(t.h3,{id:`classic-module-resolution`,children:`Classic Module Resolution`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`import { a } from './module'`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/folder/module.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/folder/module.d.ts`}),`.`]}),`
`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`import { a } from 'module'`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/folder/module.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/folder/module.d.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/module.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/module.d.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/module.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/module.d.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/module.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/module.d.ts`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`node-module-resolution`,children:`Node Module Resolution`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`const x = require('./module')`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/module.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/module.tsx`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/module.d.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/module/package.json`}),` + `,n.jsx(t.code,{children:`{ "types": "lib/mainModule.ts" }`}),`
= `,n.jsx(t.code,{children:`/root/src/module/lib/mainModule.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/module/index.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/module/index.tsx`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/module/index.d.ts`}),`.`]}),`
`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`const x = require('module')`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/node_modules/module.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/node_modules/module.tsx`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/node_modules/module.d.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/node_modules/module/package.json`}),` (if it specifies a `,n.jsx(t.code,{children:`types`}),` property).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/node_modules/@types/module.d.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/node_modules/module/index.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/node_modules/module/index.tsx`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/src/node_modules/module/index.d.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/node_modules/module.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/node_modules/module.tsx`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/node_modules/module.d.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/node_modules/module/package.json`}),` (if it specifies a `,n.jsx(t.code,{children:`types`}),` property).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/node_modules/@types/module.d.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/node_modules/module/index.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/node_modules/module/index.tsx`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/root/node_modules/module/index.d.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/node_modules/module.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/node_modules/module.tsx`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/node_modules/module.d.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/node_modules/module/package.json`}),` (if it specifies a `,n.jsx(t.code,{children:`types`}),` property).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/node_modules/@types/module.d.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/node_modules/module/index.ts`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/node_modules/module/index.tsx`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/node_modules/module/index.d.ts`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};