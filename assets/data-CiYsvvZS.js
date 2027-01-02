import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Data`,tags:[`CS`,`Database`,`Data`,`XML`,`JSON`]};function i(e){return t()?`## XML [#xml]

- single root element
- matched tags with proper nesting
- unique attributes within elements

### DTD [#dtd]

Document Type Definition:

- similar grammar to regular expression(\`*?\`)
- ID/IDRef should be unique
- CDATA: character data
- (#PCDATA): parsed character data (plain text between tags)

\`\`\`xml
<?xml version="1.0" encoding="utf-8"?>

<!DOCTYPE Bookstore [
    <!ELEMENT Bookstore (Book)*>
    <!ELEMENT Book (Title, Authors, Remark?)>
    <!ATTLIST Book  ISBN ID #REQUIRED
                    Price CDATA #REQUIRED
                    Authors IDREFS #REQUIRED>
    <!ELEMENT Title (#PCDATA)>
    <!ELEMENT Remark (#PCDATA | BookRef)*>
    <!ELEMENT BookRef EMPTY>
    <!ATTLIST BookRef book IDREF #REQUIRED>
    <!ELEMENT Authors (Author)*>
    <!ELEMENT Author (First_Name, Last_Name)>
    <!ATTLIST Author Ident ID #REQUIRED>
    <!ELEMENT First_Name (#PCDATA)>
    <!ELEMENT Last_Name (#PCDATA)>
]>

<Bookstore>
    <Book ISBN="ISBN-0-23-23333-233" Price="233" Authors="sabertaz">
        <Title>Kind of sword</Title>
        <Authors>
            <Author Ident="sabertaz">
                <First_Name>Yilong</First_Name>
                <Last_Name>Liu</Last_Name>
            </Author>
        </Authors>
    </Book>
</Bookstore>
\`\`\`

Tools: XML Copy Editor, XML Linter:

\`\`\`bash
xmllint --valid --noout Bookstore.xml
\`\`\`

### XSD [#xsd]

XML Schema Definition:

\`\`\`bash
xmllint -schema Bookstore.xsd -noout Bookstore.xml
\`\`\`

## JSON [#json]

JavaScript Object Notation:

- serializing data objects in files
- human-readable data
- semi-structured data
- number/boolean/string/array/object(empty or key-value pair) recursive constructs
`:null}var a=e=>[{content:`XML`,id:`xml`},{content:`single root element`},{content:`matched tags with proper nesting`},{content:`unique attributes within elements`},{content:`DTD`,id:`dtd`},{content:`Document Type Definition:`},{content:"similar grammar to regular expression(`*?`)"},{content:`ID/IDRef should be unique`},{content:`CDATA: character data`},{content:`(#PCDATA): parsed character data (plain text between tags)`},{content:`Tools: XML Copy Editor, XML Linter:`},{content:`XSD`,id:`xsd`},{content:`XML Schema Definition:`},{content:`JSON`,id:`json`},{content:`JavaScript Object Notation:`},{content:`serializing data objects in files`},{content:`human-readable data`},{content:`semi-structured data`},{content:`number/boolean/string/array/object(empty or key-value pair) recursive constructs`}],o=e=>[{depth:2,url:`#xml`,title:n.jsx(n.Fragment,{children:`XML`})},{depth:3,url:`#dtd`,title:n.jsx(n.Fragment,{children:`DTD`})},{depth:3,url:`#xsd`,title:n.jsx(n.Fragment,{children:`XSD`})},{depth:2,url:`#json`,title:n.jsx(n.Fragment,{children:`JSON`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`xml`,children:`XML`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`single root element`}),`
`,n.jsx(t.li,{children:`matched tags with proper nesting`}),`
`,n.jsx(t.li,{children:`unique attributes within elements`}),`
`]}),`
`,n.jsx(t.h3,{id:`dtd`,children:`DTD`}),`
`,n.jsx(t.p,{children:`Document Type Definition:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`similar grammar to regular expression(`,n.jsx(t.code,{children:`*?`}),`)`]}),`
`,n.jsx(t.li,{children:`ID/IDRef should be unique`}),`
`,n.jsx(t.li,{children:`CDATA: character data`}),`
`,n.jsx(t.li,{children:`(#PCDATA): parsed character data (plain text between tags)`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;?xml version=&quot;1.0&quot; encoding=&quot;utf-8&quot;?&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">&lt;!DOCTYPE Bookstore [</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    &lt;!ELEMENT Bookstore (Book)*&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    &lt;!ELEMENT Book (Title, Authors, Remark?)&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    &lt;!ATTLIST Book  ISBN ID #REQUIRED</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">                    Price CDATA #REQUIRED</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">                    Authors IDREFS #REQUIRED&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    &lt;!ELEMENT Title (#PCDATA)&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    &lt;!ELEMENT Remark (#PCDATA | BookRef)*&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    &lt;!ELEMENT BookRef EMPTY&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    &lt;!ATTLIST BookRef book IDREF #REQUIRED&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    &lt;!ELEMENT Authors (Author)*&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    &lt;!ELEMENT Author (First_Name, Last_Name)&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    &lt;!ATTLIST Author Ident ID #REQUIRED&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    &lt;!ELEMENT First_Name (#PCDATA)&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    &lt;!ELEMENT Last_Name (#PCDATA)&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">]&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Bookstore</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Book </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ISBN</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;ISBN-0-23-23333-233&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Price</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;233&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Authors</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sabertaz&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Title</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Kind of sword</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Title</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Authors</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Author </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Ident</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sabertaz&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">                &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">First_Name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Yilong</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">First_Name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">                &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Last_Name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Liu</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Last_Name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Author</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Authors</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Book</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Bookstore</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Tools: XML Copy Editor, XML Linter:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xmllint </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--valid --noout Bookstore.xml</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`xsd`,children:`XSD`}),`
`,n.jsx(t.p,{children:`XML Schema Definition:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xmllint </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-schema Bookstore.xsd -noout Bookstore.xml</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`json`,children:`JSON`}),`
`,n.jsx(t.p,{children:`JavaScript Object Notation:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`serializing data objects in files`}),`
`,n.jsx(t.li,{children:`human-readable data`}),`
`,n.jsx(t.li,{children:`semi-structured data`}),`
`,n.jsx(t.li,{children:`number/boolean/string/array/object(empty or key-value pair) recursive constructs`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};