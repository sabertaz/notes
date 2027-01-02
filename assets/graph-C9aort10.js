import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Graph Processing`,tags:[`CS`,`System`,`Architecture`,`Graph Processing`]};function i(e){return t()?`## Graph System [#graph-system]

| Classification | In-memory  | Out-of-core |
| :------------: | :--------: | :---------: |
| Single machine |   Ligra    |  GraphChi   |
|                |  Polymer   |  X-Stream   |
|                |   Galois   |  GridGraph  |
|                |            |   Mosaic    |
|  Distributed   |   Pregel   |    Chaos    |
|                | PowerGraph |             |
|                | PowerLyra  |             |
|                |   Gemini   |             |

## NUMA [#numa]

引入了 Node 和 Distance:

- 对于 CPU 和 Memory 这两种最宝贵的硬件资源,
  NUMA 用近乎严格的方式划分了所属的资源组 (Node), 而每个资源组内的 CPU 和 Memory 几乎相等
- 资源组的数量取决于物理 CPU 的个数
- Distance 用来定义各个 Node 之间调用资源的开销, 为资源调度优化算法提供数据支持

每个进程(或线程)都会从父进程继承 NUMA 策略, 并分配有一个优先 node. 如果 NUMA 策略允许的话，进程可以调用其他 node 上的资源.

### CPU [#cpu]

- CPU Node Bind: 规定进程运行在某几个 node 之上
- Physical CPU Bind: 精细地规定进程运行在哪些核上

### Memory [#memory]

- Local Allocation: 从当前 Node 上请求分配内存
- Preferred: 比较宽松地指定了一个推荐的 node 来获取内存, 如果被推荐的 node 上没有足够内存, 进程可以尝试别的 node
- Memory Bind: 可以指定若干个 node,进 程只能从这些指定的 node 上请求分配内存
- Interleave: 规定进程从指定的若干个 node 上以 RR (Round Robin) 交织地请求分配内存

NUMA 默认的内存分配策略是优先在进程所在 CPU 的本地内存中分配, 会导致 CPU 节点之间内存分配不均衡.
当某个 CPU 节点的内存不足时, 会导致 swap 产生, 而不是从远程节点分配内存, 这就是 **swap insanity** 现象

### Toolchain [#toolchain]

