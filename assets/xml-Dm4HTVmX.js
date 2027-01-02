import{t}from"./jsx-runtime-Cc41bMZE.js";import{t as e}from"./server.browser-1vc4CRSt.js";var n=t(),r={title:`XML`,tags:[`Web`,`Security`,`XML`,`Vulnerability`]};function i(t){return e()?`## Attack [#attack]

Inline document type definition in XML
led to dangerous macros:

- XML bombs.
- XML external entities.

## Protection [#protection]

- Disable DTD (Document Type Definitions) parse in XML parser:
  \`xml2js\`, \`parse-xml\`, \`node-xml\`.
- Least privilege principle.
`:null}var a=t=>[{content:`Attack`,id:`attack`},{content:`Inline document type definition in XML
led to dangerous macros:`},{content:`XML bombs.`},{content:`XML external entities.`},{content:`Protection`,id:`protection`},{content:"Disable DTD (Document Type Definitions) parse in XML parser:\n`xml2js`, `parse-xml`, `node-xml`."},{content:`Least privilege principle.`}],o=t=>[{depth:2,url:`#attack`,title:n.jsx(n.Fragment,{children:`Attack`})},{depth:2,url:`#protection`,title:n.jsx(n.Fragment,{children:`Protection`})}];function s(t){let e={code:`code`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(e.h2,{id:`attack`,children:`Attack`}),`
`,n.jsx(e.p,{children:`Inline document type definition in XML
led to dangerous macros:`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:`XML bombs.`}),`
`,n.jsx(e.li,{children:`XML external entities.`}),`
`]}),`
`,n.jsx(e.h2,{id:`protection`,children:`Protection`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[`Disable DTD (Document Type Definitions) parse in XML parser:
`,n.jsx(e.code,{children:`xml2js`}),`, `,n.jsx(e.code,{children:`parse-xml`}),`, `,n.jsx(e.code,{children:`node-xml`}),`.`]}),`
`,n.jsx(e.li,{children:`Least privilege principle.`}),`
`]})]})}function c(t={}){let{wrapper:e}=t.components||{};return e?n.jsx(e,{...t,children:n.jsx(s,{...t})}):s(t)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};