import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Virtualization`,tags:[`CS`,`System`,`Virtualization`]};function i(e){return t()?`## How to Read Paper [#how-to-read-paper]

- Abstract, introduction, related works, conclusion.
- Reference.
- **Paper refers it**.

## Big Data [#big-data]

大数据处理典型问题:

- 数据一致性问题
- 数据容错与恢复问题
- 节点通信问题
- 能耗问题

## In-Memory Computing [#in-memory-computing]

内存计算特点:

- 硬件: 大内存
- 软件: 良好编程模型和编程接口
- 面向数据密集型应用: 数据规模大, 实时性要求高
- 大多支持并行处理数据

内存计算分类:

- 单节点
- 分布式集群
- 新型混合内存 (Hybrid Memory)

### 单节点 [#单节点]

节点拥有 1/n 个处理器(单/多核) + 共享内存 (Shared Memory):

- 内存存储系统
- 内存数据处理系统
- 内存压缩技术
- 提升 I/O 访问效率

### 分布式 [#分布式]

容错与恢复,
同步与一致性,
内存分配与管理,
网络瓶颈:

- 分布式内存存储系统: 内存压缩技术
- 内存缓存系统:
  - 内存替换策略: LRU, LFU
  - 预取技术
- 分布式内存数据处理系统: Spark

### 混合式 [#混合式]

- 铁电存储器: Ferroelectric Random Access Memory, 简称 FeRAM
- 相变存储器: Phase Change Memory, 简称 PCM
- 电阻存储器: Resistive Random Access Memory, 简称 RRAM

### Direct Segment [#direct-segment]

In light of the high cost of page-based virtual memory
and its significant mismatch to “big-memory” application needs,
we propose mapping part of a process’s linear virtual address
with a direct segment rather than pages.

Mapping part of a process’s linear virtual address space with a direct segment,
while page mapping the rest of the virtual address space:

- retains a standard linear virtual address space
- is not overlaid on top of paging
- coexists with paging of other virtual addresses
- a one-time fixed-cost solution for any size memory

#### Large Pages Shortcoming [#large-pages-shortcoming]

- Being a cache, TLBs are reliant on memory-access locality to be effective
  and it can be a mismatch for future big-memory workloads with poor locality
- efficient TLB support for multiple page sizes is difficult
- large page sizes are often few and far apart (not enough for big-memory workload)

#### Big-memory workload analysis [#big-memory-workload-analysis]

- While address translation can be accelerated by TLB hits,
  misses are costly, taking up to 100s of cycles
- A sparse memory access pattern can result in more misses with fewer TLB entries

For the majority of their address space, big-memory workloads do not require:

- swapping
- fragmentation mitigation
- fine-grained per-page protection

- Big-memory workloads pay a cost of page based virtual memory:
  substantial performance lost to TLB misses
- Big-memory workloads are long-running programs,
  receive little benefit from virtual memory optimizations
  whose primary goal is to allow quick program startup, such as demand paging
- Big-memory workloads consume almost all memory resources,
  are sized to match memory capacity
- Big-memory workloads isolate from other services,
  have one (or a few) primary process(es)

#### Hardware Support [#hardware-support]

direct segments add three registers per core as follows:

- BASE holds the start address of the contiguous virtual address range
  mapped through direct segment
- LIMIT holds the end address of the virtual address range
  mapped through direct segment
- OFFSET holds the start address of direct segment’s backing
  contiguous physical memory minus the value in BASE.

Direct segments are aligned to the base page size,
so page offset bits are omitted from these registers (e.g., 12 bits for 4KB pages)

Without real direct segment hardware,
we emulate direct segment functionalities using 4KB pages

More specifically, we modify Linux’s page fault handler
so that on a page fault within the primary region
it calculates the corresponding physical address from the faulting virtual page number.

If VA fault is the 4KB page-aligned virtual address of a faulting page,
then our modified page-fault handler first checks if BASE ≤ VA fault < LIMIT.
If so,
the handler adds a mapping from VA fault to VA fault + OFFSET to the page table.

#### Software Support [#software-support]

The prototype implementation is simplified by assuming that only one process
uses a direct segment at any time (called the primary process)

- A primary region is a contiguous range of virtual addresses
  in a process’s address space with uniform **read-write** access permission
- fine-grain protection, sparse allocation, swapping,
  and demand paging are not guaranteed for memory allocated within the primary region
- managing physical memory:
  create contiguous physical memory dynamically through periodic memory compaction
- managing direct segment registers:
  When the OS dispatches a thread;
  it loads the BASE, LIMIT, and OFFSET values from the PCB
- Growing and shrinking direct segment
  (by updating direct segment registers and page table entries)

#### Virtual Machines with Direct Segment [#virtual-machines-with-direct-segment]

In a virtualized environment the memory accesses
goes through two levels of address translations:

1. guest virtual address (gVA) to guest physical address (gPA)
2. guest physical address (gPA) to system physical address (sPA)

#### Results [#results]

In x86-64, page table entries (PTEs) have a set of reserved bits
(41-51 in our test platform) that cause a trap when loaded into the TLB

### Redundant Memory Mappings (RMM) [#redundant-memory-mappings-rmm]

在大内存系统中, 传统的段页式虚存管理技术存在性能问题 (TLBs 的有限性能):

- 由于 TLBs 不再能覆盖工作集 (working sets: 指活动频繁的页表集), 导致 TLB 缺失 (TLB misses) 急剧上升
- 在传统内存层次中, 利用 TLBs 完成地址转换后 (虚拟地址 -> 物理地址),
  需要从 L1 Cache 开始进行缓存标签匹配, 查看所需内存数据是否已在缓存上.
  因此，随意地增大 TLB 的大小以降低 TLB 缺失的方法会影响到所有内存操作的性能 (遍历 TLB 表耗时增大)

The amount of memory accessible from the TLB
or The working set of each process is stored in the TLB:
TLB Reach = (TLB Size) X (Page Size)

#### Old Methods [#old-methods]

- Clustered TLBs/Multi-Page Mappings: mapping multiple pages per page table entry
- Transparent Huge Pages/Super-Paging: 使得每个页表项覆盖更大的内存; 但受限于架构, 页面大小最大为 1GB
- Direct Segment: 将一个进程所需的虚拟内存直接映射到一个大段中; 但不利用操作系统的动态内存分配

#### Multi Page mapping [#multi-page-mapping]

- pack multiple page table entries(PTEs) into a single TLB entry
- they pack only a small multiple of translations per entry,
  which limits their potential to reduce page-walks for large working sets

#### Transparent Huge pages [#transparent-huge-pages]

- memory should be size-aligned and contiguous
- many commodity processors provide limited numbers of large page TLB entries

#### Direct Segment Method [#direct-segment-method]

