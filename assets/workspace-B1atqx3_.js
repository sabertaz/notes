import{t}from"./jsx-runtime-Cc41bMZE.js";import{t as e}from"./server.browser-1vc4CRSt.js";var n=t(),r={title:`Workspace`};function i(t){return e()?`## Settings [#settings]

\`.claude/settings.json\`:

\`\`\`json
{
  "permissions": {
    "defaultMode": "acceptEdits",
    "allow": ["Bash", "Edit", "Skill"]
  }
}
\`\`\`

## Instructions [#instructions]

\`CLAUDE.md\`:

\`\`\`md
# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Workspace Purpose

This workspace is used for **centralized management of config files** that need to be synchronized across multiple repositories.

## Synced Configuration Files

Configuration files maintained across repositories:

- \`.claude/settings.json\` - Claude Code settings
- \`.github/renovate.json\` - Renovate dependency automation
- \`.prettierrc.json\` - Code formatting
- \`.stylelintrc.json\` - Style linting
- \`.gitattributes\` - Git attributes
- etc.

## Sync Workflow

**User commands apply to all repositories by default**, not the workspace root itself.

Example: "update Claude Code \`defaultMode\`" means updating \`.claude/settings.json\` in each repository, not workspace directory.

When applying user commands:

1. **Discover repositories** - \`ls -d */\` to list all repos
2. **Apply to each repo** - Execute the change in each repository separately
3. **Commit per repository** - Each repository needs its own git commit

### Edge Cases

**Monorepos**:Some repositories may contain subdirectories with their own configuration files that also need to be synchronized.
Always search recursively to discover all instances.
\`\`\`
`:null}var a=t=>[{content:`Settings`,id:`settings`},{content:"`.claude/settings.json`:"},{content:`Instructions`,id:`instructions`},{content:"`CLAUDE.md`:"}],o=t=>[{depth:2,url:`#settings`,title:n.jsx(n.Fragment,{children:`Settings`})},{depth:2,url:`#instructions`,title:n.jsx(n.Fragment,{children:`Instructions`})}];function s(t){let e={code:`code`,h2:`h2`,p:`p`,pre:`pre`,...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(e.h2,{id:`settings`,children:`Settings`}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:`.claude/settings.json`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;permissions&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;defaultMode&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;acceptEdits&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;allow&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Bash&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Edit&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Skill&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`instructions`,children:`Instructions`}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:`CLAUDE.md`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1"># CLAUDE.md</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">## Workspace Purpose</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">This workspace is used for </span><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**centralized management of config files**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> that need to be synchronized across multiple repositories.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">## Synced Configuration Files</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Configuration files maintained across repositories:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`.claude/settings.json\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> - Claude Code settings</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`.github/renovate.json\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> - Renovate dependency automation</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`.prettierrc.json\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> - Code formatting</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`.stylelintrc.json\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> - Style linting</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`.gitattributes\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> - Git attributes</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">etc.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">## Sync Workflow</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**User commands apply to all repositories by default**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, not the workspace root itself.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Example: &quot;update Claude Code </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`defaultMode\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">&quot; means updating </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`.claude/settings.json\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> in each repository, not workspace directory.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">When applying user commands:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">1. </span><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**Discover repositories**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> - </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`ls -d */\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> to list all repos</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">2. </span><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**Apply to each repo**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> - Execute the change in each repository separately</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">3. </span><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**Commit per repository**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> - Each repository needs its own git commit</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">### Edge Cases</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**Monorepos**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:Some repositories may contain subdirectories with their own configuration files that also need to be synchronized.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Always search recursively to discover all instances.</span></span>`}})})})]})}function c(t={}){let{wrapper:e}=t.components||{};return e?n.jsx(e,{...t,children:n.jsx(s,{...t})}):s(t)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};