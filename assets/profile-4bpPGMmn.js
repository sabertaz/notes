import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/linux-performance-toolchain-DFT5iNu3.png`,i={title:`Profile`,tags:[`Programming`,`OS`,`Linux`,`Debug`,`Log`,`Performance`,`Profile`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`## \`dmesg\` [#dmesg]

\`\`\`bash
dmesg -T | tail
\`\`\`

## Journal [#journal]

### Entries [#entries]

\`\`\`bash
journalctl -n 50
\`\`\`

### Reverse [#reverse]

\`\`\`bash
journalctl -r
\`\`\`

### Watch [#watch]

\`\`\`bash
journalctl -n 10 --follow
\`\`\`

### Boot [#boot]

\`\`\`bash
last -x shutdown reboot

journalctl -b
journalctl -b -1
journalctl --list-boots
# Last 50 logs from last boot
journalctl -n 50 -b -1
\`\`\`

### Unit [#unit]

\`\`\`bash
journalctl -u <unit>
\`\`\`

### User [#user]

\`\`\`bash
journalctl -xe --user -u <unit>
\`\`\`

### Kernel [#kernel]

\`\`\`bash
journalctl -k -b -0 --no-pager | rg -i "mce|hardware error|reset reason"
journalctl _TRANSPORT=kernel --since "2026-02-25" --no-pager | rg -i "mce|hardware error|reset reason"
\`\`\`

### Level [#level]

\`\`\`bash
journalctl -p 3
\`\`\`

### Error [#error]

\`\`\`bash
# Current boot errors with explanatory texts
journalctl -p 3 -xb
# Last boot errors with explanatory texts
journalctl -p 3 -x -b -1
\`\`\`

## Core Dump [#core-dump]

\`\`\`bash
coredumpctl list
coredumpctl info <PID>
\`\`\`

## \`perf\` [#perf]

\`perf\` [cookbook](http://www.brendangregg.com/perf.html)

\`\`\`bash
perf list # events
perf stat <command>
perf stat -e <events> <command>
perf record -e <events> -a <command>
perf report
\`\`\`

\`\`\`bash
perf record -F 99 -a -g -- sleep 10

perf report -n --stdio
perf report -n -g 'flamegraph'
\`\`\`

## Stress [#stress]

\`\`\`bash
sudo pacman -S s-tui
\`\`\`

## Toolchain [#toolchain]

![Linux Performance Toolchain](<`,r.src??r,`> "Linux Performance Toolchain")

- [\`dmesg\`](#dmesg).
- [\`uptime\`](./process.md#uptime).
- [\`vmstat\`](./process.md#vmstat).
- [\`mpstat\`](./process.md#mpstat).
- [\`pidstat\`](./process.md#pidstat).
- [\`iostat\`](./process.md#iostat).
- [\`free\`](./process.md#free).
- [\`top\`](./process.md#top).
- [\`iotop\`](./process.md#iotop).
- [\`sar\`](./network.md#sar).

Performance analysis in 60,000 milliseconds
from [Netflix blog](https://netflixtechblog.com/linux-performance-analysis-in-60-000-milliseconds-accc10403c55):

\`\`\`bash
# Load average
uptime

# Kernel errors
dmesg -T | tail

# Overall stats by time
vmstat 1

# CPU balance
mpstat -P ALL 1

# Process usage
pidstat 1

# Disk I/O
iostat -xz 1

# Memory usage
free -m

# Network I/O
sar -n DEV 1

# TCP stats
sar -n TCP,ETCP 1

# Check overview
top
\`\`\`
`]}):null}var o=e=>[{content:"`dmesg`",id:`dmesg`},{content:`Journal`,id:`journal`},{content:`Entries`,id:`entries`},{content:`Reverse`,id:`reverse`},{content:`Watch`,id:`watch`},{content:`Boot`,id:`boot`},{content:`Unit`,id:`unit`},{content:`User`,id:`user`},{content:`Kernel`,id:`kernel`},{content:`Level`,id:`level`},{content:`Error`,id:`error`},{content:`Core Dump`,id:`core-dump`},{content:"`perf`",id:`perf`},{content:"`perf` cookbook"},{content:`Stress`,id:`stress`},{content:`Toolchain`,id:`toolchain`},{content:"`dmesg`."},{content:"`uptime`."},{content:"`vmstat`."},{content:"`mpstat`."},{content:"`pidstat`."},{content:"`iostat`."},{content:"`free`."},{content:"`top`."},{content:"`iotop`."},{content:"`sar`."},{content:`Performance analysis in 60,000 milliseconds
from Netflix blog:`}],s=e=>[{depth:2,url:`#dmesg`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`dmesg`})})},{depth:2,url:`#journal`,title:n.jsx(n.Fragment,{children:`Journal`})},{depth:3,url:`#entries`,title:n.jsx(n.Fragment,{children:`Entries`})},{depth:3,url:`#reverse`,title:n.jsx(n.Fragment,{children:`Reverse`})},{depth:3,url:`#watch`,title:n.jsx(n.Fragment,{children:`Watch`})},{depth:3,url:`#boot`,title:n.jsx(n.Fragment,{children:`Boot`})},{depth:3,url:`#unit`,title:n.jsx(n.Fragment,{children:`Unit`})},{depth:3,url:`#user`,title:n.jsx(n.Fragment,{children:`User`})},{depth:3,url:`#kernel`,title:n.jsx(n.Fragment,{children:`Kernel`})},{depth:3,url:`#level`,title:n.jsx(n.Fragment,{children:`Level`})},{depth:3,url:`#error`,title:n.jsx(n.Fragment,{children:`Error`})},{depth:2,url:`#core-dump`,title:n.jsx(n.Fragment,{children:`Core Dump`})},{depth:2,url:`#perf`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`perf`})})},{depth:2,url:`#stress`,title:n.jsx(n.Fragment,{children:`Stress`})},{depth:2,url:`#toolchain`,title:n.jsx(n.Fragment,{children:`Toolchain`})}];function c(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`dmesg`,children:n.jsx(t.code,{children:`dmesg`})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">dmesg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-T </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tail</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`journal`,children:`Journal`}),`
`,n.jsx(t.h3,{id:`entries`,children:`Entries`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">journalctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">50</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`reverse`,children:`Reverse`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">journalctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-r</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`watch`,children:`Watch`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">journalctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--follow</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`boot`,children:`Boot`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">last </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-x shutdown reboot</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">journalctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-b</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">journalctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-b </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">journalctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--list-boots</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Last 50 logs from last boot</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">journalctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">50 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-b </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`unit`,children:`Unit`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">journalctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-u </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unit</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`user`,children:`User`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">journalctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-xe --user -u </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unit</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`kernel`,children:`Kernel`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">journalctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-k -b </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--no-pager </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;mce|hardware error|reset reason&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">journalctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">_TRANSPORT</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">kernel --since </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;2026-02-25&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--no-pager </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;mce|hardware error|reset reason&quot;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`level`,children:`Level`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">journalctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`error`,children:`Error`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Current boot errors with explanatory texts</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">journalctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-xb</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Last boot errors with explanatory texts</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">journalctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-x -b </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`core-dump`,children:`Core Dump`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">coredumpctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">list</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">coredumpctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">info </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">PID</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`perf`,children:n.jsx(t.code,{children:`perf`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`perf`}),` `,n.jsx(t.a,{href:`http://www.brendangregg.com/perf.html`,children:`cookbook`})]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">perf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">list </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># events</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">perf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stat </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">command</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">perf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stat -e </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">events</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; &lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">command</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">perf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">record -e </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">events</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">command</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">perf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">report</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">perf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">record -F </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">99 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-a -g -- sleep </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">perf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">report -n --stdio</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">perf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">report -n -g </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;flamegraph&#x27;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`stress`,children:`Stress`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S s-tui</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`toolchain`,children:`Toolchain`}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Linux Performance Toolchain`,src:r,title:`Linux Performance Toolchain`})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`#dmesg`,children:n.jsx(t.code,{children:`dmesg`})}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/linux/process#uptime`,children:n.jsx(t.code,{children:`uptime`})}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/linux/process#vmstat`,children:n.jsx(t.code,{children:`vmstat`})}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/linux/process#mpstat`,children:n.jsx(t.code,{children:`mpstat`})}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/linux/process#pidstat`,children:n.jsx(t.code,{children:`pidstat`})}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/linux/process#iostat`,children:n.jsx(t.code,{children:`iostat`})}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/linux/process#free`,children:n.jsx(t.code,{children:`free`})}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/linux/process#top`,children:n.jsx(t.code,{children:`top`})}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/linux/process#iotop`,children:n.jsx(t.code,{children:`iotop`})}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/linux/network#sar`,children:n.jsx(t.code,{children:`sar`})}),`.`]}),`
`]}),`
`,n.jsxs(t.p,{children:[`Performance analysis in 60,000 milliseconds
from `,n.jsx(t.a,{href:`https://netflixtechblog.com/linux-performance-analysis-in-60-000-milliseconds-accc10403c55`,children:`Netflix blog`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Load average</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uptime</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Kernel errors</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">dmesg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-T </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tail</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Overall stats by time</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">vmstat </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># CPU balance</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mpstat </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-P ALL </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Process usage</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pidstat </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Disk I/O</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">iostat </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-xz </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Memory usage</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">free </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-m</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Network I/O</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n DEV </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># TCP stats</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n TCP</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ETCP </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Check overview</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">top</span></span>`}})})})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}var u=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,u as lastModified,o as structuredData,s as toc};