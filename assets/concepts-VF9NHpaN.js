import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Concepts`,tags:[`CS`,`System`,`OS`,`Concepts`]};function i(e){return t()?`## Definition [#definition]

操作系统是一个大型的程序系统, 它负责(处理机管理, 存储管理, 设备管理, 文件系统):

- 计算机系统软、硬件资源的分配和使用
- 控制和协调并发活动
- 提供用户接口, 使用户获得良好的工作环境

## Features [#features]

- 并发性 : 能处理多个同时性活动的能力
- 共享性 : 多个计算任务对系统资源的共同享用
- 不确定性: 操作系统能处理随机发生的多个事件 - 程序运行次序的不确定性, 程序运行时间的不确定性

## Resource Management [#resource-management]

### Processor [#processor]

- 确定进程调度策略
- 给出进程调度算法
- 进行处理机的分派

### Memory [#memory]

- 存储分配与存储无关性

为用户提供逻辑地址, 解决主存分配问题

- 存储保护

实现系统程序与用户程序之间的隔离, 实现不同用户程序之间的隔离

- 存储扩充

虚拟内存管理: 主存+磁盘, 为每个进程管理一个虚拟内存映射链表

### Device [#device]

- 设备无关性

用户向系统申请和使用的设备无关实际操作的设备, 操作系统为用户提供统一的逻辑设备(名)

- 设备分配(独享分配/共享分配/虚拟分配)
- 设备的传输控制(设备启动处理, 设备中断处理, 设备结束处理)

组织设备完成 I/O 操作, 并正确处理中断

### File [#file]

为用户提供一种简便、统一的存取和管理信息的方法, 解决信息的共享/数据的存取控制/数据的保密等问题:

- 实现用户的信息组织
- 提供存取方法
- 实现文件共享
- 保证文件安全
- 保证文件完整性
- 完成磁盘空间分配

## Evolution [#evolution]

- 单用户系统(45-55) -> 批处理系统(55-65) -> 多道系统(65-80) -> 分时系统(70-) -> 分布式系统
- 手工系统 -人机矛盾-> 联机批处理系统 -CPU I/O 矛盾
  -> 脱机批处理系统 -响应能力-> 执行系统(中断/通道) -并行->
  多道批处理系统(粗粒度) -> 分时系统(细粒度) -> 实时系统 -> 个人/网络/分布式系统

### Batch Processing System [#batch-processing-system]

作业成批送入计算机, 然后由作业调度程序自动选择作业, 在系统内(多道)运行

- 系统吞吐率高: 脱机/多道运行
- 作业周转时间长, 用户使用不方便, **缺少交互性**

### Time Sharing System [#time-sharing-system]

采用时间片(time slice)轮转(round robin)的方法, 使计算机同时为多个终端用户服务, 保证对每个用户都有足够快的响应时间, 并提供交互会话功能

- 并行性
- 独占性
- 交互性

单处理器系统: 处理器与设备/处理器与通道/通道与通道/设备与设备可以同时刻**并行**(真正意义上的同时进行)

### Real-Time System [#real-time-system]

实时系统对外部输入的信息, 能够在规定时间内处理完毕并作出反应(实时控制/实时信息处理) e.g. 嵌入式操作系统

- 可靠性
- 安全性
- 及时响应

## Virtual Machine [#virtual-machine]

- 在裸机上配置了操作系统后便构成了操作系统虚拟机
- 裸机的指令系统: 机器指令; 操作系统虚拟机的指令系统: 系统调用

### User Interface [#user-interface]

- 操作/命令接口(操作命令): 作业控制语言/键盘命令(CLI)/图形化用户界面(GUI)
- 程序接口(系统功能调用): 在用户程序中可以直接使用系统功能调用(system call)请求操作系统提供的服务

## Architecture [#architecture]

