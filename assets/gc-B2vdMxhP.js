import{t}from"./jsx-runtime-Cc41bMZE.js";import{t as e}from"./server.browser-1vc4CRSt.js";var n=t(),r={title:`Garbage Collection`,tags:[`Language`,`Java`,`GC`,`Performance`,`Optimization`]};function i(t){return e()?`## Optimization [#optimization]

GC 优化的核心思路:
尽可能让对象在新生代中分配和回收,
尽量避免过多对象进入老年代,
导致对老年代频繁进行垃圾回收,
同时给系统足够的内存减少新生代垃圾回收次数.

分析系统的运行状况:

- 系统每秒请求数, 每个请求创建多少对象, 占用多少内存
- Young GC 触发频率, 对象进入老年代的速率
- 老年代占用内存, Full GC 触发频率, Full GC 触发的原因, 长时间 Full GC 的原因

## Library [#library]

- 监控告警系统: Zabbix、Prometheus、Open-Falcon
- jdk 自动实时内存监控工具: VisualVM
- 堆外内存监控:
  Java VisualVM 安装 Buffer Pools 插件,
  google perf 工具,
  Java NMT (Native Memory Tracking) 工具
- GC 日志分析: GCViewer、gceasy

\`\`\`bash
# jstat: JVM 自带命令行工具, 可用于统计内存分配速率、GC 次数, GC 耗时
jstat -gc <pid> <统计间隔时间>  <统计次数>

# jmap: JVM 自带命令行工具, 可用于了解系统运行时的对象分布
jmap -histo <pid>
jmap -dump:live,format=b,file=dump.prof <pid>

# 用来查看正在运行的 Java 应用程序的扩展参数
# 包括 Java System 属性和 JVM 命令行参数
jinfo <pid>
\`\`\`
`:null}var a=t=>[{content:`Optimization`,id:`optimization`},{content:`GC 优化的核心思路:
尽可能让对象在新生代中分配和回收,
尽量避免过多对象进入老年代,
导致对老年代频繁进行垃圾回收,
同时给系统足够的内存减少新生代垃圾回收次数.`},{content:`分析系统的运行状况:`},{content:`系统每秒请求数, 每个请求创建多少对象, 占用多少内存`},{content:`Young GC 触发频率, 对象进入老年代的速率`},{content:`老年代占用内存, Full GC 触发频率, Full GC 触发的原因, 长时间 Full GC 的原因`},{content:`Library`,id:`library`},{content:`监控告警系统: Zabbix、Prometheus、Open-Falcon`},{content:`jdk 自动实时内存监控工具: VisualVM`},{content:`堆外内存监控:
Java VisualVM 安装 Buffer Pools 插件,
google perf 工具,
Java NMT (Native Memory Tracking) 工具`},{content:`GC 日志分析: GCViewer、gceasy`}],o=t=>[{depth:2,url:`#optimization`,title:n.jsx(n.Fragment,{children:`Optimization`})},{depth:2,url:`#library`,title:n.jsx(n.Fragment,{children:`Library`})}];function s(t){let e={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(e.h2,{id:`optimization`,children:`Optimization`}),`
`,n.jsx(e.p,{children:`GC 优化的核心思路:
尽可能让对象在新生代中分配和回收,
尽量避免过多对象进入老年代,
导致对老年代频繁进行垃圾回收,
同时给系统足够的内存减少新生代垃圾回收次数.`}),`
`,n.jsx(e.p,{children:`分析系统的运行状况:`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:`系统每秒请求数, 每个请求创建多少对象, 占用多少内存`}),`
`,n.jsx(e.li,{children:`Young GC 触发频率, 对象进入老年代的速率`}),`
`,n.jsx(e.li,{children:`老年代占用内存, Full GC 触发频率, Full GC 触发的原因, 长时间 Full GC 的原因`}),`
`]}),`
`,n.jsx(e.h2,{id:`library`,children:`Library`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:`监控告警系统: Zabbix、Prometheus、Open-Falcon`}),`
`,n.jsx(e.li,{children:`jdk 自动实时内存监控工具: VisualVM`}),`
`,n.jsx(e.li,{children:`堆外内存监控:
Java VisualVM 安装 Buffer Pools 插件,
google perf 工具,
Java NMT (Native Memory Tracking) 工具`}),`
`,n.jsx(e.li,{children:`GC 日志分析: GCViewer、gceasy`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># jstat: JVM 自带命令行工具, 可用于统计内存分配速率、GC 次数, GC 耗时</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">jstat </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-gc </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; &lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">统计间隔时间</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;  &lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">统计次数</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># jmap: JVM 自带命令行工具, 可用于了解系统运行时的对象分布</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">jmap </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-histo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">jmap </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-dump</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">live</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">format</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">file</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dump.prof </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 用来查看正在运行的 Java 应用程序的扩展参数</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 包括 Java System 属性和 JVM 命令行参数</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">jinfo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})})]})}function c(t={}){let{wrapper:e}=t.components||{};return e?n.jsx(e,{...t,children:n.jsx(s,{...t})}):s(t)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};