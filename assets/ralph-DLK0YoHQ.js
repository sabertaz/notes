import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Ralph Loop`};function i(e){return t()?`## Paradigm [#paradigm]

Ralph loop [paradigm](https://mp.weixin.qq.com/s/K4ZUGBzT0s9RwFlaYcuHiA):

\`\`\`bash
scripts/ralph/
├── ralph.sh
├── prompt.md
├── prd.json
└── progress.txt
\`\`\`

## Prompt [#prompt]

1. Task.
2. Priority.
3. Feedback.
4. Progress Format.
5. Codebase Patterns.
6. Code Quality.
7. Stop Condition.
8. Loop.

## Your Task [#your-task]

1. Read \`scripts/ralph/prd.json\`
2. Read \`scripts/ralph/progress.txt\`
   (check Codebase Patterns first)
3. Check you're on the correct branch
4. Pick highest priority story
   where \`passes: false\`
5. Implement that ONE story
6. Run type check and tests
7. Update \`AGENTS.md\` files with learning and findings
8. Commit: \`feat: [ID] - [Title]\`
9. Update \`prd.json\`: \`passes: true\`
10. Append learning and findings to \`progress.txt\`

## Priority [#priority]

选择下一个任务时, 按以下顺序优先处理:

1. 架构决策和核心抽象
2. 模块之间的集成点
3. 未知的未知和探索性工作
4. 标准功能和实现
5. 抛光、清理和快速胜利
   在高风险工作上快速失败. 将简单的胜利留到后面.

## Feedback [#feedback]

在每次迭代中:

1. 实现功能
2. 运行类型检查: \`tsc --noEmit\`
3. 运行测试: \`npm test\`
4. 运行 Linter: \`npm run lint\`
5. 只有在所有检查通过后才提交

## Progress Format [#progress-format]

APPEND to \`progress.txt\`:

\`\`\`md
## [Date] - [Story ID]
- What was implemented
- Files changed
- **Learnings:**
  - Patterns discovered
  - Gotchas encountered
---
\`\`\`

## Codebase Patterns [#codebase-patterns]

Add reusable patterns to the TOP of \`progress.txt\`:

\`\`\`md
## Codebase Patterns
- Migrations: Use IF NOT EXISTS
- React: useRef<Timeout | null>(null)
\`\`\`

## Code Quality [#code-quality]

这是生产代码库. 请遵循:

- 使用 TypeScript 严格模式, 禁止 any 类型
- 每个函数都需要单元测试
- 遵循现有的文件结构和命名约定
- 提交前必须通过所有 lint 和类型检查

优先级: 可维护性 > 性能 > 快速交付

## Stop Condition [#stop-condition]

If ALL stories pass, reply:
\`<promise>COMPLETE</promise>\`
Otherwise end normally.

## Loop [#loop]

### Coverage [#coverage]

\`\`\`md
@coverage-report.txt
查找覆盖率报告中的未覆盖行。
为最关键未覆盖的代码路径编写测试。
再次运行覆盖率并更新 coverage-report.txt。
目标：至少 80% 覆盖率。
\`\`\`

### Linting [#linting]

\`\`\`md
运行：npm run lint
一次修复一个 Linting 错误。
再次运行 lint 以验证修复。
重复直到没有错误。
\`\`\`

### Entropy [#entropy]

\`\`\`md
扫描代码异味：未使用的导出、死代码、不一致的模式。
每次迭代修复一个问题。
在 progress.txt 中记录你更改的内容。
\`\`\`

## Scripts [#scripts]

\`\`\`bash
#!/bin/bash
set -e
MAX_ITERATIONS=\${1:-10}
SCRIPT_DIR="$(cd "$(dirname \\
  "\${BASH_SOURCE[0]}")" && pwd)"
echo "🚀 Starting Ralph"
for i in $(seq 1 $MAX_ITERATIONS); do
  echo "═══ Iteration $i ═══"
  OUTPUT=$(cat "$SCRIPT_DIR/prompt.md" \\
    | amp --dangerously-allow-all 2>&1 \\
    | tee /dev/stderr) || true
  if echo "$OUTPUT" | \\
    grep -q "<promise>COMPLETE</promise>"
  then
    echo "✅ Done!"
    exit 0
  fi
  sleep 2
done
echo "⚠️ Max iterations reached"
exit 1
\`\`\`

## PRD [#prd]

\`\`\`json
{
  "branchName": "ralph/feature",
  "userStories": [
    {
      "id": "US-001",
      "title": "Add login form",
      "acceptanceCriteria": [
        "Email/password fields",
        "Validates email format",
        "typecheck passes"
      ],
      "priority": 1,
      "passes": false,
      "notes": ""
    }
  ]
}
\`\`\`

## Progress [#progress]

\`\`\`plaintext
# Ralph Progress Log
Started: 2024-01-15
## Codebase Patterns
- Migrations: IF NOT EXISTS
- Types: Export from actions.ts
## Key Files
- db/schema.ts
- app/auth/actions.ts
---
## 2024-01-15 - US-001
- What was implemented: Added login form with email/password fields
- Files changed: app/auth/login.tsx, app/auth/actions.ts
- **Learnings:**
  - Patterns discovered: Use IF NOT EXISTS for migrations
  - Gotchas encountered: Need to handle email validation on both client and server
---
\`\`\`
`:null}var a=e=>[{content:`Paradigm`,id:`paradigm`},{content:`Ralph loop paradigm:`},{content:`Prompt`,id:`prompt`},{content:`Task.`},{content:`Priority.`},{content:`Feedback.`},{content:`Progress Format.`},{content:`Codebase Patterns.`},{content:`Code Quality.`},{content:`Stop Condition.`},{content:`Loop.`},{content:`Your Task`,id:`your-task`},{content:"Read `scripts/ralph/prd.json`"},{content:"Read `scripts/ralph/progress.txt`\n(check Codebase Patterns first)"},{content:`Check you're on the correct branch`},{content:"Pick highest priority story\nwhere `passes: false`"},{content:`Implement that ONE story`},{content:`Run type check and tests`},{content:"Update `AGENTS.md` files with learning and findings"},{content:"Commit: `feat: [ID] - [Title]`"},{content:"Update `prd.json`: `passes: true`"},{content:"Append learning and findings to `progress.txt`"},{content:`Priority`,id:`priority`},{content:`选择下一个任务时, 按以下顺序优先处理:`},{content:`架构决策和核心抽象`},{content:`模块之间的集成点`},{content:`未知的未知和探索性工作`},{content:`标准功能和实现`},{content:`抛光、清理和快速胜利
在高风险工作上快速失败. 将简单的胜利留到后面.`},{content:`Feedback`,id:`feedback`},{content:`在每次迭代中:`},{content:`实现功能`},{content:"运行类型检查: `tsc --noEmit`"},{content:"运行测试: `npm test`"},{content:"运行 Linter: `npm run lint`"},{content:`只有在所有检查通过后才提交`},{content:`Progress Format`,id:`progress-format`},{content:"APPEND to `progress.txt`:"},{content:`Codebase Patterns`,id:`codebase-patterns`},{content:"Add reusable patterns to the TOP of `progress.txt`:"},{content:`Code Quality`,id:`code-quality`},{content:`这是生产代码库. 请遵循:`},{content:`使用 TypeScript 严格模式, 禁止 any 类型`},{content:`每个函数都需要单元测试`},{content:`遵循现有的文件结构和命名约定`},{content:`提交前必须通过所有 lint 和类型检查`},{content:`优先级: 可维护性 > 性能 > 快速交付`},{content:`Stop Condition`,id:`stop-condition`},{content:`If ALL stories pass, reply:
\`<promise>COMPLETE</promise>\`
Otherwise end normally.`},{content:`Loop`,id:`loop`},{content:`Coverage`,id:`coverage`},{content:`Linting`,id:`linting`},{content:`Entropy`,id:`entropy`},{content:`Scripts`,id:`scripts`},{content:`PRD`,id:`prd`},{content:`Progress`,id:`progress`}],o=e=>[{depth:2,url:`#paradigm`,title:n.jsx(n.Fragment,{children:`Paradigm`})},{depth:2,url:`#prompt`,title:n.jsx(n.Fragment,{children:`Prompt`})},{depth:2,url:`#your-task`,title:n.jsx(n.Fragment,{children:`Your Task`})},{depth:2,url:`#priority`,title:n.jsx(n.Fragment,{children:`Priority`})},{depth:2,url:`#feedback`,title:n.jsx(n.Fragment,{children:`Feedback`})},{depth:2,url:`#progress-format`,title:n.jsx(n.Fragment,{children:`Progress Format`})},{depth:2,url:`#codebase-patterns`,title:n.jsx(n.Fragment,{children:`Codebase Patterns`})},{depth:2,url:`#code-quality`,title:n.jsx(n.Fragment,{children:`Code Quality`})},{depth:2,url:`#stop-condition`,title:n.jsx(n.Fragment,{children:`Stop Condition`})},{depth:2,url:`#loop`,title:n.jsx(n.Fragment,{children:`Loop`})},{depth:3,url:`#coverage`,title:n.jsx(n.Fragment,{children:`Coverage`})},{depth:3,url:`#linting`,title:n.jsx(n.Fragment,{children:`Linting`})},{depth:3,url:`#entropy`,title:n.jsx(n.Fragment,{children:`Entropy`})},{depth:2,url:`#scripts`,title:n.jsx(n.Fragment,{children:`Scripts`})},{depth:2,url:`#prd`,title:n.jsx(n.Fragment,{children:`PRD`})},{depth:2,url:`#progress`,title:n.jsx(n.Fragment,{children:`Progress`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`paradigm`,children:`Paradigm`}),`
`,n.jsxs(t.p,{children:[`Ralph loop `,n.jsx(t.a,{href:`https://mp.weixin.qq.com/s/K4ZUGBzT0s9RwFlaYcuHiA`,children:`paradigm`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scripts/ralph/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">├── </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ralph.sh</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">├── </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prompt.md</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">├── </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prd.json</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">└── </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">progress.txt</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`prompt`,children:`Prompt`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Task.`}),`
`,n.jsx(t.li,{children:`Priority.`}),`
`,n.jsx(t.li,{children:`Feedback.`}),`
`,n.jsx(t.li,{children:`Progress Format.`}),`
`,n.jsx(t.li,{children:`Codebase Patterns.`}),`
`,n.jsx(t.li,{children:`Code Quality.`}),`
`,n.jsx(t.li,{children:`Stop Condition.`}),`
`,n.jsx(t.li,{children:`Loop.`}),`
`]}),`
`,n.jsx(t.h2,{id:`your-task`,children:`Your Task`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`Read `,n.jsx(t.code,{children:`scripts/ralph/prd.json`})]}),`
`,n.jsxs(t.li,{children:[`Read `,n.jsx(t.code,{children:`scripts/ralph/progress.txt`}),`
(check Codebase Patterns first)`]}),`
`,n.jsx(t.li,{children:`Check you're on the correct branch`}),`
`,n.jsxs(t.li,{children:[`Pick highest priority story
where `,n.jsx(t.code,{children:`passes: false`})]}),`
`,n.jsx(t.li,{children:`Implement that ONE story`}),`
`,n.jsx(t.li,{children:`Run type check and tests`}),`
`,n.jsxs(t.li,{children:[`Update `,n.jsx(t.code,{children:`AGENTS.md`}),` files with learning and findings`]}),`
`,n.jsxs(t.li,{children:[`Commit: `,n.jsx(t.code,{children:`feat: [ID] - [Title]`})]}),`
`,n.jsxs(t.li,{children:[`Update `,n.jsx(t.code,{children:`prd.json`}),`: `,n.jsx(t.code,{children:`passes: true`})]}),`
`,n.jsxs(t.li,{children:[`Append learning and findings to `,n.jsx(t.code,{children:`progress.txt`})]}),`
`]}),`
`,n.jsx(t.h2,{id:`priority`,children:`Priority`}),`
`,n.jsx(t.p,{children:`选择下一个任务时, 按以下顺序优先处理:`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`架构决策和核心抽象`}),`
`,n.jsx(t.li,{children:`模块之间的集成点`}),`
`,n.jsx(t.li,{children:`未知的未知和探索性工作`}),`
`,n.jsx(t.li,{children:`标准功能和实现`}),`
`,n.jsx(t.li,{children:`抛光、清理和快速胜利
在高风险工作上快速失败. 将简单的胜利留到后面.`}),`
`]}),`
`,n.jsx(t.h2,{id:`feedback`,children:`Feedback`}),`
`,n.jsx(t.p,{children:`在每次迭代中:`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`实现功能`}),`
`,n.jsxs(t.li,{children:[`运行类型检查: `,n.jsx(t.code,{children:`tsc --noEmit`})]}),`
`,n.jsxs(t.li,{children:[`运行测试: `,n.jsx(t.code,{children:`npm test`})]}),`
`,n.jsxs(t.li,{children:[`运行 Linter: `,n.jsx(t.code,{children:`npm run lint`})]}),`
`,n.jsx(t.li,{children:`只有在所有检查通过后才提交`}),`
`]}),`
`,n.jsx(t.h2,{id:`progress-format`,children:`Progress Format`}),`
`,n.jsxs(t.p,{children:[`APPEND to `,n.jsx(t.code,{children:`progress.txt`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">## [Date] - [Story ID]</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">What was implemented</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Files changed</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-dark-font-weight:700;--shiki-light:#24292e;--shiki-light-font-weight:700">**Learnings:**</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">  - </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Patterns discovered</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">  - </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Gotchas encountered</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">---</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`codebase-patterns`,children:`Codebase Patterns`}),`
`,n.jsxs(t.p,{children:[`Add reusable patterns to the TOP of `,n.jsx(t.code,{children:`progress.txt`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">## Codebase Patterns</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Migrations: Use IF NOT EXISTS</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">React: useRef</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Timeout </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">| null</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">(null)</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`code-quality`,children:`Code Quality`}),`
`,n.jsx(t.p,{children:`这是生产代码库. 请遵循:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`使用 TypeScript 严格模式, 禁止 any 类型`}),`
`,n.jsx(t.li,{children:`每个函数都需要单元测试`}),`
`,n.jsx(t.li,{children:`遵循现有的文件结构和命名约定`}),`
`,n.jsx(t.li,{children:`提交前必须通过所有 lint 和类型检查`}),`
`]}),`
`,n.jsx(t.p,{children:`优先级: 可维护性 > 性能 > 快速交付`}),`
`,n.jsx(t.h2,{id:`stop-condition`,children:`Stop Condition`}),`
`,n.jsxs(t.p,{children:[`If ALL stories pass, reply:
`,n.jsx(t.code,{children:`<promise>COMPLETE</promise>`}),`
Otherwise end normally.`]}),`
`,n.jsx(t.h2,{id:`loop`,children:`Loop`}),`
`,n.jsx(t.h3,{id:`coverage`,children:`Coverage`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@coverage-report.txt</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">查找覆盖率报告中的未覆盖行。</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">为最关键未覆盖的代码路径编写测试。</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">再次运行覆盖率并更新 coverage-report.txt。</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">目标：至少 80% 覆盖率。</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`linting`,children:`Linting`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">运行：npm run lint</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">一次修复一个 Linting 错误。</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">再次运行 lint 以验证修复。</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">重复直到没有错误。</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`entropy`,children:`Entropy`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">扫描代码异味：未使用的导出、死代码、不一致的模式。</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">每次迭代修复一个问题。</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">在 progress.txt 中记录你更改的内容。</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`scripts`,children:`Scripts`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/bash</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">set </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-e</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">MAX_ITERATIONS</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">1:-10</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">SCRIPT_DIR</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">cd &quot;$(dirname \\</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &quot;\${BASH_SOURCE[0]}&quot;)&quot; &amp;&amp; pwd</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;🚀 Starting Ralph&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">seq </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$MAX_ITERATIONS</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;═══ Iteration </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$i</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"> ═══&quot;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  OUTPUT</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cat </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$SCRIPT_DIR</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/prompt.md&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">amp </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--dangerously-allow-all </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&amp;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tee </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/dev/stderr</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">true</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$OUTPUT</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-q </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&lt;promise&gt;COMPLETE&lt;/promise&gt;&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;✅ Done!&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    exit </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  fi</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  sleep </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">done</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;⚠️ Max iterations reached&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">exit </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`prd`,children:`PRD`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;branchName&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;ralph/feature&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;userStories&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;id&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;US-001&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;title&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Add login form&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;acceptanceCriteria&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        &quot;Email/password fields&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        &quot;Validates email format&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        &quot;typecheck passes&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      ]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;priority&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;passes&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;notes&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  ]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`progress`,children:`Progress`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"># Ralph Progress Log</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Started: 2024-01-15</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">## Codebase Patterns</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">- Migrations: IF NOT EXISTS</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">- Types: Export from actions.ts</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">## Key Files</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">- db/schema.ts</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">- app/auth/actions.ts</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">---</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">## 2024-01-15 - US-001</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">- What was implemented: Added login form with email/password fields</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">- Files changed: app/auth/login.tsx, app/auth/actions.ts</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">- **Learnings:**</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  - Patterns discovered: Use IF NOT EXISTS for migrations</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  - Gotchas encountered: Need to handle email validation on both client and server</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">---</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};