\`\`\`bash
grep -i numa /var/log/dmesg
\`\`\`

\`\`\`bash
sudo apt install -y numactl
numactl --show
numactl --hardware
numactl --interleave=all
\`\`\`

\`\`\`bash
numastat
\`\`\`

## Dataset [#dataset]

- [LiveJournal social network](http://snap.stanford.edu/data/soc-LiveJournal1.html)
- [twitter rv](http://an.kaist.ac.kr/traces/WWW2010.html)
- [us road](http://www.dis.uniroma1.it/challenge9/download.shtml)

## GCC [#gcc]

### Strict-alias Warnings [#strict-alias-warnings]

for strict-aliasing warnings:

1. use a union to represent the memory need to reinterpret
2. use a reinterpret_cast, cast via \`char *\` at the point where reinterpret
   the memory - \`char *\` are defined as being able to alias anything
3. use a type which has \`__attribute__((__may_alias__))\`
4. turn off the aliasing assumptions globally using -fno-strict-aliasing

## Time Stamp Counter [#time-stamp-counter]

- [definition](http://en.wikipedia.org/wiki/Time_Stamp_Counter)

### RDTSC [#rdtsc]

### Clock Get Time [#clock-get-time]

\`\`\`bash
gcc *.c -o *.o ... -lrt # link with librt
\`\`\`

\`\`\`cpp
#include <time.h>

struct timespec ts;
clock_gettime(CLOCK_MONOTONIC, ts);
printf("%d %d", ts.tv_sec, ts.tv_nsec);
\`\`\`

## Library [#library]

### Concurrency [#concurrency]

- [TaskFlow](https://github.com/cpp-taskflow/cpp-taskflow)

### Performance [#performance]

- [FlameGraph](https://github.com/brendangregg/FlameGraph)
- [Intel PCM](https://software.intel.com/en-us/articles/intel-performance-counter-monitor)
- [PAPI](https://www.icl.utk.edu/publications/papi-portable-interface-hardware-performance-counters)

### Parallelism [#parallelism]

- [OpenMP](https://www.openmp.org)

### Math [#math]

- [Lib BLAS](http://www.netlib.org/blas/)

### DRAMSim2 [#dramsim2]

- [Overview of DRAMSim2’s Memory Structure](https://cinwell.wordpress.com/2013/09/25/general-overview-of-dramsim2s-memory-structure/)
`:null}var a=e=>[{content:`Graph System`,id:`graph-system`},{content:`| Classification | In-memory | Out-of-core |
| -------------- | --------- | ----------- |
| Single machine | Ligra     | GraphChi    |`,table:`table-0`},{content:`| Classification | In-memory | Out-of-core |
| -------------- | --------- | ----------- |
|                | Polymer   | X-Stream    |`,table:`table-0`},{content:`| Classification | In-memory | Out-of-core |
| -------------- | --------- | ----------- |
|                | Galois    | GridGraph   |`,table:`table-0`},{content:`| Classification | In-memory | Out-of-core |
| -------------- | --------- | ----------- |
|                |           | Mosaic      |`,table:`table-0`},{content:`| Classification | In-memory | Out-of-core |
| -------------- | --------- | ----------- |
| Distributed    | Pregel    | Chaos       |`,table:`table-0`},{content:`| Classification | In-memory  | Out-of-core |
| -------------- | ---------- | ----------- |
|                | PowerGraph |             |`,table:`table-0`},{content:`| Classification | In-memory | Out-of-core |
| -------------- | --------- | ----------- |
|                | PowerLyra |             |`,table:`table-0`},{content:`| Classification | In-memory | Out-of-core |
| -------------- | --------- | ----------- |
|                | Gemini    |             |`,table:`table-0`},{content:`NUMA`,id:`numa`},{content:`引入了 Node 和 Distance:`},{content:`对于 CPU 和 Memory 这两种最宝贵的硬件资源,
NUMA 用近乎严格的方式划分了所属的资源组 (Node), 而每个资源组内的 CPU 和 Memory 几乎相等`},{content:`资源组的数量取决于物理 CPU 的个数`},{content:`Distance 用来定义各个 Node 之间调用资源的开销, 为资源调度优化算法提供数据支持`},{content:`每个进程(或线程)都会从父进程继承 NUMA 策略, 并分配有一个优先 node. 如果 NUMA 策略允许的话，进程可以调用其他 node 上的资源.`},{content:`CPU`,id:`cpu`},{content:`CPU Node Bind: 规定进程运行在某几个 node 之上`},{content:`Physical CPU Bind: 精细地规定进程运行在哪些核上`},{content:`Memory`,id:`memory`},{content:`Local Allocation: 从当前 Node 上请求分配内存`},{content:`Preferred: 比较宽松地指定了一个推荐的 node 来获取内存, 如果被推荐的 node 上没有足够内存, 进程可以尝试别的 node`},{content:`Memory Bind: 可以指定若干个 node,进 程只能从这些指定的 node 上请求分配内存`},{content:`Interleave: 规定进程从指定的若干个 node 上以 RR (Round Robin) 交织地请求分配内存`},{content:`NUMA 默认的内存分配策略是优先在进程所在 CPU 的本地内存中分配, 会导致 CPU 节点之间内存分配不均衡.
当某个 CPU 节点的内存不足时, 会导致 swap 产生, 而不是从远程节点分配内存, 这就是 **swap insanity** 现象`},{content:`Toolchain`,id:`toolchain`},{content:`Dataset`,id:`dataset`},{content:`LiveJournal social network`},{content:`twitter rv`},{content:`us road`},{content:`GCC`,id:`gcc`},{content:`Strict-alias Warnings`,id:`strict-alias-warnings`},{content:`for strict-aliasing warnings:`},{content:`use a union to represent the memory need to reinterpret`},{content:"use a reinterpret_cast, cast via `char *` at the point where reinterpret\nthe memory - `char *` are defined as being able to alias anything"},{content:"use a type which has `__attribute__((__may_alias__))`"},{content:`turn off the aliasing assumptions globally using -fno-strict-aliasing`},{content:`Time Stamp Counter`,id:`time-stamp-counter`},{content:`definition`},{content:`RDTSC`,id:`rdtsc`},{content:`Clock Get Time`,id:`clock-get-time`},{content:`Library`,id:`library`},{content:`Concurrency`,id:`concurrency`},{content:`TaskFlow`},{content:`Performance`,id:`performance`},{content:`FlameGraph`},{content:`Intel PCM`},{content:`PAPI`},{content:`Parallelism`,id:`parallelism`},{content:`OpenMP`},{content:`Math`,id:`math`},{content:`Lib BLAS`},{content:`DRAMSim2`,id:`dramsim2`},{content:`Overview of DRAMSim2’s Memory Structure`}],o=e=>[{depth:2,url:`#graph-system`,title:n.jsx(n.Fragment,{children:`Graph System`})},{depth:2,url:`#numa`,title:n.jsx(n.Fragment,{children:`NUMA`})},{depth:3,url:`#cpu`,title:n.jsx(n.Fragment,{children:`CPU`})},{depth:3,url:`#memory`,title:n.jsx(n.Fragment,{children:`Memory`})},{depth:3,url:`#toolchain`,title:n.jsx(n.Fragment,{children:`Toolchain`})},{depth:2,url:`#dataset`,title:n.jsx(n.Fragment,{children:`Dataset`})},{depth:2,url:`#gcc`,title:n.jsx(n.Fragment,{children:`GCC`})},{depth:3,url:`#strict-alias-warnings`,title:n.jsx(n.Fragment,{children:`Strict-alias Warnings`})},{depth:2,url:`#time-stamp-counter`,title:n.jsx(n.Fragment,{children:`Time Stamp Counter`})},{depth:3,url:`#rdtsc`,title:n.jsx(n.Fragment,{children:`RDTSC`})},{depth:3,url:`#clock-get-time`,title:n.jsx(n.Fragment,{children:`Clock Get Time`})},{depth:2,url:`#library`,title:n.jsx(n.Fragment,{children:`Library`})},{depth:3,url:`#concurrency`,title:n.jsx(n.Fragment,{children:`Concurrency`})},{depth:3,url:`#performance`,title:n.jsx(n.Fragment,{children:`Performance`})},{depth:3,url:`#parallelism`,title:n.jsx(n.Fragment,{children:`Parallelism`})},{depth:3,url:`#math`,title:n.jsx(n.Fragment,{children:`Math`})},{depth:3,url:`#dramsim2`,title:n.jsx(n.Fragment,{children:`DRAMSim2`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`graph-system`,children:`Graph System`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`center`},children:`Classification`}),n.jsx(t.th,{style:{textAlign:`center`},children:`In-memory`}),n.jsx(t.th,{style:{textAlign:`center`},children:`Out-of-core`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`center`},children:`Single machine`}),n.jsx(t.td,{style:{textAlign:`center`},children:`Ligra`}),n.jsx(t.td,{style:{textAlign:`center`},children:`GraphChi`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`center`}}),n.jsx(t.td,{style:{textAlign:`center`},children:`Polymer`}),n.jsx(t.td,{style:{textAlign:`center`},children:`X-Stream`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`center`}}),n.jsx(t.td,{style:{textAlign:`center`},children:`Galois`}),n.jsx(t.td,{style:{textAlign:`center`},children:`GridGraph`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`center`}}),n.jsx(t.td,{style:{textAlign:`center`}}),n.jsx(t.td,{style:{textAlign:`center`},children:`Mosaic`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`center`},children:`Distributed`}),n.jsx(t.td,{style:{textAlign:`center`},children:`Pregel`}),n.jsx(t.td,{style:{textAlign:`center`},children:`Chaos`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`center`}}),n.jsx(t.td,{style:{textAlign:`center`},children:`PowerGraph`}),n.jsx(t.td,{style:{textAlign:`center`}})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`center`}}),n.jsx(t.td,{style:{textAlign:`center`},children:`PowerLyra`}),n.jsx(t.td,{style:{textAlign:`center`}})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`center`}}),n.jsx(t.td,{style:{textAlign:`center`},children:`Gemini`}),n.jsx(t.td,{style:{textAlign:`center`}})]})]})]}),`
`,n.jsx(t.h2,{id:`numa`,children:`NUMA`}),`
`,n.jsx(t.p,{children:`引入了 Node 和 Distance:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`对于 CPU 和 Memory 这两种最宝贵的硬件资源,
NUMA 用近乎严格的方式划分了所属的资源组 (Node), 而每个资源组内的 CPU 和 Memory 几乎相等`}),`
`,n.jsx(t.li,{children:`资源组的数量取决于物理 CPU 的个数`}),`
`,n.jsx(t.li,{children:`Distance 用来定义各个 Node 之间调用资源的开销, 为资源调度优化算法提供数据支持`}),`
`]}),`
`,n.jsx(t.p,{children:`每个进程(或线程)都会从父进程继承 NUMA 策略, 并分配有一个优先 node. 如果 NUMA 策略允许的话，进程可以调用其他 node 上的资源.`}),`
`,n.jsx(t.h3,{id:`cpu`,children:`CPU`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`CPU Node Bind: 规定进程运行在某几个 node 之上`}),`
`,n.jsx(t.li,{children:`Physical CPU Bind: 精细地规定进程运行在哪些核上`}),`
`]}),`
`,n.jsx(t.h3,{id:`memory`,children:`Memory`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Local Allocation: 从当前 Node 上请求分配内存`}),`
`,n.jsx(t.li,{children:`Preferred: 比较宽松地指定了一个推荐的 node 来获取内存, 如果被推荐的 node 上没有足够内存, 进程可以尝试别的 node`}),`
`,n.jsx(t.li,{children:`Memory Bind: 可以指定若干个 node,进 程只能从这些指定的 node 上请求分配内存`}),`
`,n.jsx(t.li,{children:`Interleave: 规定进程从指定的若干个 node 上以 RR (Round Robin) 交织地请求分配内存`}),`
`]}),`
`,n.jsxs(t.p,{children:[`NUMA 默认的内存分配策略是优先在进程所在 CPU 的本地内存中分配, 会导致 CPU 节点之间内存分配不均衡.
当某个 CPU 节点的内存不足时, 会导致 swap 产生, 而不是从远程节点分配内存, 这就是 `,n.jsx(t.strong,{children:`swap insanity`}),` 现象`]}),`
`,n.jsx(t.h3,{id:`toolchain`,children:`Toolchain`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i numa /var/log/dmesg</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">apt install -y numactl</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">numactl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--show</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">numactl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--hardware</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">numactl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--interleave</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">all</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">numastat</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`dataset`,children:`Dataset`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`http://snap.stanford.edu/data/soc-LiveJournal1.html`,children:`LiveJournal social network`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`http://an.kaist.ac.kr/traces/WWW2010.html`,children:`twitter rv`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`http://www.dis.uniroma1.it/challenge9/download.shtml`,children:`us road`})}),`
`]}),`
`,n.jsx(t.h2,{id:`gcc`,children:`GCC`}),`
`,n.jsx(t.h3,{id:`strict-alias-warnings`,children:`Strict-alias Warnings`}),`
`,n.jsx(t.p,{children:`for strict-aliasing warnings:`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`use a union to represent the memory need to reinterpret`}),`
`,n.jsxs(t.li,{children:[`use a reinterpret_cast, cast via `,n.jsx(t.code,{children:`char *`}),` at the point where reinterpret
the memory - `,n.jsx(t.code,{children:`char *`}),` are defined as being able to alias anything`]}),`
`,n.jsxs(t.li,{children:[`use a type which has `,n.jsx(t.code,{children:`__attribute__((__may_alias__))`})]}),`
`,n.jsx(t.li,{children:`turn off the aliasing assumptions globally using -fno-strict-aliasing`}),`
`]}),`
`,n.jsx(t.h2,{id:`time-stamp-counter`,children:`Time Stamp Counter`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`http://en.wikipedia.org/wiki/Time_Stamp_Counter`,children:`definition`})}),`
`]}),`
`,n.jsx(t.h3,{id:`rdtsc`,children:`RDTSC`}),`
`,n.jsx(t.h3,{id:`clock-get-time`,children:`Clock Get Time`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gcc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.c -o </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.o ... -lrt </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># link with librt</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#include </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&lt;time.h&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">struct </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">timespec </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ts</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clock_gettime</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">CLOCK_MONOTONIC</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ts</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">printf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;%d %d&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ts</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">tv_sec</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ts</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">tv_nsec</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`library`,children:`Library`}),`
`,n.jsx(t.h3,{id:`concurrency`,children:`Concurrency`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/cpp-taskflow/cpp-taskflow`,children:`TaskFlow`})}),`
`]}),`
`,n.jsx(t.h3,{id:`performance`,children:`Performance`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/brendangregg/FlameGraph`,children:`FlameGraph`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://software.intel.com/en-us/articles/intel-performance-counter-monitor`,children:`Intel PCM`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.icl.utk.edu/publications/papi-portable-interface-hardware-performance-counters`,children:`PAPI`})}),`
`]}),`
`,n.jsx(t.h3,{id:`parallelism`,children:`Parallelism`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.openmp.org`,children:`OpenMP`})}),`
`]}),`
`,n.jsx(t.h3,{id:`math`,children:`Math`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`http://www.netlib.org/blas/`,children:`Lib BLAS`})}),`
`]}),`
`,n.jsx(t.h3,{id:`dramsim2`,children:`DRAMSim2`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://cinwell.wordpress.com/2013/09/25/general-overview-of-dramsim2s-memory-structure/`,children:`Overview of DRAMSim2’s Memory Structure`})}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};