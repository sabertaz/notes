import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Process`,tags:[`Programming`,`OS`,`Linux`,`System`,`Process`]};function i(e){return t()?`## \`uptime\` [#uptime]

Average load information:

\`\`\`bash
uptime
\`\`\`

## \`ps\` [#ps]

Report a snapshot of current processes

\`\`\`bash
ps aux
ps aux --sort=-%mem

ps -u <username> | grep -v PID | sort -k4 -n -r | head -n 10
ps -u <username> | grep -v PID | awk '{print $1}' | xargs kill -9
\`\`\`

## \`vmstat\` [#vmstat]

Outputs a snapshot of system resource usage:

- CPU usage
- Context switch times
- Interrupt times (\`/proc/interrupts\`)
- Running and exclusive process status
- Memory usage
- Swap space
- Disk I/O usage

\`\`\`bash
vmstat 1
\`\`\`

## \`mpstat\` [#mpstat]

- CPU usage
- Software interrupt times (\`/proc/interrupts\`)

\`\`\`bash
mpstat -P ALL 1
\`\`\`

## \`pidstat\` [#pidstat]

Process and Thread:

- CPU usage
- Context switch times
- Interrupt times (\`/proc/interrupts\`)

\`\`\`bash
pidstat 1
\`\`\`

## \`top\` [#top]

\`top\`/\`htop\`:

- Display tasks
- Average load
- Process status
- CPU usage

\`atop\`:

- Memory usage
- Disk I/O usage
- Network usage

## \`lscpu\` [#lscpu]

Show \`/proc/cpuinfo\`.

## \`jobs\` [#jobs]

List active jobs.

## \`bg\` [#bg]

Place a job in the background.

## \`fg\` [#fg]

Place a job in the foreground.

## \`kill\` [#kill]

Send a signal to a process:

\`\`\`bash
kill -9 <pid>
\`\`\`

## \`killall\` [#killall]

Kill processes by name.

## \`shutdown\` [#shutdown]

Shut down or reboot the system:

\`\`\`bash
shutdown now
\`\`\`

## \`pstree\` [#pstree]

Outputs a process list arranged in a tree-like pattern.

## Load [#load]

Draws a graph showing system load over time:

\`\`\`bash
xload
tload
\`\`\`

## \`screen\` [#screen]

\`\`\`bash
screen -S screenName
screen -ls
screen -r
\`\`\`

- \`Ctrl+d\`: detach window
- \`Ctrl+k\`: kill window

## \`iostat\` [#iostat]

\`\`\`bash
iostat -xz 1
iostat -xmhy 1 4
\`\`\`

## \`iotop\` [#iotop]

\`\`\`bash
iotop -o
\`\`\`

## \`free\` [#free]

\`\`\`bash
free -m
\`\`\`
`:null}var a=e=>[{content:"`uptime`",id:`uptime`},{content:`Average load information:`},{content:"`ps`",id:`ps`},{content:`Report a snapshot of current processes`},{content:"`vmstat`",id:`vmstat`},{content:`Outputs a snapshot of system resource usage:`},{content:`CPU usage`},{content:`Context switch times`},{content:"Interrupt times (`/proc/interrupts`)"},{content:`Running and exclusive process status`},{content:`Memory usage`},{content:`Swap space`},{content:`Disk I/O usage`},{content:"`mpstat`",id:`mpstat`},{content:`CPU usage`},{content:"Software interrupt times (`/proc/interrupts`)"},{content:"`pidstat`",id:`pidstat`},{content:`Process and Thread:`},{content:`CPU usage`},{content:`Context switch times`},{content:"Interrupt times (`/proc/interrupts`)"},{content:"`top`",id:`top`},{content:"`top`/`htop`:"},{content:`Display tasks`},{content:`Average load`},{content:`Process status`},{content:`CPU usage`},{content:"`atop`:"},{content:`Memory usage`},{content:`Disk I/O usage`},{content:`Network usage`},{content:"`lscpu`",id:`lscpu`},{content:"Show `/proc/cpuinfo`."},{content:"`jobs`",id:`jobs`},{content:`List active jobs.`},{content:"`bg`",id:`bg`},{content:`Place a job in the background.`},{content:"`fg`",id:`fg`},{content:`Place a job in the foreground.`},{content:"`kill`",id:`kill`},{content:`Send a signal to a process:`},{content:"`killall`",id:`killall`},{content:`Kill processes by name.`},{content:"`shutdown`",id:`shutdown`},{content:`Shut down or reboot the system:`},{content:"`pstree`",id:`pstree`},{content:`Outputs a process list arranged in a tree-like pattern.`},{content:`Load`,id:`load`},{content:`Draws a graph showing system load over time:`},{content:"`screen`",id:`screen`},{content:"`Ctrl+d`: detach window"},{content:"`Ctrl+k`: kill window"},{content:"`iostat`",id:`iostat`},{content:"`iotop`",id:`iotop`},{content:"`free`",id:`free`}],o=e=>[{depth:2,url:`#uptime`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`uptime`})})},{depth:2,url:`#ps`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`ps`})})},{depth:2,url:`#vmstat`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`vmstat`})})},{depth:2,url:`#mpstat`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`mpstat`})})},{depth:2,url:`#pidstat`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`pidstat`})})},{depth:2,url:`#top`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`top`})})},{depth:2,url:`#lscpu`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`lscpu`})})},{depth:2,url:`#jobs`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`jobs`})})},{depth:2,url:`#bg`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`bg`})})},{depth:2,url:`#fg`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`fg`})})},{depth:2,url:`#kill`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`kill`})})},{depth:2,url:`#killall`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`killall`})})},{depth:2,url:`#shutdown`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`shutdown`})})},{depth:2,url:`#pstree`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`pstree`})})},{depth:2,url:`#load`,title:n.jsx(n.Fragment,{children:`Load`})},{depth:2,url:`#screen`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`screen`})})},{depth:2,url:`#iostat`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`iostat`})})},{depth:2,url:`#iotop`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`iotop`})})},{depth:2,url:`#free`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`free`})})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`uptime`,children:n.jsx(t.code,{children:`uptime`})}),`
`,n.jsx(t.p,{children:`Average load information:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uptime</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`ps`,children:n.jsx(t.code,{children:`ps`})}),`
`,n.jsx(t.p,{children:`Report a snapshot of current processes`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ps </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">aux</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ps </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">aux --sort</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mem</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ps </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-u </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">username</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-v PID </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sort </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-k4 -n -r </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">head </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ps </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-u </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">username</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-v PID </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">awk </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;{print $1}&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xargs </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">kill </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">9</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`vmstat`,children:n.jsx(t.code,{children:`vmstat`})}),`
`,n.jsx(t.p,{children:`Outputs a snapshot of system resource usage:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`CPU usage`}),`
`,n.jsx(t.li,{children:`Context switch times`}),`
`,n.jsxs(t.li,{children:[`Interrupt times (`,n.jsx(t.code,{children:`/proc/interrupts`}),`)`]}),`
`,n.jsx(t.li,{children:`Running and exclusive process status`}),`
`,n.jsx(t.li,{children:`Memory usage`}),`
`,n.jsx(t.li,{children:`Swap space`}),`
`,n.jsx(t.li,{children:`Disk I/O usage`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">vmstat </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`mpstat`,children:n.jsx(t.code,{children:`mpstat`})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`CPU usage`}),`
`,n.jsxs(t.li,{children:[`Software interrupt times (`,n.jsx(t.code,{children:`/proc/interrupts`}),`)`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mpstat </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-P ALL </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`pidstat`,children:n.jsx(t.code,{children:`pidstat`})}),`
`,n.jsx(t.p,{children:`Process and Thread:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`CPU usage`}),`
`,n.jsx(t.li,{children:`Context switch times`}),`
`,n.jsxs(t.li,{children:[`Interrupt times (`,n.jsx(t.code,{children:`/proc/interrupts`}),`)`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pidstat </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`top`,children:n.jsx(t.code,{children:`top`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`top`}),`/`,n.jsx(t.code,{children:`htop`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Display tasks`}),`
`,n.jsx(t.li,{children:`Average load`}),`
`,n.jsx(t.li,{children:`Process status`}),`
`,n.jsx(t.li,{children:`CPU usage`}),`
`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`atop`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Memory usage`}),`
`,n.jsx(t.li,{children:`Disk I/O usage`}),`
`,n.jsx(t.li,{children:`Network usage`}),`
`]}),`
`,n.jsx(t.h2,{id:`lscpu`,children:n.jsx(t.code,{children:`lscpu`})}),`
`,n.jsxs(t.p,{children:[`Show `,n.jsx(t.code,{children:`/proc/cpuinfo`}),`.`]}),`
`,n.jsx(t.h2,{id:`jobs`,children:n.jsx(t.code,{children:`jobs`})}),`
`,n.jsx(t.p,{children:`List active jobs.`}),`
`,n.jsx(t.h2,{id:`bg`,children:n.jsx(t.code,{children:`bg`})}),`
`,n.jsx(t.p,{children:`Place a job in the background.`}),`
`,n.jsx(t.h2,{id:`fg`,children:n.jsx(t.code,{children:`fg`})}),`
`,n.jsx(t.p,{children:`Place a job in the foreground.`}),`
`,n.jsx(t.h2,{id:`kill`,children:n.jsx(t.code,{children:`kill`})}),`
`,n.jsx(t.p,{children:`Send a signal to a process:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kill </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">9 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`killall`,children:n.jsx(t.code,{children:`killall`})}),`
`,n.jsx(t.p,{children:`Kill processes by name.`}),`
`,n.jsx(t.h2,{id:`shutdown`,children:n.jsx(t.code,{children:`shutdown`})}),`
`,n.jsx(t.p,{children:`Shut down or reboot the system:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">shutdown </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">now</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`pstree`,children:n.jsx(t.code,{children:`pstree`})}),`
`,n.jsx(t.p,{children:`Outputs a process list arranged in a tree-like pattern.`}),`
`,n.jsx(t.h2,{id:`load`,children:`Load`}),`
`,n.jsx(t.p,{children:`Draws a graph showing system load over time:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xload</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tload</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`screen`,children:n.jsx(t.code,{children:`screen`})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">screen </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-S screenName</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">screen </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-ls</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">screen </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-r</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl+d`}),`: detach window`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl+k`}),`: kill window`]}),`
`]}),`
`,n.jsx(t.h2,{id:`iostat`,children:n.jsx(t.code,{children:`iostat`})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">iostat </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-xz </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">iostat </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-xmhy </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 4</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`iotop`,children:n.jsx(t.code,{children:`iotop`})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">iotop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-o</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`free`,children:n.jsx(t.code,{children:`free`})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">free </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-m</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};