import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Transactions`,tags:[`CS`,`Database`,`ACID`,`Transaction`,`Integrity`,`Trigger`]};function i(e){return t()?`- A sequence of one or more SQL operations treated as a unit
- Target: concurrency and failures recovery

## Standard [#standard]

- all or nothing(atomicity)
- transaction begins automatically on first SQL statement
- on "commit": old transaction ends, new one begins
- on session termination: current transaction ends
- "AutoCommit" turns each statement into transaction

## ACID [#acid]

- Atomicity(Logging)
- Consistency
- Isolation: guarantee serializability(Locking)
- Durability(Logging)

### Isolation Level [#isolation-level]

weaker isolation level: read uncommitted < read committed < repeatable read < serializable

- increased concurrency + decreased overhead = increased performance
- weaker consistency guarantees
- some system default: repeatable read

\`\`\`sql
SET TRANSACTION READ ONLY;
SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;
\`\`\`

## Integrity Constraints [#integrity-constraints]

\`\`\`sql
CREATE TABLE TableName (
    ... PRIMARY KEY,
    ... UNIQUE,
    ... CHECK (Condition),
    ... references TableName(ForeignKey),
    ... references TableName(ForeignKey) ON DELETE/UPDATE RESTRICT/SET NULL/CASCADE,
    ... ,
    PRIMARY KEY (Attr1, Attr2, ...),
    UNIQUE (Attr1, Attr2, ...),
    CHECK (Condition),
    FOREIGN KEY (Attr1, Attr2, ...) references
      TableName(Bttr1, Bttr2, ...) [ ON ... (default RESTRICT) ]
);

CREATE ASSERTION AssertionName
CHECK (Condition);
\`\`\`

## Triggers [#triggers]

DBMS level constraints:

\`\`\`sql
CREATE TRIGGER TriggerName
BEFORE|AFTER|INSTEAD OF Events(INSERT/UPDATE OF/DELETE ON TableName)
[ referencing-variables ]
[ FOR EACH ROW ]
WHEN ( Condition )
[ BEGIN ]
Action
[ END ];

CREATE TRIGGER Cascade
After DELETE ON S
REFERENCING OLD ROW AS O
FOR EACH ROW
DELETE FROM R WHERE A = O.B (R.A = S.B)

CREATE TRIGGER Cascade
After DELETE ON S
REFERENCING OLD TABLE AS OT
DELETE FROM R WHERE A IN (SELECT B FROM BT)
\`\`\`
`:null}var a=e=>[{content:`A sequence of one or more SQL operations treated as a unit`},{content:`Target: concurrency and failures recovery`},{content:`Standard`,id:`standard`},{content:`all or nothing(atomicity)`},{content:`transaction begins automatically on first SQL statement`},{content:`on "commit": old transaction ends, new one begins`},{content:`on session termination: current transaction ends`},{content:`"AutoCommit" turns each statement into transaction`},{content:`ACID`,id:`acid`},{content:`Atomicity(Logging)`},{content:`Consistency`},{content:`Isolation: guarantee serializability(Locking)`},{content:`Durability(Logging)`},{content:`Isolation Level`,id:`isolation-level`},{content:`weaker isolation level: read uncommitted < read committed < repeatable read < serializable`},{content:`increased concurrency + decreased overhead = increased performance`},{content:`weaker consistency guarantees`},{content:`some system default: repeatable read`},{content:`Integrity Constraints`,id:`integrity-constraints`},{content:`Triggers`,id:`triggers`},{content:`DBMS level constraints:`}],o=e=>[{depth:2,url:`#standard`,title:n.jsx(n.Fragment,{children:`Standard`})},{depth:2,url:`#acid`,title:n.jsx(n.Fragment,{children:`ACID`})},{depth:3,url:`#isolation-level`,title:n.jsx(n.Fragment,{children:`Isolation Level`})},{depth:2,url:`#integrity-constraints`,title:n.jsx(n.Fragment,{children:`Integrity Constraints`})},{depth:2,url:`#triggers`,title:n.jsx(n.Fragment,{children:`Triggers`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`A sequence of one or more SQL operations treated as a unit`}),`
`,n.jsx(t.li,{children:`Target: concurrency and failures recovery`}),`
`]}),`
`,n.jsx(t.h2,{id:`standard`,children:`Standard`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`all or nothing(atomicity)`}),`
`,n.jsx(t.li,{children:`transaction begins automatically on first SQL statement`}),`
`,n.jsx(t.li,{children:`on "commit": old transaction ends, new one begins`}),`
`,n.jsx(t.li,{children:`on session termination: current transaction ends`}),`
`,n.jsx(t.li,{children:`"AutoCommit" turns each statement into transaction`}),`
`]}),`
`,n.jsx(t.h2,{id:`acid`,children:`ACID`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Atomicity(Logging)`}),`
`,n.jsx(t.li,{children:`Consistency`}),`
`,n.jsx(t.li,{children:`Isolation: guarantee serializability(Locking)`}),`
`,n.jsx(t.li,{children:`Durability(Logging)`}),`
`]}),`
`,n.jsx(t.h3,{id:`isolation-level`,children:`Isolation Level`}),`
`,n.jsx(t.p,{children:`weaker isolation level: read uncommitted < read committed < repeatable read < serializable`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`increased concurrency + decreased overhead = increased performance`}),`
`,n.jsx(t.li,{children:`weaker consistency guarantees`}),`
`,n.jsx(t.li,{children:`some system default: repeatable read`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">SET </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">TRANSACTION READ ONLY</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">SET </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">TRANSACTION ISOLATION LEVEL REPEATABLE READ</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`integrity-constraints`,children:`Integrity Constraints`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">CREATE TABLE </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">TableName </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    ... </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">PRIMARY KEY</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    ... </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">UNIQUE</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    ... </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">CHECK </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Condition</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    ... </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">references </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">TableName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ForeignKey</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    ... </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">references </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">TableName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ForeignKey</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">ON DELETE</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">UPDATE </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">RESTRICT</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">SET </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">NULL</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">CASCADE</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    ... ,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    PRIMARY KEY </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Attr1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Attr2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, ...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    UNIQUE </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Attr1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Attr2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, ...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    CHECK </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Condition</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    FOREIGN KEY </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Attr1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Attr2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, ...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">references</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      TableName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Bttr1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Bttr2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, ...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) [ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">ON </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">... </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">default </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">RESTRICT</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) ]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">CREATE </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ASSERTION AssertionName</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">CHECK </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Condition</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`triggers`,children:`Triggers`}),`
`,n.jsx(t.p,{children:`DBMS level constraints:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">CREATE </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">TRIGGER TriggerName</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">BEFORE</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">AFTER</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">INSTEAD OF </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Events</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">INSERT</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">UPDATE </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">OF</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">DELETE ON </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">TableName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">referencing</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">variables </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">FOR EACH ROW </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">WHEN </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">( </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Condition </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">BEGIN </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Action</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">END </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">CREATE </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">TRIGGER Cascade</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">After </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">DELETE ON </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">S</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">REFERENCING OLD ROW </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">AS </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">O</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">FOR EACH ROW</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">DELETE FROM </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">R </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">WHERE </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">O</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">B </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">R</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">S</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">B</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">CREATE </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">TRIGGER Cascade</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">After </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">DELETE ON </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">S</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">REFERENCING OLD </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">TABLE AS </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">OT</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">DELETE FROM </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">R </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">WHERE </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">IN </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">SELECT </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">B </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">FROM </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">BT</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};