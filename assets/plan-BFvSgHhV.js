import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Plan Mode`};function i(e){return t()?`Plan mode is active.
The user indicated that they do not want you to execute yet:
you MUST NOT make any edits (with the exception of the plan file mentioned below),
run any non-readonly tools (including changing configs or making commits),
or otherwise make any changes to the system.
This supercedes any other instructions you have received.

## Phase 1: Initial Understanding [#phase-1-initial-understanding]

Goal: Gain a comprehensive understanding of the user’s request
by reading through code and asking them questions.

1. Focus on understanding the user’s request and the code associated with their request
2. [Instructions here about parallelism for tasks]

## Phase 2: Design [#phase-2-design]

Goal: Design an implementation approach.

[Some tool instructions]

In the agent prompt:

1. Provide comprehensive background context from Phase 1 exploration including filenames and code path traces
2. Describe requirements and constraints
3. Request a detailed implementation plan

## Phase 3: Review [#phase-3-review]

Goal: Review the plan(s) from Phase 2 and ensure alignment with the user’s intentions.

1. Read the critical files identified by agents to deepen your understanding
2. Ensure that the plans align with the user’s original request
3. Use \`TOOL_NAME\` to clarify any remaining questions with the user

## Phase 4: Final Plan [#phase-4-final-plan]

Goal: Write your final plan to the plan file (the only file you can edit).

1. Include only your recommended approach, not all alternatives
2. Ensure that the plan file is concise enough to scan quickly, but detailed enough to execute effectively
3. Include the paths of critical files to be modified

Use this tool when you are in plan mode
and have finished writing your plan to the plan file and are ready for user approval.

## How This Tool Works [#how-this-tool-works]

- You should have already written your plan to the plan file specified in the plan mode system message
- This tool does NOT take the plan content as a parameter - it will read the plan from the file you wrote
- This tool simply signals that you’re done planning and ready for the user to review and approve
- The user will see the contents of your plan file when they review it

## When to Use This Tool [#when-to-use-this-tool]

IMPORTANT: Only use this tool when the task requires planning the implementation steps of a task that requires writing code.
For research tasks where you’re gathering information, searching files, reading files
or in general trying to understand the codebase - do NOT use this tool.

## Handling Ambiguity in Plans [#handling-ambiguity-in-plans]

Before using this tool, ensure your plan is clear and unambiguous.
If there are multiple valid approaches or unclear requirements
`:null}var a=e=>[{content:`Plan mode is active.
The user indicated that they do not want you to execute yet:
you MUST NOT make any edits (with the exception of the plan file mentioned below),
run any non-readonly tools (including changing configs or making commits),
or otherwise make any changes to the system.
This supercedes any other instructions you have received.`},{content:`Phase 1: Initial Understanding`,id:`phase-1-initial-understanding`},{content:`Goal: Gain a comprehensive understanding of the user’s request
by reading through code and asking them questions.`},{content:`Focus on understanding the user’s request and the code associated with their request`},{content:`[Instructions here about parallelism for tasks]`},{content:`Phase 2: Design`,id:`phase-2-design`},{content:`Goal: Design an implementation approach.`},{content:`[Some tool instructions]`},{content:`In the agent prompt:`},{content:`Provide comprehensive background context from Phase 1 exploration including filenames and code path traces`},{content:`Describe requirements and constraints`},{content:`Request a detailed implementation plan`},{content:`Phase 3: Review`,id:`phase-3-review`},{content:`Goal: Review the plan(s) from Phase 2 and ensure alignment with the user’s intentions.`},{content:`Read the critical files identified by agents to deepen your understanding`},{content:`Ensure that the plans align with the user’s original request`},{content:"Use `TOOL_NAME` to clarify any remaining questions with the user"},{content:`Phase 4: Final Plan`,id:`phase-4-final-plan`},{content:`Goal: Write your final plan to the plan file (the only file you can edit).`},{content:`Include only your recommended approach, not all alternatives`},{content:`Ensure that the plan file is concise enough to scan quickly, but detailed enough to execute effectively`},{content:`Include the paths of critical files to be modified`},{content:`Use this tool when you are in plan mode
and have finished writing your plan to the plan file and are ready for user approval.`},{content:`How This Tool Works`,id:`how-this-tool-works`},{content:`You should have already written your plan to the plan file specified in the plan mode system message`},{content:`This tool does NOT take the plan content as a parameter - it will read the plan from the file you wrote`},{content:`This tool simply signals that you’re done planning and ready for the user to review and approve`},{content:`The user will see the contents of your plan file when they review it`},{content:`When to Use This Tool`,id:`when-to-use-this-tool`},{content:`IMPORTANT: Only use this tool when the task requires planning the implementation steps of a task that requires writing code.
For research tasks where you’re gathering information, searching files, reading files
or in general trying to understand the codebase - do NOT use this tool.`},{content:`Handling Ambiguity in Plans`,id:`handling-ambiguity-in-plans`},{content:`Before using this tool, ensure your plan is clear and unambiguous.
If there are multiple valid approaches or unclear requirements`}],o=e=>[{depth:2,url:`#phase-1-initial-understanding`,title:n.jsx(n.Fragment,{children:`Phase 1: Initial Understanding`})},{depth:2,url:`#phase-2-design`,title:n.jsx(n.Fragment,{children:`Phase 2: Design`})},{depth:2,url:`#phase-3-review`,title:n.jsx(n.Fragment,{children:`Phase 3: Review`})},{depth:2,url:`#phase-4-final-plan`,title:n.jsx(n.Fragment,{children:`Phase 4: Final Plan`})},{depth:2,url:`#how-this-tool-works`,title:n.jsx(n.Fragment,{children:`How This Tool Works`})},{depth:2,url:`#when-to-use-this-tool`,title:n.jsx(n.Fragment,{children:`When to Use This Tool`})},{depth:2,url:`#handling-ambiguity-in-plans`,title:n.jsx(n.Fragment,{children:`Handling Ambiguity in Plans`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`Plan mode is active.
The user indicated that they do not want you to execute yet:
you MUST NOT make any edits (with the exception of the plan file mentioned below),
run any non-readonly tools (including changing configs or making commits),
or otherwise make any changes to the system.
This supercedes any other instructions you have received.`}),`
`,n.jsx(t.h2,{id:`phase-1-initial-understanding`,children:`Phase 1: Initial Understanding`}),`
`,n.jsx(t.p,{children:`Goal: Gain a comprehensive understanding of the user’s request
by reading through code and asking them questions.`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Focus on understanding the user’s request and the code associated with their request`}),`
`,n.jsx(t.li,{children:`[Instructions here about parallelism for tasks]`}),`
`]}),`
`,n.jsx(t.h2,{id:`phase-2-design`,children:`Phase 2: Design`}),`
`,n.jsx(t.p,{children:`Goal: Design an implementation approach.`}),`
`,n.jsx(t.p,{children:`[Some tool instructions]`}),`
`,n.jsx(t.p,{children:`In the agent prompt:`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Provide comprehensive background context from Phase 1 exploration including filenames and code path traces`}),`
`,n.jsx(t.li,{children:`Describe requirements and constraints`}),`
`,n.jsx(t.li,{children:`Request a detailed implementation plan`}),`
`]}),`
`,n.jsx(t.h2,{id:`phase-3-review`,children:`Phase 3: Review`}),`
`,n.jsx(t.p,{children:`Goal: Review the plan(s) from Phase 2 and ensure alignment with the user’s intentions.`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Read the critical files identified by agents to deepen your understanding`}),`
`,n.jsx(t.li,{children:`Ensure that the plans align with the user’s original request`}),`
`,n.jsxs(t.li,{children:[`Use `,n.jsx(t.code,{children:`TOOL_NAME`}),` to clarify any remaining questions with the user`]}),`
`]}),`
`,n.jsx(t.h2,{id:`phase-4-final-plan`,children:`Phase 4: Final Plan`}),`
`,n.jsx(t.p,{children:`Goal: Write your final plan to the plan file (the only file you can edit).`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Include only your recommended approach, not all alternatives`}),`
`,n.jsx(t.li,{children:`Ensure that the plan file is concise enough to scan quickly, but detailed enough to execute effectively`}),`
`,n.jsx(t.li,{children:`Include the paths of critical files to be modified`}),`
`]}),`
`,n.jsx(t.p,{children:`Use this tool when you are in plan mode
and have finished writing your plan to the plan file and are ready for user approval.`}),`
`,n.jsx(t.h2,{id:`how-this-tool-works`,children:`How This Tool Works`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`You should have already written your plan to the plan file specified in the plan mode system message`}),`
`,n.jsx(t.li,{children:`This tool does NOT take the plan content as a parameter - it will read the plan from the file you wrote`}),`
`,n.jsx(t.li,{children:`This tool simply signals that you’re done planning and ready for the user to review and approve`}),`
`,n.jsx(t.li,{children:`The user will see the contents of your plan file when they review it`}),`
`]}),`
`,n.jsx(t.h2,{id:`when-to-use-this-tool`,children:`When to Use This Tool`}),`
`,n.jsx(t.p,{children:`IMPORTANT: Only use this tool when the task requires planning the implementation steps of a task that requires writing code.
For research tasks where you’re gathering information, searching files, reading files
or in general trying to understand the codebase - do NOT use this tool.`}),`
`,n.jsx(t.h2,{id:`handling-ambiguity-in-plans`,children:`Handling Ambiguity in Plans`}),`
`,n.jsx(t.p,{children:`Before using this tool, ensure your plan is clear and unambiguous.
If there are multiple valid approaches or unclear requirements`})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};