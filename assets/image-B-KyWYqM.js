import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Images`,tags:[`Web`,`Performance`,`Image`]};function i(e){return t()?`- Responsive images with \`srcset\` (LCP):
  - Modern format: WebP/SVG.
  - Correspond size.
- Hero images pre-fetch loading (LCP).
- Offscreen images lazy loading (INP).
- Critical render path blocking images (INP):
  - Images compression and minification.
  - Images CDN.
- Images placeholder with \`aspect-ratio\` (CLS).

## Responsive [#responsive]

[Responsive images](https://danburzo.ro/responsive-images-html)
provide 3 ~ 5 different sizes reduce image transfer sizes by average of **~20%**:

\`\`\`html
<picture>
  <source
    srcset="/media/filename.avif 300w, /media/filename.avif 500w, /media/filename.avif 2000w"
    type="image/avif"
    sizes="(max-width: 360px) 300px, (max-width: 720px) 500px, 2000px"
  />
  <source
    srcset="/media/filename.webp 300w, /media/filename.webp 500w, /media/filename.webp 2000w"
    type="image/webp"
    sizes="(max-width: 360px) 300px, (max-width: 720px) 500px, 2000px"
  />
  <source
    srcset="/media/filename.jpg 300w, /media/filename.jpg 500w, /media/filename.jpg 2000w"
    type="image/jpeg"
    sizes="(max-width: 360px) 300px, (max-width: 720px) 500px, 2000px"
  />
  <img
    src="/media/filename.jpg"
    srcset="/media/filename.jpg 300w, /media/filename.jpg 500w, /media/filename.jpg 2000w"
    sizes="(max-width: 360px) 300px, (max-width: 720px) 500px, 2000px"
    alt="Description of the image."
    width="2000"
    height="1333"
    loading="lazy"
    decoding="async"
  />
</picture>
\`\`\`

\`\`\`html
<img
  src="keyboard-800w.jpg"
  alt="A beautiful pink keyboard."
  width="400"
  height="400"
  srcset="keyboard-400w.jpg 400w, keyboard-800w.jpg 800w"
  sizes="(max-width: 640px) 400px, 800px"
/>
\`\`\`

## Preloading [#preloading]

\`\`\`html
<link
  rel="preload"
  as="image"
  href="keyboard.jpg"
  imagesrcset="poster_400px.jpg 400w, poster_800px.jpg 800w, poster_1600px.jpg 1600w"
  imagesizes="50vw"
/>
\`\`\`

## Lazy Loading [#lazy-loading]

\`\`\`html
<img
  src="donut-800w.jpg"
  alt="A delicious pink donut"
  width="400"
  height="400"
  srcset="donut-400w.jpg 400w, donut-800w.jpg 800w"
  sizes="(max-width: 640px) 400px, 800px"
  loading="lazy"
/>
\`\`\`

## Placeholder [#placeholder]

\`\`\`html
<img
  src="donut-800w.jpg"
  alt="A delicious donut"
  width="400"
  height="400"
  srcset="donut-400w.jpg 400w, donut-800w.jpg 800w"
  sizes="(max-width: 640px) 400px, 800px"
  loading="lazy"
  decoding="async"
  style="background-image: url('data:image/svg+xml;base64,[svg text]'); background-size: cover"
/>
\`\`\`

## Formats [#formats]

\`mp4\` smaller than \`gif\` (\`ffmpeg\`):

\`\`\`html
<!-- ffmpeg -i dog.gif dog.mp4 -->
<video autoplay loop muted playsinline>
  <source src="dog.mp4" type="video/mp4" />
</video>
\`\`\`

\`WebP\` 25~35% smaller than \`jpg\`/\`png\`:

\`\`\`html
<picture>
  <source type="image/webp" srcset="flower.webp" />
  <source type="image/jpeg" srcset="flower.jpg" />
  <img src="flower.jpg" />
</picture>
\`\`\`

## Compression [#compression]

- [Sharp](https://github.com/lovell/sharp)
- [Jimp](https://github.com/oliver-moran/jimp)
- [Imagemin](https://github.com/Klathmon/imagemin-webpack-plugin)

## References [#references]

- Images format [guide](https://evilmartians.com/chronicles/images-done-right-web-graphics-good-to-the-last-byte-optimization-techniques).
- Low effort images optimization [tips](https://blog.sentry.io/low-effort-image-optimization-tips).
- Images optimization [guide](https://www.keycdn.com/blog/optimize-images-for-web).
- Images optimization [blog](https://stackoverflow.blog/2022/03/28/picture-perfect-images-with-the-modern-element).
- Images optimization [book](https://www.smashingmagazine.com/printed-books/image-optimization).

:::danger[CSS/Image Sprites]

- Use image sprites **only on HTTP/1** to improve page-load times.
- Avoid using image sprites on HTTP/2.

Legacy sprites optimization:

- 按颜色合并.
- 水平排列合并.
- 避免不必要空白.
- 限制颜色种类.
- 先优化单独图像, 再优化合并图像

:::
`:null}var a=e=>[{content:"Responsive images with `srcset` (LCP):"},{content:`Modern format: WebP/SVG.`},{content:`Correspond size.`},{content:`Hero images pre-fetch loading (LCP).`},{content:`Offscreen images lazy loading (INP).`},{content:`Critical render path blocking images (INP):`},{content:`Images compression and minification.`},{content:`Images CDN.`},{content:"Images placeholder with `aspect-ratio` (CLS)."},{content:`Responsive`,id:`responsive`},{content:`Responsive images
provide 3 ~ 5 different sizes reduce image transfer sizes by average of **~20%**:`},{content:`Preloading`,id:`preloading`},{content:`Lazy Loading`,id:`lazy-loading`},{content:`Placeholder`,id:`placeholder`},{content:`Formats`,id:`formats`},{content:"`mp4` smaller than `gif` (`ffmpeg`):"},{content:"`WebP` 25~35% smaller than `jpg`/`png`:"},{content:`Compression`,id:`compression`},{content:`Sharp`},{content:`Jimp`},{content:`Imagemin`},{content:`References`,id:`references`},{content:`Images format guide.`},{content:`Low effort images optimization tips.`},{content:`Images optimization guide.`},{content:`Images optimization blog.`},{content:`Images optimization book.`},{content:`Use image sprites **only on HTTP/1** to improve page-load times.`},{content:`Avoid using image sprites on HTTP/2.`},{content:`Legacy sprites optimization:`},{content:`按颜色合并.`},{content:`水平排列合并.`},{content:`避免不必要空白.`},{content:`限制颜色种类.`},{content:`先优化单独图像, 再优化合并图像`}],o=e=>[{depth:2,url:`#responsive`,title:n.jsx(n.Fragment,{children:`Responsive`})},{depth:2,url:`#preloading`,title:n.jsx(n.Fragment,{children:`Preloading`})},{depth:2,url:`#lazy-loading`,title:n.jsx(n.Fragment,{children:`Lazy Loading`})},{depth:2,url:`#placeholder`,title:n.jsx(n.Fragment,{children:`Placeholder`})},{depth:2,url:`#formats`,title:n.jsx(n.Fragment,{children:`Formats`})},{depth:2,url:`#compression`,title:n.jsx(n.Fragment,{children:`Compression`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Responsive images with `,n.jsx(t.code,{children:`srcset`}),` (LCP):`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Modern format: WebP/SVG.`}),`
`,n.jsx(t.li,{children:`Correspond size.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`Hero images pre-fetch loading (LCP).`}),`
`,n.jsx(t.li,{children:`Offscreen images lazy loading (INP).`}),`
`,n.jsxs(t.li,{children:[`Critical render path blocking images (INP):`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Images compression and minification.`}),`
`,n.jsx(t.li,{children:`Images CDN.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Images placeholder with `,n.jsx(t.code,{children:`aspect-ratio`}),` (CLS).`]}),`
`]}),`
`,n.jsx(t.h2,{id:`responsive`,children:`Responsive`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://danburzo.ro/responsive-images-html`,children:`Responsive images`}),`
provide 3 ~ 5 different sizes reduce image transfer sizes by average of `,n.jsx(t.strong,{children:`~20%`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">picture</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">source</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    srcset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/media/filename.avif 300w, /media/filename.avif 500w, /media/filename.avif 2000w&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;image/avif&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    sizes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;(max-width: 360px) 300px, (max-width: 720px) 500px, 2000px&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  /&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">source</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    srcset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/media/filename.webp 300w, /media/filename.webp 500w, /media/filename.webp 2000w&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;image/webp&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    sizes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;(max-width: 360px) 300px, (max-width: 720px) 500px, 2000px&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  /&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">source</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    srcset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/media/filename.jpg 300w, /media/filename.jpg 500w, /media/filename.jpg 2000w&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;image/jpeg&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    sizes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;(max-width: 360px) 300px, (max-width: 720px) 500px, 2000px&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  /&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/media/filename.jpg&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    srcset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/media/filename.jpg 300w, /media/filename.jpg 500w, /media/filename.jpg 2000w&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    sizes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;(max-width: 360px) 300px, (max-width: 720px) 500px, 2000px&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    alt</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Description of the image.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;2000&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;1333&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    loading</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;lazy&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    decoding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;async&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  /&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">picture</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;keyboard-800w.jpg&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  alt</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;A beautiful pink keyboard.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;400&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;400&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  srcset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;keyboard-400w.jpg 400w, keyboard-800w.jpg 800w&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  sizes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;(max-width: 640px) 400px, 800px&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`preloading`,children:`Preloading`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">link</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  rel</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;preload&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  as</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;image&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;keyboard.jpg&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  imagesrcset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;poster_400px.jpg 400w, poster_800px.jpg 800w, poster_1600px.jpg 1600w&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  imagesizes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;50vw&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`lazy-loading`,children:`Lazy Loading`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;donut-800w.jpg&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  alt</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;A delicious pink donut&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;400&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;400&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  srcset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;donut-400w.jpg 400w, donut-800w.jpg 800w&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  sizes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;(max-width: 640px) 400px, 800px&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  loading</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;lazy&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`placeholder`,children:`Placeholder`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;donut-800w.jpg&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  alt</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;A delicious donut&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;400&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;400&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  srcset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;donut-400w.jpg 400w, donut-800w.jpg 800w&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  sizes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;(max-width: 640px) 400px, 800px&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  loading</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;lazy&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  decoding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;async&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;background-image: url(&#x27;data:image/svg+xml;base64,[svg text]&#x27;); background-size: cover&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`formats`,children:`Formats`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`mp4`}),` smaller than `,n.jsx(t.code,{children:`gif`}),` (`,n.jsx(t.code,{children:`ffmpeg`}),`):`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- ffmpeg -i dog.gif dog.mp4 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">video </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">autoplay loop muted playsinline</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">source </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dog.mp4&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;video/mp4&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">video</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`WebP`}),` 25~35% smaller than `,n.jsx(t.code,{children:`jpg`}),`/`,n.jsx(t.code,{children:`png`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">picture</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">source </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;image/webp&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">srcset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;flower.webp&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">source </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;image/jpeg&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">srcset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;flower.jpg&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;flower.jpg&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">picture</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`compression`,children:`Compression`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/lovell/sharp`,children:`Sharp`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/oliver-moran/jimp`,children:`Jimp`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/Klathmon/imagemin-webpack-plugin`,children:`Imagemin`})}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Images format `,n.jsx(t.a,{href:`https://evilmartians.com/chronicles/images-done-right-web-graphics-good-to-the-last-byte-optimization-techniques`,children:`guide`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Low effort images optimization `,n.jsx(t.a,{href:`https://blog.sentry.io/low-effort-image-optimization-tips`,children:`tips`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Images optimization `,n.jsx(t.a,{href:`https://www.keycdn.com/blog/optimize-images-for-web`,children:`guide`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Images optimization `,n.jsx(t.a,{href:`https://stackoverflow.blog/2022/03/28/picture-perfect-images-with-the-modern-element`,children:`blog`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Images optimization `,n.jsx(t.a,{href:`https://www.smashingmagazine.com/printed-books/image-optimization`,children:`book`}),`.`]}),`
`]}),`
`,n.jsxs(r,{type:`error`,children:[n.jsx(a,{children:`CSS/Image Sprites`}),n.jsxs(i,{children:[n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Use image sprites `,n.jsx(t.strong,{children:`only on HTTP/1`}),` to improve page-load times.`]}),`
`,n.jsx(t.li,{children:`Avoid using image sprites on HTTP/2.`}),`
`]}),n.jsx(t.p,{children:`Legacy sprites optimization:`}),n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`按颜色合并.`}),`
`,n.jsx(t.li,{children:`水平排列合并.`}),`
`,n.jsx(t.li,{children:`避免不必要空白.`}),`
`,n.jsx(t.li,{children:`限制颜色种类.`}),`
`,n.jsx(t.li,{children:`先优化单独图像, 再优化合并图像`}),`
`]})]})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};