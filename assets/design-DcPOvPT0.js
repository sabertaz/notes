import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Design`,tags:[`CS`,`Database`,`Design`,`UML`,`ER`]};function i(e){return t()?`## Database [#database]

- Massive
- Persistent
- Safe
- Multi-user
- Convenient
- Efficient
- Reliable

## UML [#uml]

Unified Modeling Language: PlantUML

### Classes [#classes]

for data modeling:

- add PK(primary key)
- drop methods

\`\`\`cpp
-----------
| student |
|---------|
|sID   PK |
|sName    |
|GPA      |
|---------|
|<methods>|
-----------
\`\`\`

### Associations [#associations]

relationships between objects of 2 classes:

- one to one: \`1..1 --- 1..1\`.
- many to one: \`* --- 1..1\`
- one to many: \`1..1 --- *\`.
- many to many: \`* --- *\`.

\`\`\`cpp
-----------                   ---------
| student |                   |college|
|---------|                   |       |
|sID   PK |x..y   Apply   m..n|       |
|sName    |-------------------|       |
|GPA      |                   |       |
|---------|                   |       |
|<methods>|                   |       |
-----------                   ---------
\`\`\`

### Associations Classes [#associations-classes]

- classes store information of relationship edge between 2 data classes
- unnecessary if 0..1 or 1..1

\`\`\`cpp
c1 * --- 1..1 c2
information of relationship edge can stored in c1
owing to every object of c1 only associated with 1 object of c2
\`\`\`

### Subclasses [#subclasses]

children classes

## Relational Algebra [#relational-algebra]

### Operators [#operators]

- select operator σ(sigma): \`σ(sID < 100 ^ sAge > 20)Table_Name\` set constraints
- project operator π(pi) : \`π(sID, GPA)Table_Name\` select certain columns
- cross-product operator x: Table1 x Table2,
  m tuples(rows) x n tuples(rows) => \`m*n\` tuples(rows)
- natural join operator ∞: σ(E1.A1 = E2.A1 ^ E1.A2 = E2.A2 ...) (E1 x E2)
- theta join operator ∞(condition): σ(condition) (E1 x E2), call condition as ϴ
- difference operator -: matching schemas => change rows/tuples
- union/intersection operator ∪ / ∩: matching schemas => change rows/tuples
- rename operator ρ: change schemas(attributes name),
  different schemas \`<=>\` same schemas (**union/intersection/self-join**)
- assign statement :=
- tree notation

\`\`\`sql
π(sID, GPA) (σ(sID < 100 ^ GPA > 3.7) Student)
\`\`\`

## Relational Design [#relational-design]

### Decomposition [#decomposition]

- start with mega-relations: including all attributes
- decompose into smaller relations(BCNF/4NF)

### Functional Dependencies [#functional-dependencies]

- A -> B => \`1-1\`/\`n-1\` mapping
- Key sets: closure of sets contains all attributes

Assuming relation \`R(A, B, C, D, ..., G)\` and closure of A, B \`{A, B}\`,
\`A->C->D, B->E->F, F->G\` => \`{A, B}+ = {A, B, C, ..., G}\`, then \`{A, B}\` is a key.
If no such closure exists, then treat all attributes as a key.

### BCNF [#bcnf]

Boyce-codd normal form:

For each \`A -> B\` having \`A\` is super key && \`B\` isn't key,
\`A -> B -> C\` does not exist.
Here's the algorithm:

\`\`\`cpp
/*
 * @brief fixed point algorithm just like most algorithms from compiler
 *
 * by decomposing to transform non-key dependent attributes to key dependent attributes
 */

compute FDs for R
compute key for R using its FDs

while (there is relation R' aren't in BCNF) {
    pick any R' with A -> B that violates BCNF (A is not its key)
    decompose R' into R1(A, B) and R2(A, rest)
    compute FDs for R1 and R2
    compute keys for R1 and R2 using their FDs
}
\`\`\`

### Multi Valued Dependencies [#multi-valued-dependencies]

- \`A -> B && rest attributes\` => \`A ->> B\`.
- \`A ->> B\` (1-n mapping), \`A ->> C\` (1-n mapping),
  no \`B -> C\`/\`C ->> B\`, \`B * C\` redundant tuples/rows.
- \`A ->>B && A ->>C\` => \`A ->> B∩C\`.
- \`A ->>B && B ->>C\` => \`A ->> C-B\`.

### 4NF [#4nf]

Fourth normal form:

If \`A ->> B\` then \`A\` is key && \`B\` isn't key,
here's the algorithm:

\`\`\`cpp
/*
 * @brief fixed point algorithm just like most algorithms from compiler
 *
 * by decomposing to transform non-key dependent attributes to key dependent attributes
 */

compute FDs and MVDs for R
compute key for R using its FDs

while (there is relation R' aren't in 4NF) {
    pick any R' with A ->> B that violates 4NF(A is not its key)
    decompose R' into R1(A, B) and R2(A, rest)
    compute FDs and MVDs for R1 and R2
    compute keys for R1 and R2 using their FDs
}
\`\`\`

### Normalized Design [#normalized-design]

- every row has the same number of columns
- every row has a unique key(PRIMARY KEY)
- everything in a row is all relevant to unique key
- everything in a row is all relevant to each other

:::note

- \`(id, name, birth, major, grade)\` normalized to \`(id, name, birth)\` + \`(id, major, grade)\`:
  \`grade\` is not relevant to \`student id\`.
- \`(name, os, lang)\` normalized to \`(name, os)\` + \`(name, lang)\`:
  \`os\` isn't relevant to \`lang\`.

:::
`:null}var a=e=>[{content:`Database`,id:`database`},{content:`Massive`},{content:`Persistent`},{content:`Safe`},{content:`Multi-user`},{content:`Convenient`},{content:`Efficient`},{content:`Reliable`},{content:`UML`,id:`uml`},{content:`Unified Modeling Language: PlantUML`},{content:`Classes`,id:`classes`},{content:`for data modeling:`},{content:`add PK(primary key)`},{content:`drop methods`},{content:`Associations`,id:`associations`},{content:`relationships between objects of 2 classes:`},{content:"one to one: `1..1 --- 1..1`."},{content:"many to one: `* --- 1..1`"},{content:"one to many: `1..1 --- *`."},{content:"many to many: `* --- *`."},{content:`Associations Classes`,id:`associations-classes`},{content:`classes store information of relationship edge between 2 data classes`},{content:`unnecessary if 0..1 or 1..1`},{content:`Subclasses`,id:`subclasses`},{content:`children classes`},{content:`Relational Algebra`,id:`relational-algebra`},{content:`Operators`,id:`operators`},{content:"select operator σ(sigma): `σ(sID < 100 ^ sAge > 20)Table_Name` set constraints"},{content:"project operator π(pi) : `π(sID, GPA)Table_Name` select certain columns"},{content:"cross-product operator x: Table1 x Table2,\nm tuples(rows) x n tuples(rows) => `m*n` tuples(rows)"},{content:`natural join operator ∞: σ(E1.A1 = E2.A1 ^ E1.A2 = E2.A2 ...) (E1 x E2)`},{content:`theta join operator ∞(condition): σ(condition) (E1 x E2), call condition as ϴ`},{content:`difference operator -: matching schemas => change rows/tuples`},{content:`union/intersection operator ∪ / ∩: matching schemas => change rows/tuples`},{content:"rename operator ρ: change schemas(attributes name),\ndifferent schemas `<=>` same schemas (**union/intersection/self-join**)"},{content:`assign statement :=`},{content:`tree notation`},{content:`Relational Design`,id:`relational-design`},{content:`Decomposition`,id:`decomposition`},{content:`start with mega-relations: including all attributes`},{content:`decompose into smaller relations(BCNF/4NF)`},{content:`Functional Dependencies`,id:`functional-dependencies`},{content:"A -> B => `1-1`/`n-1` mapping"},{content:`Key sets: closure of sets contains all attributes`},{content:"Assuming relation `R(A, B, C, D, ..., G)` and closure of A, B `{A, B}`,\n`A->C->D, B->E->F, F->G` => `{A, B}+ = {A, B, C, ..., G}`, then `{A, B}` is a key.\nIf no such closure exists, then treat all attributes as a key."},{content:`BCNF`,id:`bcnf`},{content:`Boyce-codd normal form:`},{content:"For each `A -> B` having `A` is super key && `B` isn't key,\n`A -> B -> C` does not exist.\nHere's the algorithm:"},{content:`Multi Valued Dependencies`,id:`multi-valued-dependencies`},{content:"`A -> B && rest attributes` => `A ->> B`."},{content:"`A ->> B` (1-n mapping), `A ->> C` (1-n mapping),\nno `B -> C`/`C ->> B`, `B * C` redundant tuples/rows."},{content:"`A ->>B && A ->>C` => `A ->> B∩C`."},{content:"`A ->>B && B ->>C` => `A ->> C-B`."},{content:`4NF`,id:`4nf`},{content:`Fourth normal form:`},{content:"If `A ->> B` then `A` is key && `B` isn't key,\nhere's the algorithm:"},{content:`Normalized Design`,id:`normalized-design`},{content:`every row has the same number of columns`},{content:`every row has a unique key(PRIMARY KEY)`},{content:`everything in a row is all relevant to unique key`},{content:`everything in a row is all relevant to each other`},{content:"`(id, name, birth, major, grade)` normalized to `(id, name, birth)` + `(id, major, grade)`:\n`grade` is not relevant to `student id`."},{content:"`(name, os, lang)` normalized to `(name, os)` + `(name, lang)`:\n`os` isn't relevant to `lang`."}],o=e=>[{depth:2,url:`#database`,title:n.jsx(n.Fragment,{children:`Database`})},{depth:2,url:`#uml`,title:n.jsx(n.Fragment,{children:`UML`})},{depth:3,url:`#classes`,title:n.jsx(n.Fragment,{children:`Classes`})},{depth:3,url:`#associations`,title:n.jsx(n.Fragment,{children:`Associations`})},{depth:3,url:`#associations-classes`,title:n.jsx(n.Fragment,{children:`Associations Classes`})},{depth:3,url:`#subclasses`,title:n.jsx(n.Fragment,{children:`Subclasses`})},{depth:2,url:`#relational-algebra`,title:n.jsx(n.Fragment,{children:`Relational Algebra`})},{depth:3,url:`#operators`,title:n.jsx(n.Fragment,{children:`Operators`})},{depth:2,url:`#relational-design`,title:n.jsx(n.Fragment,{children:`Relational Design`})},{depth:3,url:`#decomposition`,title:n.jsx(n.Fragment,{children:`Decomposition`})},{depth:3,url:`#functional-dependencies`,title:n.jsx(n.Fragment,{children:`Functional Dependencies`})},{depth:3,url:`#bcnf`,title:n.jsx(n.Fragment,{children:`BCNF`})},{depth:3,url:`#multi-valued-dependencies`,title:n.jsx(n.Fragment,{children:`Multi Valued Dependencies`})},{depth:3,url:`#4nf`,title:n.jsx(n.Fragment,{children:`4NF`})},{depth:3,url:`#normalized-design`,title:n.jsx(n.Fragment,{children:`Normalized Design`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`database`,children:`Database`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Massive`}),`
`,n.jsx(t.li,{children:`Persistent`}),`
`,n.jsx(t.li,{children:`Safe`}),`
`,n.jsx(t.li,{children:`Multi-user`}),`
`,n.jsx(t.li,{children:`Convenient`}),`
`,n.jsx(t.li,{children:`Efficient`}),`
`,n.jsx(t.li,{children:`Reliable`}),`
`]}),`
`,n.jsx(t.h2,{id:`uml`,children:`UML`}),`
`,n.jsx(t.p,{children:`Unified Modeling Language: PlantUML`}),`
`,n.jsx(t.h3,{id:`classes`,children:`Classes`}),`
`,n.jsx(t.p,{children:`for data modeling:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`add PK(primary key)`}),`
`,n.jsx(t.li,{children:`drop methods`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-----------</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">student </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|---------|</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sID   </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">PK </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sName    </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">GPA      </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|---------|</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">methods</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;|</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-----------</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`associations`,children:`Associations`}),`
`,n.jsx(t.p,{children:`relationships between objects of 2 classes:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`one to one: `,n.jsx(t.code,{children:`1..1 --- 1..1`}),`.`]}),`
`,n.jsxs(t.li,{children:[`many to one: `,n.jsx(t.code,{children:`* --- 1..1`})]}),`
`,n.jsxs(t.li,{children:[`one to many: `,n.jsx(t.code,{children:`1..1 --- *`}),`.`]}),`
`,n.jsxs(t.li,{children:[`many to many: `,n.jsx(t.code,{children:`* --- *`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-----------                   ---------</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">student </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|                   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">college</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|---------|                   |       |</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sID   </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">PK </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">..</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">y   </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Apply   </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">..</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">n</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|       |</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sName    </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|-------------------|       |</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">GPA      </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|                   |       |</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|---------|                   |       |</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">methods</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;|                   |       |</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-----------                   ---------</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`associations-classes`,children:`Associations Classes`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`classes store information of relationship edge between 2 data classes`}),`
`,n.jsx(t.li,{children:`unnecessary if 0..1 or 1..1`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* --- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1..1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c2</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">information of relationship edge can stored in c1</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">owing to every object of c1 only associated with </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">object of c2</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`subclasses`,children:`Subclasses`}),`
`,n.jsx(t.p,{children:`children classes`}),`
`,n.jsx(t.h2,{id:`relational-algebra`,children:`Relational Algebra`}),`
`,n.jsx(t.h3,{id:`operators`,children:`Operators`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`select operator σ(sigma): `,n.jsx(t.code,{children:`σ(sID < 100 ^ sAge > 20)Table_Name`}),` set constraints`]}),`
`,n.jsxs(t.li,{children:[`project operator π(pi) : `,n.jsx(t.code,{children:`π(sID, GPA)Table_Name`}),` select certain columns`]}),`
`,n.jsxs(t.li,{children:[`cross-product operator x: Table1 x Table2,
m tuples(rows) x n tuples(rows) => `,n.jsx(t.code,{children:`m*n`}),` tuples(rows)`]}),`
`,n.jsx(t.li,{children:`natural join operator ∞: σ(E1.A1 = E2.A1 ^ E1.A2 = E2.A2 ...) (E1 x E2)`}),`
`,n.jsx(t.li,{children:`theta join operator ∞(condition): σ(condition) (E1 x E2), call condition as ϴ`}),`
`,n.jsx(t.li,{children:`difference operator -: matching schemas => change rows/tuples`}),`
`,n.jsx(t.li,{children:`union/intersection operator ∪ / ∩: matching schemas => change rows/tuples`}),`
`,n.jsxs(t.li,{children:[`rename operator ρ: change schemas(attributes name),
different schemas `,n.jsx(t.code,{children:`<=>`}),` same schemas (`,n.jsx(t.strong,{children:`union/intersection/self-join`}),`)`]}),`
`,n.jsx(t.li,{children:`assign statement :=`}),`
`,n.jsx(t.li,{children:`tree notation`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">π</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sID</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">GPA</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) (</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">σ</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sID </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">^ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">GPA </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3.7</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Student</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`relational-design`,children:`Relational Design`}),`
`,n.jsx(t.h3,{id:`decomposition`,children:`Decomposition`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`start with mega-relations: including all attributes`}),`
`,n.jsx(t.li,{children:`decompose into smaller relations(BCNF/4NF)`}),`
`]}),`
`,n.jsx(t.h3,{id:`functional-dependencies`,children:`Functional Dependencies`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`A -> B => `,n.jsx(t.code,{children:`1-1`}),`/`,n.jsx(t.code,{children:`n-1`}),` mapping`]}),`
`,n.jsx(t.li,{children:`Key sets: closure of sets contains all attributes`}),`
`]}),`
`,n.jsxs(t.p,{children:[`Assuming relation `,n.jsx(t.code,{children:`R(A, B, C, D, ..., G)`}),` and closure of A, B `,n.jsx(t.code,{children:`{A, B}`}),`,
`,n.jsx(t.code,{children:`A->C->D, B->E->F, F->G`}),` => `,n.jsx(t.code,{children:`{A, B}+ = {A, B, C, ..., G}`}),`, then `,n.jsx(t.code,{children:`{A, B}`}),` is a key.
If no such closure exists, then treat all attributes as a key.`]}),`
`,n.jsx(t.h3,{id:`bcnf`,children:`BCNF`}),`
`,n.jsx(t.p,{children:`Boyce-codd normal form:`}),`
`,n.jsxs(t.p,{children:[`For each `,n.jsx(t.code,{children:`A -> B`}),` having `,n.jsx(t.code,{children:`A`}),` is super key && `,n.jsx(t.code,{children:`B`}),` isn't key,
`,n.jsx(t.code,{children:`A -> B -> C`}),` does not exist.
Here's the algorithm:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * @brief fixed point algorithm just like most algorithms from compiler</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> *</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * by decomposing to transform non-key dependent attributes to key dependent attributes</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">compute </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">FDs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">R</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">compute key </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">R </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">using </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">its FDs</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">there is relation </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">R</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&#x27; aren&#x27;t </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">in </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">BCNF</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    pick any </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">R</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&#x27; with A -&gt; B that violates BCNF (A is not its key)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    decompose </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">R</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&#x27; into R1(A, B) and R2(A, rest)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    compute </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">FDs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">R1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">and </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">R2</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    compute keys </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">R1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">and </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">R2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">using </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">their FDs</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`multi-valued-dependencies`,children:`Multi Valued Dependencies`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`A -> B && rest attributes`}),` => `,n.jsx(t.code,{children:`A ->> B`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`A ->> B`}),` (1-n mapping), `,n.jsx(t.code,{children:`A ->> C`}),` (1-n mapping),
no `,n.jsx(t.code,{children:`B -> C`}),`/`,n.jsx(t.code,{children:`C ->> B`}),`, `,n.jsx(t.code,{children:`B * C`}),` redundant tuples/rows.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`A ->>B && A ->>C`}),` => `,n.jsx(t.code,{children:`A ->> B∩C`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`A ->>B && B ->>C`}),` => `,n.jsx(t.code,{children:`A ->> C-B`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`4nf`,children:`4NF`}),`
`,n.jsx(t.p,{children:`Fourth normal form:`}),`
`,n.jsxs(t.p,{children:[`If `,n.jsx(t.code,{children:`A ->> B`}),` then `,n.jsx(t.code,{children:`A`}),` is key && `,n.jsx(t.code,{children:`B`}),` isn't key,
here's the algorithm:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * @brief fixed point algorithm just like most algorithms from compiler</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> *</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * by decomposing to transform non-key dependent attributes to key dependent attributes</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">compute </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">FDs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">and </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">MVDs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">R</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">compute key </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">R </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">using </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">its FDs</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">there is relation </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">R</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&#x27; aren&#x27;t </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">in </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4NF</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    pick any </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">R</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&#x27; with A -&gt;&gt; B that violates 4NF(A is not its key)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    decompose </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">R</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&#x27; into R1(A, B) and R2(A, rest)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    compute </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">FDs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">and </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">MVDs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">R1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">and </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">R2</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    compute keys </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">R1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">and </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">R2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">using </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">their FDs</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`normalized-design`,children:`Normalized Design`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`every row has the same number of columns`}),`
`,n.jsx(t.li,{children:`every row has a unique key(PRIMARY KEY)`}),`
`,n.jsx(t.li,{children:`everything in a row is all relevant to unique key`}),`
`,n.jsx(t.li,{children:`everything in a row is all relevant to each other`}),`
`]}),`
`,n.jsx(r,{type:`info`,children:n.jsx(i,{children:n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`(id, name, birth, major, grade)`}),` normalized to `,n.jsx(t.code,{children:`(id, name, birth)`}),` + `,n.jsx(t.code,{children:`(id, major, grade)`}),`:
`,n.jsx(t.code,{children:`grade`}),` is not relevant to `,n.jsx(t.code,{children:`student id`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`(name, os, lang)`}),` normalized to `,n.jsx(t.code,{children:`(name, os)`}),` + `,n.jsx(t.code,{children:`(name, lang)`}),`:
`,n.jsx(t.code,{children:`os`}),` isn't relevant to `,n.jsx(t.code,{children:`lang`}),`.`]}),`
`]})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};