- applications explicitly allocate a direct segment during \`startup\`
- OS can reserve a single \`large contiguous range\` of physical memory for a segment

#### New Methods [#new-methods]

two key challenges:

- The address space of a process can
  be decomposed into many chunks of variable length segments,
  which can be allocated dynamically
- address translation must be off the critical path:
  to support complicated many segment searches,
  address translation may take much longer compared to
  traditional fixed-sized page-based TLB lookups.

changes:

- hardware: range TLB, CR-RT (Control Register - Range Translation)
- software: process creation, memory allocation, range table management

#### RMM Benefits [#rmm-benefits]

- \`transparent\` to applications
- maps multiple ranges with \`no size-alignment restrictions\`
- each range contains an \`unrestricted amount of memory\`
- RMM has the potential to map more than 99% of memory
  for all workloads with 50 or fewer range translations
- the range TLB achieves extremely high hit rates,
  eliminating the vast majority of costly page-walks
  compared to virtual memory systems that use paging alone.

RMM performance depends on the range TLB achieving a high hit ratio with few entries

#### Range Translation [#range-translation]

Range translations are only base-page-aligned and redundant to paging:
the page table still maps the entire virtual address space

- hardware: range TLBs
- software: range tables
- OS: change lazy demand page allocation to eager paging, \`eager paging allocation\`

Eager paging instantiates pages in physical memory at \`allocation request time\`,
rather than at \`first-access time\` as with demand paging.

#### Range Table [#range-table]

- when miss: 及时填补 PTE 以使访存操作正常执行, 将 Range TLB 更新移出访存关键路径 (后台更新)
- PTE 加入 range bit: 表示当前页是某个 Range 的一部分, 及时更新 Range TLB 和 Range Table
- 利用 CR-RT 寄存器进行 Range Table 查找: OS handler 可以进行 Range Table 查找, 以简化硬件设计
- 修改 INVLPG 指令： 使其同时无效化 Range TLB

#### Contiguous Memory Allocation [#contiguous-memory-allocation]

- One motivation for demand paging was to
  limit unnecessary swapping in multi-programmed workloads,
  which modern large memories make less common.
- RMM trades increased memory for better performance,
  a common tradeoff when memory is cheap and plentiful.

## Google File System [#google-file-system]

### 基本设计 [#基本设计]

- 迅速地侦测、冗余并恢复失效的组件
- 存储一定数量的大文件
- 大规模的流式读取
- 小规模的随机读取
- 大规模的、顺序的、数据追加方式的写操作
- 小规模的随机位置写入操作
- 高性能的稳定网络带宽远比低延迟重要

- 客户端和 Master 节点的通信只获取元数据，所有的数据操作都是由客户端直接和 Chunk 服务器进行交互的
- 无论是客户端还是 Chunk 服务器都不需要缓存文件数据
- 出于可靠性的考虑, 每个块都会复制到多个块服务器上.缺省情况下, 我们使用 3 个存储复制节点.

#### 元数据 [#元数据]

Master 节点主要存储三种类型元数据 (保存在内存中, 轮询 Chunk 服务器/周期心跳信息来更新元数据):

- 文件和 Chunk 的命名空间
- 文件和 Chunk 的对应关系
- 每个 Chunk 副本的存放地点

元数据操作日志:

- 先写日志再响应请求
- Checkpoint 文件

#### Chunk 尺寸 [#chunk-尺寸]

较大的 Chunk 尺寸:

- 降低元数据读取工作和缓存工作成本
- 多次操作集中在少数 Chunk 上

#### 一致性模型 [#一致性模型]

##### Chunk 副本修改一致性 [#chunk-副本修改一致性]

- 对 Chunk 的所有副本的修改操作顺序一致
- 根据版本号判断 Chunk 是否失效 (未成功进行某次修改), 使用垃圾收集系统回收失效 Chunk

当某个 Chunk 副本失效, 称为不可用; 当所有 Chunk 副本失效, 称为损坏

### 系统交互 [#系统交互]

原则: 减小 Master 负担

#### 租约机制 [#租约机制]

Master 为某个 Chunk 建立租约, 称为主 Chunk: 修改顺序由主 Chunk 进行管理, 从而减小 Master 管理负担:

- Client 与 Master 通信, 获取主 Chunk 信息
- Client 将数据传至所有 Chunk 副本
- Client 将操作发送至主 Chunk
- 主 Chunk 为所有操作分配连续的序列号, 所有副本按照序列号顺序执行操作, 并在完成后回复主 Chunk
- 主 Chunk 回复 Client

实际上, 客户端通常会在一次请求中查询多个 Chunk 信息, Master 节点的回应也可能包含了紧跟着这些被请求的 Chunk 后面的 Chunk 的信息.
在实际应用中, 这些额外的信息在没有任何代价的情况下, 避免了客户端和 Master 节点未来可能会发生的几次通讯.

#### 数据流 [#数据流]

链式顺序最近推送原则: 推送至距离最近 (IP 地址) 的一个下游

#### 原子追加操作 [#原子追加操作]

GFS 并不保证 Chunk 的所有副本在字节级别是完全一致的。它只保证数据作为一个整体原子的被至少写入一次

#### 快照 [#快照]

copy-on-write 技术实现快照

当 Master 节点收到一个快照请求，它首先取消作快照的文件的所有 Chunk 的租约。这个措施保证了后续对这些 Chunk 的写操作都必须与 Master 交互以找到租约持有者

Master 节点通过复制源文件或者目录的元数据的方式，把这条日志记录的变化反映到保存在内存的状态中。新创建的快照文件和源文件指向完全相同的 Chunk 地址。

确保数据在本地复制而不是通过网络复制

### Master 节点 [#master-节点]

Master 节点管理所有的文件系统元数据

元数据包括:

- 名字空间
- 访问控制信息
- 文件和 Chunk 的映射信息
- 当前 Chunk 的位置信息

Master 节点基本工作:

- 执行所有的名称空间操作
- 管理着整个系统里所有 Chunk 的副本:
  决定 Chunk 的存储位置, 创建新 Chunk 和它的副本,
  协调各种各样的系统活动以保证 Chunk 被完全复制,
  在所有的 Chunk 服务器之间的进行负载均衡, 回收不再使用的存储空间

#### 名称空间锁 [#名称空间锁]

每一个操作都获取一个目录名的上的读取锁和文件名上的写入锁.
目录名的读取锁足以的防止目录被删除、改名以及被快照.
文件名的写入锁序列化文件创建操作, 确保不会多次创建同名的文件.

#### Chunk 副本平衡 [#chunk-副本平衡]

- 平衡硬盘使用率
- 限制同一台 Chunk 服务器上的正在进行的克隆操作的数量
- 在机架间分布副本

#### 垃圾回收 [#垃圾回收]

- 回收过期(版本号不一致)和损坏的 Chunk.
- GFS 空间回收采用惰性的策略: 只在文件和 Chunk 级的常规垃圾收集时进行真正的删除操作.
- 垃圾回收把存储空间的回收操作合并到 Master 节点规律性的后台活动中(例行扫描和与 Chunk 服务器握手).

### 容错性 [#容错性]

- 快速自启动
- Chunk 副本
- Master 服务器副本
- Chunk Checksum 检验数据完整性

## Map Reduce [#map-reduce]

- 分割输入数据 (数据分布)
- 集群调度 (负载均衡)
- 错误处理 (容错)
- 集群通信

1. 用户程序首先调用的 MapReduce 库将输入文件分成 M 个数据片度，每个数据片段的大小一般从
   16MB 到 64MB(可以通过可选的参数来控制每个数据片段的大小)。然后用户程序在机群中创建大量
   的程序副本。
2. 这些程序副本中的有一个特殊的程序–master。副本中其它的程序都是 worker 程序，由 master 分配
   任务。有 M 个 Map 任务和 R 个 Reduce 任务将被分配，master 将一个 Map 任务或 Reduce 任务分配
   给一个空闲的 worker。
3. 被分配了 map 任务的 worker 程序读取相关的输入数据片段，从输入的数据片段中解析出 key/value
   pair，然后把 key/value pair 传递给用户自定义的 Map 函数，由 Map 函数生成并输出的中间 key/value
   pair，并缓存在内存中。
4. 缓存中的 key/value pair 通过分区函数分成 R 个区域，之后周期性的写入到本地磁盘上。缓存的
   key/value pair 在本地磁盘上的存储位置将被回传给 master，由 master 负责把这些存储位置再传送给
   Reduce worker。
5. 当 Reduce worker 程序接收到 master 程序发来的数据存储位置信息后，使用 RPC 从 Map worker 所在
   主机的磁盘上读取这些缓存数据。当 Reduce worker 读取了所有的中间数据后，通过对 key 进行排序
   后使得具有相同 key 值的数据聚合在一起。由于许多不同的 key 值会映射到相同的 Reduce 任务上，
   因此必须进行排序。如果中间数据太大无法在内存中完成排序，那么就要在外部进行排序。
6. Reduce worker 程序遍历排序后的中间数据，对于每一个唯一的中间 key 值，Reduce worker 程序将这
   个 key 值和它相关的中间 value 值的集合传递给用户自定义的 Reduce 函数。Reduce 函数的输出被追
   加到所属分区的输出文件。
7. 当所有的 Map 和 Reduce 任务都完成之后，master 唤醒用户程序。在这个时候，在用户程序里的对
   MapReduce 调用才返回。

## Google Big Table [#google-big-table]

BigTable 是一个稀疏的、分布式的、持久化存储的多维度排序,
Map: \`(row: string, column: string, time: int64) -> string\`.

### 数据模型 [#数据模型]

#### 行 [#行]

- 对同一个行关键字的读或者写操作都是原子的
- BigTable 通过行关键字的字典顺序来组织数据
- 表中的每个行都可以动态分区, 每个分区叫做一个 "Tablet"
- Tablet 是数据分布和负载均衡调整的最小单位

#### 列族 [#列族]

- 列关键字组成的集合叫做 "列族", 列族是访问控制的基本单位
- 存放在同一列族下的所有数据通常都属于同一个类型
- 访问控制、磁盘和内存的使用统计都是在列族层面进行的

#### 时间戳 [#时间戳]

- 在 BigTable 中, 表的每一个数据项都可以包含同一份数据的不同版本
- 不同版本的数据通过时间戳来索引

### 依赖 [#依赖]

#### SSTable [#sstable]

- BigTable 内部存储数据的文件是 Google SSTable 格式的, SSTable 是一个持久化的、排序的、不可更改的 Map 结构
- SSTable 使用块索引（通常存储在 SSTable 的最后）来定位数据块
- 在打开 SSTable 的时候，索引被加载到内存
- 每次查找都可以通过一次磁盘搜索完成: 首先使用二分查找法在内存中的索引里找到数据块的位置，然后再从硬盘读取相应的数据块

#### Chubby [#chubby]

BigTable 使用 Chubby 完成以下的几个任务：

1. 确保在任何给定的时间内最多只有一个活动的 Master 副本
2. 存储 BigTable 数据的自引导指令的位置
3. 查找 Tablet 服务器，以及在 Tablet 服务器失效时进行善后
4. 存储 BigTable 的模式信息(每张表的列族信息)
5. 存储访问控制列表

### 组件 [#组件]

BigTable 包括了三个主要的组件: 链接到客户程序中的库、一个 Master 服务器和多个 Tablet 服务器

#### Master 服务器 [#master-服务器]

Master 服务器主要负责以下工作：

- 为 Tablet 服务器分配 Tablets
- 检测新加入的或者过期失效的 Table 服务器
- 对 Tablet 服务器进行负载均衡
- 对保存在 GFS 上的文件进行垃圾收集
- 处理对模式的相关修改操作, 例如建立表和列族

#### Tablet 服务器 [#tablet-服务器]

- 每个 Tablet 服务器都管理一个 Tablet 的集合（通常每个服务器有大约数十个至上千个 Tablet）
- 每个 Tablet 服务器负责处理它所加载的 Tablet 的读写操作
- 在 Tablets 过大时，对其进行分割

### 实现 [#实现]

#### 定位 [#定位]

- 使用三层 B+ 树结构存储 Tablets 的位置信息 (位于哪个 Tablet 服务器上)
- MetaTablet 中 的 row key 是通过 table id 和 end row 来计算出的:
  因为 row 是有序的, 所以在读取 row/column 型的数据时可以利用到有序性.

#### 服务 [#服务]

- 当写入表时, 先写日志, 再写入内存中的 memTable, 当其大小达到阈值后, 写入 GFS 中 (以 SSTable 存储)
- 利用 Log-Structured Merge Tree 来表示 memTable 和 SSTable 之间的关系 (内存数据滚动合并至磁盘)
- 对于一致性的处理，将 SSTable 不可改变化，然后对 memTable 使用 copy-on-write 技术实现读写并行

## LXC [#lxc]

### Linux Namespaces [#linux-namespaces]

LXC 所实现的隔离性主要是来自内核的命名空间

- PID Namespace: 隔离进程
- Network Namespace: 隔离网络
- IPC Namespace: 隔离消息
- Mount Namespace: 隔离文件系统
- UTS Namespace: 隔离 hostname
- Users Namespace

\`\`\`bash
# PID Namespace
unshare --fork --pid --mount-proc /bin/bash
ps -aux

# Mount Namespace
unshare --fork --mount /bin/bash
mkdir /tmp/mnt
mount -t tmpfs -o size=1m tmpfs /tmp/mnt
df -h |grep mnt

# User Namespace
PS1='\\u@container#' unshare --user -r /bin/bash

# UTS Namespace (isolated hostname)
unshare --fork --uts /bin/bash
hostname -b container

# IPC Namespace
unshare --fork --ipc /bin/bash
ipcmk -Q
ipcs -q

# Net Namespace
unshare --fork --net /bin/bash
ip addr
netstat -ntlp
\`\`\`

\`\`\`go
package main

import (
    "log"
    "os"
    "os/exec"
    "syscall"
)

func main() {
    switch os.Args[1] {
    case "run":
        run()
    case "child":
        child()
    default:
        log.Fatal("Invalid command")
    }
}

func run() {
    cmd := exec.Command("/proc/self/exe", append([]string{"child"}, os.Args[2:]...)...)
    cmd.Stdin = os.Stdin
    cmd.Stdout = os.Stdout
    cmd.Stderr = os.Stderr
    cmd.SysProcAttr = &syscall.SysProcAttr {
        CloneFlags: syscall.CLONE_NEWUTS | syscall.CLONE_NEWPID
          | syscall.CLONE_NEWNS | syscall.CLONE_NEWUSER,
        Credential: &syscall.Credential{Uid: 0, Gid: 0},
        UidMappings: []syscall.SysProcIDMap{
            {ContainerID: 0, HostID: os.Getuid(), Size: 1},
        },
        GidMappings: []syscall.SysProcIDMap{
            {ContainerID: 0, HostID: os.Getgid(), Size: 1},
        },
    }

    must(cmd.Run())
}

func child() {
    log.Printf("running %v as PID %d\\n", os.Args[2:], os.Getpid())

    // cg()

    cmd := exec.Command(os.Args[2], os.Args[3:]...)
    cmd.Stdin = os.Stdin
    cmd.Stdout = os.Stdout
    cmd.Stderr = os.Stderr

    must(syscall.Sethostname([]byte("mocker")))
    must(syscall.Chroot("/home/sabertaz/rootfs"))
    must(syscall.Chdir("/"))
    must(syscall.Mount("proc", "proc", "proc", 0, ""))
    must(cmd.Run())
    must(syscall.Unmount("proc", 0))
}

func must(err error) {
    if err != nil {
        log.Fatal(err)
    }
}
\`\`\`

### Chroot [#chroot]

\`\`\`go
must(syscall.Chroot("/home/sabertaz/rootfs"))
must(syscall.Chdir("/"))
must(syscall.Mount("proc", "proc", "proc", 0, ""))
\`\`\`

### Control Groups [#control-groups]

\`cgroups\` resources limitation for
CPU, memory, disk I/O,
process numbers, network bandwidth, device:

- Resource usage limit.
- Priority.
- Resource record.
- Process Control.

List cgroup:

\`\`\`bash
mount -t cgroup
ls -l /sys/fs/cgroup/
\`\`\`

Create cgroup:

\`\`\`bash
mkdir /sys/fs/cgroup/cpu/loop
ls -l /sys/fs/cgroup/cpu/loop
cat /sys/fs/cgroup/cpu/loop/cpu.cfs_period_us # 100000us
cat /sys/fs/cgroup/cpu/loop/cpu.cfs_quota_us  # -1 (no limit)
\`\`\`

Resource control via cgroup:

\`\`\`bash
# limit cpu usage to 50%
echo 50000 >/sys/fs/cgroup/cpu/loop/cpu.cfs_quota_us

# add pid to \`loop\` cgroup
echo 21497 >/sys/fs/cgroup/cpu/loop/tasks
\`\`\`

\`\`\`go
func cg() {
    cgroups := "/sys/fs/cgroup/"
    pids := filepath.Join(cgroups, "pids")
    os.Mkdir(filepath.Join(pids, "sabertaz"), 0755)
    must(ioutil.WriteFile(filepath.Join(pids, "sabertaz/pids.max"),
      []byte("20"), 0700))
    must(ioutil.WriteFile(filepath.Join(pids, "sabertaz/notify_on_release"),
      []byte("1"), 0700))
    must(ioutil.WriteFile(filepath.Join(pids, "sabertaz/cgroup.procs"),
      []byte(strconv.Itoa(os.Getpid())), 0700))
}
\`\`\`

## Unikernel [#unikernel]

小、简单、安全、高效

Fast, Small, Secure Workloads

Containers are Smaller and Faster, but Security is Still an Issue

SELinux: 在一个开启了 SELinux 的内核中, 可能存在 10 万条以上的安全策略, 有时无法正常启动服务 (缺少权限)

### Unikernels [#unikernels]

Unikernels do at compile time what standard programs do at runtime:

- Most unikernels use a specialized compiling system
  that compiles in the low-level functions the developer has selected
- The code for these low-level functions is
  compiled directly into the application executable through a library operating system
- library operating system: a special collection of libraries
  that provides needed operating system functions in a compilable format

#### Security [#security]

- There is no command shell to leverage
- There are no utilities to co-opt
- There are no unused device drivers or unused libraries to attack
- There are no password files or authorization information present
- There are no connections to machines and databases not needed by the application

#### Debug [#debug]

Since there is no operating system environment on a unikernel production VM,
there are no tools, no debuggers,
no shell access with which someone can probe a failure on a deployed program.

Instead, all that can be done is to engineer the executable to log events and data
so that the failure might be reconstructed on a development system,
which still has access to all the debugging tools needed.

People in our industry have successfully debugged failures of complex software
for years without direct access to production systems,
and I see no reason why they will fail to do so now.

#### Limits [#limits]

- Single Process (but Multiple Threads)
- Single User
- Limited Debugging
- Impoverished Library Ecosystem

### Ecosystem [#ecosystem]

#### ClickOS [#clickos]

network function virtualization (NFV) devices

#### RumpRun [#rumprun]

compile most of the programs found on a Linux or Unix-like operating system as unikernels

#### OSv [#osv]

It is unique among existing unikernels in that
it provides a general-purpose unikernel base that can accept just about any program
that can run in a single process
(multiple threads are allowed, but multiple processes are not).

As a result, OSv is a "fat" unikernel:
the results are measured in megabytes, rather than kilobytes.

#### Mini-OS [#mini-os]

Mini-OS is a tiny OS kernel distributed with the Xen Project Hypervisor sources:

- used as operating system for stub domains that are used for Dom0 Disaggregation.
- used as a basis for development of Unikernels,
  having been instrumental in the formation of multiple examples
  including ClickOS and Rump kernels.

#### Xen [#xen]

Its paravirtualization capabilities allow unikernels to
have a very small and efficient footprint interfacing with devices.
This is one reason why the Xen Project has been at the forefront of unikernel development.

Xen team has been consciously reworking the hypervisor’s capabilities
so it can handle a future state where 2,000 or 3,000 simultaneous unikernel VMs
may need to coexist on a single hardware host server.
Currently, the hypervisor can handle about 1,000 unikernels simultaneously
before scaling becomes nonlinear.
The development work continues to improve unikernel support in each release.

#### Unik [#unik]

- UniK is an open source tool written in Go
  for compiling applications into unikernels and deploying those unikernels.
- UniK utilizes a simple Docker-like command-line interface,
  making developing on unikernels as easy as developing on containers.

### libOS [#libos]

- implement drivers for the virtual hardware devices provided by the hypervisor
- create the protocol libraries to replace the services of a traditional OS

the kernel is event-driven via an I/O loop that polls Xen devices

### OPAM [#opam]

modern modular, functional and type-safe programming language

\`\`\`bash
opam install
opam update -u
opam switch
opam remote
opam depext
\`\`\`

### MirageOS [#mirageos]

Exokernel -> Library Operating System -> Unikernel:

- **Unikernels**: specialized, sealed, single purpose libOS VMs
  that run directly on the hypervisor
- A libOS is structured very differently from a conventional OS:
  all services, from the scheduler to the device drivers to the network stack,
  are implemented as libraries linked directly with the application.
- Coupled with the choice of a modern statically type-safe language
  for implementation, this affords configuration,
  performance and security benefits to unikernels.
- the current release contains clean-slate libraries for
  TLS, TCP/IP, DNS, Xen network and storage device drivers, HTTP
  and other common Internet protocols.

#### Installation [#installation]

\`\`\`bash
opam init
opam remote
ocaml -version
opam switch 4.04.2
eval \`opam config env\`
opam list
opam install mirage
\`\`\`

\`\`\`bash
mirage --help
mirage configure --xen
make depend
make
sudo xl create -c console.xl
strip console.xen
bzip2 -9 console.xen
\`\`\`

#### Development [#development]

\`\`\`bash
opam source repo.name --dev-repo --pin
\`\`\`

#### Use of OCaml [#use-of-ocaml]

OCaml is a pragmatic system that strikes a balance between imperative languages,
e.g., C, and pure functional languages, e.g., Haskell.
It features type inference, algebraic data types, and higher-order functions,
but also permits references and mutable data structures
while guaranteeing that all such side-effects are always type safe
and will never cause memory corruption.

- (ICFP'10) a full-fledged systems programming language
  with a flexible programming model that supports functional,
  imperative and object-oriented programming
- OCaml has a simple yet high performance runtime making it
  an ideal platform for experimenting with
  the unikernel abstraction that interfaces the runtime with Xen.
- static typing eliminates type information at compile-time
  while retaining all the benefits of type-safety
  (remove dynamic typing overheads and introduce more safety at compile time).
- (SOSP'03/11) the open-source Xen Cloud Platform and critical system components
  are implemented in OCaml, making integration straightforward.

##### Concurrency [#concurrency]

- lightweight control-flow threads for managing I/O and timeouts
- optimized inter-VM communication for parallel computation

Each Mirage instance runs as on a single CPU core.
Communication is optimized dynamically:
if the VMs are running on the same physical machine,
Mirage uses shared memory channels instead of the network stack.

##### Thread Flow [#thread-flow]

- The application’s main thread is launched immediately
  after boot and the VM shuts down when it returns.
- Mirage provides an evaluator that uses domain poll
  to listen for events and wake up lightweight threads.
  The VM is thus either executing OCaml code or blocked,
  with no internal preemption or asynchronous interrupts.
- The main thread repeatedly executes until it completes or throws an exception,
  and the domain subsequently shuts down with the VM exit code
  matching the thread return value.

#### Device Drivers [#device-drivers]

Data arrives to both the network and storage stacks
as a stream of discrete packets.
Mirage bridges the gap between packets and streams
by using channel iterates that map functions over infinite streams of packets
to produce a typed stream.

#### I/O Stack [#io-stack]

Mirage implements a Xen block front VFS which interacts directly
with a block device without an intervening filesystem.

## Xen Soft Device [#xen-soft-device]

Device-level interfaces in operating systems
present a very useful cut-point for researchers to experiment with new ideas.
By virtualizing these interfaces, developers can create soft devices,
which are used in the same way as normal hardware devices,
but provide extra functionality in software.

Rather than attempting to present
a fully virtualized hardware interface to each OS in a Xen environment,
guest OSes are modified to use a simple, narrow and idealized view of hardware.
Soft devices take advantage of these narrow interface to
capture and transform block requests, network packets, and USB messages.

### Device Access in Xen [#device-access-in-xen]

Physical driver runs in an isolated VM,
connected over a shared memory device channel
to a guest VM accessing the device.
Operating systems wishing to access the device
will use a front-end driver,
and interact with the back-end driver over a device channel,
which is a shared-memory communications primitive (原语).
`:null}var a=e=>[{content:`How to Read Paper`,id:`how-to-read-paper`},{content:`Abstract, introduction, related works, conclusion.`},{content:`Reference.`},{content:`**Paper refers it**.`},{content:`Big Data`,id:`big-data`},{content:`大数据处理典型问题:`},{content:`数据一致性问题`},{content:`数据容错与恢复问题`},{content:`节点通信问题`},{content:`能耗问题`},{content:`In-Memory Computing`,id:`in-memory-computing`},{content:`内存计算特点:`},{content:`硬件: 大内存`},{content:`软件: 良好编程模型和编程接口`},{content:`面向数据密集型应用: 数据规模大, 实时性要求高`},{content:`大多支持并行处理数据`},{content:`内存计算分类:`},{content:`单节点`},{content:`分布式集群`},{content:`新型混合内存 (Hybrid Memory)`},{content:`单节点`,id:`单节点`},{content:`节点拥有 1/n 个处理器(单/多核) + 共享内存 (Shared Memory):`},{content:`内存存储系统`},{content:`内存数据处理系统`},{content:`内存压缩技术`},{content:`提升 I/O 访问效率`},{content:`分布式`,id:`分布式`},{content:`容错与恢复,
同步与一致性,
内存分配与管理,
网络瓶颈:`},{content:`分布式内存存储系统: 内存压缩技术`},{content:`内存缓存系统:`},{content:`内存替换策略: LRU, LFU`},{content:`预取技术`},{content:`分布式内存数据处理系统: Spark`},{content:`混合式`,id:`混合式`},{content:`铁电存储器: Ferroelectric Random Access Memory, 简称 FeRAM`},{content:`相变存储器: Phase Change Memory, 简称 PCM`},{content:`电阻存储器: Resistive Random Access Memory, 简称 RRAM`},{content:`Direct Segment`,id:`direct-segment`},{content:`In light of the high cost of page-based virtual memory
and its significant mismatch to “big-memory” application needs,
we propose mapping part of a process’s linear virtual address
with a direct segment rather than pages.`},{content:`Mapping part of a process’s linear virtual address space with a direct segment,
while page mapping the rest of the virtual address space:`},{content:`retains a standard linear virtual address space`},{content:`is not overlaid on top of paging`},{content:`coexists with paging of other virtual addresses`},{content:`a one-time fixed-cost solution for any size memory`},{content:`Large Pages Shortcoming`,id:`large-pages-shortcoming`},{content:`Being a cache, TLBs are reliant on memory-access locality to be effective
and it can be a mismatch for future big-memory workloads with poor locality`},{content:`efficient TLB support for multiple page sizes is difficult`},{content:`large page sizes are often few and far apart (not enough for big-memory workload)`},{content:`Big-memory workload analysis`,id:`big-memory-workload-analysis`},{content:`While address translation can be accelerated by TLB hits,
misses are costly, taking up to 100s of cycles`},{content:`A sparse memory access pattern can result in more misses with fewer TLB entries`},{content:`For the majority of their address space, big-memory workloads do not require:`},{content:`swapping`},{content:`fragmentation mitigation`},{content:`fine-grained per-page protection`},{content:`Big-memory workloads pay a cost of page based virtual memory:
substantial performance lost to TLB misses`},{content:`Big-memory workloads are long-running programs,
receive little benefit from virtual memory optimizations
whose primary goal is to allow quick program startup, such as demand paging`},{content:`Big-memory workloads consume almost all memory resources,
are sized to match memory capacity`},{content:`Big-memory workloads isolate from other services,
have one (or a few) primary process(es)`},{content:`Hardware Support`,id:`hardware-support`},{content:`direct segments add three registers per core as follows:`},{content:`BASE holds the start address of the contiguous virtual address range
mapped through direct segment`},{content:`LIMIT holds the end address of the virtual address range
mapped through direct segment`},{content:`OFFSET holds the start address of direct segment’s backing
contiguous physical memory minus the value in BASE.`},{content:`Direct segments are aligned to the base page size,
so page offset bits are omitted from these registers (e.g., 12 bits for 4KB pages)`},{content:`Without real direct segment hardware,
we emulate direct segment functionalities using 4KB pages`},{content:`More specifically, we modify Linux’s page fault handler
so that on a page fault within the primary region
it calculates the corresponding physical address from the faulting virtual page number.`},{content:`If VA fault is the 4KB page-aligned virtual address of a faulting page,
then our modified page-fault handler first checks if BASE ≤ VA fault < LIMIT.
If so,
the handler adds a mapping from VA fault to VA fault + OFFSET to the page table.`},{content:`Software Support`,id:`software-support`},{content:`The prototype implementation is simplified by assuming that only one process
uses a direct segment at any time (called the primary process)`},{content:`A primary region is a contiguous range of virtual addresses
in a process’s address space with uniform **read-write** access permission`},{content:`fine-grain protection, sparse allocation, swapping,
and demand paging are not guaranteed for memory allocated within the primary region`},{content:`managing physical memory:
create contiguous physical memory dynamically through periodic memory compaction`},{content:`managing direct segment registers:
When the OS dispatches a thread;
it loads the BASE, LIMIT, and OFFSET values from the PCB`},{content:`Growing and shrinking direct segment
(by updating direct segment registers and page table entries)`},{content:`Virtual Machines with Direct Segment`,id:`virtual-machines-with-direct-segment`},{content:`In a virtualized environment the memory accesses
goes through two levels of address translations:`},{content:`guest virtual address (gVA) to guest physical address (gPA)`},{content:`guest physical address (gPA) to system physical address (sPA)`},{content:`Results`,id:`results`},{content:`In x86-64, page table entries (PTEs) have a set of reserved bits
(41-51 in our test platform) that cause a trap when loaded into the TLB`},{content:`Redundant Memory Mappings (RMM)`,id:`redundant-memory-mappings-rmm`},{content:`在大内存系统中, 传统的段页式虚存管理技术存在性能问题 (TLBs 的有限性能):`},{content:`由于 TLBs 不再能覆盖工作集 (working sets: 指活动频繁的页表集), 导致 TLB 缺失 (TLB misses) 急剧上升`},{content:`在传统内存层次中, 利用 TLBs 完成地址转换后 (虚拟地址 -> 物理地址),
需要从 L1 Cache 开始进行缓存标签匹配, 查看所需内存数据是否已在缓存上.
因此，随意地增大 TLB 的大小以降低 TLB 缺失的方法会影响到所有内存操作的性能 (遍历 TLB 表耗时增大)`},{content:`The amount of memory accessible from the TLB
or The working set of each process is stored in the TLB:
TLB Reach = (TLB Size) X (Page Size)`},{content:`Old Methods`,id:`old-methods`},{content:`Clustered TLBs/Multi-Page Mappings: mapping multiple pages per page table entry`},{content:`Transparent Huge Pages/Super-Paging: 使得每个页表项覆盖更大的内存; 但受限于架构, 页面大小最大为 1GB`},{content:`Direct Segment: 将一个进程所需的虚拟内存直接映射到一个大段中; 但不利用操作系统的动态内存分配`},{content:`Multi Page mapping`,id:`multi-page-mapping`},{content:`pack multiple page table entries(PTEs) into a single TLB entry`},{content:`they pack only a small multiple of translations per entry,
which limits their potential to reduce page-walks for large working sets`},{content:`Transparent Huge pages`,id:`transparent-huge-pages`},{content:`memory should be size-aligned and contiguous`},{content:`many commodity processors provide limited numbers of large page TLB entries`},{content:`Direct Segment Method`,id:`direct-segment-method`},{content:"applications explicitly allocate a direct segment during `startup`"},{content:"OS can reserve a single `large contiguous range` of physical memory for a segment"},{content:`New Methods`,id:`new-methods`},{content:`two key challenges:`},{content:`The address space of a process can
be decomposed into many chunks of variable length segments,
which can be allocated dynamically`},{content:`address translation must be off the critical path:
to support complicated many segment searches,
address translation may take much longer compared to
traditional fixed-sized page-based TLB lookups.`},{content:`changes:`},{content:`hardware: range TLB, CR-RT (Control Register - Range Translation)`},{content:`software: process creation, memory allocation, range table management`},{content:`RMM Benefits`,id:`rmm-benefits`},{content:"`transparent` to applications"},{content:"maps multiple ranges with `no size-alignment restrictions`"},{content:"each range contains an `unrestricted amount of memory`"},{content:`RMM has the potential to map more than 99% of memory
for all workloads with 50 or fewer range translations`},{content:`the range TLB achieves extremely high hit rates,
eliminating the vast majority of costly page-walks
compared to virtual memory systems that use paging alone.`},{content:`RMM performance depends on the range TLB achieving a high hit ratio with few entries`},{content:`Range Translation`,id:`range-translation`},{content:`Range translations are only base-page-aligned and redundant to paging:
the page table still maps the entire virtual address space`},{content:`hardware: range TLBs`},{content:`software: range tables`},{content:"OS: change lazy demand page allocation to eager paging, `eager paging allocation`"},{content:"Eager paging instantiates pages in physical memory at `allocation request time`,\nrather than at `first-access time` as with demand paging."},{content:`Range Table`,id:`range-table`},{content:`when miss: 及时填补 PTE 以使访存操作正常执行, 将 Range TLB 更新移出访存关键路径 (后台更新)`},{content:`PTE 加入 range bit: 表示当前页是某个 Range 的一部分, 及时更新 Range TLB 和 Range Table`},{content:`利用 CR-RT 寄存器进行 Range Table 查找: OS handler 可以进行 Range Table 查找, 以简化硬件设计`},{content:`修改 INVLPG 指令： 使其同时无效化 Range TLB`},{content:`Contiguous Memory Allocation`,id:`contiguous-memory-allocation`},{content:`One motivation for demand paging was to
limit unnecessary swapping in multi-programmed workloads,
which modern large memories make less common.`},{content:`RMM trades increased memory for better performance,
a common tradeoff when memory is cheap and plentiful.`},{content:`Google File System`,id:`google-file-system`},{content:`基本设计`,id:`基本设计`},{content:`迅速地侦测、冗余并恢复失效的组件`},{content:`存储一定数量的大文件`},{content:`大规模的流式读取`},{content:`小规模的随机读取`},{content:`大规模的、顺序的、数据追加方式的写操作`},{content:`小规模的随机位置写入操作`},{content:`高性能的稳定网络带宽远比低延迟重要`},{content:`客户端和 Master 节点的通信只获取元数据，所有的数据操作都是由客户端直接和 Chunk 服务器进行交互的`},{content:`无论是客户端还是 Chunk 服务器都不需要缓存文件数据`},{content:`出于可靠性的考虑, 每个块都会复制到多个块服务器上.缺省情况下, 我们使用 3 个存储复制节点.`},{content:`元数据`,id:`元数据`},{content:`Master 节点主要存储三种类型元数据 (保存在内存中, 轮询 Chunk 服务器/周期心跳信息来更新元数据):`},{content:`文件和 Chunk 的命名空间`},{content:`文件和 Chunk 的对应关系`},{content:`每个 Chunk 副本的存放地点`},{content:`元数据操作日志:`},{content:`先写日志再响应请求`},{content:`Checkpoint 文件`},{content:`Chunk 尺寸`,id:`chunk-尺寸`},{content:`较大的 Chunk 尺寸:`},{content:`降低元数据读取工作和缓存工作成本`},{content:`多次操作集中在少数 Chunk 上`},{content:`一致性模型`,id:`一致性模型`},{content:`Chunk 副本修改一致性`,id:`chunk-副本修改一致性`},{content:`对 Chunk 的所有副本的修改操作顺序一致`},{content:`根据版本号判断 Chunk 是否失效 (未成功进行某次修改), 使用垃圾收集系统回收失效 Chunk`},{content:`当某个 Chunk 副本失效, 称为不可用; 当所有 Chunk 副本失效, 称为损坏`},{content:`系统交互`,id:`系统交互`},{content:`原则: 减小 Master 负担`},{content:`租约机制`,id:`租约机制`},{content:`Master 为某个 Chunk 建立租约, 称为主 Chunk: 修改顺序由主 Chunk 进行管理, 从而减小 Master 管理负担:`},{content:`Client 与 Master 通信, 获取主 Chunk 信息`},{content:`Client 将数据传至所有 Chunk 副本`},{content:`Client 将操作发送至主 Chunk`},{content:`主 Chunk 为所有操作分配连续的序列号, 所有副本按照序列号顺序执行操作, 并在完成后回复主 Chunk`},{content:`主 Chunk 回复 Client`},{content:`实际上, 客户端通常会在一次请求中查询多个 Chunk 信息, Master 节点的回应也可能包含了紧跟着这些被请求的 Chunk 后面的 Chunk 的信息.
在实际应用中, 这些额外的信息在没有任何代价的情况下, 避免了客户端和 Master 节点未来可能会发生的几次通讯.`},{content:`数据流`,id:`数据流`},{content:`链式顺序最近推送原则: 推送至距离最近 (IP 地址) 的一个下游`},{content:`原子追加操作`,id:`原子追加操作`},{content:`GFS 并不保证 Chunk 的所有副本在字节级别是完全一致的。它只保证数据作为一个整体原子的被至少写入一次`},{content:`快照`,id:`快照`},{content:`copy-on-write 技术实现快照`},{content:`当 Master 节点收到一个快照请求，它首先取消作快照的文件的所有 Chunk 的租约。这个措施保证了后续对这些 Chunk 的写操作都必须与 Master 交互以找到租约持有者`},{content:`Master 节点通过复制源文件或者目录的元数据的方式，把这条日志记录的变化反映到保存在内存的状态中。新创建的快照文件和源文件指向完全相同的 Chunk 地址。`},{content:`确保数据在本地复制而不是通过网络复制`},{content:`Master 节点`,id:`master-节点`},{content:`Master 节点管理所有的文件系统元数据`},{content:`元数据包括:`},{content:`名字空间`},{content:`访问控制信息`},{content:`文件和 Chunk 的映射信息`},{content:`当前 Chunk 的位置信息`},{content:`Master 节点基本工作:`},{content:`执行所有的名称空间操作`},{content:`管理着整个系统里所有 Chunk 的副本:
决定 Chunk 的存储位置, 创建新 Chunk 和它的副本,
协调各种各样的系统活动以保证 Chunk 被完全复制,
在所有的 Chunk 服务器之间的进行负载均衡, 回收不再使用的存储空间`},{content:`名称空间锁`,id:`名称空间锁`},{content:`每一个操作都获取一个目录名的上的读取锁和文件名上的写入锁.
目录名的读取锁足以的防止目录被删除、改名以及被快照.
文件名的写入锁序列化文件创建操作, 确保不会多次创建同名的文件.`},{content:`Chunk 副本平衡`,id:`chunk-副本平衡`},{content:`平衡硬盘使用率`},{content:`限制同一台 Chunk 服务器上的正在进行的克隆操作的数量`},{content:`在机架间分布副本`},{content:`垃圾回收`,id:`垃圾回收`},{content:`回收过期(版本号不一致)和损坏的 Chunk.`},{content:`GFS 空间回收采用惰性的策略: 只在文件和 Chunk 级的常规垃圾收集时进行真正的删除操作.`},{content:`垃圾回收把存储空间的回收操作合并到 Master 节点规律性的后台活动中(例行扫描和与 Chunk 服务器握手).`},{content:`容错性`,id:`容错性`},{content:`快速自启动`},{content:`Chunk 副本`},{content:`Master 服务器副本`},{content:`Chunk Checksum 检验数据完整性`},{content:`Map Reduce`,id:`map-reduce`},{content:`分割输入数据 (数据分布)`},{content:`集群调度 (负载均衡)`},{content:`错误处理 (容错)`},{content:`集群通信`},{content:`用户程序首先调用的 MapReduce 库将输入文件分成 M 个数据片度，每个数据片段的大小一般从
16MB 到 64MB(可以通过可选的参数来控制每个数据片段的大小)。然后用户程序在机群中创建大量
的程序副本。`},{content:`这些程序副本中的有一个特殊的程序–master。副本中其它的程序都是 worker 程序，由 master 分配
任务。有 M 个 Map 任务和 R 个 Reduce 任务将被分配，master 将一个 Map 任务或 Reduce 任务分配
给一个空闲的 worker。`},{content:`被分配了 map 任务的 worker 程序读取相关的输入数据片段，从输入的数据片段中解析出 key/value
pair，然后把 key/value pair 传递给用户自定义的 Map 函数，由 Map 函数生成并输出的中间 key/value
pair，并缓存在内存中。`},{content:`缓存中的 key/value pair 通过分区函数分成 R 个区域，之后周期性的写入到本地磁盘上。缓存的
key/value pair 在本地磁盘上的存储位置将被回传给 master，由 master 负责把这些存储位置再传送给
Reduce worker。`},{content:`当 Reduce worker 程序接收到 master 程序发来的数据存储位置信息后，使用 RPC 从 Map worker 所在
主机的磁盘上读取这些缓存数据。当 Reduce worker 读取了所有的中间数据后，通过对 key 进行排序
后使得具有相同 key 值的数据聚合在一起。由于许多不同的 key 值会映射到相同的 Reduce 任务上，
因此必须进行排序。如果中间数据太大无法在内存中完成排序，那么就要在外部进行排序。`},{content:`Reduce worker 程序遍历排序后的中间数据，对于每一个唯一的中间 key 值，Reduce worker 程序将这
个 key 值和它相关的中间 value 值的集合传递给用户自定义的 Reduce 函数。Reduce 函数的输出被追
加到所属分区的输出文件。`},{content:`当所有的 Map 和 Reduce 任务都完成之后，master 唤醒用户程序。在这个时候，在用户程序里的对
MapReduce 调用才返回。`},{content:`Google Big Table`,id:`google-big-table`},{content:"BigTable 是一个稀疏的、分布式的、持久化存储的多维度排序,\nMap: `(row: string, column: string, time: int64) -> string`."},{content:`数据模型`,id:`数据模型`},{content:`行`,id:`行`},{content:`对同一个行关键字的读或者写操作都是原子的`},{content:`BigTable 通过行关键字的字典顺序来组织数据`},{content:`表中的每个行都可以动态分区, 每个分区叫做一个 "Tablet"`},{content:`Tablet 是数据分布和负载均衡调整的最小单位`},{content:`列族`,id:`列族`},{content:`列关键字组成的集合叫做 "列族", 列族是访问控制的基本单位`},{content:`存放在同一列族下的所有数据通常都属于同一个类型`},{content:`访问控制、磁盘和内存的使用统计都是在列族层面进行的`},{content:`时间戳`,id:`时间戳`},{content:`在 BigTable 中, 表的每一个数据项都可以包含同一份数据的不同版本`},{content:`不同版本的数据通过时间戳来索引`},{content:`依赖`,id:`依赖`},{content:`SSTable`,id:`sstable`},{content:`BigTable 内部存储数据的文件是 Google SSTable 格式的, SSTable 是一个持久化的、排序的、不可更改的 Map 结构`},{content:`SSTable 使用块索引（通常存储在 SSTable 的最后）来定位数据块`},{content:`在打开 SSTable 的时候，索引被加载到内存`},{content:`每次查找都可以通过一次磁盘搜索完成: 首先使用二分查找法在内存中的索引里找到数据块的位置，然后再从硬盘读取相应的数据块`},{content:`Chubby`,id:`chubby`},{content:`BigTable 使用 Chubby 完成以下的几个任务：`},{content:`确保在任何给定的时间内最多只有一个活动的 Master 副本`},{content:`存储 BigTable 数据的自引导指令的位置`},{content:`查找 Tablet 服务器，以及在 Tablet 服务器失效时进行善后`},{content:`存储 BigTable 的模式信息(每张表的列族信息)`},{content:`存储访问控制列表`},{content:`组件`,id:`组件`},{content:`BigTable 包括了三个主要的组件: 链接到客户程序中的库、一个 Master 服务器和多个 Tablet 服务器`},{content:`Master 服务器`,id:`master-服务器`},{content:`Master 服务器主要负责以下工作：`},{content:`为 Tablet 服务器分配 Tablets`},{content:`检测新加入的或者过期失效的 Table 服务器`},{content:`对 Tablet 服务器进行负载均衡`},{content:`对保存在 GFS 上的文件进行垃圾收集`},{content:`处理对模式的相关修改操作, 例如建立表和列族`},{content:`Tablet 服务器`,id:`tablet-服务器`},{content:`每个 Tablet 服务器都管理一个 Tablet 的集合（通常每个服务器有大约数十个至上千个 Tablet）`},{content:`每个 Tablet 服务器负责处理它所加载的 Tablet 的读写操作`},{content:`在 Tablets 过大时，对其进行分割`},{content:`实现`,id:`实现`},{content:`定位`,id:`定位`},{content:`使用三层 B+ 树结构存储 Tablets 的位置信息 (位于哪个 Tablet 服务器上)`},{content:`MetaTablet 中 的 row key 是通过 table id 和 end row 来计算出的:
因为 row 是有序的, 所以在读取 row/column 型的数据时可以利用到有序性.`},{content:`服务`,id:`服务`},{content:`当写入表时, 先写日志, 再写入内存中的 memTable, 当其大小达到阈值后, 写入 GFS 中 (以 SSTable 存储)`},{content:`利用 Log-Structured Merge Tree 来表示 memTable 和 SSTable 之间的关系 (内存数据滚动合并至磁盘)`},{content:`对于一致性的处理，将 SSTable 不可改变化，然后对 memTable 使用 copy-on-write 技术实现读写并行`},{content:`LXC`,id:`lxc`},{content:`Linux Namespaces`,id:`linux-namespaces`},{content:`LXC 所实现的隔离性主要是来自内核的命名空间`},{content:`PID Namespace: 隔离进程`},{content:`Network Namespace: 隔离网络`},{content:`IPC Namespace: 隔离消息`},{content:`Mount Namespace: 隔离文件系统`},{content:`UTS Namespace: 隔离 hostname`},{content:`Users Namespace`},{content:`Chroot`,id:`chroot`},{content:`Control Groups`,id:`control-groups`},{content:`\`cgroups\` resources limitation for
CPU, memory, disk I/O,
process numbers, network bandwidth, device:`},{content:`Resource usage limit.`},{content:`Priority.`},{content:`Resource record.`},{content:`Process Control.`},{content:`List cgroup:`},{content:`Create cgroup:`},{content:`Resource control via cgroup:`},{content:`Unikernel`,id:`unikernel`},{content:`小、简单、安全、高效`},{content:`Fast, Small, Secure Workloads`},{content:`Containers are Smaller and Faster, but Security is Still an Issue`},{content:`SELinux: 在一个开启了 SELinux 的内核中, 可能存在 10 万条以上的安全策略, 有时无法正常启动服务 (缺少权限)`},{content:`Unikernels`,id:`unikernels`},{content:`Unikernels do at compile time what standard programs do at runtime:`},{content:`Most unikernels use a specialized compiling system
that compiles in the low-level functions the developer has selected`},{content:`The code for these low-level functions is
compiled directly into the application executable through a library operating system`},{content:`library operating system: a special collection of libraries
that provides needed operating system functions in a compilable format`},{content:`Security`,id:`security`},{content:`There is no command shell to leverage`},{content:`There are no utilities to co-opt`},{content:`There are no unused device drivers or unused libraries to attack`},{content:`There are no password files or authorization information present`},{content:`There are no connections to machines and databases not needed by the application`},{content:`Debug`,id:`debug`},{content:`Since there is no operating system environment on a unikernel production VM,
there are no tools, no debuggers,
no shell access with which someone can probe a failure on a deployed program.`},{content:`Instead, all that can be done is to engineer the executable to log events and data
so that the failure might be reconstructed on a development system,
which still has access to all the debugging tools needed.`},{content:`People in our industry have successfully debugged failures of complex software
for years without direct access to production systems,
and I see no reason why they will fail to do so now.`},{content:`Limits`,id:`limits`},{content:`Single Process (but Multiple Threads)`},{content:`Single User`},{content:`Limited Debugging`},{content:`Impoverished Library Ecosystem`},{content:`Ecosystem`,id:`ecosystem`},{content:`ClickOS`,id:`clickos`},{content:`network function virtualization (NFV) devices`},{content:`RumpRun`,id:`rumprun`},{content:`compile most of the programs found on a Linux or Unix-like operating system as unikernels`},{content:`OSv`,id:`osv`},{content:`It is unique among existing unikernels in that
it provides a general-purpose unikernel base that can accept just about any program
that can run in a single process
(multiple threads are allowed, but multiple processes are not).`},{content:`As a result, OSv is a "fat" unikernel:
the results are measured in megabytes, rather than kilobytes.`},{content:`Mini-OS`,id:`mini-os`},{content:`Mini-OS is a tiny OS kernel distributed with the Xen Project Hypervisor sources:`},{content:`used as operating system for stub domains that are used for Dom0 Disaggregation.`},{content:`used as a basis for development of Unikernels,
having been instrumental in the formation of multiple examples
including ClickOS and Rump kernels.`},{content:`Xen`,id:`xen`},{content:`Its paravirtualization capabilities allow unikernels to
have a very small and efficient footprint interfacing with devices.
This is one reason why the Xen Project has been at the forefront of unikernel development.`},{content:`Xen team has been consciously reworking the hypervisor’s capabilities
so it can handle a future state where 2,000 or 3,000 simultaneous unikernel VMs
may need to coexist on a single hardware host server.
Currently, the hypervisor can handle about 1,000 unikernels simultaneously
before scaling becomes nonlinear.
The development work continues to improve unikernel support in each release.`},{content:`Unik`,id:`unik`},{content:`UniK is an open source tool written in Go
for compiling applications into unikernels and deploying those unikernels.`},{content:`UniK utilizes a simple Docker-like command-line interface,
making developing on unikernels as easy as developing on containers.`},{content:`libOS`,id:`libos`},{content:`implement drivers for the virtual hardware devices provided by the hypervisor`},{content:`create the protocol libraries to replace the services of a traditional OS`},{content:`the kernel is event-driven via an I/O loop that polls Xen devices`},{content:`OPAM`,id:`opam`},{content:`modern modular, functional and type-safe programming language`},{content:`MirageOS`,id:`mirageos`},{content:`Exokernel -> Library Operating System -> Unikernel:`},{content:`**Unikernels**: specialized, sealed, single purpose libOS VMs
that run directly on the hypervisor`},{content:`A libOS is structured very differently from a conventional OS:
all services, from the scheduler to the device drivers to the network stack,
are implemented as libraries linked directly with the application.`},{content:`Coupled with the choice of a modern statically type-safe language
for implementation, this affords configuration,
performance and security benefits to unikernels.`},{content:`the current release contains clean-slate libraries for
TLS, TCP/IP, DNS, Xen network and storage device drivers, HTTP
and other common Internet protocols.`},{content:`Installation`,id:`installation`},{content:`Development`,id:`development`},{content:`Use of OCaml`,id:`use-of-ocaml`},{content:`OCaml is a pragmatic system that strikes a balance between imperative languages,
e.g., C, and pure functional languages, e.g., Haskell.
It features type inference, algebraic data types, and higher-order functions,
but also permits references and mutable data structures
while guaranteeing that all such side-effects are always type safe
and will never cause memory corruption.`},{content:`(ICFP'10) a full-fledged systems programming language
with a flexible programming model that supports functional,
imperative and object-oriented programming`},{content:`OCaml has a simple yet high performance runtime making it
an ideal platform for experimenting with
the unikernel abstraction that interfaces the runtime with Xen.`},{content:`static typing eliminates type information at compile-time
while retaining all the benefits of type-safety
(remove dynamic typing overheads and introduce more safety at compile time).`},{content:`(SOSP'03/11) the open-source Xen Cloud Platform and critical system components
are implemented in OCaml, making integration straightforward.`},{content:`Concurrency`,id:`concurrency`},{content:`lightweight control-flow threads for managing I/O and timeouts`},{content:`optimized inter-VM communication for parallel computation`},{content:`Each Mirage instance runs as on a single CPU core.
Communication is optimized dynamically:
if the VMs are running on the same physical machine,
Mirage uses shared memory channels instead of the network stack.`},{content:`Thread Flow`,id:`thread-flow`},{content:`The application’s main thread is launched immediately
after boot and the VM shuts down when it returns.`},{content:`Mirage provides an evaluator that uses domain poll
to listen for events and wake up lightweight threads.
The VM is thus either executing OCaml code or blocked,
with no internal preemption or asynchronous interrupts.`},{content:`The main thread repeatedly executes until it completes or throws an exception,
and the domain subsequently shuts down with the VM exit code
matching the thread return value.`},{content:`Device Drivers`,id:`device-drivers`},{content:`Data arrives to both the network and storage stacks
as a stream of discrete packets.
Mirage bridges the gap between packets and streams
by using channel iterates that map functions over infinite streams of packets
to produce a typed stream.`},{content:`I/O Stack`,id:`io-stack`},{content:`Mirage implements a Xen block front VFS which interacts directly
with a block device without an intervening filesystem.`},{content:`Xen Soft Device`,id:`xen-soft-device`},{content:`Device-level interfaces in operating systems
present a very useful cut-point for researchers to experiment with new ideas.
By virtualizing these interfaces, developers can create soft devices,
which are used in the same way as normal hardware devices,
but provide extra functionality in software.`},{content:`Rather than attempting to present
a fully virtualized hardware interface to each OS in a Xen environment,
guest OSes are modified to use a simple, narrow and idealized view of hardware.
Soft devices take advantage of these narrow interface to
capture and transform block requests, network packets, and USB messages.`},{content:`Device Access in Xen`,id:`device-access-in-xen`},{content:`Physical driver runs in an isolated VM,
connected over a shared memory device channel
to a guest VM accessing the device.
Operating systems wishing to access the device
will use a front-end driver,
and interact with the back-end driver over a device channel,
which is a shared-memory communications primitive (原语).`}],o=e=>[{depth:2,url:`#how-to-read-paper`,title:n.jsx(n.Fragment,{children:`How to Read Paper`})},{depth:2,url:`#big-data`,title:n.jsx(n.Fragment,{children:`Big Data`})},{depth:2,url:`#in-memory-computing`,title:n.jsx(n.Fragment,{children:`In-Memory Computing`})},{depth:3,url:`#单节点`,title:n.jsx(n.Fragment,{children:`单节点`})},{depth:3,url:`#分布式`,title:n.jsx(n.Fragment,{children:`分布式`})},{depth:3,url:`#混合式`,title:n.jsx(n.Fragment,{children:`混合式`})},{depth:3,url:`#direct-segment`,title:n.jsx(n.Fragment,{children:`Direct Segment`})},{depth:4,url:`#large-pages-shortcoming`,title:n.jsx(n.Fragment,{children:`Large Pages Shortcoming`})},{depth:4,url:`#big-memory-workload-analysis`,title:n.jsx(n.Fragment,{children:`Big-memory workload analysis`})},{depth:4,url:`#hardware-support`,title:n.jsx(n.Fragment,{children:`Hardware Support`})},{depth:4,url:`#software-support`,title:n.jsx(n.Fragment,{children:`Software Support`})},{depth:4,url:`#virtual-machines-with-direct-segment`,title:n.jsx(n.Fragment,{children:`Virtual Machines with Direct Segment`})},{depth:4,url:`#results`,title:n.jsx(n.Fragment,{children:`Results`})},{depth:3,url:`#redundant-memory-mappings-rmm`,title:n.jsx(n.Fragment,{children:`Redundant Memory Mappings (RMM)`})},{depth:4,url:`#old-methods`,title:n.jsx(n.Fragment,{children:`Old Methods`})},{depth:4,url:`#multi-page-mapping`,title:n.jsx(n.Fragment,{children:`Multi Page mapping`})},{depth:4,url:`#transparent-huge-pages`,title:n.jsx(n.Fragment,{children:`Transparent Huge pages`})},{depth:4,url:`#direct-segment-method`,title:n.jsx(n.Fragment,{children:`Direct Segment Method`})},{depth:4,url:`#new-methods`,title:n.jsx(n.Fragment,{children:`New Methods`})},{depth:4,url:`#rmm-benefits`,title:n.jsx(n.Fragment,{children:`RMM Benefits`})},{depth:4,url:`#range-translation`,title:n.jsx(n.Fragment,{children:`Range Translation`})},{depth:4,url:`#range-table`,title:n.jsx(n.Fragment,{children:`Range Table`})},{depth:4,url:`#contiguous-memory-allocation`,title:n.jsx(n.Fragment,{children:`Contiguous Memory Allocation`})},{depth:2,url:`#google-file-system`,title:n.jsx(n.Fragment,{children:`Google File System`})},{depth:3,url:`#基本设计`,title:n.jsx(n.Fragment,{children:`基本设计`})},{depth:4,url:`#元数据`,title:n.jsx(n.Fragment,{children:`元数据`})},{depth:4,url:`#chunk-尺寸`,title:n.jsx(n.Fragment,{children:`Chunk 尺寸`})},{depth:4,url:`#一致性模型`,title:n.jsx(n.Fragment,{children:`一致性模型`})},{depth:5,url:`#chunk-副本修改一致性`,title:n.jsx(n.Fragment,{children:`Chunk 副本修改一致性`})},{depth:3,url:`#系统交互`,title:n.jsx(n.Fragment,{children:`系统交互`})},{depth:4,url:`#租约机制`,title:n.jsx(n.Fragment,{children:`租约机制`})},{depth:4,url:`#数据流`,title:n.jsx(n.Fragment,{children:`数据流`})},{depth:4,url:`#原子追加操作`,title:n.jsx(n.Fragment,{children:`原子追加操作`})},{depth:4,url:`#快照`,title:n.jsx(n.Fragment,{children:`快照`})},{depth:3,url:`#master-节点`,title:n.jsx(n.Fragment,{children:`Master 节点`})},{depth:4,url:`#名称空间锁`,title:n.jsx(n.Fragment,{children:`名称空间锁`})},{depth:4,url:`#chunk-副本平衡`,title:n.jsx(n.Fragment,{children:`Chunk 副本平衡`})},{depth:4,url:`#垃圾回收`,title:n.jsx(n.Fragment,{children:`垃圾回收`})},{depth:3,url:`#容错性`,title:n.jsx(n.Fragment,{children:`容错性`})},{depth:2,url:`#map-reduce`,title:n.jsx(n.Fragment,{children:`Map Reduce`})},{depth:2,url:`#google-big-table`,title:n.jsx(n.Fragment,{children:`Google Big Table`})},{depth:3,url:`#数据模型`,title:n.jsx(n.Fragment,{children:`数据模型`})},{depth:4,url:`#行`,title:n.jsx(n.Fragment,{children:`行`})},{depth:4,url:`#列族`,title:n.jsx(n.Fragment,{children:`列族`})},{depth:4,url:`#时间戳`,title:n.jsx(n.Fragment,{children:`时间戳`})},{depth:3,url:`#依赖`,title:n.jsx(n.Fragment,{children:`依赖`})},{depth:4,url:`#sstable`,title:n.jsx(n.Fragment,{children:`SSTable`})},{depth:4,url:`#chubby`,title:n.jsx(n.Fragment,{children:`Chubby`})},{depth:3,url:`#组件`,title:n.jsx(n.Fragment,{children:`组件`})},{depth:4,url:`#master-服务器`,title:n.jsx(n.Fragment,{children:`Master 服务器`})},{depth:4,url:`#tablet-服务器`,title:n.jsx(n.Fragment,{children:`Tablet 服务器`})},{depth:3,url:`#实现`,title:n.jsx(n.Fragment,{children:`实现`})},{depth:4,url:`#定位`,title:n.jsx(n.Fragment,{children:`定位`})},{depth:4,url:`#服务`,title:n.jsx(n.Fragment,{children:`服务`})},{depth:2,url:`#lxc`,title:n.jsx(n.Fragment,{children:`LXC`})},{depth:3,url:`#linux-namespaces`,title:n.jsx(n.Fragment,{children:`Linux Namespaces`})},{depth:3,url:`#chroot`,title:n.jsx(n.Fragment,{children:`Chroot`})},{depth:3,url:`#control-groups`,title:n.jsx(n.Fragment,{children:`Control Groups`})},{depth:2,url:`#unikernel`,title:n.jsx(n.Fragment,{children:`Unikernel`})},{depth:3,url:`#unikernels`,title:n.jsx(n.Fragment,{children:`Unikernels`})},{depth:4,url:`#security`,title:n.jsx(n.Fragment,{children:`Security`})},{depth:4,url:`#debug`,title:n.jsx(n.Fragment,{children:`Debug`})},{depth:4,url:`#limits`,title:n.jsx(n.Fragment,{children:`Limits`})},{depth:3,url:`#ecosystem`,title:n.jsx(n.Fragment,{children:`Ecosystem`})},{depth:4,url:`#clickos`,title:n.jsx(n.Fragment,{children:`ClickOS`})},{depth:4,url:`#rumprun`,title:n.jsx(n.Fragment,{children:`RumpRun`})},{depth:4,url:`#osv`,title:n.jsx(n.Fragment,{children:`OSv`})},{depth:4,url:`#mini-os`,title:n.jsx(n.Fragment,{children:`Mini-OS`})},{depth:4,url:`#xen`,title:n.jsx(n.Fragment,{children:`Xen`})},{depth:4,url:`#unik`,title:n.jsx(n.Fragment,{children:`Unik`})},{depth:3,url:`#libos`,title:n.jsx(n.Fragment,{children:`libOS`})},{depth:3,url:`#opam`,title:n.jsx(n.Fragment,{children:`OPAM`})},{depth:3,url:`#mirageos`,title:n.jsx(n.Fragment,{children:`MirageOS`})},{depth:4,url:`#installation`,title:n.jsx(n.Fragment,{children:`Installation`})},{depth:4,url:`#development`,title:n.jsx(n.Fragment,{children:`Development`})},{depth:4,url:`#use-of-ocaml`,title:n.jsx(n.Fragment,{children:`Use of OCaml`})},{depth:5,url:`#concurrency`,title:n.jsx(n.Fragment,{children:`Concurrency`})},{depth:5,url:`#thread-flow`,title:n.jsx(n.Fragment,{children:`Thread Flow`})},{depth:4,url:`#device-drivers`,title:n.jsx(n.Fragment,{children:`Device Drivers`})},{depth:4,url:`#io-stack`,title:n.jsx(n.Fragment,{children:`I/O Stack`})},{depth:2,url:`#xen-soft-device`,title:n.jsx(n.Fragment,{children:`Xen Soft Device`})},{depth:3,url:`#device-access-in-xen`,title:n.jsx(n.Fragment,{children:`Device Access in Xen`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,h5:`h5`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`how-to-read-paper`,children:`How to Read Paper`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Abstract, introduction, related works, conclusion.`}),`
`,n.jsx(t.li,{children:`Reference.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Paper refers it`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`big-data`,children:`Big Data`}),`
`,n.jsx(t.p,{children:`大数据处理典型问题:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`数据一致性问题`}),`
`,n.jsx(t.li,{children:`数据容错与恢复问题`}),`
`,n.jsx(t.li,{children:`节点通信问题`}),`
`,n.jsx(t.li,{children:`能耗问题`}),`
`]}),`
`,n.jsx(t.h2,{id:`in-memory-computing`,children:`In-Memory Computing`}),`
`,n.jsx(t.p,{children:`内存计算特点:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`硬件: 大内存`}),`
`,n.jsx(t.li,{children:`软件: 良好编程模型和编程接口`}),`
`,n.jsx(t.li,{children:`面向数据密集型应用: 数据规模大, 实时性要求高`}),`
`,n.jsx(t.li,{children:`大多支持并行处理数据`}),`
`]}),`
`,n.jsx(t.p,{children:`内存计算分类:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`单节点`}),`
`,n.jsx(t.li,{children:`分布式集群`}),`
`,n.jsx(t.li,{children:`新型混合内存 (Hybrid Memory)`}),`
`]}),`
`,n.jsx(t.h3,{id:`单节点`,children:`单节点`}),`
`,n.jsx(t.p,{children:`节点拥有 1/n 个处理器(单/多核) + 共享内存 (Shared Memory):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`内存存储系统`}),`
`,n.jsx(t.li,{children:`内存数据处理系统`}),`
`,n.jsx(t.li,{children:`内存压缩技术`}),`
`,n.jsx(t.li,{children:`提升 I/O 访问效率`}),`
`]}),`
`,n.jsx(t.h3,{id:`分布式`,children:`分布式`}),`
`,n.jsx(t.p,{children:`容错与恢复,
同步与一致性,
内存分配与管理,
网络瓶颈:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`分布式内存存储系统: 内存压缩技术`}),`
`,n.jsxs(t.li,{children:[`内存缓存系统:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`内存替换策略: LRU, LFU`}),`
`,n.jsx(t.li,{children:`预取技术`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`分布式内存数据处理系统: Spark`}),`
`]}),`
`,n.jsx(t.h3,{id:`混合式`,children:`混合式`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`铁电存储器: Ferroelectric Random Access Memory, 简称 FeRAM`}),`
`,n.jsx(t.li,{children:`相变存储器: Phase Change Memory, 简称 PCM`}),`
`,n.jsx(t.li,{children:`电阻存储器: Resistive Random Access Memory, 简称 RRAM`}),`
`]}),`
`,n.jsx(t.h3,{id:`direct-segment`,children:`Direct Segment`}),`
`,n.jsx(t.p,{children:`In light of the high cost of page-based virtual memory
and its significant mismatch to “big-memory” application needs,
we propose mapping part of a process’s linear virtual address
with a direct segment rather than pages.`}),`
`,n.jsx(t.p,{children:`Mapping part of a process’s linear virtual address space with a direct segment,
while page mapping the rest of the virtual address space:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`retains a standard linear virtual address space`}),`
`,n.jsx(t.li,{children:`is not overlaid on top of paging`}),`
`,n.jsx(t.li,{children:`coexists with paging of other virtual addresses`}),`
`,n.jsx(t.li,{children:`a one-time fixed-cost solution for any size memory`}),`
`]}),`
`,n.jsx(t.h4,{id:`large-pages-shortcoming`,children:`Large Pages Shortcoming`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Being a cache, TLBs are reliant on memory-access locality to be effective
and it can be a mismatch for future big-memory workloads with poor locality`}),`
`,n.jsx(t.li,{children:`efficient TLB support for multiple page sizes is difficult`}),`
`,n.jsx(t.li,{children:`large page sizes are often few and far apart (not enough for big-memory workload)`}),`
`]}),`
`,n.jsx(t.h4,{id:`big-memory-workload-analysis`,children:`Big-memory workload analysis`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`While address translation can be accelerated by TLB hits,
misses are costly, taking up to 100s of cycles`}),`
`,n.jsx(t.li,{children:`A sparse memory access pattern can result in more misses with fewer TLB entries`}),`
`]}),`
`,n.jsx(t.p,{children:`For the majority of their address space, big-memory workloads do not require:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`swapping`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`fragmentation mitigation`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`fine-grained per-page protection`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`Big-memory workloads pay a cost of page based virtual memory:
substantial performance lost to TLB misses`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`Big-memory workloads are long-running programs,
receive little benefit from virtual memory optimizations
whose primary goal is to allow quick program startup, such as demand paging`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`Big-memory workloads consume almost all memory resources,
are sized to match memory capacity`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`Big-memory workloads isolate from other services,
have one (or a few) primary process(es)`}),`
`]}),`
`]}),`
`,n.jsx(t.h4,{id:`hardware-support`,children:`Hardware Support`}),`
`,n.jsx(t.p,{children:`direct segments add three registers per core as follows:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`BASE holds the start address of the contiguous virtual address range
mapped through direct segment`}),`
`,n.jsx(t.li,{children:`LIMIT holds the end address of the virtual address range
mapped through direct segment`}),`
`,n.jsx(t.li,{children:`OFFSET holds the start address of direct segment’s backing
contiguous physical memory minus the value in BASE.`}),`
`]}),`
`,n.jsx(t.p,{children:`Direct segments are aligned to the base page size,
so page offset bits are omitted from these registers (e.g., 12 bits for 4KB pages)`}),`
`,n.jsx(t.p,{children:`Without real direct segment hardware,
we emulate direct segment functionalities using 4KB pages`}),`
`,n.jsx(t.p,{children:`More specifically, we modify Linux’s page fault handler
so that on a page fault within the primary region
it calculates the corresponding physical address from the faulting virtual page number.`}),`
`,n.jsx(t.p,{children:`If VA fault is the 4KB page-aligned virtual address of a faulting page,
then our modified page-fault handler first checks if BASE ≤ VA fault < LIMIT.
If so,
the handler adds a mapping from VA fault to VA fault + OFFSET to the page table.`}),`
`,n.jsx(t.h4,{id:`software-support`,children:`Software Support`}),`
`,n.jsx(t.p,{children:`The prototype implementation is simplified by assuming that only one process
uses a direct segment at any time (called the primary process)`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`A primary region is a contiguous range of virtual addresses
in a process’s address space with uniform `,n.jsx(t.strong,{children:`read-write`}),` access permission`]}),`
`,n.jsx(t.li,{children:`fine-grain protection, sparse allocation, swapping,
and demand paging are not guaranteed for memory allocated within the primary region`}),`
`,n.jsx(t.li,{children:`managing physical memory:
create contiguous physical memory dynamically through periodic memory compaction`}),`
`,n.jsx(t.li,{children:`managing direct segment registers:
When the OS dispatches a thread;
it loads the BASE, LIMIT, and OFFSET values from the PCB`}),`
`,n.jsx(t.li,{children:`Growing and shrinking direct segment
(by updating direct segment registers and page table entries)`}),`
`]}),`
`,n.jsx(t.h4,{id:`virtual-machines-with-direct-segment`,children:`Virtual Machines with Direct Segment`}),`
`,n.jsx(t.p,{children:`In a virtualized environment the memory accesses
goes through two levels of address translations:`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`guest virtual address (gVA) to guest physical address (gPA)`}),`
`,n.jsx(t.li,{children:`guest physical address (gPA) to system physical address (sPA)`}),`
`]}),`
`,n.jsx(t.h4,{id:`results`,children:`Results`}),`
`,n.jsx(t.p,{children:`In x86-64, page table entries (PTEs) have a set of reserved bits
(41-51 in our test platform) that cause a trap when loaded into the TLB`}),`
`,n.jsx(t.h3,{id:`redundant-memory-mappings-rmm`,children:`Redundant Memory Mappings (RMM)`}),`
`,n.jsx(t.p,{children:`在大内存系统中, 传统的段页式虚存管理技术存在性能问题 (TLBs 的有限性能):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`由于 TLBs 不再能覆盖工作集 (working sets: 指活动频繁的页表集), 导致 TLB 缺失 (TLB misses) 急剧上升`}),`
`,n.jsx(t.li,{children:`在传统内存层次中, 利用 TLBs 完成地址转换后 (虚拟地址 -> 物理地址),
需要从 L1 Cache 开始进行缓存标签匹配, 查看所需内存数据是否已在缓存上.
因此，随意地增大 TLB 的大小以降低 TLB 缺失的方法会影响到所有内存操作的性能 (遍历 TLB 表耗时增大)`}),`
`]}),`
`,n.jsx(t.p,{children:`The amount of memory accessible from the TLB
or The working set of each process is stored in the TLB:
TLB Reach = (TLB Size) X (Page Size)`}),`
`,n.jsx(t.h4,{id:`old-methods`,children:`Old Methods`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Clustered TLBs/Multi-Page Mappings: mapping multiple pages per page table entry`}),`
`,n.jsx(t.li,{children:`Transparent Huge Pages/Super-Paging: 使得每个页表项覆盖更大的内存; 但受限于架构, 页面大小最大为 1GB`}),`
`,n.jsx(t.li,{children:`Direct Segment: 将一个进程所需的虚拟内存直接映射到一个大段中; 但不利用操作系统的动态内存分配`}),`
`]}),`
`,n.jsx(t.h4,{id:`multi-page-mapping`,children:`Multi Page mapping`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`pack multiple page table entries(PTEs) into a single TLB entry`}),`
`,n.jsx(t.li,{children:`they pack only a small multiple of translations per entry,
which limits their potential to reduce page-walks for large working sets`}),`
`]}),`
`,n.jsx(t.h4,{id:`transparent-huge-pages`,children:`Transparent Huge pages`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`memory should be size-aligned and contiguous`}),`
`,n.jsx(t.li,{children:`many commodity processors provide limited numbers of large page TLB entries`}),`
`]}),`
`,n.jsx(t.h4,{id:`direct-segment-method`,children:`Direct Segment Method`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`applications explicitly allocate a direct segment during `,n.jsx(t.code,{children:`startup`})]}),`
`,n.jsxs(t.li,{children:[`OS can reserve a single `,n.jsx(t.code,{children:`large contiguous range`}),` of physical memory for a segment`]}),`
`]}),`
`,n.jsx(t.h4,{id:`new-methods`,children:`New Methods`}),`
`,n.jsx(t.p,{children:`two key challenges:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`The address space of a process can
be decomposed into many chunks of variable length segments,
which can be allocated dynamically`}),`
`,n.jsx(t.li,{children:`address translation must be off the critical path:
to support complicated many segment searches,
address translation may take much longer compared to
traditional fixed-sized page-based TLB lookups.`}),`
`]}),`
`,n.jsx(t.p,{children:`changes:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`hardware: range TLB, CR-RT (Control Register - Range Translation)`}),`
`,n.jsx(t.li,{children:`software: process creation, memory allocation, range table management`}),`
`]}),`
`,n.jsx(t.h4,{id:`rmm-benefits`,children:`RMM Benefits`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`transparent`}),` to applications`]}),`
`,n.jsxs(t.li,{children:[`maps multiple ranges with `,n.jsx(t.code,{children:`no size-alignment restrictions`})]}),`
`,n.jsxs(t.li,{children:[`each range contains an `,n.jsx(t.code,{children:`unrestricted amount of memory`})]}),`
`,n.jsx(t.li,{children:`RMM has the potential to map more than 99% of memory
for all workloads with 50 or fewer range translations`}),`
`,n.jsx(t.li,{children:`the range TLB achieves extremely high hit rates,
eliminating the vast majority of costly page-walks
compared to virtual memory systems that use paging alone.`}),`
`]}),`
`,n.jsx(t.p,{children:`RMM performance depends on the range TLB achieving a high hit ratio with few entries`}),`
`,n.jsx(t.h4,{id:`range-translation`,children:`Range Translation`}),`
`,n.jsx(t.p,{children:`Range translations are only base-page-aligned and redundant to paging:
the page table still maps the entire virtual address space`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`hardware: range TLBs`}),`
`,n.jsx(t.li,{children:`software: range tables`}),`
`,n.jsxs(t.li,{children:[`OS: change lazy demand page allocation to eager paging, `,n.jsx(t.code,{children:`eager paging allocation`})]}),`
`]}),`
`,n.jsxs(t.p,{children:[`Eager paging instantiates pages in physical memory at `,n.jsx(t.code,{children:`allocation request time`}),`,
rather than at `,n.jsx(t.code,{children:`first-access time`}),` as with demand paging.`]}),`
`,n.jsx(t.h4,{id:`range-table`,children:`Range Table`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`when miss: 及时填补 PTE 以使访存操作正常执行, 将 Range TLB 更新移出访存关键路径 (后台更新)`}),`
`,n.jsx(t.li,{children:`PTE 加入 range bit: 表示当前页是某个 Range 的一部分, 及时更新 Range TLB 和 Range Table`}),`
`,n.jsx(t.li,{children:`利用 CR-RT 寄存器进行 Range Table 查找: OS handler 可以进行 Range Table 查找, 以简化硬件设计`}),`
`,n.jsx(t.li,{children:`修改 INVLPG 指令： 使其同时无效化 Range TLB`}),`
`]}),`
`,n.jsx(t.h4,{id:`contiguous-memory-allocation`,children:`Contiguous Memory Allocation`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`One motivation for demand paging was to
limit unnecessary swapping in multi-programmed workloads,
which modern large memories make less common.`}),`
`,n.jsx(t.li,{children:`RMM trades increased memory for better performance,
a common tradeoff when memory is cheap and plentiful.`}),`
`]}),`
`,n.jsx(t.h2,{id:`google-file-system`,children:`Google File System`}),`
`,n.jsx(t.h3,{id:`基本设计`,children:`基本设计`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`迅速地侦测、冗余并恢复失效的组件`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`存储一定数量的大文件`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`大规模的流式读取`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`小规模的随机读取`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`大规模的、顺序的、数据追加方式的写操作`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`小规模的随机位置写入操作`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`高性能的稳定网络带宽远比低延迟重要`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`客户端和 Master 节点的通信只获取元数据，所有的数据操作都是由客户端直接和 Chunk 服务器进行交互的`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`无论是客户端还是 Chunk 服务器都不需要缓存文件数据`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`出于可靠性的考虑, 每个块都会复制到多个块服务器上.缺省情况下, 我们使用 3 个存储复制节点.`}),`
`]}),`
`]}),`
`,n.jsx(t.h4,{id:`元数据`,children:`元数据`}),`
`,n.jsx(t.p,{children:`Master 节点主要存储三种类型元数据 (保存在内存中, 轮询 Chunk 服务器/周期心跳信息来更新元数据):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`文件和 Chunk 的命名空间`}),`
`,n.jsx(t.li,{children:`文件和 Chunk 的对应关系`}),`
`,n.jsx(t.li,{children:`每个 Chunk 副本的存放地点`}),`
`]}),`
`,n.jsx(t.p,{children:`元数据操作日志:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`先写日志再响应请求`}),`
`,n.jsx(t.li,{children:`Checkpoint 文件`}),`
`]}),`
`,n.jsx(t.h4,{id:`chunk-尺寸`,children:`Chunk 尺寸`}),`
`,n.jsx(t.p,{children:`较大的 Chunk 尺寸:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`降低元数据读取工作和缓存工作成本`}),`
`,n.jsx(t.li,{children:`多次操作集中在少数 Chunk 上`}),`
`]}),`
`,n.jsx(t.h4,{id:`一致性模型`,children:`一致性模型`}),`
`,n.jsx(t.h5,{id:`chunk-副本修改一致性`,children:`Chunk 副本修改一致性`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`对 Chunk 的所有副本的修改操作顺序一致`}),`
`,n.jsx(t.li,{children:`根据版本号判断 Chunk 是否失效 (未成功进行某次修改), 使用垃圾收集系统回收失效 Chunk`}),`
`]}),`
`,n.jsx(t.p,{children:`当某个 Chunk 副本失效, 称为不可用; 当所有 Chunk 副本失效, 称为损坏`}),`
`,n.jsx(t.h3,{id:`系统交互`,children:`系统交互`}),`
`,n.jsx(t.p,{children:`原则: 减小 Master 负担`}),`
`,n.jsx(t.h4,{id:`租约机制`,children:`租约机制`}),`
`,n.jsx(t.p,{children:`Master 为某个 Chunk 建立租约, 称为主 Chunk: 修改顺序由主 Chunk 进行管理, 从而减小 Master 管理负担:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Client 与 Master 通信, 获取主 Chunk 信息`}),`
`,n.jsx(t.li,{children:`Client 将数据传至所有 Chunk 副本`}),`
`,n.jsx(t.li,{children:`Client 将操作发送至主 Chunk`}),`
`,n.jsx(t.li,{children:`主 Chunk 为所有操作分配连续的序列号, 所有副本按照序列号顺序执行操作, 并在完成后回复主 Chunk`}),`
`,n.jsx(t.li,{children:`主 Chunk 回复 Client`}),`
`]}),`
`,n.jsx(t.p,{children:`实际上, 客户端通常会在一次请求中查询多个 Chunk 信息, Master 节点的回应也可能包含了紧跟着这些被请求的 Chunk 后面的 Chunk 的信息.
在实际应用中, 这些额外的信息在没有任何代价的情况下, 避免了客户端和 Master 节点未来可能会发生的几次通讯.`}),`
`,n.jsx(t.h4,{id:`数据流`,children:`数据流`}),`
`,n.jsx(t.p,{children:`链式顺序最近推送原则: 推送至距离最近 (IP 地址) 的一个下游`}),`
`,n.jsx(t.h4,{id:`原子追加操作`,children:`原子追加操作`}),`
`,n.jsx(t.p,{children:`GFS 并不保证 Chunk 的所有副本在字节级别是完全一致的。它只保证数据作为一个整体原子的被至少写入一次`}),`
`,n.jsx(t.h4,{id:`快照`,children:`快照`}),`
`,n.jsx(t.p,{children:`copy-on-write 技术实现快照`}),`
`,n.jsx(t.p,{children:`当 Master 节点收到一个快照请求，它首先取消作快照的文件的所有 Chunk 的租约。这个措施保证了后续对这些 Chunk 的写操作都必须与 Master 交互以找到租约持有者`}),`
`,n.jsx(t.p,{children:`Master 节点通过复制源文件或者目录的元数据的方式，把这条日志记录的变化反映到保存在内存的状态中。新创建的快照文件和源文件指向完全相同的 Chunk 地址。`}),`
`,n.jsx(t.p,{children:`确保数据在本地复制而不是通过网络复制`}),`
`,n.jsx(t.h3,{id:`master-节点`,children:`Master 节点`}),`
`,n.jsx(t.p,{children:`Master 节点管理所有的文件系统元数据`}),`
`,n.jsx(t.p,{children:`元数据包括:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`名字空间`}),`
`,n.jsx(t.li,{children:`访问控制信息`}),`
`,n.jsx(t.li,{children:`文件和 Chunk 的映射信息`}),`
`,n.jsx(t.li,{children:`当前 Chunk 的位置信息`}),`
`]}),`
`,n.jsx(t.p,{children:`Master 节点基本工作:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`执行所有的名称空间操作`}),`
`,n.jsx(t.li,{children:`管理着整个系统里所有 Chunk 的副本:
决定 Chunk 的存储位置, 创建新 Chunk 和它的副本,
协调各种各样的系统活动以保证 Chunk 被完全复制,
在所有的 Chunk 服务器之间的进行负载均衡, 回收不再使用的存储空间`}),`
`]}),`
`,n.jsx(t.h4,{id:`名称空间锁`,children:`名称空间锁`}),`
`,n.jsx(t.p,{children:`每一个操作都获取一个目录名的上的读取锁和文件名上的写入锁.
目录名的读取锁足以的防止目录被删除、改名以及被快照.
文件名的写入锁序列化文件创建操作, 确保不会多次创建同名的文件.`}),`
`,n.jsx(t.h4,{id:`chunk-副本平衡`,children:`Chunk 副本平衡`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`平衡硬盘使用率`}),`
`,n.jsx(t.li,{children:`限制同一台 Chunk 服务器上的正在进行的克隆操作的数量`}),`
`,n.jsx(t.li,{children:`在机架间分布副本`}),`
`]}),`
`,n.jsx(t.h4,{id:`垃圾回收`,children:`垃圾回收`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`回收过期(版本号不一致)和损坏的 Chunk.`}),`
`,n.jsx(t.li,{children:`GFS 空间回收采用惰性的策略: 只在文件和 Chunk 级的常规垃圾收集时进行真正的删除操作.`}),`
`,n.jsx(t.li,{children:`垃圾回收把存储空间的回收操作合并到 Master 节点规律性的后台活动中(例行扫描和与 Chunk 服务器握手).`}),`
`]}),`
`,n.jsx(t.h3,{id:`容错性`,children:`容错性`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`快速自启动`}),`
`,n.jsx(t.li,{children:`Chunk 副本`}),`
`,n.jsx(t.li,{children:`Master 服务器副本`}),`
`,n.jsx(t.li,{children:`Chunk Checksum 检验数据完整性`}),`
`]}),`
`,n.jsx(t.h2,{id:`map-reduce`,children:`Map Reduce`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`分割输入数据 (数据分布)`}),`
`,n.jsx(t.li,{children:`集群调度 (负载均衡)`}),`
`,n.jsx(t.li,{children:`错误处理 (容错)`}),`
`,n.jsx(t.li,{children:`集群通信`}),`
`]}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`用户程序首先调用的 MapReduce 库将输入文件分成 M 个数据片度，每个数据片段的大小一般从
16MB 到 64MB(可以通过可选的参数来控制每个数据片段的大小)。然后用户程序在机群中创建大量
的程序副本。`}),`
`,n.jsx(t.li,{children:`这些程序副本中的有一个特殊的程序–master。副本中其它的程序都是 worker 程序，由 master 分配
任务。有 M 个 Map 任务和 R 个 Reduce 任务将被分配，master 将一个 Map 任务或 Reduce 任务分配
给一个空闲的 worker。`}),`
`,n.jsx(t.li,{children:`被分配了 map 任务的 worker 程序读取相关的输入数据片段，从输入的数据片段中解析出 key/value
pair，然后把 key/value pair 传递给用户自定义的 Map 函数，由 Map 函数生成并输出的中间 key/value
pair，并缓存在内存中。`}),`
`,n.jsx(t.li,{children:`缓存中的 key/value pair 通过分区函数分成 R 个区域，之后周期性的写入到本地磁盘上。缓存的
key/value pair 在本地磁盘上的存储位置将被回传给 master，由 master 负责把这些存储位置再传送给
Reduce worker。`}),`
`,n.jsx(t.li,{children:`当 Reduce worker 程序接收到 master 程序发来的数据存储位置信息后，使用 RPC 从 Map worker 所在
主机的磁盘上读取这些缓存数据。当 Reduce worker 读取了所有的中间数据后，通过对 key 进行排序
后使得具有相同 key 值的数据聚合在一起。由于许多不同的 key 值会映射到相同的 Reduce 任务上，
因此必须进行排序。如果中间数据太大无法在内存中完成排序，那么就要在外部进行排序。`}),`
`,n.jsx(t.li,{children:`Reduce worker 程序遍历排序后的中间数据，对于每一个唯一的中间 key 值，Reduce worker 程序将这
个 key 值和它相关的中间 value 值的集合传递给用户自定义的 Reduce 函数。Reduce 函数的输出被追
加到所属分区的输出文件。`}),`
`,n.jsx(t.li,{children:`当所有的 Map 和 Reduce 任务都完成之后，master 唤醒用户程序。在这个时候，在用户程序里的对
MapReduce 调用才返回。`}),`
`]}),`
`,n.jsx(t.h2,{id:`google-big-table`,children:`Google Big Table`}),`
`,n.jsxs(t.p,{children:[`BigTable 是一个稀疏的、分布式的、持久化存储的多维度排序,
Map: `,n.jsx(t.code,{children:`(row: string, column: string, time: int64) -> string`}),`.`]}),`
`,n.jsx(t.h3,{id:`数据模型`,children:`数据模型`}),`
`,n.jsx(t.h4,{id:`行`,children:`行`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`对同一个行关键字的读或者写操作都是原子的`}),`
`,n.jsx(t.li,{children:`BigTable 通过行关键字的字典顺序来组织数据`}),`
`,n.jsx(t.li,{children:`表中的每个行都可以动态分区, 每个分区叫做一个 "Tablet"`}),`
`,n.jsx(t.li,{children:`Tablet 是数据分布和负载均衡调整的最小单位`}),`
`]}),`
`,n.jsx(t.h4,{id:`列族`,children:`列族`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`列关键字组成的集合叫做 "列族", 列族是访问控制的基本单位`}),`
`,n.jsx(t.li,{children:`存放在同一列族下的所有数据通常都属于同一个类型`}),`
`,n.jsx(t.li,{children:`访问控制、磁盘和内存的使用统计都是在列族层面进行的`}),`
`]}),`
`,n.jsx(t.h4,{id:`时间戳`,children:`时间戳`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`在 BigTable 中, 表的每一个数据项都可以包含同一份数据的不同版本`}),`
`,n.jsx(t.li,{children:`不同版本的数据通过时间戳来索引`}),`
`]}),`
`,n.jsx(t.h3,{id:`依赖`,children:`依赖`}),`
`,n.jsx(t.h4,{id:`sstable`,children:`SSTable`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`BigTable 内部存储数据的文件是 Google SSTable 格式的, SSTable 是一个持久化的、排序的、不可更改的 Map 结构`}),`
`,n.jsx(t.li,{children:`SSTable 使用块索引（通常存储在 SSTable 的最后）来定位数据块`}),`
`,n.jsx(t.li,{children:`在打开 SSTable 的时候，索引被加载到内存`}),`
`,n.jsx(t.li,{children:`每次查找都可以通过一次磁盘搜索完成: 首先使用二分查找法在内存中的索引里找到数据块的位置，然后再从硬盘读取相应的数据块`}),`
`]}),`
`,n.jsx(t.h4,{id:`chubby`,children:`Chubby`}),`
`,n.jsx(t.p,{children:`BigTable 使用 Chubby 完成以下的几个任务：`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`确保在任何给定的时间内最多只有一个活动的 Master 副本`}),`
`,n.jsx(t.li,{children:`存储 BigTable 数据的自引导指令的位置`}),`
`,n.jsx(t.li,{children:`查找 Tablet 服务器，以及在 Tablet 服务器失效时进行善后`}),`
`,n.jsx(t.li,{children:`存储 BigTable 的模式信息(每张表的列族信息)`}),`
`,n.jsx(t.li,{children:`存储访问控制列表`}),`
`]}),`
`,n.jsx(t.h3,{id:`组件`,children:`组件`}),`
`,n.jsx(t.p,{children:`BigTable 包括了三个主要的组件: 链接到客户程序中的库、一个 Master 服务器和多个 Tablet 服务器`}),`
`,n.jsx(t.h4,{id:`master-服务器`,children:`Master 服务器`}),`
`,n.jsx(t.p,{children:`Master 服务器主要负责以下工作：`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`为 Tablet 服务器分配 Tablets`}),`
`,n.jsx(t.li,{children:`检测新加入的或者过期失效的 Table 服务器`}),`
`,n.jsx(t.li,{children:`对 Tablet 服务器进行负载均衡`}),`
`,n.jsx(t.li,{children:`对保存在 GFS 上的文件进行垃圾收集`}),`
`,n.jsx(t.li,{children:`处理对模式的相关修改操作, 例如建立表和列族`}),`
`]}),`
`,n.jsx(t.h4,{id:`tablet-服务器`,children:`Tablet 服务器`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`每个 Tablet 服务器都管理一个 Tablet 的集合（通常每个服务器有大约数十个至上千个 Tablet）`}),`
`,n.jsx(t.li,{children:`每个 Tablet 服务器负责处理它所加载的 Tablet 的读写操作`}),`
`,n.jsx(t.li,{children:`在 Tablets 过大时，对其进行分割`}),`
`]}),`
`,n.jsx(t.h3,{id:`实现`,children:`实现`}),`
`,n.jsx(t.h4,{id:`定位`,children:`定位`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`使用三层 B+ 树结构存储 Tablets 的位置信息 (位于哪个 Tablet 服务器上)`}),`
`,n.jsx(t.li,{children:`MetaTablet 中 的 row key 是通过 table id 和 end row 来计算出的:
因为 row 是有序的, 所以在读取 row/column 型的数据时可以利用到有序性.`}),`
`]}),`
`,n.jsx(t.h4,{id:`服务`,children:`服务`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`当写入表时, 先写日志, 再写入内存中的 memTable, 当其大小达到阈值后, 写入 GFS 中 (以 SSTable 存储)`}),`
`,n.jsx(t.li,{children:`利用 Log-Structured Merge Tree 来表示 memTable 和 SSTable 之间的关系 (内存数据滚动合并至磁盘)`}),`
`,n.jsx(t.li,{children:`对于一致性的处理，将 SSTable 不可改变化，然后对 memTable 使用 copy-on-write 技术实现读写并行`}),`
`]}),`
`,n.jsx(t.h2,{id:`lxc`,children:`LXC`}),`
`,n.jsx(t.h3,{id:`linux-namespaces`,children:`Linux Namespaces`}),`
`,n.jsx(t.p,{children:`LXC 所实现的隔离性主要是来自内核的命名空间`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`PID Namespace: 隔离进程`}),`
`,n.jsx(t.li,{children:`Network Namespace: 隔离网络`}),`
`,n.jsx(t.li,{children:`IPC Namespace: 隔离消息`}),`
`,n.jsx(t.li,{children:`Mount Namespace: 隔离文件系统`}),`
`,n.jsx(t.li,{children:`UTS Namespace: 隔离 hostname`}),`
`,n.jsx(t.li,{children:`Users Namespace`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># PID Namespace</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unshare </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--fork --pid --mount-proc /bin/bash</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ps </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-aux</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Mount Namespace</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unshare </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--fork --mount /bin/bash</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mkdir </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/tmp/mnt</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mount </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-t tmpfs -o size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1m </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tmpfs /tmp/mnt</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">df </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-h </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mnt</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># User Namespace</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">PS1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;\\u@container#&#x27; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unshare </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--user -r /bin/bash</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># UTS Namespace (isolated hostname)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unshare </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--fork --uts /bin/bash</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">hostname </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-b container</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># IPC Namespace</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unshare </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--fork --ipc /bin/bash</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ipcmk </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Q</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ipcs </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-q</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Net Namespace</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unshare </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--fork --net /bin/bash</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">addr</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">netstat </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-ntlp</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.811 10.231c-.047 0-.058-.023-.035-.059l.246-.315c.023-.035.081-.058.128-.058h4.172c.046 0 .058.035.035.07l-.199.303c-.023.036-.082.07-.117.07zM.047 11.306c-.047 0-.059-.023-.035-.058l.245-.316c.023-.035.082-.058.129-.058h5.328c.047 0 .07.035.058.07l-.093.28c-.012.047-.058.07-.105.07zm2.828 1.075c-.047 0-.059-.035-.035-.07l.163-.292c.023-.035.07-.07.117-.07h2.337c.047 0 .07.035.07.082l-.023.28c0 .047-.047.082-.082.082zm12.129-2.36c-.736.187-1.239.327-1.963.514-.176.046-.187.058-.34-.117-.174-.199-.303-.327-.548-.444-.737-.362-1.45-.257-2.115.175-.795.514-1.204 1.274-1.192 2.22.011.935.654 1.706 1.577 1.835.795.105 1.46-.175 1.987-.77.105-.13.198-.27.315-.434H10.47c-.245 0-.304-.152-.222-.35.152-.362.432-.97.596-1.274a.315.315 0 01.292-.187h4.253c-.023.316-.023.631-.07.947a4.983 4.983 0 01-.958 2.29c-.841 1.11-1.94 1.8-3.33 1.986-1.145.152-2.209-.07-3.143-.77-.865-.655-1.356-1.52-1.484-2.595-.152-1.274.222-2.419.993-3.424.83-1.086 1.928-1.776 3.272-2.02 1.098-.2 2.15-.07 3.096.571.62.41 1.063.97 1.356 1.648.07.105.023.164-.117.2m3.868 6.461c-1.064-.024-2.034-.328-2.852-1.029a3.665 3.665 0 01-1.262-2.255c-.21-1.32.152-2.489.947-3.529.853-1.122 1.881-1.706 3.272-1.95 1.192-.21 2.314-.095 3.33.595.923.63 1.496 1.484 1.648 2.605.198 1.578-.257 2.863-1.344 3.962-.771.783-1.718 1.273-2.805 1.495-.315.06-.63.07-.934.106zm2.78-4.72c-.011-.153-.011-.27-.034-.387-.21-1.157-1.274-1.81-2.384-1.554-1.087.245-1.788.935-2.045 2.033-.21.912.234 1.835 1.075 2.21.643.28 1.285.244 1.905-.07.923-.48 1.425-1.228 1.484-2.233z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">package </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &quot;log&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &quot;os&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &quot;os/exec&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &quot;syscall&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">func </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    switch </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Args</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    case </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;run&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    case </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;child&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    default</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        log</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Fatal</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Invalid command&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">func </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    cmd </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">exec</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Command</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/proc/self/exe&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">append</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">([]</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">string</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;child&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Args</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    cmd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Stdin </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Stdin</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    cmd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Stdout </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Stdout</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    cmd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Stderr </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Stderr</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    cmd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">SysProcAttr </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= &amp;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">syscall</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">SysProcAttr </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        CloneFlags</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">syscall</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">CLONE_NEWUTS </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">syscall</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">CLONE_NEWPID</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">          | </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">syscall</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">CLONE_NEWNS </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">syscall</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">CLONE_NEWUSER</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        Credential</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">syscall</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Credential</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Uid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Gid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        UidMappings</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">syscall</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">SysProcIDMap</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            {</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ContainerID</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">HostID</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Getuid</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        GidMappings</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">syscall</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">SysProcIDMap</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            {</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ContainerID</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">HostID</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Getgid</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    must</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cmd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">())</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">func </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    log</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Printf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;running %v as PID %d</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Args</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Getpid</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">())</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // cg()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    cmd </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">exec</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Command</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Args</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Args</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    cmd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Stdin </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Stdin</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    cmd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Stdout </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Stdout</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    cmd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Stderr </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Stderr</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    must</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">syscall</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Sethostname</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">([]</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">byte</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;mocker&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)))</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    must</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">syscall</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Chroot</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/home/sabertaz/rootfs&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    must</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">syscall</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Chdir</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    must</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">syscall</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Mount</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;proc&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;proc&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;proc&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    must</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cmd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">())</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    must</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">syscall</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Unmount</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;proc&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">func </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">must</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">err </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">error</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">err </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">nil </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        log</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Fatal</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">err</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`chroot`,children:`Chroot`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.811 10.231c-.047 0-.058-.023-.035-.059l.246-.315c.023-.035.081-.058.128-.058h4.172c.046 0 .058.035.035.07l-.199.303c-.023.036-.082.07-.117.07zM.047 11.306c-.047 0-.059-.023-.035-.058l.245-.316c.023-.035.082-.058.129-.058h5.328c.047 0 .07.035.058.07l-.093.28c-.012.047-.058.07-.105.07zm2.828 1.075c-.047 0-.059-.035-.035-.07l.163-.292c.023-.035.07-.07.117-.07h2.337c.047 0 .07.035.07.082l-.023.28c0 .047-.047.082-.082.082zm12.129-2.36c-.736.187-1.239.327-1.963.514-.176.046-.187.058-.34-.117-.174-.199-.303-.327-.548-.444-.737-.362-1.45-.257-2.115.175-.795.514-1.204 1.274-1.192 2.22.011.935.654 1.706 1.577 1.835.795.105 1.46-.175 1.987-.77.105-.13.198-.27.315-.434H10.47c-.245 0-.304-.152-.222-.35.152-.362.432-.97.596-1.274a.315.315 0 01.292-.187h4.253c-.023.316-.023.631-.07.947a4.983 4.983 0 01-.958 2.29c-.841 1.11-1.94 1.8-3.33 1.986-1.145.152-2.209-.07-3.143-.77-.865-.655-1.356-1.52-1.484-2.595-.152-1.274.222-2.419.993-3.424.83-1.086 1.928-1.776 3.272-2.02 1.098-.2 2.15-.07 3.096.571.62.41 1.063.97 1.356 1.648.07.105.023.164-.117.2m3.868 6.461c-1.064-.024-2.034-.328-2.852-1.029a3.665 3.665 0 01-1.262-2.255c-.21-1.32.152-2.489.947-3.529.853-1.122 1.881-1.706 3.272-1.95 1.192-.21 2.314-.095 3.33.595.923.63 1.496 1.484 1.648 2.605.198 1.578-.257 2.863-1.344 3.962-.771.783-1.718 1.273-2.805 1.495-.315.06-.63.07-.934.106zm2.78-4.72c-.011-.153-.011-.27-.034-.387-.21-1.157-1.274-1.81-2.384-1.554-1.087.245-1.788.935-2.045 2.033-.21.912.234 1.835 1.075 2.21.643.28 1.285.244 1.905-.07.923-.48 1.425-1.228 1.484-2.233z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">must</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">syscall</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Chroot</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/home/sabertaz/rootfs&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">must</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">syscall</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Chdir</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">must</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">syscall</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Mount</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;proc&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;proc&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;proc&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`control-groups`,children:`Control Groups`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`cgroups`}),` resources limitation for
CPU, memory, disk I/O,
process numbers, network bandwidth, device:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Resource usage limit.`}),`
`,n.jsx(t.li,{children:`Priority.`}),`
`,n.jsx(t.li,{children:`Resource record.`}),`
`,n.jsx(t.li,{children:`Process Control.`}),`
`]}),`
`,n.jsx(t.p,{children:`List cgroup:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mount </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-t cgroup</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ls </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-l /sys/fs/cgroup/</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Create cgroup:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mkdir </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/sys/fs/cgroup/cpu/loop</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ls </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-l /sys/fs/cgroup/cpu/loop</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cat </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/sys/fs/cgroup/cpu/loop/cpu.cfs_period_us </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 100000us</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cat </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/sys/fs/cgroup/cpu/loop/cpu.cfs_quota_us  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># -1 (no limit)</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Resource control via cgroup:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># limit cpu usage to 50%</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">50000 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/sys/fs/cgroup/cpu/loop/cpu.cfs_quota_us</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># add pid to \`loop\` cgroup</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">21497 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/sys/fs/cgroup/cpu/loop/tasks</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.811 10.231c-.047 0-.058-.023-.035-.059l.246-.315c.023-.035.081-.058.128-.058h4.172c.046 0 .058.035.035.07l-.199.303c-.023.036-.082.07-.117.07zM.047 11.306c-.047 0-.059-.023-.035-.058l.245-.316c.023-.035.082-.058.129-.058h5.328c.047 0 .07.035.058.07l-.093.28c-.012.047-.058.07-.105.07zm2.828 1.075c-.047 0-.059-.035-.035-.07l.163-.292c.023-.035.07-.07.117-.07h2.337c.047 0 .07.035.07.082l-.023.28c0 .047-.047.082-.082.082zm12.129-2.36c-.736.187-1.239.327-1.963.514-.176.046-.187.058-.34-.117-.174-.199-.303-.327-.548-.444-.737-.362-1.45-.257-2.115.175-.795.514-1.204 1.274-1.192 2.22.011.935.654 1.706 1.577 1.835.795.105 1.46-.175 1.987-.77.105-.13.198-.27.315-.434H10.47c-.245 0-.304-.152-.222-.35.152-.362.432-.97.596-1.274a.315.315 0 01.292-.187h4.253c-.023.316-.023.631-.07.947a4.983 4.983 0 01-.958 2.29c-.841 1.11-1.94 1.8-3.33 1.986-1.145.152-2.209-.07-3.143-.77-.865-.655-1.356-1.52-1.484-2.595-.152-1.274.222-2.419.993-3.424.83-1.086 1.928-1.776 3.272-2.02 1.098-.2 2.15-.07 3.096.571.62.41 1.063.97 1.356 1.648.07.105.023.164-.117.2m3.868 6.461c-1.064-.024-2.034-.328-2.852-1.029a3.665 3.665 0 01-1.262-2.255c-.21-1.32.152-2.489.947-3.529.853-1.122 1.881-1.706 3.272-1.95 1.192-.21 2.314-.095 3.33.595.923.63 1.496 1.484 1.648 2.605.198 1.578-.257 2.863-1.344 3.962-.771.783-1.718 1.273-2.805 1.495-.315.06-.63.07-.934.106zm2.78-4.72c-.011-.153-.011-.27-.034-.387-.21-1.157-1.274-1.81-2.384-1.554-1.087.245-1.788.935-2.045 2.033-.21.912.234 1.835 1.075 2.21.643.28 1.285.244 1.905-.07.923-.48 1.425-1.228 1.484-2.233z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">func </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cg</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    cgroups </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/sys/fs/cgroup/&quot;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    pids </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filepath</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Join</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cgroups</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;pids&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Mkdir</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filepath</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Join</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pids</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sabertaz&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0755</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    must</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ioutil</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">WriteFile</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filepath</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Join</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pids</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sabertaz/pids.max&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      []</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">byte</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;20&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0700</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    must</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ioutil</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">WriteFile</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filepath</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Join</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pids</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sabertaz/notify_on_release&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      []</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">byte</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;1&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0700</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    must</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ioutil</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">WriteFile</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filepath</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Join</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pids</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sabertaz/cgroup.procs&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      []</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">byte</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">strconv</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Itoa</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Getpid</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0700</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`unikernel`,children:`Unikernel`}),`
`,n.jsx(t.p,{children:`小、简单、安全、高效`}),`
`,n.jsx(t.p,{children:`Fast, Small, Secure Workloads`}),`
`,n.jsx(t.p,{children:`Containers are Smaller and Faster, but Security is Still an Issue`}),`
`,n.jsx(t.p,{children:`SELinux: 在一个开启了 SELinux 的内核中, 可能存在 10 万条以上的安全策略, 有时无法正常启动服务 (缺少权限)`}),`
`,n.jsx(t.h3,{id:`unikernels`,children:`Unikernels`}),`
`,n.jsx(t.p,{children:`Unikernels do at compile time what standard programs do at runtime:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Most unikernels use a specialized compiling system
that compiles in the low-level functions the developer has selected`}),`
`,n.jsx(t.li,{children:`The code for these low-level functions is
compiled directly into the application executable through a library operating system`}),`
`,n.jsx(t.li,{children:`library operating system: a special collection of libraries
that provides needed operating system functions in a compilable format`}),`
`]}),`
`,n.jsx(t.h4,{id:`security`,children:`Security`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`There is no command shell to leverage`}),`
`,n.jsx(t.li,{children:`There are no utilities to co-opt`}),`
`,n.jsx(t.li,{children:`There are no unused device drivers or unused libraries to attack`}),`
`,n.jsx(t.li,{children:`There are no password files or authorization information present`}),`
`,n.jsx(t.li,{children:`There are no connections to machines and databases not needed by the application`}),`
`]}),`
`,n.jsx(t.h4,{id:`debug`,children:`Debug`}),`
`,n.jsx(t.p,{children:`Since there is no operating system environment on a unikernel production VM,
there are no tools, no debuggers,
no shell access with which someone can probe a failure on a deployed program.`}),`
`,n.jsx(t.p,{children:`Instead, all that can be done is to engineer the executable to log events and data
so that the failure might be reconstructed on a development system,
which still has access to all the debugging tools needed.`}),`
`,n.jsx(t.p,{children:`People in our industry have successfully debugged failures of complex software
for years without direct access to production systems,
and I see no reason why they will fail to do so now.`}),`
`,n.jsx(t.h4,{id:`limits`,children:`Limits`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Single Process (but Multiple Threads)`}),`
`,n.jsx(t.li,{children:`Single User`}),`
`,n.jsx(t.li,{children:`Limited Debugging`}),`
`,n.jsx(t.li,{children:`Impoverished Library Ecosystem`}),`
`]}),`
`,n.jsx(t.h3,{id:`ecosystem`,children:`Ecosystem`}),`
`,n.jsx(t.h4,{id:`clickos`,children:`ClickOS`}),`
`,n.jsx(t.p,{children:`network function virtualization (NFV) devices`}),`
`,n.jsx(t.h4,{id:`rumprun`,children:`RumpRun`}),`
`,n.jsx(t.p,{children:`compile most of the programs found on a Linux or Unix-like operating system as unikernels`}),`
`,n.jsx(t.h4,{id:`osv`,children:`OSv`}),`
`,n.jsx(t.p,{children:`It is unique among existing unikernels in that
it provides a general-purpose unikernel base that can accept just about any program
that can run in a single process
(multiple threads are allowed, but multiple processes are not).`}),`
`,n.jsx(t.p,{children:`As a result, OSv is a "fat" unikernel:
the results are measured in megabytes, rather than kilobytes.`}),`
`,n.jsx(t.h4,{id:`mini-os`,children:`Mini-OS`}),`
`,n.jsx(t.p,{children:`Mini-OS is a tiny OS kernel distributed with the Xen Project Hypervisor sources:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`used as operating system for stub domains that are used for Dom0 Disaggregation.`}),`
`,n.jsx(t.li,{children:`used as a basis for development of Unikernels,
having been instrumental in the formation of multiple examples
including ClickOS and Rump kernels.`}),`
`]}),`
`,n.jsx(t.h4,{id:`xen`,children:`Xen`}),`
`,n.jsx(t.p,{children:`Its paravirtualization capabilities allow unikernels to
have a very small and efficient footprint interfacing with devices.
This is one reason why the Xen Project has been at the forefront of unikernel development.`}),`
`,n.jsx(t.p,{children:`Xen team has been consciously reworking the hypervisor’s capabilities
so it can handle a future state where 2,000 or 3,000 simultaneous unikernel VMs
may need to coexist on a single hardware host server.
Currently, the hypervisor can handle about 1,000 unikernels simultaneously
before scaling becomes nonlinear.
The development work continues to improve unikernel support in each release.`}),`
`,n.jsx(t.h4,{id:`unik`,children:`Unik`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`UniK is an open source tool written in Go
for compiling applications into unikernels and deploying those unikernels.`}),`
`,n.jsx(t.li,{children:`UniK utilizes a simple Docker-like command-line interface,
making developing on unikernels as easy as developing on containers.`}),`
`]}),`
`,n.jsx(t.h3,{id:`libos`,children:`libOS`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`implement drivers for the virtual hardware devices provided by the hypervisor`}),`
`,n.jsx(t.li,{children:`create the protocol libraries to replace the services of a traditional OS`}),`
`]}),`
`,n.jsx(t.p,{children:`the kernel is event-driven via an I/O loop that polls Xen devices`}),`
`,n.jsx(t.h3,{id:`opam`,children:`OPAM`}),`
`,n.jsx(t.p,{children:`modern modular, functional and type-safe programming language`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">opam </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">opam </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">update -u</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">opam </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">switch</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">opam </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">remote</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">opam </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">depext</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`mirageos`,children:`MirageOS`}),`
`,n.jsx(t.p,{children:`Exokernel -> Library Operating System -> Unikernel:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Unikernels`}),`: specialized, sealed, single purpose libOS VMs
that run directly on the hypervisor`]}),`
`,n.jsx(t.li,{children:`A libOS is structured very differently from a conventional OS:
all services, from the scheduler to the device drivers to the network stack,
are implemented as libraries linked directly with the application.`}),`
`,n.jsx(t.li,{children:`Coupled with the choice of a modern statically type-safe language
for implementation, this affords configuration,
performance and security benefits to unikernels.`}),`
`,n.jsx(t.li,{children:`the current release contains clean-slate libraries for
TLS, TCP/IP, DNS, Xen network and storage device drivers, HTTP
and other common Internet protocols.`}),`
`]}),`
`,n.jsx(t.h4,{id:`installation`,children:`Installation`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">opam </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">init</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">opam </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">remote</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ocaml </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-version</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">opam </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">switch </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4.04.2</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">eval </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`opam config env\`</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">opam </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">list</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">opam </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install mirage</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mirage </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--help</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mirage </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">configure --xen</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">make </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">depend</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">make</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xl create -c console.xl</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">strip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console.xen</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">bzip2 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">9 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console.xen</span></span>`}})})}),`
`,n.jsx(t.h4,{id:`development`,children:`Development`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">opam </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">source repo.name --dev-repo --pin</span></span>`}})})}),`
`,n.jsx(t.h4,{id:`use-of-ocaml`,children:`Use of OCaml`}),`
`,n.jsx(t.p,{children:`OCaml is a pragmatic system that strikes a balance between imperative languages,
e.g., C, and pure functional languages, e.g., Haskell.
It features type inference, algebraic data types, and higher-order functions,
but also permits references and mutable data structures
while guaranteeing that all such side-effects are always type safe
and will never cause memory corruption.`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`(ICFP'10) a full-fledged systems programming language
with a flexible programming model that supports functional,
imperative and object-oriented programming`}),`
`,n.jsx(t.li,{children:`OCaml has a simple yet high performance runtime making it
an ideal platform for experimenting with
the unikernel abstraction that interfaces the runtime with Xen.`}),`
`,n.jsx(t.li,{children:`static typing eliminates type information at compile-time
while retaining all the benefits of type-safety
(remove dynamic typing overheads and introduce more safety at compile time).`}),`
`,n.jsx(t.li,{children:`(SOSP'03/11) the open-source Xen Cloud Platform and critical system components
are implemented in OCaml, making integration straightforward.`}),`
`]}),`
`,n.jsx(t.h5,{id:`concurrency`,children:`Concurrency`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`lightweight control-flow threads for managing I/O and timeouts`}),`
`,n.jsx(t.li,{children:`optimized inter-VM communication for parallel computation`}),`
`]}),`
`,n.jsx(t.p,{children:`Each Mirage instance runs as on a single CPU core.
Communication is optimized dynamically:
if the VMs are running on the same physical machine,
Mirage uses shared memory channels instead of the network stack.`}),`
`,n.jsx(t.h5,{id:`thread-flow`,children:`Thread Flow`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`The application’s main thread is launched immediately
after boot and the VM shuts down when it returns.`}),`
`,n.jsx(t.li,{children:`Mirage provides an evaluator that uses domain poll
to listen for events and wake up lightweight threads.
The VM is thus either executing OCaml code or blocked,
with no internal preemption or asynchronous interrupts.`}),`
`,n.jsx(t.li,{children:`The main thread repeatedly executes until it completes or throws an exception,
and the domain subsequently shuts down with the VM exit code
matching the thread return value.`}),`
`]}),`
`,n.jsx(t.h4,{id:`device-drivers`,children:`Device Drivers`}),`
`,n.jsx(t.p,{children:`Data arrives to both the network and storage stacks
as a stream of discrete packets.
Mirage bridges the gap between packets and streams
by using channel iterates that map functions over infinite streams of packets
to produce a typed stream.`}),`
`,n.jsx(t.h4,{id:`io-stack`,children:`I/O Stack`}),`
`,n.jsx(t.p,{children:`Mirage implements a Xen block front VFS which interacts directly
with a block device without an intervening filesystem.`}),`
`,n.jsx(t.h2,{id:`xen-soft-device`,children:`Xen Soft Device`}),`
`,n.jsx(t.p,{children:`Device-level interfaces in operating systems
present a very useful cut-point for researchers to experiment with new ideas.
By virtualizing these interfaces, developers can create soft devices,
which are used in the same way as normal hardware devices,
but provide extra functionality in software.`}),`
`,n.jsx(t.p,{children:`Rather than attempting to present
a fully virtualized hardware interface to each OS in a Xen environment,
guest OSes are modified to use a simple, narrow and idealized view of hardware.
Soft devices take advantage of these narrow interface to
capture and transform block requests, network packets, and USB messages.`}),`
`,n.jsx(t.h3,{id:`device-access-in-xen`,children:`Device Access in Xen`}),`
`,n.jsx(t.p,{children:`Physical driver runs in an isolated VM,
connected over a shared memory device channel
to a guest VM accessing the device.
Operating systems wishing to access the device
will use a front-end driver,
and interact with the back-end driver over a device channel,
which is a shared-memory communications primitive (原语).`})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};