import{t}from"./jsx-runtime-Cc41bMZE.js";import{t as e}from"./server.browser-1vc4CRSt.js";var n=t(),r={title:`Nginx`,tags:[`Web`,`Linux`,`Server`,`Nginx`]};function i(t){return e()?`Sites config located in \`/etc/nginx/sites-available\`:

\`\`\`bash
nginx -t # check config syntax
\`\`\`

## Configuration [#configuration]

泛域名路径分离: \`xxx.test.dev\` -> \`/usr/local/html/xxx\`:

\`\`\`bash
server {
  listen 80;
  server_name ~^([\\w-]+)\\.test\\.dev$;
  root /usr/local/html/$1;
}
\`\`\`

\`\`\`bash
server {
  # SSL configuration
  #
  # listen 443 ssl default_server;
  # listen [::]:443 ssl default_server;
  #
  root /var/www/html/;

  # Add index.php to the list if you are using PHP
  index index.html index.htm index.nginx-debian.html;

  server_name example.tld www.example.tld;

  # Cache static assets
  location ~* \\.(?:jpg|jpeg|gif|png|ico|svg)$ {
    expires 7d;
    add_header Cache-Control "public";
  }

  location ^~ /assets/ {
    gzip_static on;
    expires 12h;
    add_header Cache-Control "public";
  }

  # Cache css and js bundle
  location ~* \\.(?:css|js)$ {
    add_header Cache-Control "no-cache, public, must-revalidate, proxy-revalidate";
  }

  location / {
    include /etc/nginx/mime.types;
    try_files $uri $uri/ /index.html;
    # try_files $uri $uri/ =404;

    # proxy_http_version 1.1;
    # proxy_cache_bypass $http_upgrade;
    # proxy_set_header Upgrade $http_upgrade;
    # proxy_set_header Connection 'upgrade';
    # proxy_set_header Host $host;
    # proxy_set_header X-Real-IP $remote_addr;
    # proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    # proxy_set_header X-Forwarded-Proto $scheme;
    # proxy_pass http://localhost:3000;
  }
}
\`\`\`

## References [#references]

- Selectively disabling [HTTP/1.X](https://markmcb.com/web/selectively_disabling_http_1).
`:null}var a=t=>[{content:"Sites config located in `/etc/nginx/sites-available`:"},{content:`Configuration`,id:`configuration`},{content:"泛域名路径分离: `xxx.test.dev` -> `/usr/local/html/xxx`:"},{content:`References`,id:`references`},{content:`Selectively disabling HTTP/1.X.`}],o=t=>[{depth:2,url:`#configuration`,title:n.jsx(n.Fragment,{children:`Configuration`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(t){let e={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...t.components};return n.jsxs(n.Fragment,{children:[n.jsxs(e.p,{children:[`Sites config located in `,n.jsx(e.code,{children:`/etc/nginx/sites-available`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nginx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-t </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># check config syntax</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`configuration`,children:`Configuration`}),`
`,n.jsxs(e.p,{children:[`泛域名路径分离: `,n.jsx(e.code,{children:`xxx.test.dev`}),` -> `,n.jsx(e.code,{children:`/usr/local/html/xxx`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">server </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  listen </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">80</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  server_name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">^</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">([</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\w-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\.</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">test</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\.</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dev$</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  root </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/usr/local/html/$1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">server </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  # SSL configuration</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  #</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  # listen 443 ssl default_server;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  # listen [::]:443 ssl default_server;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  #</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  root </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/var/www/html/</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  # Add index.php to the list if you are using PHP</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  index </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">index.html index.htm index.nginx-debian.html</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  server_name </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">example.tld www.example.tld</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  # Cache static assets</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  location </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">* </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">?:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">jpg</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">jpeg</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gif</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">png</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ico</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">svg</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    expires </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7d</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    add_header </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Cache-Control </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;public&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  location </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">^</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/assets/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    gzip_static </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">on</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    expires </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">12h</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    add_header </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Cache-Control </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;public&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  # Cache css and js bundle</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  location </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">* </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">?:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">css</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">js</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    add_header </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Cache-Control </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;no-cache, public, must-revalidate, proxy-revalidate&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  location </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    include </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/etc/nginx/mime.types</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    try_files </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$uri $uri</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/index.html</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    # try_files $uri $uri/ =404;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    # proxy_http_version 1.1;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    # proxy_cache_bypass $http_upgrade;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    # proxy_set_header Upgrade $http_upgrade;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    # proxy_set_header Connection &#x27;upgrade&#x27;;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    # proxy_set_header Host $host;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    # proxy_set_header X-Real-IP $remote_addr;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    # proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    # proxy_set_header X-Forwarded-Proto $scheme;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    # proxy_pass http://localhost:3000;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`references`,children:`References`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[`Selectively disabling `,n.jsx(e.a,{href:`https://markmcb.com/web/selectively_disabling_http_1`,children:`HTTP/1.X`}),`.`]}),`
`]})]})}function c(t={}){let{wrapper:e}=t.components||{};return e?n.jsx(e,{...t,children:n.jsx(s,{...t})}):s(t)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};