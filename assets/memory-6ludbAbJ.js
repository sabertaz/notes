import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Memory`,tags:[`CS`,`System`,`OS`,`Memory`]};function i(e){return t()?`## Boot Loader [#boot-loader]

### Target [#target]

- 抽象: 逻辑地址空间(线性物理地址映射)
- 保护: 独立地址空间(进程间互不影响)
- 共享: 访问相同内存(内核空间与共享库)
- 虚拟化: 独占内存空间假象

### 方式 [#方式]

- 重定位 (relocation)
- 分段 (segmentation): 代码段/数据段
- 分页 (paging)
- 虚拟存储 (virtual memory): 内存视作硬盘的缓存, 硬盘视作虚拟内存

### 探测机器内存分布 [#探测机器内存分布]

为内存管理模块提供基础: 在进入实模式前, 调用 int 15h(88h, e801h, e820h), 借助 BIOS 中断获取内存信息

### 地址生成 [#地址生成]

- 编译时
- 链接时
- 加载时
- 执行时(相对寻址)

### 地址映射 [#地址映射]

软硬件结合:

逻辑地址 ---> 物理地址

- 硬件(CPU/MMU)完成映射地址
- 操作系统建立映射规则(页表)

### 地址检查 [#地址检查]

软硬件结合:

- 操作系统设置的段机制和段长度
- 硬件(CPU/MMU)根据段信息进行地址检查(内存访问是否异常)

## 特权级 [#特权级]

0: 最高特权级, 3: 最低特权级

### 检查 [#检查]

