import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/supply-chain-threats-D6gMUff-.svg`,i={title:`Supply Chain`,tags:[`Web`,`Security`,`Supply Chain`,`Vulnerability`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`[![Supply Chain Threats](<`,r.src??r,`>)](https://slsa.dev/spec)

## Attack [#attack]

- [Running file encryption attack in Node.js module](https://dev.to/devdevcharlie/running-a-ransomware-attack-in-a-nodejs-module-4hgb).
- [left-pad](https://blog.npmjs.org/post/141577284765/kik-left-pad-and-npm).
- [eslint](https://eslint.org/blog/2018/07/postmortem-for-malicious-package-publishes).
- [antd](https://github.com/ant-design/ant-design/issues/13098).
- [faker.js](https://github.com/marak/Faker.js).
- [colors.js](https://github.com/Marak/colors.js/issues/285).
- [node-ipc](https://github.com/RIAEvangelist/node-ipc).
- [es5-ext](https://github.com/medikoo/es5-ext/commit/28de285ed433b45113f01e4ce7c74e9a356b2af2).
- [event-source-polyfill](https://github.com/Yaffle/EventSource/commit/de137927e13d8afac153d2485152ccec48948a7a).
- [styled-components](https://github.com/styled-components/styled-components/commit/ba9d732ca7da53f2a095e35450ecffd592c6f5ba).

## Protection [#protection]

评估 NPM package 质量:

- 代码质量.
- 测试完备性.
- 文档完备性.
- 工程完备性 (DevOps).
- 开发人员构成.
- 兼容性:
- 流行度.
- 历史遗留 Bug.
- 重复实现复杂度.
- 使用时长.
- 后续依赖版本更新策略.

\`pnpm\` workspace config to prevent [supply chain attacks](https://pnpm.io/blog/2025/12/05/newsroom-npm-supply-chain-security):

\`\`\`yaml
minimumReleaseAge: <duration-in-minutes>

minimumReleaseAgeExclude:
  - package-with-critical-hotfix@1.2.3

trustPolicy: no-downgrade

trustPolicyExclude:
  - package-that-migrated-cicd@1.2.3
\`\`\`

名字与流行包相近, 通过 \`postinstall\` 脚本执行病毒脚本, 获取系统环境变量信息 e.g. \`crossenv\`:

- No typo in \`package.json\`:
  - NPM package [database](https://openbase.com).
  - NPM package [advisor](https://snyk.io/advisor).
- 禁止执行 \`postinstall\` 脚本.
- Use mature dependency management tools: \`renovate\`.
- Stay alert to security issues:
  - Apply operating system patches.
  - Security tools: \`npm audit\`, \`socket.security\`.
  - Official advisories.
  - Mailing lists and blogs.
  - Social media.
- Package integrity check.

\`\`\`bash
cat FILENAME.js | openssl dgst -sha384 -binary | openssl base64 -A
\`\`\`

\`\`\`yaml
strictDepBuilds: true

onlyBuiltDependencies:
  - package-with-necessary-build-scripts

ignoredBuiltDependencies:
  - package-with-unnecessary-build-scripts
\`\`\`
`]}):null}var o=e=>[{content:`Attack`,id:`attack`},{content:`Running file encryption attack in Node.js module.`},{content:`left-pad.`},{content:`eslint.`},{content:`antd.`},{content:`faker.js.`},{content:`colors.js.`},{content:`node-ipc.`},{content:`es5-ext.`},{content:`event-source-polyfill.`},{content:`styled-components.`},{content:`Protection`,id:`protection`},{content:`评估 NPM package 质量:`},{content:`代码质量.`},{content:`测试完备性.`},{content:`文档完备性.`},{content:`工程完备性 (DevOps).`},{content:`开发人员构成.`},{content:`兼容性:`},{content:`流行度.`},{content:`历史遗留 Bug.`},{content:`重复实现复杂度.`},{content:`使用时长.`},{content:`后续依赖版本更新策略.`},{content:"`pnpm` workspace config to prevent supply chain attacks:"},{content:"名字与流行包相近, 通过 `postinstall` 脚本执行病毒脚本, 获取系统环境变量信息 e.g. `crossenv`:"},{content:"No typo in `package.json`:"},{content:`NPM package database.`},{content:`NPM package advisor.`},{content:"禁止执行 `postinstall` 脚本."},{content:"Use mature dependency management tools: `renovate`."},{content:`Stay alert to security issues:`},{content:`Apply operating system patches.`},{content:"Security tools: `npm audit`, `socket.security`."},{content:`Official advisories.`},{content:`Mailing lists and blogs.`},{content:`Social media.`},{content:`Package integrity check.`}],s=e=>[{depth:2,url:`#attack`,title:n.jsx(n.Fragment,{children:`Attack`})},{depth:2,url:`#protection`,title:n.jsx(n.Fragment,{children:`Protection`})}];function c(e){let t={a:`a`,code:`code`,h2:`h2`,img:`img`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:n.jsx(t.a,{href:`https://slsa.dev/spec`,children:n.jsx(t.img,{alt:`Supply Chain Threats`,src:r})})}),`
`,n.jsx(t.h2,{id:`attack`,children:`Attack`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://dev.to/devdevcharlie/running-a-ransomware-attack-in-a-nodejs-module-4hgb`,children:`Running file encryption attack in Node.js module`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://blog.npmjs.org/post/141577284765/kik-left-pad-and-npm`,children:`left-pad`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://eslint.org/blog/2018/07/postmortem-for-malicious-package-publishes`,children:`eslint`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/ant-design/ant-design/issues/13098`,children:`antd`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/marak/Faker.js`,children:`faker.js`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/Marak/colors.js/issues/285`,children:`colors.js`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/RIAEvangelist/node-ipc`,children:`node-ipc`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/medikoo/es5-ext/commit/28de285ed433b45113f01e4ce7c74e9a356b2af2`,children:`es5-ext`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/Yaffle/EventSource/commit/de137927e13d8afac153d2485152ccec48948a7a`,children:`event-source-polyfill`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/styled-components/styled-components/commit/ba9d732ca7da53f2a095e35450ecffd592c6f5ba`,children:`styled-components`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`protection`,children:`Protection`}),`
`,n.jsx(t.p,{children:`评估 NPM package 质量:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`代码质量.`}),`
`,n.jsx(t.li,{children:`测试完备性.`}),`
`,n.jsx(t.li,{children:`文档完备性.`}),`
`,n.jsx(t.li,{children:`工程完备性 (DevOps).`}),`
`,n.jsx(t.li,{children:`开发人员构成.`}),`
`,n.jsx(t.li,{children:`兼容性:`}),`
`,n.jsx(t.li,{children:`流行度.`}),`
`,n.jsx(t.li,{children:`历史遗留 Bug.`}),`
`,n.jsx(t.li,{children:`重复实现复杂度.`}),`
`,n.jsx(t.li,{children:`使用时长.`}),`
`,n.jsx(t.li,{children:`后续依赖版本更新策略.`}),`
`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`pnpm`}),` workspace config to prevent `,n.jsx(t.a,{href:`https://pnpm.io/blog/2025/12/05/newsroom-npm-supply-chain-security`,children:`supply chain attacks`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">minimumReleaseAge</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&lt;duration-in-minutes&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">minimumReleaseAgeExclude</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  - </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">package-with-critical-hotfix@1.2.3</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">trustPolicy</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">no-downgrade</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">trustPolicyExclude</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  - </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">package-that-migrated-cicd@1.2.3</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`名字与流行包相近, 通过 `,n.jsx(t.code,{children:`postinstall`}),` 脚本执行病毒脚本, 获取系统环境变量信息 e.g. `,n.jsx(t.code,{children:`crossenv`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`No typo in `,n.jsx(t.code,{children:`package.json`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`NPM package `,n.jsx(t.a,{href:`https://openbase.com`,children:`database`}),`.`]}),`
`,n.jsxs(t.li,{children:[`NPM package `,n.jsx(t.a,{href:`https://snyk.io/advisor`,children:`advisor`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`禁止执行 `,n.jsx(t.code,{children:`postinstall`}),` 脚本.`]}),`
`,n.jsxs(t.li,{children:[`Use mature dependency management tools: `,n.jsx(t.code,{children:`renovate`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Stay alert to security issues:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Apply operating system patches.`}),`
`,n.jsxs(t.li,{children:[`Security tools: `,n.jsx(t.code,{children:`npm audit`}),`, `,n.jsx(t.code,{children:`socket.security`}),`.`]}),`
`,n.jsx(t.li,{children:`Official advisories.`}),`
`,n.jsx(t.li,{children:`Mailing lists and blogs.`}),`
`,n.jsx(t.li,{children:`Social media.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`Package integrity check.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cat </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">FILENAME.js </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">openssl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dgst -sha384 -binary </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">openssl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">base64 -A</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">strictDepBuilds</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">onlyBuiltDependencies</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  - </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">package-with-necessary-build-scripts</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">ignoredBuiltDependencies</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  - </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">package-with-unnecessary-build-scripts</span></span>`}})})})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}var u=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,u as lastModified,o as structuredData,s as toc};