- Monolithic: 一体化结构
- Modular: 模块化结构
- Extensible Kernel: 可扩展内核 (\`micro kernel\`) 结构
- Hierarchical: 层次化结构

## Concurrency [#concurrency]

- 程序执行的间断性
- 相互通信的可能性
- 资源分配的动态性
`:null}var a=e=>[{content:`Definition`,id:`definition`},{content:`操作系统是一个大型的程序系统, 它负责(处理机管理, 存储管理, 设备管理, 文件系统):`},{content:`计算机系统软、硬件资源的分配和使用`},{content:`控制和协调并发活动`},{content:`提供用户接口, 使用户获得良好的工作环境`},{content:`Features`,id:`features`},{content:`并发性 : 能处理多个同时性活动的能力`},{content:`共享性 : 多个计算任务对系统资源的共同享用`},{content:`不确定性: 操作系统能处理随机发生的多个事件 - 程序运行次序的不确定性, 程序运行时间的不确定性`},{content:`Resource Management`,id:`resource-management`},{content:`Processor`,id:`processor`},{content:`确定进程调度策略`},{content:`给出进程调度算法`},{content:`进行处理机的分派`},{content:`Memory`,id:`memory`},{content:`存储分配与存储无关性`},{content:`为用户提供逻辑地址, 解决主存分配问题`},{content:`存储保护`},{content:`实现系统程序与用户程序之间的隔离, 实现不同用户程序之间的隔离`},{content:`存储扩充`},{content:`虚拟内存管理: 主存+磁盘, 为每个进程管理一个虚拟内存映射链表`},{content:`Device`,id:`device`},{content:`设备无关性`},{content:`用户向系统申请和使用的设备无关实际操作的设备, 操作系统为用户提供统一的逻辑设备(名)`},{content:`设备分配(独享分配/共享分配/虚拟分配)`},{content:`设备的传输控制(设备启动处理, 设备中断处理, 设备结束处理)`},{content:`组织设备完成 I/O 操作, 并正确处理中断`},{content:`File`,id:`file`},{content:`为用户提供一种简便、统一的存取和管理信息的方法, 解决信息的共享/数据的存取控制/数据的保密等问题:`},{content:`实现用户的信息组织`},{content:`提供存取方法`},{content:`实现文件共享`},{content:`保证文件安全`},{content:`保证文件完整性`},{content:`完成磁盘空间分配`},{content:`Evolution`,id:`evolution`},{content:`单用户系统(45-55) -> 批处理系统(55-65) -> 多道系统(65-80) -> 分时系统(70-) -> 分布式系统`},{content:`手工系统 -人机矛盾-> 联机批处理系统 -CPU I/O 矛盾
-> 脱机批处理系统 -响应能力-> 执行系统(中断/通道) -并行->
多道批处理系统(粗粒度) -> 分时系统(细粒度) -> 实时系统 -> 个人/网络/分布式系统`},{content:`Batch Processing System`,id:`batch-processing-system`},{content:`作业成批送入计算机, 然后由作业调度程序自动选择作业, 在系统内(多道)运行`},{content:`系统吞吐率高: 脱机/多道运行`},{content:`作业周转时间长, 用户使用不方便, **缺少交互性**`},{content:`Time Sharing System`,id:`time-sharing-system`},{content:`采用时间片(time slice)轮转(round robin)的方法, 使计算机同时为多个终端用户服务, 保证对每个用户都有足够快的响应时间, 并提供交互会话功能`},{content:`并行性`},{content:`独占性`},{content:`交互性`},{content:`单处理器系统: 处理器与设备/处理器与通道/通道与通道/设备与设备可以同时刻**并行**(真正意义上的同时进行)`},{content:`Real-Time System`,id:`real-time-system`},{content:`实时系统对外部输入的信息, 能够在规定时间内处理完毕并作出反应(实时控制/实时信息处理) e.g. 嵌入式操作系统`},{content:`可靠性`},{content:`安全性`},{content:`及时响应`},{content:`Virtual Machine`,id:`virtual-machine`},{content:`在裸机上配置了操作系统后便构成了操作系统虚拟机`},{content:`裸机的指令系统: 机器指令; 操作系统虚拟机的指令系统: 系统调用`},{content:`User Interface`,id:`user-interface`},{content:`操作/命令接口(操作命令): 作业控制语言/键盘命令(CLI)/图形化用户界面(GUI)`},{content:`程序接口(系统功能调用): 在用户程序中可以直接使用系统功能调用(system call)请求操作系统提供的服务`},{content:`Architecture`,id:`architecture`},{content:`Monolithic: 一体化结构`},{content:`Modular: 模块化结构`},{content:"Extensible Kernel: 可扩展内核 (`micro kernel`) 结构"},{content:`Hierarchical: 层次化结构`},{content:`Concurrency`,id:`concurrency`},{content:`程序执行的间断性`},{content:`相互通信的可能性`},{content:`资源分配的动态性`}],o=e=>[{depth:2,url:`#definition`,title:n.jsx(n.Fragment,{children:`Definition`})},{depth:2,url:`#features`,title:n.jsx(n.Fragment,{children:`Features`})},{depth:2,url:`#resource-management`,title:n.jsx(n.Fragment,{children:`Resource Management`})},{depth:3,url:`#processor`,title:n.jsx(n.Fragment,{children:`Processor`})},{depth:3,url:`#memory`,title:n.jsx(n.Fragment,{children:`Memory`})},{depth:3,url:`#device`,title:n.jsx(n.Fragment,{children:`Device`})},{depth:3,url:`#file`,title:n.jsx(n.Fragment,{children:`File`})},{depth:2,url:`#evolution`,title:n.jsx(n.Fragment,{children:`Evolution`})},{depth:3,url:`#batch-processing-system`,title:n.jsx(n.Fragment,{children:`Batch Processing System`})},{depth:3,url:`#time-sharing-system`,title:n.jsx(n.Fragment,{children:`Time Sharing System`})},{depth:3,url:`#real-time-system`,title:n.jsx(n.Fragment,{children:`Real-Time System`})},{depth:2,url:`#virtual-machine`,title:n.jsx(n.Fragment,{children:`Virtual Machine`})},{depth:3,url:`#user-interface`,title:n.jsx(n.Fragment,{children:`User Interface`})},{depth:2,url:`#architecture`,title:n.jsx(n.Fragment,{children:`Architecture`})},{depth:2,url:`#concurrency`,title:n.jsx(n.Fragment,{children:`Concurrency`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`definition`,children:`Definition`}),`
`,n.jsx(t.p,{children:`操作系统是一个大型的程序系统, 它负责(处理机管理, 存储管理, 设备管理, 文件系统):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`计算机系统软、硬件资源的分配和使用`}),`
`,n.jsx(t.li,{children:`控制和协调并发活动`}),`
`,n.jsx(t.li,{children:`提供用户接口, 使用户获得良好的工作环境`}),`
`]}),`
`,n.jsx(t.h2,{id:`features`,children:`Features`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`并发性 : 能处理多个同时性活动的能力`}),`
`,n.jsx(t.li,{children:`共享性 : 多个计算任务对系统资源的共同享用`}),`
`,n.jsx(t.li,{children:`不确定性: 操作系统能处理随机发生的多个事件 - 程序运行次序的不确定性, 程序运行时间的不确定性`}),`
`]}),`
`,n.jsx(t.h2,{id:`resource-management`,children:`Resource Management`}),`
`,n.jsx(t.h3,{id:`processor`,children:`Processor`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`确定进程调度策略`}),`
`,n.jsx(t.li,{children:`给出进程调度算法`}),`
`,n.jsx(t.li,{children:`进行处理机的分派`}),`
`]}),`
`,n.jsx(t.h3,{id:`memory`,children:`Memory`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`存储分配与存储无关性`}),`
`]}),`
`,n.jsx(t.p,{children:`为用户提供逻辑地址, 解决主存分配问题`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`存储保护`}),`
`]}),`
`,n.jsx(t.p,{children:`实现系统程序与用户程序之间的隔离, 实现不同用户程序之间的隔离`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`存储扩充`}),`
`]}),`
`,n.jsx(t.p,{children:`虚拟内存管理: 主存+磁盘, 为每个进程管理一个虚拟内存映射链表`}),`
`,n.jsx(t.h3,{id:`device`,children:`Device`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`设备无关性`}),`
`]}),`
`,n.jsx(t.p,{children:`用户向系统申请和使用的设备无关实际操作的设备, 操作系统为用户提供统一的逻辑设备(名)`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`设备分配(独享分配/共享分配/虚拟分配)`}),`
`,n.jsx(t.li,{children:`设备的传输控制(设备启动处理, 设备中断处理, 设备结束处理)`}),`
`]}),`
`,n.jsx(t.p,{children:`组织设备完成 I/O 操作, 并正确处理中断`}),`
`,n.jsx(t.h3,{id:`file`,children:`File`}),`
`,n.jsx(t.p,{children:`为用户提供一种简便、统一的存取和管理信息的方法, 解决信息的共享/数据的存取控制/数据的保密等问题:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`实现用户的信息组织`}),`
`,n.jsx(t.li,{children:`提供存取方法`}),`
`,n.jsx(t.li,{children:`实现文件共享`}),`
`,n.jsx(t.li,{children:`保证文件安全`}),`
`,n.jsx(t.li,{children:`保证文件完整性`}),`
`,n.jsx(t.li,{children:`完成磁盘空间分配`}),`
`]}),`
`,n.jsx(t.h2,{id:`evolution`,children:`Evolution`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`单用户系统(45-55) -> 批处理系统(55-65) -> 多道系统(65-80) -> 分时系统(70-) -> 分布式系统`}),`
`,n.jsx(t.li,{children:`手工系统 -人机矛盾-> 联机批处理系统 -CPU I/O 矛盾
-> 脱机批处理系统 -响应能力-> 执行系统(中断/通道) -并行->
多道批处理系统(粗粒度) -> 分时系统(细粒度) -> 实时系统 -> 个人/网络/分布式系统`}),`
`]}),`
`,n.jsx(t.h3,{id:`batch-processing-system`,children:`Batch Processing System`}),`
`,n.jsx(t.p,{children:`作业成批送入计算机, 然后由作业调度程序自动选择作业, 在系统内(多道)运行`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`系统吞吐率高: 脱机/多道运行`}),`
`,n.jsxs(t.li,{children:[`作业周转时间长, 用户使用不方便, `,n.jsx(t.strong,{children:`缺少交互性`})]}),`
`]}),`
`,n.jsx(t.h3,{id:`time-sharing-system`,children:`Time Sharing System`}),`
`,n.jsx(t.p,{children:`采用时间片(time slice)轮转(round robin)的方法, 使计算机同时为多个终端用户服务, 保证对每个用户都有足够快的响应时间, 并提供交互会话功能`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`并行性`}),`
`,n.jsx(t.li,{children:`独占性`}),`
`,n.jsx(t.li,{children:`交互性`}),`
`]}),`
`,n.jsxs(t.p,{children:[`单处理器系统: 处理器与设备/处理器与通道/通道与通道/设备与设备可以同时刻`,n.jsx(t.strong,{children:`并行`}),`(真正意义上的同时进行)`]}),`
`,n.jsx(t.h3,{id:`real-time-system`,children:`Real-Time System`}),`
`,n.jsx(t.p,{children:`实时系统对外部输入的信息, 能够在规定时间内处理完毕并作出反应(实时控制/实时信息处理) e.g. 嵌入式操作系统`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`可靠性`}),`
`,n.jsx(t.li,{children:`安全性`}),`
`,n.jsx(t.li,{children:`及时响应`}),`
`]}),`
`,n.jsx(t.h2,{id:`virtual-machine`,children:`Virtual Machine`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`在裸机上配置了操作系统后便构成了操作系统虚拟机`}),`
`,n.jsx(t.li,{children:`裸机的指令系统: 机器指令; 操作系统虚拟机的指令系统: 系统调用`}),`
`]}),`
`,n.jsx(t.h3,{id:`user-interface`,children:`User Interface`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`操作/命令接口(操作命令): 作业控制语言/键盘命令(CLI)/图形化用户界面(GUI)`}),`
`,n.jsx(t.li,{children:`程序接口(系统功能调用): 在用户程序中可以直接使用系统功能调用(system call)请求操作系统提供的服务`}),`
`]}),`
`,n.jsx(t.h2,{id:`architecture`,children:`Architecture`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Monolithic: 一体化结构`}),`
`,n.jsx(t.li,{children:`Modular: 模块化结构`}),`
`,n.jsxs(t.li,{children:[`Extensible Kernel: 可扩展内核 (`,n.jsx(t.code,{children:`micro kernel`}),`) 结构`]}),`
`,n.jsx(t.li,{children:`Hierarchical: 层次化结构`}),`
`]}),`
`,n.jsx(t.h2,{id:`concurrency`,children:`Concurrency`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`程序执行的间断性`}),`
`,n.jsx(t.li,{children:`相互通信的可能性`}),`
`,n.jsx(t.li,{children:`资源分配的动态性`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};