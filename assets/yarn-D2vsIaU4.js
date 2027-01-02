import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Yarn`,tags:[`Web`,`Node.js`,`Package Manager`,`Yarn`]};function i(e){return t()?`## Berry [#berry]

Yarn [berry](https://yarnpkg.com/getting-started/migration):

\`\`\`bash
npm i -g yarn
cd project/
yarn set version berry
\`\`\`

Set up basic configuration \`.yarnrc.yml\`:

\`\`\`yaml
yarnPath: .yarn/releases/yarn-berry.cjs
nodeLinker: node-modules
npmPublishAccess: public
npmPublishRegistry: 'https://registry.npmjs.org'
npmRegistryServer: 'https://registry.npmjs.org'
\`\`\`

Update \`.gitignore\` file:

\`\`\`bash
.yarn/*
!.yarn/patches
!.yarn/releases
!.yarn/plugins
!.yarn/sdks
!.yarn/versions
.pnp/
.pnp.js
\`\`\`

## Configuration [#configuration]

\`\`\`bash
yarn config set nodeLinker node-modules --home
yarn config set npmPublishAccess public --home
yarn config set npmRegistryServer "https://registry.npmjs.org" --home
yarn config set yarnPath .yarn/releases/yarn-berry.cjs --home
yarn config set unsafeHttpWhitelist --json '["localhost", "*.example.com", "example.com"]'
\`\`\`

## Updates [#updates]

One line to update all deps in monorepo:

\`\`\`bash
yarn up @types/node
yarn up @types/react
yarn dedupe --strategy highest
\`\`\`

## Workspace [#workspace]

\`\`\`bash
yarn workspace packageName build
\`\`\`

## Plugin [#plugin]

\`\`\`bash
yarn plugin list
\`\`\`

## Patch [#patch]

Modify package in \`node_modules\` conveniently:

- Run \`yarn patch <package>\` will create copy of \`package\` to \`tmp/xfs-xxxxxxxx/user/\`.
- After modify source code of \`package\`,
  run \`yarn patch-commit /tmp/xfs-xxxxxxxx/user --save\`.

## References [#references]

- [Gatsby](https://github.com/gatsbyjs/gatsby):
  yarn 1 with \`.yarn/\` directory.
- [Redux ToolKit](https://github.com/reduxjs/redux-toolkit):
  yarn 2.
- [Babel](https://github.com/babel/babel):
  yarn 3.
- [StoryBook](https://github.com/storybookjs/storybook):
  yarn 3.
`:null}var a=e=>[{content:`Berry`,id:`berry`},{content:`Yarn berry:`},{content:"Set up basic configuration `.yarnrc.yml`:"},{content:"Update `.gitignore` file:"},{content:`Configuration`,id:`configuration`},{content:`Updates`,id:`updates`},{content:`One line to update all deps in monorepo:`},{content:`Workspace`,id:`workspace`},{content:`Plugin`,id:`plugin`},{content:`Patch`,id:`patch`},{content:"Modify package in `node_modules` conveniently:"},{content:"Run `yarn patch <package>` will create copy of `package` to `tmp/xfs-xxxxxxxx/user/`."},{content:"After modify source code of `package`,\nrun `yarn patch-commit /tmp/xfs-xxxxxxxx/user --save`."},{content:`References`,id:`references`},{content:"Gatsby:\nyarn 1 with `.yarn/` directory."},{content:`Redux ToolKit:
yarn 2.`},{content:`Babel:
yarn 3.`},{content:`StoryBook:
yarn 3.`}],o=e=>[{depth:2,url:`#berry`,title:n.jsx(n.Fragment,{children:`Berry`})},{depth:2,url:`#configuration`,title:n.jsx(n.Fragment,{children:`Configuration`})},{depth:2,url:`#updates`,title:n.jsx(n.Fragment,{children:`Updates`})},{depth:2,url:`#workspace`,title:n.jsx(n.Fragment,{children:`Workspace`})},{depth:2,url:`#plugin`,title:n.jsx(n.Fragment,{children:`Plugin`})},{depth:2,url:`#patch`,title:n.jsx(n.Fragment,{children:`Patch`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`berry`,children:`Berry`}),`
`,n.jsxs(t.p,{children:[`Yarn `,n.jsx(t.a,{href:`https://yarnpkg.com/getting-started/migration`,children:`berry`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i -g yarn</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cd </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">project/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yarn </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">set version berry</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Set up basic configuration `,n.jsx(t.code,{children:`.yarnrc.yml`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">yarnPath</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">.yarn/releases/yarn-berry.cjs</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">nodeLinker</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">node-modules</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">npmPublishAccess</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">public</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">npmPublishRegistry</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;https://registry.npmjs.org&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">npmRegistryServer</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;https://registry.npmjs.org&#x27;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Update `,n.jsx(t.code,{children:`.gitignore`}),` file:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.yarn/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.yarn/patches</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.yarn/releases</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.yarn/plugins</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.yarn/sdks</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.yarn/versions</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.pnp/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.pnp.js</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`configuration`,children:`Configuration`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yarn </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set nodeLinker node-modules --home</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yarn </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set npmPublishAccess public --home</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yarn </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set npmRegistryServer </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;https://registry.npmjs.org&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--home</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yarn </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set yarnPath .yarn/releases/yarn-berry.cjs --home</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yarn </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set unsafeHttpWhitelist --json </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;[&quot;localhost&quot;, &quot;*.example.com&quot;, &quot;example.com&quot;]&#x27;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`updates`,children:`Updates`}),`
`,n.jsx(t.p,{children:`One line to update all deps in monorepo:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yarn </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">up </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">types/node</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yarn </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">up </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">types/react</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yarn </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dedupe --strategy highest</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`workspace`,children:`Workspace`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yarn </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">workspace packageName build</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`plugin`,children:`Plugin`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yarn </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">plugin list</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`patch`,children:`Patch`}),`
`,n.jsxs(t.p,{children:[`Modify package in `,n.jsx(t.code,{children:`node_modules`}),` conveniently:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Run `,n.jsx(t.code,{children:`yarn patch <package>`}),` will create copy of `,n.jsx(t.code,{children:`package`}),` to `,n.jsx(t.code,{children:`tmp/xfs-xxxxxxxx/user/`}),`.`]}),`
`,n.jsxs(t.li,{children:[`After modify source code of `,n.jsx(t.code,{children:`package`}),`,
run `,n.jsx(t.code,{children:`yarn patch-commit /tmp/xfs-xxxxxxxx/user --save`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/gatsbyjs/gatsby`,children:`Gatsby`}),`:
yarn 1 with `,n.jsx(t.code,{children:`.yarn/`}),` directory.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/reduxjs/redux-toolkit`,children:`Redux ToolKit`}),`:
yarn 2.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/babel/babel`,children:`Babel`}),`:
yarn 3.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/storybookjs/storybook`,children:`StoryBook`}),`:
yarn 3.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};