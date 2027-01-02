import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`SQL Injection`,tags:[`Web`,`Security`,`SQL`,`Injection`,`Vulnerability`]};function i(e){return t()?`## Attack [#attack]

User input \`' OR 1=1--\`:

\`\`\`sql
SELECT *
  FROM users
 WHERE email = 'user@email.com'
   AND pass  = '' OR 1=1--' LIMIT 1
\`\`\`

## Protection [#protection]

- Don't allow multiple statements.
- Validate user input: **是否存在/数据类型/取值范围/缺省值/正则表达式/特殊字符**.
- Allowlist user input.
- Least privilege principle:
  allow \`SELECT\`/\`INSERT\`/\`UPDATE\`/\`DELETE\` on certain data,
  forbidden \`CREATE\`/\`DROP\`/\`MODIFY\`.
- Use mature object-relational mapping (ORM) library:
  built-in SQL injection protection feature,
  \`users.findBy({ email: "billy@gmail.com" })\`.
- Parameterized statements: use placeholders instead of variable interpolation.

\`\`\`sql
-- Construct the SQL statement we want to run, specifying the parameter.
Connection connection = DriverManager.getConnection(DB_URL, DB_USER, DB_PASSWORD);
Statement statement = connection.createStatement();
String sql = "SELECT * FROM users WHERE email = ? and encrypted_password = ?";
statement.executeQuery(sql, email, password);
\`\`\`
`:null}var a=e=>[{content:`Attack`,id:`attack`},{content:"User input `' OR 1=1--`:"},{content:`Protection`,id:`protection`},{content:`Don't allow multiple statements.`},{content:`Validate user input: **是否存在/数据类型/取值范围/缺省值/正则表达式/特殊字符**.`},{content:`Allowlist user input.`},{content:"Least privilege principle:\nallow `SELECT`/`INSERT`/`UPDATE`/`DELETE` on certain data,\nforbidden `CREATE`/`DROP`/`MODIFY`."},{content:`Use mature object-relational mapping (ORM) library:
built-in SQL injection protection feature,
\`users.findBy({ email: "billy@gmail.com" })\`.`},{content:`Parameterized statements: use placeholders instead of variable interpolation.`}],o=e=>[{depth:2,url:`#attack`,title:n.jsx(n.Fragment,{children:`Attack`})},{depth:2,url:`#protection`,title:n.jsx(n.Fragment,{children:`Protection`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`attack`,children:`Attack`}),`
`,n.jsxs(t.p,{children:[`User input `,n.jsx(t.code,{children:`' OR 1=1--`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">SELECT </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  FROM </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">users</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"> WHERE </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">email </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;user@email.com&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">   AND </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pass  </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">OR </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">--&#x27; LIMIT 1</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`protection`,children:`Protection`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Don't allow multiple statements.`}),`
`,n.jsxs(t.li,{children:[`Validate user input: `,n.jsx(t.strong,{children:`是否存在/数据类型/取值范围/缺省值/正则表达式/特殊字符`}),`.`]}),`
`,n.jsx(t.li,{children:`Allowlist user input.`}),`
`,n.jsxs(t.li,{children:[`Least privilege principle:
allow `,n.jsx(t.code,{children:`SELECT`}),`/`,n.jsx(t.code,{children:`INSERT`}),`/`,n.jsx(t.code,{children:`UPDATE`}),`/`,n.jsx(t.code,{children:`DELETE`}),` on certain data,
forbidden `,n.jsx(t.code,{children:`CREATE`}),`/`,n.jsx(t.code,{children:`DROP`}),`/`,n.jsx(t.code,{children:`MODIFY`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Use mature object-relational mapping (ORM) library:
built-in SQL injection protection feature,
`,n.jsx(t.code,{children:`users.findBy({ email: "billy@gmail.com" })`}),`.`]}),`
`,n.jsx(t.li,{children:`Parameterized statements: use placeholders instead of variable interpolation.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">-- Construct the SQL statement we want to run, specifying the parameter.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Connection connection </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">DriverManager</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getConnection</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">DB_URL</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">DB_USER</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">DB_PASSWORD</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Statement statement </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">connection</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createStatement</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">String sql </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;SELECT * FROM users WHERE email = ? and encrypted_password = ?&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">statement</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">executeQuery</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sql</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">email</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">password</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};