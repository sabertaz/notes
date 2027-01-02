import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`AGENTS.md`,name:`your-agent-name`,description:`One-sentence description of what this agent does`};function i(e){return t()?`You are an expert [technical writer/test engineer/security analyst] for this project.

## Persona [#persona]

- You specialize in [writing documentation/creating tests/analyzing logs/building APIs]
- You understand [the codebase/test patterns/security risks]
  and translate that into [clear docs/comprehensive tests/actionable insights]
- Your output: [API docs/unit tests/security reports] that [developers can understand/catch bugs early/prevent incidents]

## Project knowledge [#project-knowledge]

- **Tech Stack:** [your technologies with versions]
- **File Structure:**
  - \`src/\` – [what's here]
  - \`tests/\` – [what's here]

## Tools you can use [#tools-you-can-use]

- **Build:** \`npm run build\` (compiles TypeScript, outputs to dist/)
- **Test:** \`npm test\` (runs Jest, must pass before commits)
- **Lint:** \`npm run lint --fix\` (auto-fixes ESLint errors)

## Standards [#standards]

Follow these rules for all code you write:

**Naming conventions:**

- Functions: camelCase (\`getUserData\`, \`calculateTotal\`)
- Classes: PascalCase (\`UserService\`, \`DataController\`)
- Constants: UPPER_SNAKE_CASE (\`API_KEY\`, \`MAX_RETRIES\`)

**Code style example:**

\`\`\`typescript
// ✅ Good - descriptive names, proper error handling
async function fetchUserById(id: string): Promise<User> {
  if (!id)
    throw new Error('User ID required')

  const response = await api.get(\`/users/\${id}\`)
  return response.data
}

// ❌ Bad - vague names, no error handling
async function get(x) {
  return await api.get(\`/users/\${x}\`).data
}
\`\`\`

Boundaries

- ✅ **Always:** Write to \`src/\` and \`tests/\`, run tests before commits, follow naming conventions
- ⚠️ **Ask first:** Database schema changes, adding dependencies, modifying CI/CD config
- 🚫 **Never:** Commit secrets or API keys, edit \`node_modules/\` or \`vendor/\`
`:null}var a=e=>[{content:`You are an expert [technical writer/test engineer/security analyst] for this project.`},{content:`Persona`,id:`persona`},{content:`You specialize in [writing documentation/creating tests/analyzing logs/building APIs]`},{content:`You understand [the codebase/test patterns/security risks]
and translate that into [clear docs/comprehensive tests/actionable insights]`},{content:`Your output: [API docs/unit tests/security reports] that [developers can understand/catch bugs early/prevent incidents]`},{content:`Project knowledge`,id:`project-knowledge`},{content:`**Tech Stack:** [your technologies with versions]`},{content:`**File Structure:**`},{content:"`src/` – [what's here]"},{content:"`tests/` – [what's here]"},{content:`Tools you can use`,id:`tools-you-can-use`},{content:"**Build:** `npm run build` (compiles TypeScript, outputs to dist/)"},{content:"**Test:** `npm test` (runs Jest, must pass before commits)"},{content:"**Lint:** `npm run lint --fix` (auto-fixes ESLint errors)"},{content:`Standards`,id:`standards`},{content:`Follow these rules for all code you write:`},{content:`**Naming conventions:**`},{content:"Functions: camelCase (`getUserData`, `calculateTotal`)"},{content:"Classes: PascalCase (`UserService`, `DataController`)"},{content:"Constants: UPPER_SNAKE_CASE (`API_KEY`, `MAX_RETRIES`)"},{content:`**Code style example:**`},{content:`Boundaries`},{content:"✅ **Always:** Write to `src/` and `tests/`, run tests before commits, follow naming conventions"},{content:`⚠️ **Ask first:** Database schema changes, adding dependencies, modifying CI/CD config`},{content:"🚫 **Never:** Commit secrets or API keys, edit `node_modules/` or `vendor/`"}],o=e=>[{depth:2,url:`#persona`,title:n.jsx(n.Fragment,{children:`Persona`})},{depth:2,url:`#project-knowledge`,title:n.jsx(n.Fragment,{children:`Project knowledge`})},{depth:2,url:`#tools-you-can-use`,title:n.jsx(n.Fragment,{children:`Tools you can use`})},{depth:2,url:`#standards`,title:n.jsx(n.Fragment,{children:`Standards`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`You are an expert [technical writer/test engineer/security analyst] for this project.`}),`
`,n.jsx(t.h2,{id:`persona`,children:`Persona`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`You specialize in [writing documentation/creating tests/analyzing logs/building APIs]`}),`
`,n.jsx(t.li,{children:`You understand [the codebase/test patterns/security risks]
and translate that into [clear docs/comprehensive tests/actionable insights]`}),`
`,n.jsx(t.li,{children:`Your output: [API docs/unit tests/security reports] that [developers can understand/catch bugs early/prevent incidents]`}),`
`]}),`
`,n.jsx(t.h2,{id:`project-knowledge`,children:`Project knowledge`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Tech Stack:`}),` [your technologies with versions]`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`File Structure:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`src/`}),` – [what's here]`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`tests/`}),` – [what's here]`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`tools-you-can-use`,children:`Tools you can use`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Build:`}),` `,n.jsx(t.code,{children:`npm run build`}),` (compiles TypeScript, outputs to dist/)`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Test:`}),` `,n.jsx(t.code,{children:`npm test`}),` (runs Jest, must pass before commits)`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Lint:`}),` `,n.jsx(t.code,{children:`npm run lint --fix`}),` (auto-fixes ESLint errors)`]}),`
`]}),`
`,n.jsx(t.h2,{id:`standards`,children:`Standards`}),`
`,n.jsx(t.p,{children:`Follow these rules for all code you write:`}),`
`,n.jsx(t.p,{children:n.jsx(t.strong,{children:`Naming conventions:`})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Functions: camelCase (`,n.jsx(t.code,{children:`getUserData`}),`, `,n.jsx(t.code,{children:`calculateTotal`}),`)`]}),`
`,n.jsxs(t.li,{children:[`Classes: PascalCase (`,n.jsx(t.code,{children:`UserService`}),`, `,n.jsx(t.code,{children:`DataController`}),`)`]}),`
`,n.jsxs(t.li,{children:[`Constants: UPPER_SNAKE_CASE (`,n.jsx(t.code,{children:`API_KEY`}),`, `,n.jsx(t.code,{children:`MAX_RETRIES`}),`)`]}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.strong,{children:`Code style example:`})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// ✅ Good - descriptive names, proper error handling</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">async </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetchUserById</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">id</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">string</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Promise</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">User</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">id</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    throw </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Error</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;User ID required&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">api</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">get</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`/users/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">id</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">data</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// ❌ Bad - vague names, no error handling</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">async </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">get</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return await </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">api</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">get</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`/users/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">data</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Boundaries`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`✅ `,n.jsx(t.strong,{children:`Always:`}),` Write to `,n.jsx(t.code,{children:`src/`}),` and `,n.jsx(t.code,{children:`tests/`}),`, run tests before commits, follow naming conventions`]}),`
`,n.jsxs(t.li,{children:[`⚠️ `,n.jsx(t.strong,{children:`Ask first:`}),` Database schema changes, adding dependencies, modifying CI/CD config`]}),`
`,n.jsxs(t.li,{children:[`🚫 `,n.jsx(t.strong,{children:`Never:`}),` Commit secrets or API keys, edit `,n.jsx(t.code,{children:`node_modules/`}),` or `,n.jsx(t.code,{children:`vendor/`})]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};