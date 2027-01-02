import{t}from"./jsx-runtime-Cc41bMZE.js";import{t as e}from"./server.browser-1vc4CRSt.js";var n=t(),r={title:`ImageMagick`,tags:[`Programming`,`Linux`,`Media`,`Image`,`ImageMagick`]};function i(t){return e()?`\`\`\`bash
sudo pacman -S imagemagick
\`\`\`

## Metadata [#metadata]

\`\`\`bash
identify avatar.png
\`\`\`

## Convert [#convert]

### Single [#single]

\`\`\`bash
magick input.png -quality 92 -strip output.png
\`\`\`

### Batch [#batch]

\`\`\`bash
magick mogrify -format webp -quality 75 *.png
\`\`\`

## Resize [#resize]

\`\`\`bash
# 查看裁剪后的内容区域大小
magick input.png -trim info:

# 裁剪空白后缩放到指定尺寸
magick input.png \\
  -trim \\
  -resize 256x256 \\
  -gravity center \\
  -background none \\
  -extent 256x256 \\
  output.png
\`\`\`
`:null}var a=t=>[{content:`Metadata`,id:`metadata`},{content:`Convert`,id:`convert`},{content:`Single`,id:`single`},{content:`Batch`,id:`batch`},{content:`Resize`,id:`resize`}],o=t=>[{depth:2,url:`#metadata`,title:n.jsx(n.Fragment,{children:`Metadata`})},{depth:2,url:`#convert`,title:n.jsx(n.Fragment,{children:`Convert`})},{depth:3,url:`#single`,title:n.jsx(n.Fragment,{children:`Single`})},{depth:3,url:`#batch`,title:n.jsx(n.Fragment,{children:`Batch`})},{depth:2,url:`#resize`,title:n.jsx(n.Fragment,{children:`Resize`})}];function s(t){let e={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S imagemagick</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`metadata`,children:`Metadata`}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">identify </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">avatar.png</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`convert`,children:`Convert`}),`
`,n.jsx(e.h3,{id:`single`,children:`Single`}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">magick </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">input.png -quality </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">92 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-strip output.png</span></span>`}})})}),`
`,n.jsx(e.h3,{id:`batch`,children:`Batch`}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">magick </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mogrify -format webp -quality </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">75 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.png</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`resize`,children:`Resize`}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看裁剪后的内容区域大小</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">magick </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">input.png -trim info</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 裁剪空白后缩放到指定尺寸</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">magick </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">input.png </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -trim </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -resize </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">256x256 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -gravity center </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -background none </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -extent </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">256x256 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  output.png</span></span>`}})})})]})}function c(t={}){let{wrapper:e}=t.components||{};return e?n.jsx(e,{...t,children:n.jsx(s,{...t})}):s(t)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};