- CPL/RPL: 访问者特权级
- DRL: 段描述符/门描述符(中断/陷阱门)中保存的特权级, 表示被访问段/中断服务/陷阱的特权级
- CPL/RPL \`<=\` DRL e.g. 0 < 3

### 切换 [#切换]

#### Ring 0 to Ring 3 [#ring-0-to-ring-3]

- interrupt/trap: push SS(**RPL=3**) -> ESP -> EFLAGS
  -> CS(**RPL=3**) -> EIP -> Error Code
- iret: pop above variables, move to ring 3

#### Ring 3 to Ring 0 [#ring-3-to-ring-0]

特权级提升:

- interrupt/trap: stack switch
- push EFLAGS -> CS(**RPL=0**) -> EIP -> Error Code
- iret: pop above variables, move to ring 0

### TSS [#tss]

Task State Segment:

保存不同特权级的堆栈信息(SS/ESP)

全局描述符表中保存一个 TSS Descriptor(TSS base + TSS limit):
allocate TSS memory -> init TSS
-> fill TSS descriptor in GDT -> set TSS selector(task register)

## 连续分配 [#连续分配]

- malloc
- free

### 内存碎片 [#内存碎片]

- 外部碎片: 已分配单元间无法利用空闲单元(请求内存单元过大)
- 内部碎片: 已分配单元内空闲单元

### 动态分配 [#动态分配]

- Fist-fit(最先匹配): 使用第一个可利用空闲块 - 容易产生外部碎片, 分配大块效率低
- Best-fit(最佳匹配): 使用利用度最高的空闲块 - 外部碎片过小, 释放时需重新排列空闲块链表(升序)
- Worst-fit(最差匹配): 使用利用度最差的空闲块 - 分配中块效率高, 释放时需重新排列空闲块链表(降序)

### 碎片整理 [#碎片整理]

## Ucore [#ucore]

- 连续存放 n 个 page 结构, 形式表示内存页, 并在连续内存块的首页(header page)保存此连续块的连续页数目
- 维护一个链表, 链表每项为大块连续内存块的起始页(header page address) 和 连续页数目, 管理分散的连续内存块

### 紧凑 [#紧凑]

Compaction, 将不同进程占用内存单元移至较为集中的地方:

- 只可移动 可动态重定位程序
- 只可移动 等待状态进程

### 分区对换 [#分区对换]

Swapping In and Swapping Out:

将等待状态进程的分区对换至外存,以增大可用内存单元

> e.g. Linux Swap 分区: 安装系统时一般切割大小为内存大小的 50%~100% 的外存作为 Swap 分区

## Malloc [#malloc]

### 启发式编程 [#启发式编程]

Heuristic Programming:

- 建立已分配 void 指针表,free 函数执行时,只回收表中存在的指针;不存在则报错
- 对 heap 进行分区 - 小/中/大块内存请求,分别从不同区域(8/16/32 最小单位区)分配
- 记录当前堆块的信息，如长度，空闲状态
- 记录周围环境信息，如保留上/下一堆块的指针或记录上/下堆块空闲状态

### 伙伴系统 [#伙伴系统]

Buddy System:

- 可分配内存单元总大小为 2^n
- 总是将大小 **小于**请求大小的**2 倍**且为**2 的幂次方** 的某块内存单元分配出去(大小为 2^(i-1))

#### 合并空闲块 [#合并空闲块]

- 空闲块相邻
- 空闲块等大
- 低地址空闲块的 起始地址 必须为 空闲块大小 的 2 的幂次方倍(2 倍以上)

## 非连续分配 [#非连续分配]

- 支持一个程序使用非连续的物理地址空间
- 支持共享代码与数据
- 支持动态加载与动态链接

## 段式 [#段式]

将逻辑地址划分, 低位表示段内偏移, 高位(取摸)表示段号(类比缓存中的内存地址)

### GDT [#gdt]

\`\`\`cpp
typedef struct gdt_ptr {
    uint16_t gdt_limit;     // gdt_length - 1
    uint32_t gdt_base;
} __attribute__((packed)) gdt_ptr_t;
\`\`\`

- 用 16 位来表示表的长度(2 ^ 16 = 65532 bytes), 除以每一个描述符的 8 字节, 最多能创建 8192 个描述符

## 页式 [#页式]

开启页机制:

- init page directory(首址位于 cr3 寄存器), page table
- update GDT
- update ds,es,ss
- update cs with jmp instruction
- cr0 寄存器 bit31(most bit) 置 1

### 虚拟地址 [#虚拟地址]

TLB (Translation Lookaside Buffer in CPU/PM):

- Virtual Address =
  \`2^(bits of virtual page offset) * virtual page number + virtual page offset\`.
- VA = VPN (virtual page number point to PPN) + VPO(virtual page offset = PPO).
- 根据 VPN 在页表中找到对应表项(VPN 表示项号), 每项保存着 PPN.
- TLB = TLBT (tag) + TLBI(index) + VPO.
- 因为内存局部性原理, TLB 一般只需要很小 (比如 **64 项**) 即可达到不错的效果.

### 物理地址 [#物理地址]

C(cache) PPO = VPO:

- Page Frame (帧): 高位为帧号, 低位为偏移.
- Physical Address =
  \`2^(bits of phy page offset) * phy page/frame frame number + phy page offset\`
- PA = PPN (physical page number) + PPO (physical page offset = VPO).
- CA = CT(tag) + CI(index) + CO(offset).

### 页表 [#页表]

页表由操作系统建立, 硬件(CPU/MMU)根据页表信息将虚拟地址映射为物理地址:

- FN/PPN
- 标志位: \`resident\` bit (存在位) + \`dirty\` bit (修改位) + \`reference\` bit (引用位)

:::caution[Cons]

- 两次访存: 第一次获取页表项, 第二次访问实际数据
- 页表占据大量内存单元

:::

### TLB [#tlb]

Translation Lookaside Buffer:

缓存页表项 - key: VPN, value: PPN 不用访问页表.

### 多级页表 [#多级页表]

- 切割页表: 建立子页表
- Page Directory -> Page Table -> Physical Address
- 将线性地址分成三部分 Directory+Table+Offset:
  cr3+Dir 取出 page table base,
  ptb+Tab 取出 physical address base, pab+offset = pa

> CR3 寄存器: 保存一级页表的基址

- 父页表表项保存子页表起始地址, 逻辑地址某部分保存偏移地址(子表项号)
- 存在位为 0 时, 不用保存子表, 节省内存单元

### 反置页表 [#反置页表]

- PPN 作为页表索引, 页表项保存 VPN(或者 Hash(VPN|PID))
- 将 VPN 映射为 PPN 时, 需遍历整个页表(但此页表只占用少量内存单元)

## 段页式 [#段页式]

在页式存储管理基础上, 引入段式存储管理

\`<--- vsn --- vpn --- vpo --->\` 映射为 \`<--- ppn --- ppo --->\`

> sn: segment number, pn:page number, po: page offset

若以 4K(limit) 为 1 个页表大小, 则下级页表首址为 \`段/页表中某项的值 << 12\`(2^12 = 4K)

- 以 vsn 为索引在进程段表中找到段表项,
  获取段(页表)基址与段大小信息(item_value/limit):
  base = item_value \`<<\` log2(limit)
- 以 vpn 为索引在进程页表(页表基址 = base 中找到页表项, 获取 ppn
- ppn \`<<\` log2(limit) + vpo(ppo) 为实际物理地址

## 虚拟页式 [#虚拟页式]

虚拟内存 = 物理内存 + 外存:

- 只将运行进程所必需页面装入内存, 其余页面至于外存
- 进程发生缺页异常时, 将所要求缺页装入内存:
  选择目标物理页面 -> 无未占用物理页面, 则换出闲置物理页面(访问位)
  -> 装入物理内存,更新页表项
  (换入逻辑地址与换出逻辑地址对应的页表项的驻留位/修改位/访问位/锁定位以及物理页号 ppn)
- 监控已经装入内存的页面, 及时将不需要页面换出至外存
- 为每个进程分配一个 vma 块, 模拟一个完整的物理内存
- vmas 按起始**地址从小至大**形成一个双向链表, 且地址空间**没有任何交集**

\`\`\`cpp
#define VM_READ  0x00000001
#define VM_WRITE 0x00000002
#define VM_EXEC  0x00000004
#define VM_USER  (VM_READ | VM_WRITE | VM_EXEC)

typedef struct __mm {
    list_entry_t mmap_list; // header of vmas' list
    vma *mmap_cache;        // current accessed vma(used for speed purpose)
    pde_t *pgdir;           // PDT for vmas
    int map_count;          // count of vmas
    void *sm_priv;          // private data for swap manager
} mm;

typedef struct __vma {
    struct mm *vm_mm;       // all vmas use the same PDT(page directory table)
    uintptr_t vm_start;     // start address of vma (align to PGSIZE)
    uintptr_t vm_end;       // end address of vma   (align to PGSIZE)
    uint32_t vm_flags;      // flags of vma
    list_entry_t vma_list;  // doubly linked list: sort all vmas by start address
} vma;
\`\`\`

## Page Fault [#page-fault]

- 虚拟地址越界: 访问不存在的虚拟地址
- 对只读地址进行写操作
- 访问未映射虚拟页 (swap in/out)
- CPU 将产生异常的的线性地址 (linear address) 存储在 \`CR2\` 寄存器中,
  将 errorCode (2 -> 访问权限异常, 1 -> 写异常, 0 -> 物理页不存在) 压入中断栈

> CR0: 处理器模式 (实/保护/分段/分页模式)
> CR2: Page Fault Linear Address
> CR3: Page-Directory Base Address Register

当出现缺页异常且物理内存已满时, 需要以页面置换算法为指导, 换出闲置物理页面, 换入所要求缺页, 并更新页表项:

- 尽可能减少物理页面的换入换出次数
- 只可交换映射到用户空间的物理页
- 当页表项中 \`PTE_P\` 为 0 时, 对应高位地址表示扇区地址(而不是物理位移)
- 换入时机: \`Page Fault\` 缺页
- 换出时机: 积极/消极换出策略

### 覆盖 [#覆盖]

Overlay:

将程序中相互独立的模块分成一组, 为每组按最大模块分配内存单元

### 交换 [#交换]

Swap:

将挂起进程的整个地址空间换出至外存(swap out), 将需用进程的整个地址空间换入至内存(swap in), 进程交替运行

### 标志位 [#标志位]

- 驻留位: 此逻辑地址对应的页面在内存中
- 修改位: 此页面是否被修改过, 判定此页面换出时策略(写回外存/直接丢弃)
- 访问位: 此页面是否被读/写过, 判定此页面是否需要换出至外存
- 锁定位: 此页面不会被换出

### 局部置换 [#局部置换]

换入进程 A 的某个页面时, 只可换出进程 A 的某个页面: 为进程分配固定数目的页面

#### 最远未用 [#最远未用]

Least Recently Used (LRU) Algorithm:

- 利用**链表等线性结构**维护页面访问时间, 队首为最近一次访问页面(每次访问一个页面后, 把它从线性结构中间抽出至队首), 队尾为最远一次访问页面

#### 时钟 [#时钟]

Clock Algorithm:

- 利用**循环链表**维护页面(指针指向最先换入内存的页面), 页表项访问位维护访问记录(访问后将访问位置 1)
- 缺页时, 从指针处开始查找页面进行置换: 若访问位为 0, 则进行置换; 若访问位为 1, 则将此页面访问位置 0, 继续查找未访问页面
- 改进: 增加修改位

| 指针扫描前    | 指针扫描后    |
| :------------ | :------------ |
| 访问位 修改位 | 访问位 修改位 |
| 0 0           | 置换          |
| 0 1           | 0 0           |
| 1 0           | 0 0           |
| 1 1           | 0 1           |

#### 最不常用 [#最不常用]

Least Frequently Used (LFU) Algorithm:

- 利用**链表等线性结构**维护页面访问时间, 队首为最多访问次数页面(每次访问一个页面后, 访问次数+1, 并排序), 队尾为最少访问次数页面

### 全局置换 [#全局置换]

- 换入进程 A 的某个页面时, 可换出其他进程的某个页面: 为进程分配可变数目的页面
- 关键: 确定为不同进程分配的页面数目
- 抖动(thrashing): 进程过多, 导致大部分进程的常驻集 \`<\` 工作集, 缺页率较高

#### 工作集 [#工作集]

- 工作集(随时间动态变化集): 一个进程当前正在使用的逻辑页面集合,
  WorkingSet(currentTime, workingSetWindow(访问时间窗口)) \`(cT - wSW, cT + wSW)\`
- 根据工作集大小(逻辑页面集合), 为该进程分配常驻集(合适数目的物理页面集合): 若常驻集 > 工作集, 则缺页率较低
- 再额外维护一个类希 LRU 算法中的访存链表, 记录近期访问过的物理页面, 将其也加入常驻集

#### 缺页率 [#缺页率]

当缺页频繁时, 缺页时将缺页的页面加入常驻集; 当缺页不频繁时, 缺页时将不属于工作集的页面移出常驻集

## Toolchain [#toolchain]

### Perf [#perf]

### Trace [#trace]

### Vmstat [#vmstat]

check usage of virtual memory and swap region

\`\`\`bash
vmstat 2
\`\`\`

### Pmap [#pmap]

check detailed usage of memory

\`\`\`bash
pmap PID
\`\`\`

### Hot Plug [#hot-plug]

Memory hotplug user [guide](http://www.kernel.org/doc/Documentation/memory-hotplug.txt).

### TCMalloc [#tcmalloc]

Google TCMalloc.

### Oprofile [#oprofile]

Oprofile user [guide](http://oprofile.sourceforge.net).
`:null}var a=e=>[{content:`Boot Loader`,id:`boot-loader`},{content:`Target`,id:`target`},{content:`抽象: 逻辑地址空间(线性物理地址映射)`},{content:`保护: 独立地址空间(进程间互不影响)`},{content:`共享: 访问相同内存(内核空间与共享库)`},{content:`虚拟化: 独占内存空间假象`},{content:`方式`,id:`方式`},{content:`重定位 (relocation)`},{content:`分段 (segmentation): 代码段/数据段`},{content:`分页 (paging)`},{content:`虚拟存储 (virtual memory): 内存视作硬盘的缓存, 硬盘视作虚拟内存`},{content:`探测机器内存分布`,id:`探测机器内存分布`},{content:`为内存管理模块提供基础: 在进入实模式前, 调用 int 15h(88h, e801h, e820h), 借助 BIOS 中断获取内存信息`},{content:`地址生成`,id:`地址生成`},{content:`编译时`},{content:`链接时`},{content:`加载时`},{content:`执行时(相对寻址)`},{content:`地址映射`,id:`地址映射`},{content:`软硬件结合:`},{content:`逻辑地址 ---> 物理地址`},{content:`硬件(CPU/MMU)完成映射地址`},{content:`操作系统建立映射规则(页表)`},{content:`地址检查`,id:`地址检查`},{content:`软硬件结合:`},{content:`操作系统设置的段机制和段长度`},{content:`硬件(CPU/MMU)根据段信息进行地址检查(内存访问是否异常)`},{content:`特权级`,id:`特权级`},{content:`0: 最高特权级, 3: 最低特权级`},{content:`检查`,id:`检查`},{content:`CPL/RPL: 访问者特权级`},{content:`DRL: 段描述符/门描述符(中断/陷阱门)中保存的特权级, 表示被访问段/中断服务/陷阱的特权级`},{content:"CPL/RPL `<=` DRL e.g. 0 < 3"},{content:`切换`,id:`切换`},{content:`Ring 0 to Ring 3`,id:`ring-0-to-ring-3`},{content:`interrupt/trap: push SS(**RPL=3**) -> ESP -> EFLAGS
-> CS(**RPL=3**) -> EIP -> Error Code`},{content:`iret: pop above variables, move to ring 3`},{content:`Ring 3 to Ring 0`,id:`ring-3-to-ring-0`},{content:`特权级提升:`},{content:`interrupt/trap: stack switch`},{content:`push EFLAGS -> CS(**RPL=0**) -> EIP -> Error Code`},{content:`iret: pop above variables, move to ring 0`},{content:`TSS`,id:`tss`},{content:`Task State Segment:`},{content:`保存不同特权级的堆栈信息(SS/ESP)`},{content:`全局描述符表中保存一个 TSS Descriptor(TSS base + TSS limit):
allocate TSS memory -> init TSS
-> fill TSS descriptor in GDT -> set TSS selector(task register)`},{content:`连续分配`,id:`连续分配`},{content:`malloc`},{content:`free`},{content:`内存碎片`,id:`内存碎片`},{content:`外部碎片: 已分配单元间无法利用空闲单元(请求内存单元过大)`},{content:`内部碎片: 已分配单元内空闲单元`},{content:`动态分配`,id:`动态分配`},{content:`Fist-fit(最先匹配): 使用第一个可利用空闲块 - 容易产生外部碎片, 分配大块效率低`},{content:`Best-fit(最佳匹配): 使用利用度最高的空闲块 - 外部碎片过小, 释放时需重新排列空闲块链表(升序)`},{content:`Worst-fit(最差匹配): 使用利用度最差的空闲块 - 分配中块效率高, 释放时需重新排列空闲块链表(降序)`},{content:`碎片整理`,id:`碎片整理`},{content:`Ucore`,id:`ucore`},{content:`连续存放 n 个 page 结构, 形式表示内存页, 并在连续内存块的首页(header page)保存此连续块的连续页数目`},{content:`维护一个链表, 链表每项为大块连续内存块的起始页(header page address) 和 连续页数目, 管理分散的连续内存块`},{content:`紧凑`,id:`紧凑`},{content:`Compaction, 将不同进程占用内存单元移至较为集中的地方:`},{content:`只可移动 可动态重定位程序`},{content:`只可移动 等待状态进程`},{content:`分区对换`,id:`分区对换`},{content:`Swapping In and Swapping Out:`},{content:`将等待状态进程的分区对换至外存,以增大可用内存单元`},{content:`> e.g. Linux Swap 分区: 安装系统时一般切割大小为内存大小的 50%~100% 的外存作为 Swap 分区`},{content:`Malloc`,id:`malloc`},{content:`启发式编程`,id:`启发式编程`},{content:`Heuristic Programming:`},{content:`建立已分配 void 指针表,free 函数执行时,只回收表中存在的指针;不存在则报错`},{content:`对 heap 进行分区 - 小/中/大块内存请求,分别从不同区域(8/16/32 最小单位区)分配`},{content:`记录当前堆块的信息，如长度，空闲状态`},{content:`记录周围环境信息，如保留上/下一堆块的指针或记录上/下堆块空闲状态`},{content:`伙伴系统`,id:`伙伴系统`},{content:`Buddy System:`},{content:`可分配内存单元总大小为 2^n`},{content:`总是将大小 **小于**请求大小的**2 倍**且为**2 的幂次方** 的某块内存单元分配出去(大小为 2^(i-1))`},{content:`合并空闲块`,id:`合并空闲块`},{content:`空闲块相邻`},{content:`空闲块等大`},{content:`低地址空闲块的 起始地址 必须为 空闲块大小 的 2 的幂次方倍(2 倍以上)`},{content:`非连续分配`,id:`非连续分配`},{content:`支持一个程序使用非连续的物理地址空间`},{content:`支持共享代码与数据`},{content:`支持动态加载与动态链接`},{content:`段式`,id:`段式`},{content:`将逻辑地址划分, 低位表示段内偏移, 高位(取摸)表示段号(类比缓存中的内存地址)`},{content:`GDT`,id:`gdt`},{content:`用 16 位来表示表的长度(2 ^ 16 = 65532 bytes), 除以每一个描述符的 8 字节, 最多能创建 8192 个描述符`},{content:`页式`,id:`页式`},{content:`开启页机制:`},{content:`init page directory(首址位于 cr3 寄存器), page table`},{content:`update GDT`},{content:`update ds,es,ss`},{content:`update cs with jmp instruction`},{content:`cr0 寄存器 bit31(most bit) 置 1`},{content:`虚拟地址`,id:`虚拟地址`},{content:`TLB (Translation Lookaside Buffer in CPU/PM):`},{content:"Virtual Address =\n`2^(bits of virtual page offset) * virtual page number + virtual page offset`."},{content:`VA = VPN (virtual page number point to PPN) + VPO(virtual page offset = PPO).`},{content:`根据 VPN 在页表中找到对应表项(VPN 表示项号), 每项保存着 PPN.`},{content:`TLB = TLBT (tag) + TLBI(index) + VPO.`},{content:`因为内存局部性原理, TLB 一般只需要很小 (比如 **64 项**) 即可达到不错的效果.`},{content:`物理地址`,id:`物理地址`},{content:`C(cache) PPO = VPO:`},{content:`Page Frame (帧): 高位为帧号, 低位为偏移.`},{content:"Physical Address =\n`2^(bits of phy page offset) * phy page/frame frame number + phy page offset`"},{content:`PA = PPN (physical page number) + PPO (physical page offset = VPO).`},{content:`CA = CT(tag) + CI(index) + CO(offset).`},{content:`页表`,id:`页表`},{content:`页表由操作系统建立, 硬件(CPU/MMU)根据页表信息将虚拟地址映射为物理地址:`},{content:`FN/PPN`},{content:"标志位: `resident` bit (存在位) + `dirty` bit (修改位) + `reference` bit (引用位)"},{content:`两次访存: 第一次获取页表项, 第二次访问实际数据`},{content:`页表占据大量内存单元`},{content:`TLB`,id:`tlb`},{content:`Translation Lookaside Buffer:`},{content:`缓存页表项 - key: VPN, value: PPN 不用访问页表.`},{content:`多级页表`,id:`多级页表`},{content:`切割页表: 建立子页表`},{content:`Page Directory -> Page Table -> Physical Address`},{content:`将线性地址分成三部分 Directory+Table+Offset:
cr3+Dir 取出 page table base,
ptb+Tab 取出 physical address base, pab+offset = pa`},{content:`> CR3 寄存器: 保存一级页表的基址`},{content:`父页表表项保存子页表起始地址, 逻辑地址某部分保存偏移地址(子表项号)`},{content:`存在位为 0 时, 不用保存子表, 节省内存单元`},{content:`反置页表`,id:`反置页表`},{content:`PPN 作为页表索引, 页表项保存 VPN(或者 Hash(VPN|PID))`},{content:`将 VPN 映射为 PPN 时, 需遍历整个页表(但此页表只占用少量内存单元)`},{content:`段页式`,id:`段页式`},{content:`在页式存储管理基础上, 引入段式存储管理`},{content:"`<--- vsn --- vpn --- vpo --->` 映射为 `<--- ppn --- ppo --->`"},{content:`> sn: segment number, pn:page number, po: page offset`},{content:"若以 4K(limit) 为 1 个页表大小, 则下级页表首址为 `段/页表中某项的值 << 12`(2^12 = 4K)"},{content:`以 vsn 为索引在进程段表中找到段表项,
获取段(页表)基址与段大小信息(item_value/limit):
base = item_value \`<<\` log2(limit)`},{content:`以 vpn 为索引在进程页表(页表基址 = base 中找到页表项, 获取 ppn`},{content:"ppn `<<` log2(limit) + vpo(ppo) 为实际物理地址"},{content:`虚拟页式`,id:`虚拟页式`},{content:`虚拟内存 = 物理内存 + 外存:`},{content:`只将运行进程所必需页面装入内存, 其余页面至于外存`},{content:`进程发生缺页异常时, 将所要求缺页装入内存:
选择目标物理页面 -> 无未占用物理页面, 则换出闲置物理页面(访问位)
-> 装入物理内存,更新页表项
(换入逻辑地址与换出逻辑地址对应的页表项的驻留位/修改位/访问位/锁定位以及物理页号 ppn)`},{content:`监控已经装入内存的页面, 及时将不需要页面换出至外存`},{content:`为每个进程分配一个 vma 块, 模拟一个完整的物理内存`},{content:`vmas 按起始**地址从小至大**形成一个双向链表, 且地址空间**没有任何交集**`},{content:`Page Fault`,id:`page-fault`},{content:`虚拟地址越界: 访问不存在的虚拟地址`},{content:`对只读地址进行写操作`},{content:`访问未映射虚拟页 (swap in/out)`},{content:"CPU 将产生异常的的线性地址 (linear address) 存储在 `CR2` 寄存器中,\n将 errorCode (2 -> 访问权限异常, 1 -> 写异常, 0 -> 物理页不存在) 压入中断栈"},{content:`> CR0: 处理器模式 (实/保护/分段/分页模式)
> CR2: Page Fault Linear Address
> CR3: Page-Directory Base Address Register`},{content:`当出现缺页异常且物理内存已满时, 需要以页面置换算法为指导, 换出闲置物理页面, 换入所要求缺页, 并更新页表项:`},{content:`尽可能减少物理页面的换入换出次数`},{content:`只可交换映射到用户空间的物理页`},{content:"当页表项中 `PTE_P` 为 0 时, 对应高位地址表示扇区地址(而不是物理位移)"},{content:"换入时机: `Page Fault` 缺页"},{content:`换出时机: 积极/消极换出策略`},{content:`覆盖`,id:`覆盖`},{content:`Overlay:`},{content:`将程序中相互独立的模块分成一组, 为每组按最大模块分配内存单元`},{content:`交换`,id:`交换`},{content:`Swap:`},{content:`将挂起进程的整个地址空间换出至外存(swap out), 将需用进程的整个地址空间换入至内存(swap in), 进程交替运行`},{content:`标志位`,id:`标志位`},{content:`驻留位: 此逻辑地址对应的页面在内存中`},{content:`修改位: 此页面是否被修改过, 判定此页面换出时策略(写回外存/直接丢弃)`},{content:`访问位: 此页面是否被读/写过, 判定此页面是否需要换出至外存`},{content:`锁定位: 此页面不会被换出`},{content:`局部置换`,id:`局部置换`},{content:`换入进程 A 的某个页面时, 只可换出进程 A 的某个页面: 为进程分配固定数目的页面`},{content:`最远未用`,id:`最远未用`},{content:`Least Recently Used (LRU) Algorithm:`},{content:`利用**链表等线性结构**维护页面访问时间, 队首为最近一次访问页面(每次访问一个页面后, 把它从线性结构中间抽出至队首), 队尾为最远一次访问页面`},{content:`时钟`,id:`时钟`},{content:`Clock Algorithm:`},{content:`利用**循环链表**维护页面(指针指向最先换入内存的页面), 页表项访问位维护访问记录(访问后将访问位置 1)`},{content:`缺页时, 从指针处开始查找页面进行置换: 若访问位为 0, 则进行置换; 若访问位为 1, 则将此页面访问位置 0, 继续查找未访问页面`},{content:`改进: 增加修改位`},{content:`| 指针扫描前   | 指针扫描后   |
| ------- | ------- |
| 访问位 修改位 | 访问位 修改位 |`,table:`table-0`},{content:`| 指针扫描前 | 指针扫描后 |
| ----- | ----- |
| 0 0   | 置换    |`,table:`table-0`},{content:`| 指针扫描前 | 指针扫描后 |
| ----- | ----- |
| 0 1   | 0 0   |`,table:`table-0`},{content:`| 指针扫描前 | 指针扫描后 |
| ----- | ----- |
| 1 0   | 0 0   |`,table:`table-0`},{content:`| 指针扫描前 | 指针扫描后 |
| ----- | ----- |
| 1 1   | 0 1   |`,table:`table-0`},{content:`最不常用`,id:`最不常用`},{content:`Least Frequently Used (LFU) Algorithm:`},{content:`利用**链表等线性结构**维护页面访问时间, 队首为最多访问次数页面(每次访问一个页面后, 访问次数+1, 并排序), 队尾为最少访问次数页面`},{content:`全局置换`,id:`全局置换`},{content:`换入进程 A 的某个页面时, 可换出其他进程的某个页面: 为进程分配可变数目的页面`},{content:`关键: 确定为不同进程分配的页面数目`},{content:"抖动(thrashing): 进程过多, 导致大部分进程的常驻集 `<` 工作集, 缺页率较高"},{content:`工作集`,id:`工作集`},{content:"工作集(随时间动态变化集): 一个进程当前正在使用的逻辑页面集合,\nWorkingSet(currentTime, workingSetWindow(访问时间窗口)) `(cT - wSW, cT + wSW)`"},{content:`根据工作集大小(逻辑页面集合), 为该进程分配常驻集(合适数目的物理页面集合): 若常驻集 > 工作集, 则缺页率较低`},{content:`再额外维护一个类希 LRU 算法中的访存链表, 记录近期访问过的物理页面, 将其也加入常驻集`},{content:`缺页率`,id:`缺页率`},{content:`当缺页频繁时, 缺页时将缺页的页面加入常驻集; 当缺页不频繁时, 缺页时将不属于工作集的页面移出常驻集`},{content:`Toolchain`,id:`toolchain`},{content:`Perf`,id:`perf`},{content:`Trace`,id:`trace`},{content:`Vmstat`,id:`vmstat`},{content:`check usage of virtual memory and swap region`},{content:`Pmap`,id:`pmap`},{content:`check detailed usage of memory`},{content:`Hot Plug`,id:`hot-plug`},{content:`Memory hotplug user guide.`},{content:`TCMalloc`,id:`tcmalloc`},{content:`Google TCMalloc.`},{content:`Oprofile`,id:`oprofile`},{content:`Oprofile user guide.`}],o=e=>[{depth:2,url:`#boot-loader`,title:n.jsx(n.Fragment,{children:`Boot Loader`})},{depth:3,url:`#target`,title:n.jsx(n.Fragment,{children:`Target`})},{depth:3,url:`#方式`,title:n.jsx(n.Fragment,{children:`方式`})},{depth:3,url:`#探测机器内存分布`,title:n.jsx(n.Fragment,{children:`探测机器内存分布`})},{depth:3,url:`#地址生成`,title:n.jsx(n.Fragment,{children:`地址生成`})},{depth:3,url:`#地址映射`,title:n.jsx(n.Fragment,{children:`地址映射`})},{depth:3,url:`#地址检查`,title:n.jsx(n.Fragment,{children:`地址检查`})},{depth:2,url:`#特权级`,title:n.jsx(n.Fragment,{children:`特权级`})},{depth:3,url:`#检查`,title:n.jsx(n.Fragment,{children:`检查`})},{depth:3,url:`#切换`,title:n.jsx(n.Fragment,{children:`切换`})},{depth:4,url:`#ring-0-to-ring-3`,title:n.jsx(n.Fragment,{children:`Ring 0 to Ring 3`})},{depth:4,url:`#ring-3-to-ring-0`,title:n.jsx(n.Fragment,{children:`Ring 3 to Ring 0`})},{depth:3,url:`#tss`,title:n.jsx(n.Fragment,{children:`TSS`})},{depth:2,url:`#连续分配`,title:n.jsx(n.Fragment,{children:`连续分配`})},{depth:3,url:`#内存碎片`,title:n.jsx(n.Fragment,{children:`内存碎片`})},{depth:3,url:`#动态分配`,title:n.jsx(n.Fragment,{children:`动态分配`})},{depth:3,url:`#碎片整理`,title:n.jsx(n.Fragment,{children:`碎片整理`})},{depth:2,url:`#ucore`,title:n.jsx(n.Fragment,{children:`Ucore`})},{depth:3,url:`#紧凑`,title:n.jsx(n.Fragment,{children:`紧凑`})},{depth:3,url:`#分区对换`,title:n.jsx(n.Fragment,{children:`分区对换`})},{depth:2,url:`#malloc`,title:n.jsx(n.Fragment,{children:`Malloc`})},{depth:3,url:`#启发式编程`,title:n.jsx(n.Fragment,{children:`启发式编程`})},{depth:3,url:`#伙伴系统`,title:n.jsx(n.Fragment,{children:`伙伴系统`})},{depth:4,url:`#合并空闲块`,title:n.jsx(n.Fragment,{children:`合并空闲块`})},{depth:2,url:`#非连续分配`,title:n.jsx(n.Fragment,{children:`非连续分配`})},{depth:2,url:`#段式`,title:n.jsx(n.Fragment,{children:`段式`})},{depth:3,url:`#gdt`,title:n.jsx(n.Fragment,{children:`GDT`})},{depth:2,url:`#页式`,title:n.jsx(n.Fragment,{children:`页式`})},{depth:3,url:`#虚拟地址`,title:n.jsx(n.Fragment,{children:`虚拟地址`})},{depth:3,url:`#物理地址`,title:n.jsx(n.Fragment,{children:`物理地址`})},{depth:3,url:`#页表`,title:n.jsx(n.Fragment,{children:`页表`})},{depth:3,url:`#tlb`,title:n.jsx(n.Fragment,{children:`TLB`})},{depth:3,url:`#多级页表`,title:n.jsx(n.Fragment,{children:`多级页表`})},{depth:3,url:`#反置页表`,title:n.jsx(n.Fragment,{children:`反置页表`})},{depth:2,url:`#段页式`,title:n.jsx(n.Fragment,{children:`段页式`})},{depth:2,url:`#虚拟页式`,title:n.jsx(n.Fragment,{children:`虚拟页式`})},{depth:2,url:`#page-fault`,title:n.jsx(n.Fragment,{children:`Page Fault`})},{depth:3,url:`#覆盖`,title:n.jsx(n.Fragment,{children:`覆盖`})},{depth:3,url:`#交换`,title:n.jsx(n.Fragment,{children:`交换`})},{depth:3,url:`#标志位`,title:n.jsx(n.Fragment,{children:`标志位`})},{depth:3,url:`#局部置换`,title:n.jsx(n.Fragment,{children:`局部置换`})},{depth:4,url:`#最远未用`,title:n.jsx(n.Fragment,{children:`最远未用`})},{depth:4,url:`#时钟`,title:n.jsx(n.Fragment,{children:`时钟`})},{depth:4,url:`#最不常用`,title:n.jsx(n.Fragment,{children:`最不常用`})},{depth:3,url:`#全局置换`,title:n.jsx(n.Fragment,{children:`全局置换`})},{depth:4,url:`#工作集`,title:n.jsx(n.Fragment,{children:`工作集`})},{depth:4,url:`#缺页率`,title:n.jsx(n.Fragment,{children:`缺页率`})},{depth:2,url:`#toolchain`,title:n.jsx(n.Fragment,{children:`Toolchain`})},{depth:3,url:`#perf`,title:n.jsx(n.Fragment,{children:`Perf`})},{depth:3,url:`#trace`,title:n.jsx(n.Fragment,{children:`Trace`})},{depth:3,url:`#vmstat`,title:n.jsx(n.Fragment,{children:`Vmstat`})},{depth:3,url:`#pmap`,title:n.jsx(n.Fragment,{children:`Pmap`})},{depth:3,url:`#hot-plug`,title:n.jsx(n.Fragment,{children:`Hot Plug`})},{depth:3,url:`#tcmalloc`,title:n.jsx(n.Fragment,{children:`TCMalloc`})},{depth:3,url:`#oprofile`,title:n.jsx(n.Fragment,{children:`Oprofile`})}];function s(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`boot-loader`,children:`Boot Loader`}),`
`,n.jsx(t.h3,{id:`target`,children:`Target`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`抽象: 逻辑地址空间(线性物理地址映射)`}),`
`,n.jsx(t.li,{children:`保护: 独立地址空间(进程间互不影响)`}),`
`,n.jsx(t.li,{children:`共享: 访问相同内存(内核空间与共享库)`}),`
`,n.jsx(t.li,{children:`虚拟化: 独占内存空间假象`}),`
`]}),`
`,n.jsx(t.h3,{id:`方式`,children:`方式`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`重定位 (relocation)`}),`
`,n.jsx(t.li,{children:`分段 (segmentation): 代码段/数据段`}),`
`,n.jsx(t.li,{children:`分页 (paging)`}),`
`,n.jsx(t.li,{children:`虚拟存储 (virtual memory): 内存视作硬盘的缓存, 硬盘视作虚拟内存`}),`
`]}),`
`,n.jsx(t.h3,{id:`探测机器内存分布`,children:`探测机器内存分布`}),`
`,n.jsx(t.p,{children:`为内存管理模块提供基础: 在进入实模式前, 调用 int 15h(88h, e801h, e820h), 借助 BIOS 中断获取内存信息`}),`
`,n.jsx(t.h3,{id:`地址生成`,children:`地址生成`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`编译时`}),`
`,n.jsx(t.li,{children:`链接时`}),`
`,n.jsx(t.li,{children:`加载时`}),`
`,n.jsx(t.li,{children:`执行时(相对寻址)`}),`
`]}),`
`,n.jsx(t.h3,{id:`地址映射`,children:`地址映射`}),`
`,n.jsx(t.p,{children:`软硬件结合:`}),`
`,n.jsx(t.p,{children:`逻辑地址 ---> 物理地址`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`硬件(CPU/MMU)完成映射地址`}),`
`,n.jsx(t.li,{children:`操作系统建立映射规则(页表)`}),`
`]}),`
`,n.jsx(t.h3,{id:`地址检查`,children:`地址检查`}),`
`,n.jsx(t.p,{children:`软硬件结合:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`操作系统设置的段机制和段长度`}),`
`,n.jsx(t.li,{children:`硬件(CPU/MMU)根据段信息进行地址检查(内存访问是否异常)`}),`
`]}),`
`,n.jsx(t.h2,{id:`特权级`,children:`特权级`}),`
`,n.jsx(t.p,{children:`0: 最高特权级, 3: 最低特权级`}),`
`,n.jsx(t.h3,{id:`检查`,children:`检查`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`CPL/RPL: 访问者特权级`}),`
`,n.jsx(t.li,{children:`DRL: 段描述符/门描述符(中断/陷阱门)中保存的特权级, 表示被访问段/中断服务/陷阱的特权级`}),`
`,n.jsxs(t.li,{children:[`CPL/RPL `,n.jsx(t.code,{children:`<=`}),` DRL e.g. 0 < 3`]}),`
`]}),`
`,n.jsx(t.h3,{id:`切换`,children:`切换`}),`
`,n.jsx(t.h4,{id:`ring-0-to-ring-3`,children:`Ring 0 to Ring 3`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`interrupt/trap: push SS(`,n.jsx(t.strong,{children:`RPL=3`}),`) -> ESP -> EFLAGS
-> CS(`,n.jsx(t.strong,{children:`RPL=3`}),`) -> EIP -> Error Code`]}),`
`,n.jsx(t.li,{children:`iret: pop above variables, move to ring 3`}),`
`]}),`
`,n.jsx(t.h4,{id:`ring-3-to-ring-0`,children:`Ring 3 to Ring 0`}),`
`,n.jsx(t.p,{children:`特权级提升:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`interrupt/trap: stack switch`}),`
`,n.jsxs(t.li,{children:[`push EFLAGS -> CS(`,n.jsx(t.strong,{children:`RPL=0`}),`) -> EIP -> Error Code`]}),`
`,n.jsx(t.li,{children:`iret: pop above variables, move to ring 0`}),`
`]}),`
`,n.jsx(t.h3,{id:`tss`,children:`TSS`}),`
`,n.jsx(t.p,{children:`Task State Segment:`}),`
`,n.jsx(t.p,{children:`保存不同特权级的堆栈信息(SS/ESP)`}),`
`,n.jsx(t.p,{children:`全局描述符表中保存一个 TSS Descriptor(TSS base + TSS limit):
allocate TSS memory -> init TSS
-> fill TSS descriptor in GDT -> set TSS selector(task register)`}),`
`,n.jsx(t.h2,{id:`连续分配`,children:`连续分配`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`malloc`}),`
`,n.jsx(t.li,{children:`free`}),`
`]}),`
`,n.jsx(t.h3,{id:`内存碎片`,children:`内存碎片`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`外部碎片: 已分配单元间无法利用空闲单元(请求内存单元过大)`}),`
`,n.jsx(t.li,{children:`内部碎片: 已分配单元内空闲单元`}),`
`]}),`
`,n.jsx(t.h3,{id:`动态分配`,children:`动态分配`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Fist-fit(最先匹配): 使用第一个可利用空闲块 - 容易产生外部碎片, 分配大块效率低`}),`
`,n.jsx(t.li,{children:`Best-fit(最佳匹配): 使用利用度最高的空闲块 - 外部碎片过小, 释放时需重新排列空闲块链表(升序)`}),`
`,n.jsx(t.li,{children:`Worst-fit(最差匹配): 使用利用度最差的空闲块 - 分配中块效率高, 释放时需重新排列空闲块链表(降序)`}),`
`]}),`
`,n.jsx(t.h3,{id:`碎片整理`,children:`碎片整理`}),`
`,n.jsx(t.h2,{id:`ucore`,children:`Ucore`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`连续存放 n 个 page 结构, 形式表示内存页, 并在连续内存块的首页(header page)保存此连续块的连续页数目`}),`
`,n.jsx(t.li,{children:`维护一个链表, 链表每项为大块连续内存块的起始页(header page address) 和 连续页数目, 管理分散的连续内存块`}),`
`]}),`
`,n.jsx(t.h3,{id:`紧凑`,children:`紧凑`}),`
`,n.jsx(t.p,{children:`Compaction, 将不同进程占用内存单元移至较为集中的地方:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`只可移动 可动态重定位程序`}),`
`,n.jsx(t.li,{children:`只可移动 等待状态进程`}),`
`]}),`
`,n.jsx(t.h3,{id:`分区对换`,children:`分区对换`}),`
`,n.jsx(t.p,{children:`Swapping In and Swapping Out:`}),`
`,n.jsx(t.p,{children:`将等待状态进程的分区对换至外存,以增大可用内存单元`}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`e.g. Linux Swap 分区: 安装系统时一般切割大小为内存大小的 50%~100% 的外存作为 Swap 分区`}),`
`]}),`
`,n.jsx(t.h2,{id:`malloc`,children:`Malloc`}),`
`,n.jsx(t.h3,{id:`启发式编程`,children:`启发式编程`}),`
`,n.jsx(t.p,{children:`Heuristic Programming:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`建立已分配 void 指针表,free 函数执行时,只回收表中存在的指针;不存在则报错`}),`
`,n.jsx(t.li,{children:`对 heap 进行分区 - 小/中/大块内存请求,分别从不同区域(8/16/32 最小单位区)分配`}),`
`,n.jsx(t.li,{children:`记录当前堆块的信息，如长度，空闲状态`}),`
`,n.jsx(t.li,{children:`记录周围环境信息，如保留上/下一堆块的指针或记录上/下堆块空闲状态`}),`
`]}),`
`,n.jsx(t.h3,{id:`伙伴系统`,children:`伙伴系统`}),`
`,n.jsx(t.p,{children:`Buddy System:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`可分配内存单元总大小为 2^n`}),`
`,n.jsxs(t.li,{children:[`总是将大小 `,n.jsx(t.strong,{children:`小于`}),`请求大小的`,n.jsx(t.strong,{children:`2 倍`}),`且为`,n.jsx(t.strong,{children:`2 的幂次方`}),` 的某块内存单元分配出去(大小为 2^(i-1))`]}),`
`]}),`
`,n.jsx(t.h4,{id:`合并空闲块`,children:`合并空闲块`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`空闲块相邻`}),`
`,n.jsx(t.li,{children:`空闲块等大`}),`
`,n.jsx(t.li,{children:`低地址空闲块的 起始地址 必须为 空闲块大小 的 2 的幂次方倍(2 倍以上)`}),`
`]}),`
`,n.jsx(t.h2,{id:`非连续分配`,children:`非连续分配`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`支持一个程序使用非连续的物理地址空间`}),`
`,n.jsx(t.li,{children:`支持共享代码与数据`}),`
`,n.jsx(t.li,{children:`支持动态加载与动态链接`}),`
`]}),`
`,n.jsx(t.h2,{id:`段式`,children:`段式`}),`
`,n.jsx(t.p,{children:`将逻辑地址划分, 低位表示段内偏移, 高位(取摸)表示段号(类比缓存中的内存地址)`}),`
`,n.jsx(t.h3,{id:`gdt`,children:`GDT`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typedef struct </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gdt_ptr </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    uint16_t gdt_limit</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;     </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// gdt_length - 1</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    uint32_t gdt_base</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">__attribute__</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">packed</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">gdt_ptr_t</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`用 16 位来表示表的长度(2 ^ 16 = 65532 bytes), 除以每一个描述符的 8 字节, 最多能创建 8192 个描述符`}),`
`]}),`
`,n.jsx(t.h2,{id:`页式`,children:`页式`}),`
`,n.jsx(t.p,{children:`开启页机制:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`init page directory(首址位于 cr3 寄存器), page table`}),`
`,n.jsx(t.li,{children:`update GDT`}),`
`,n.jsx(t.li,{children:`update ds,es,ss`}),`
`,n.jsx(t.li,{children:`update cs with jmp instruction`}),`
`,n.jsx(t.li,{children:`cr0 寄存器 bit31(most bit) 置 1`}),`
`]}),`
`,n.jsx(t.h3,{id:`虚拟地址`,children:`虚拟地址`}),`
`,n.jsx(t.p,{children:`TLB (Translation Lookaside Buffer in CPU/PM):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Virtual Address =
`,n.jsx(t.code,{children:`2^(bits of virtual page offset) * virtual page number + virtual page offset`}),`.`]}),`
`,n.jsx(t.li,{children:`VA = VPN (virtual page number point to PPN) + VPO(virtual page offset = PPO).`}),`
`,n.jsx(t.li,{children:`根据 VPN 在页表中找到对应表项(VPN 表示项号), 每项保存着 PPN.`}),`
`,n.jsx(t.li,{children:`TLB = TLBT (tag) + TLBI(index) + VPO.`}),`
`,n.jsxs(t.li,{children:[`因为内存局部性原理, TLB 一般只需要很小 (比如 `,n.jsx(t.strong,{children:`64 项`}),`) 即可达到不错的效果.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`物理地址`,children:`物理地址`}),`
`,n.jsx(t.p,{children:`C(cache) PPO = VPO:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Page Frame (帧): 高位为帧号, 低位为偏移.`}),`
`,n.jsxs(t.li,{children:[`Physical Address =
`,n.jsx(t.code,{children:`2^(bits of phy page offset) * phy page/frame frame number + phy page offset`})]}),`
`,n.jsx(t.li,{children:`PA = PPN (physical page number) + PPO (physical page offset = VPO).`}),`
`,n.jsx(t.li,{children:`CA = CT(tag) + CI(index) + CO(offset).`}),`
`]}),`
`,n.jsx(t.h3,{id:`页表`,children:`页表`}),`
`,n.jsx(t.p,{children:`页表由操作系统建立, 硬件(CPU/MMU)根据页表信息将虚拟地址映射为物理地址:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`FN/PPN`}),`
`,n.jsxs(t.li,{children:[`标志位: `,n.jsx(t.code,{children:`resident`}),` bit (存在位) + `,n.jsx(t.code,{children:`dirty`}),` bit (修改位) + `,n.jsx(t.code,{children:`reference`}),` bit (引用位)`]}),`
`]}),`
`,n.jsxs(r,{type:`warning`,children:[n.jsx(a,{children:`Cons`}),n.jsx(i,{children:n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`两次访存: 第一次获取页表项, 第二次访问实际数据`}),`
`,n.jsx(t.li,{children:`页表占据大量内存单元`}),`
`]})})]}),`
`,n.jsx(t.h3,{id:`tlb`,children:`TLB`}),`
`,n.jsx(t.p,{children:`Translation Lookaside Buffer:`}),`
`,n.jsx(t.p,{children:`缓存页表项 - key: VPN, value: PPN 不用访问页表.`}),`
`,n.jsx(t.h3,{id:`多级页表`,children:`多级页表`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`切割页表: 建立子页表`}),`
`,n.jsx(t.li,{children:`Page Directory -> Page Table -> Physical Address`}),`
`,n.jsx(t.li,{children:`将线性地址分成三部分 Directory+Table+Offset:
cr3+Dir 取出 page table base,
ptb+Tab 取出 physical address base, pab+offset = pa`}),`
`]}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`CR3 寄存器: 保存一级页表的基址`}),`
`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`父页表表项保存子页表起始地址, 逻辑地址某部分保存偏移地址(子表项号)`}),`
`,n.jsx(t.li,{children:`存在位为 0 时, 不用保存子表, 节省内存单元`}),`
`]}),`
`,n.jsx(t.h3,{id:`反置页表`,children:`反置页表`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`PPN 作为页表索引, 页表项保存 VPN(或者 Hash(VPN|PID))`}),`
`,n.jsx(t.li,{children:`将 VPN 映射为 PPN 时, 需遍历整个页表(但此页表只占用少量内存单元)`}),`
`]}),`
`,n.jsx(t.h2,{id:`段页式`,children:`段页式`}),`
`,n.jsx(t.p,{children:`在页式存储管理基础上, 引入段式存储管理`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`<--- vsn --- vpn --- vpo --->`}),` 映射为 `,n.jsx(t.code,{children:`<--- ppn --- ppo --->`})]}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsxs(t.p,{children:[`sn: segment number, pn`,`:page`,` number, po: page offset`]}),`
`]}),`
`,n.jsxs(t.p,{children:[`若以 4K(limit) 为 1 个页表大小, 则下级页表首址为 `,n.jsx(t.code,{children:`段/页表中某项的值 << 12`}),`(2^12 = 4K)`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`以 vsn 为索引在进程段表中找到段表项,
获取段(页表)基址与段大小信息(item_value/limit):
base = item_value `,n.jsx(t.code,{children:`<<`}),` log2(limit)`]}),`
`,n.jsx(t.li,{children:`以 vpn 为索引在进程页表(页表基址 = base 中找到页表项, 获取 ppn`}),`
`,n.jsxs(t.li,{children:[`ppn `,n.jsx(t.code,{children:`<<`}),` log2(limit) + vpo(ppo) 为实际物理地址`]}),`
`]}),`
`,n.jsx(t.h2,{id:`虚拟页式`,children:`虚拟页式`}),`
`,n.jsx(t.p,{children:`虚拟内存 = 物理内存 + 外存:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`只将运行进程所必需页面装入内存, 其余页面至于外存`}),`
`,n.jsx(t.li,{children:`进程发生缺页异常时, 将所要求缺页装入内存:
选择目标物理页面 -> 无未占用物理页面, 则换出闲置物理页面(访问位)
-> 装入物理内存,更新页表项
(换入逻辑地址与换出逻辑地址对应的页表项的驻留位/修改位/访问位/锁定位以及物理页号 ppn)`}),`
`,n.jsx(t.li,{children:`监控已经装入内存的页面, 及时将不需要页面换出至外存`}),`
`,n.jsx(t.li,{children:`为每个进程分配一个 vma 块, 模拟一个完整的物理内存`}),`
`,n.jsxs(t.li,{children:[`vmas 按起始`,n.jsx(t.strong,{children:`地址从小至大`}),`形成一个双向链表, 且地址空间`,n.jsx(t.strong,{children:`没有任何交集`})]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define VM_READ  0x00000001</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define VM_WRITE 0x00000002</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define VM_EXEC  0x00000004</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define VM_USER  (VM_READ | VM_WRITE | VM_EXEC)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typedef struct </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">__mm </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    list_entry_t mmap_list</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// header of vmas&#x27; list</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    vma </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mmap_cache</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;        </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// current accessed vma(used for speed purpose)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    pde_t </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pgdir</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;           </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// PDT for vmas</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">map_count</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;          </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// count of vmas</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sm_priv</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;          </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// private data for swap manager</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mm</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typedef struct </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">__vma </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    struct </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mm </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vm_mm</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;       </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// all vmas use the same PDT(page directory table)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    uintptr_t vm_start</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;     </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// start address of vma (align to PGSIZE)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    uintptr_t vm_end</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;       </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// end address of vma   (align to PGSIZE)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    uint32_t vm_flags</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;      </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// flags of vma</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    list_entry_t vma_list</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// doubly linked list: sort all vmas by start address</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vma</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`page-fault`,children:`Page Fault`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`虚拟地址越界: 访问不存在的虚拟地址`}),`
`,n.jsx(t.li,{children:`对只读地址进行写操作`}),`
`,n.jsx(t.li,{children:`访问未映射虚拟页 (swap in/out)`}),`
`,n.jsxs(t.li,{children:[`CPU 将产生异常的的线性地址 (linear address) 存储在 `,n.jsx(t.code,{children:`CR2`}),` 寄存器中,
将 errorCode (2 -> 访问权限异常, 1 -> 写异常, 0 -> 物理页不存在) 压入中断栈`]}),`
`]}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`CR0: 处理器模式 (实/保护/分段/分页模式)
CR2: Page Fault Linear Address
CR3: Page-Directory Base Address Register`}),`
`]}),`
`,n.jsx(t.p,{children:`当出现缺页异常且物理内存已满时, 需要以页面置换算法为指导, 换出闲置物理页面, 换入所要求缺页, 并更新页表项:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`尽可能减少物理页面的换入换出次数`}),`
`,n.jsx(t.li,{children:`只可交换映射到用户空间的物理页`}),`
`,n.jsxs(t.li,{children:[`当页表项中 `,n.jsx(t.code,{children:`PTE_P`}),` 为 0 时, 对应高位地址表示扇区地址(而不是物理位移)`]}),`
`,n.jsxs(t.li,{children:[`换入时机: `,n.jsx(t.code,{children:`Page Fault`}),` 缺页`]}),`
`,n.jsx(t.li,{children:`换出时机: 积极/消极换出策略`}),`
`]}),`
`,n.jsx(t.h3,{id:`覆盖`,children:`覆盖`}),`
`,n.jsx(t.p,{children:`Overlay:`}),`
`,n.jsx(t.p,{children:`将程序中相互独立的模块分成一组, 为每组按最大模块分配内存单元`}),`
`,n.jsx(t.h3,{id:`交换`,children:`交换`}),`
`,n.jsx(t.p,{children:`Swap:`}),`
`,n.jsx(t.p,{children:`将挂起进程的整个地址空间换出至外存(swap out), 将需用进程的整个地址空间换入至内存(swap in), 进程交替运行`}),`
`,n.jsx(t.h3,{id:`标志位`,children:`标志位`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`驻留位: 此逻辑地址对应的页面在内存中`}),`
`,n.jsx(t.li,{children:`修改位: 此页面是否被修改过, 判定此页面换出时策略(写回外存/直接丢弃)`}),`
`,n.jsx(t.li,{children:`访问位: 此页面是否被读/写过, 判定此页面是否需要换出至外存`}),`
`,n.jsx(t.li,{children:`锁定位: 此页面不会被换出`}),`
`]}),`
`,n.jsx(t.h3,{id:`局部置换`,children:`局部置换`}),`
`,n.jsx(t.p,{children:`换入进程 A 的某个页面时, 只可换出进程 A 的某个页面: 为进程分配固定数目的页面`}),`
`,n.jsx(t.h4,{id:`最远未用`,children:`最远未用`}),`
`,n.jsx(t.p,{children:`Least Recently Used (LRU) Algorithm:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`利用`,n.jsx(t.strong,{children:`链表等线性结构`}),`维护页面访问时间, 队首为最近一次访问页面(每次访问一个页面后, 把它从线性结构中间抽出至队首), 队尾为最远一次访问页面`]}),`
`]}),`
`,n.jsx(t.h4,{id:`时钟`,children:`时钟`}),`
`,n.jsx(t.p,{children:`Clock Algorithm:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`利用`,n.jsx(t.strong,{children:`循环链表`}),`维护页面(指针指向最先换入内存的页面), 页表项访问位维护访问记录(访问后将访问位置 1)`]}),`
`,n.jsx(t.li,{children:`缺页时, 从指针处开始查找页面进行置换: 若访问位为 0, 则进行置换; 若访问位为 1, 则将此页面访问位置 0, 继续查找未访问页面`}),`
`,n.jsx(t.li,{children:`改进: 增加修改位`}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`指针扫描前`}),n.jsx(t.th,{style:{textAlign:`left`},children:`指针扫描后`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`访问位 修改位`}),n.jsx(t.td,{style:{textAlign:`left`},children:`访问位 修改位`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`0 0`}),n.jsx(t.td,{style:{textAlign:`left`},children:`置换`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`0 1`}),n.jsx(t.td,{style:{textAlign:`left`},children:`0 0`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`1 0`}),n.jsx(t.td,{style:{textAlign:`left`},children:`0 0`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`1 1`}),n.jsx(t.td,{style:{textAlign:`left`},children:`0 1`})]})]})]}),`
`,n.jsx(t.h4,{id:`最不常用`,children:`最不常用`}),`
`,n.jsx(t.p,{children:`Least Frequently Used (LFU) Algorithm:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`利用`,n.jsx(t.strong,{children:`链表等线性结构`}),`维护页面访问时间, 队首为最多访问次数页面(每次访问一个页面后, 访问次数+1, 并排序), 队尾为最少访问次数页面`]}),`
`]}),`
`,n.jsx(t.h3,{id:`全局置换`,children:`全局置换`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`换入进程 A 的某个页面时, 可换出其他进程的某个页面: 为进程分配可变数目的页面`}),`
`,n.jsx(t.li,{children:`关键: 确定为不同进程分配的页面数目`}),`
`,n.jsxs(t.li,{children:[`抖动(thrashing): 进程过多, 导致大部分进程的常驻集 `,n.jsx(t.code,{children:`<`}),` 工作集, 缺页率较高`]}),`
`]}),`
`,n.jsx(t.h4,{id:`工作集`,children:`工作集`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`工作集(随时间动态变化集): 一个进程当前正在使用的逻辑页面集合,
WorkingSet(currentTime, workingSetWindow(访问时间窗口)) `,n.jsx(t.code,{children:`(cT - wSW, cT + wSW)`})]}),`
`,n.jsx(t.li,{children:`根据工作集大小(逻辑页面集合), 为该进程分配常驻集(合适数目的物理页面集合): 若常驻集 > 工作集, 则缺页率较低`}),`
`,n.jsx(t.li,{children:`再额外维护一个类希 LRU 算法中的访存链表, 记录近期访问过的物理页面, 将其也加入常驻集`}),`
`]}),`
`,n.jsx(t.h4,{id:`缺页率`,children:`缺页率`}),`
`,n.jsx(t.p,{children:`当缺页频繁时, 缺页时将缺页的页面加入常驻集; 当缺页不频繁时, 缺页时将不属于工作集的页面移出常驻集`}),`
`,n.jsx(t.h2,{id:`toolchain`,children:`Toolchain`}),`
`,n.jsx(t.h3,{id:`perf`,children:`Perf`}),`
`,n.jsx(t.h3,{id:`trace`,children:`Trace`}),`
`,n.jsx(t.h3,{id:`vmstat`,children:`Vmstat`}),`
`,n.jsx(t.p,{children:`check usage of virtual memory and swap region`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">vmstat </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`pmap`,children:`Pmap`}),`
`,n.jsx(t.p,{children:`check detailed usage of memory`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pmap </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">PID</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`hot-plug`,children:`Hot Plug`}),`
`,n.jsxs(t.p,{children:[`Memory hotplug user `,n.jsx(t.a,{href:`http://www.kernel.org/doc/Documentation/memory-hotplug.txt`,children:`guide`}),`.`]}),`
`,n.jsx(t.h3,{id:`tcmalloc`,children:`TCMalloc`}),`
`,n.jsx(t.p,{children:`Google TCMalloc.`}),`
`,n.jsx(t.h3,{id:`oprofile`,children:`Oprofile`}),`
`,n.jsxs(t.p,{children:[`Oprofile user `,n.jsx(t.a,{href:`http://oprofile.sourceforge.net`,children:`guide`}),`.`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};