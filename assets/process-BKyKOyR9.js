import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Process`,tags:[`CS`,`System`,`OS`,`Process`,`Schedule`]};function i(e){return t()?`资源分配单位:

- 独立性: 无副作用(确定性), 可重现
- 并发性(宏观并行, 微观串行): 提升效率, 共享资源, 高度模块化
- 一个独立的逻辑控制流(并行执行)
- 一个私有的地址空间(缓存与虚拟存储器)

## 特权级 [#特权级]

- 处理机的态/处理机的特权级: 根据对资源和机器指令的使用权限, 将处理执行时的工作状态区分为不同的状态
- 管理(supervisor mode)/系统态: 使用全部机器指令(包括特权指令), 可使用所有资源, 允许访问整个内存区, 运行系统程序
- 用户态: 禁止使用特权指令(I/O 设备指令, 直接修改特殊寄存器指令, 改变机器状态指令),
  不可**直接**取用资源与改变机器状态, 只可访问自己的存储区域, 运行用户程序
- 用户态切换至管态: 错误/异常状态(除 0/缺页), 外部中断(I/O), 系统调用, 这一过程是由**硬件完成**的

## 生命周期 [#生命周期]

创建, 就绪(ready), 运行(running), 等待(wait/sleeping),
挂起(suspend: 进程由内存换出至外存), 结束(抢占, 唤醒):
进程优先级与剩余内存单元在一定程度上会影响进程状态

- 进程首先在 cpu 初始化或者 sys_fork 的时候被创建,当为该进程分配了一个进程控制块之后,该进程进入 uninit 态
- 当进程完全完成初始化之后,该进程转为 runnable 态
- 当到达调度点时,由调度器 sched_class 根据运行队列 rq 的内容来判断一个进程是否应该被运行,
  即把处于 runnable 态的进程转换成 running 状态,从而占用 CPU 执行
- running 态的进程通过 wait 等系统调用被阻塞,进入 sleeping 态
- sleeping 态的进程被 wake up 变成 runnable 态的进程
- running 态的进程主动 exit 变成 zombie 态, 然后由其父进程完成对其资源的最后释放,子进程的进程控制块成为 unused
- 所有从 runnable 态变成其他状态的进程都要出运行队列(dequeue), 反之，被放入某个运行队列中(enqueue)

## 上下文 [#上下文]

- 代码/数据,堆/栈,通用寄存器,程序计数器,环境变量,文件描述符集合
- 上下文切换:用户模式与内核模式的切换
- 高速缓存污染(pollution): 每次切换后,总是会发生 cold cache miss

## 控制 [#控制]

Process control block:

通过组织管理 \`PCB\` (链表/索引表) 来组织管理进程; 在进程创建/终止的同时, 生成/回收改进程的 PCB:

- 进程信息: 名字/\`pid\`/\`uid\`
- 链表信息: 父进程指针/所属队列指针(就绪队列/\`I/O\` 等待队列/挂起队列)
- CPU 调度/运行时信息: \`eflags\`/\`cr3\`/状态
- 内存资源信息: 堆指针/栈指针/虚拟内存页面指针
- 上下文信息(用于进程/上下文切换时保存/恢复上下文): trap frame/context (register files)

\`\`\`cpp
#include <sys/types.h>
#include <unistd.h>
#include <sys/wait.h>
#include <errno.h>
\`\`\`

### 创建和终止进程 [#创建和终止进程]

- 父进程与子进程获得 2 份独立的私有空间与 2 份独立的上下文, 不同的 \`PID\` (process id)
- 由于指针(如打开的文件描述符),有可能互相影响,但大体上互不影响

\`\`\`cpp
/*
 * output: parent: x=0
 * output: child: x=2
 * 独立上下文代表拥有独立的通用寄存器与栈,代表拥有拷贝的自动变量(局部变量),互不影响地进行修改
 */
int main(void) {
    pid_t pid;
    int x = 1;

    pid = fork();

    if (pid == 0) { // child
        printf("child: x=%d\\n", ++x);
        exit(0);
    }

    // parent
    printf("parent: x=%d\\n", --x);
    exit(0);
}
\`\`\`

### 回收子进程 [#回收子进程]

\`\`\`cpp
#define N 2

int main(void) {
    int status, i;
    pid_t pid[N], ret_pid;

    for (i = 0; i < N; i++) {
        if ((pid[i] = fork()) == 0) { // child
            exit(100+i);
        }
    }

    // parent reaps(回收) N children in order
    i = 0;
    while((ret_pid = waitpid(pid[i++], &status, 0)) > 0) {
        if (WIFEXITED(status)) {
            printf("child: %d terminated normally with exit status=%d\\n",
              ret_pid, WEXITSTATUS(status));
        } else {
            printf("child %d terminated abnormally\\n", ret_pid);
        }
    }

    // only if there are no more children, it can exit normally
    if (errno != ECHILD) {
        unix_error("waitpid error"); // exit with error log
    }

    exit(0); // exit normally
}
\`\`\`

## 通信 [#通信]

- 直接通信: send(proc, msg), receive(proc, msg) \`shmctl() shm*\`
- 间接通信: send(msg_que, msg), receive(msg_que, msg) \`msgctl() msg*\`

## 线程 [#线程]

CPU 调度单位:

- 进程缺陷: 共享数据不便, 系统开销大
- 线程共享段表/共享库/数据/代码/环境变量/文件描述符集合/地址空间, 但拥有独立的堆/栈/通用寄存器
- 线程控制块(Thread Control Block)
- 用户线程与内核线程: 多为 1 对 1

### IDLE [#idle]

0 号内核线程:

- 工作就是不停地查询，直至有其他内核线程处于就绪状态, 令调度器执行那个内核线程
- IDLE 内核线程是在操作系统没有其他内核线程可执行的情况下才会被调用
- 在所有进程中，只有 IDLE (内核创建的第一个内核线程) 没有父进程

### 内核线程与用户进程 [#内核线程与用户进程]

- 内核线程只运行在内核态
- 用户进程会交替运行在用户态和内核态(系统调用/外设中断/异常中断)
- 所有内核线程直接使用共同的内核内存空间, 拥有相同的内核虚拟地址空间(包括物理地址空间)
- 每个用户进程拥有单独的用户内存空间(虚拟内存单元)

## 调度 [#调度]

Schedule:

- 从就绪队列中挑选下一个占用 CPU 的进程(挑选进程的内核函数)
- 从多个可用 CPU 中挑选使用 CPU 资源

### 时机 [#时机]

基本调度时机:

- 进程停止运行, 进入等待/挂起/终止状态
- 进程的中断请求完成时, 由等待状态进入就绪状态, 准备抢占 CPU 资源(准备从内核态返回用户态)

六大调度时机:

- proc.c::do_exit 用户线程执行结束,主动放弃 CPU 控制权
- proc.c::do_wait 用户线程等待子进程结束,主动放弃 CPU 控制权
- proc.c::init_main
  - initproc 内核线程等待所有用户进程结束,如果没有结束,就主动放弃 CPU 控制权
  - initproc 内核线程在所有用户进程结束后,让 kswapd 内核线程执行 10 次，用于回收空闲内存资源
- proc.c::cpu_idle idleproc 内核线程的工作就是等待有处于就绪态的进程或线程,如果有就调用 schedule 函数
- sync.h::lock 在获取锁的过程中,如果无法得到锁,则主动放弃 CPU 控制权
- trap.c::trap 如果在当前进程在用户态被打断,且当前进程控制块的成员变量 need_resched 设置为 1,则当前线程会放弃 CPU 控制权

### 策略 [#策略]

- CPU 有效使用率
- 吞吐量 (高带宽): 单位时间内完成进程数量
- 等待时间 (低延迟): 进程在就绪队列等待总时间
- 周转时间 (低延迟): 进程从初始化到结束总时间
- 响应时间 (低延迟): 从提交请求到产生响应总时间

### 先来先服务 [#先来先服务]

First Come First Served (FCFS):

- 依次执行就绪队列中的各进程(先进入就绪队列先执行)
- CPU 利用率较低

### 短进程优先 [#短进程优先]

Shortest process next (shortest remaining time):

- 优先执行周转耗时/剩余耗时最短的进程
- 若短进程过多, 则导致长进程一直无法执行

### 最高响应比优先 [#最高响应比优先]

Highest Response Ratio Next:

- R = (waitTime + serviceTime) / serviceTime: 已等待时间越长, 优先级上升
- 修正短进程优先算法的缺点

### 时间片轮转 [#时间片轮转]

Round Robin:

- 在 FCFS 基础上, 设定一个基本时间单元, 每经过一个时间单元, 轮转至下一个先到进程(并进行循环轮转)
- 额外的上下文切换
- 时间片合适大小: 10 ms

### 多级队列 [#多级队列]

MQ:

- 将就绪队列分成多个独立子队列, 每个队列可采取不同调度算法
- 前台交互队列使用时间片轮转算法, 后台 IO 队列使用先来先服务算法
- 队列间使用时间片轮转算法

### 多级反馈队列 [#多级反馈队列]

MLFQ:

- 优先级高的子队列时间片小, 优先级低的子队列时间片大
- CPU 密集型进程(耗时高)优先级下降很快
- IO 密集型进程(耗时低)停留在高优先级

## APIs [#apis]

### Execution Context [#execution-context]

执行现场/执行上下文:

- 设置好执行现场后, 一旦调度器选择了 initproc 执行, 就需要根据 initproc->context 中保存的执行现场来恢复 initproc 的执行
- 通过 proc_run 和进一步的 switch_to 函数完成两个执行现场的切换，具体流程如下:
  - 让 current 指向 next 内核线程 initproc
  - 设置任务状态段 ts 中特权态 0 下的栈顶指针 esp0 为 next 内核线程 initproc 的内核栈的栈顶,
    即 next->kstack + KSTACKSIZE
  - 设置 CR3 寄存器的值为 next 内核线程 initproc 的页目录表起始地址 next->cr3
  - 由 switch_to 函数完成具体的两个线程的执行现场切换, 即切换各个寄存器

### Fork [#fork]

- 分配并初始化进程控制块(alloc_proc 函数)
- 分配并初始化内核栈(setup_stack 函数)
- 根据 clone_flag 标志复制或共享进程内存管理结构(copy_mm 函数)
- 设置进程在内核(或用户态)正常运行和调度所需的中断帧和执行上下文(copy_thread 函数)
- 把设置好的进程控制块放入 hash_list 和 proc_list 两个全局进程链表中
- 把进程状态设置为"就绪"态
- 设置返回码为子进程的 id 号

fork() 的主要行为:

- 申请 pid 与进程结构
- 设置 ppid 为父进程的 pid
- 复制用户相关的字段, 如 p_pgrp/p_gid/p_ruid/p_euid/p_rgid/p_egid
- 复制调度相关的字段, 如 p_cpu/p_nice/p_pri
- 复制父进程的文件描述符 (p_ofile), 并增加引用计数
- 复制父进程的信号处理例程 (p_sigact)
- 通过 vm_clone(), 复制父进程的地址空间(p_vm)
- 复制父进程的寄存器状态 (p_context)
- 复制父进程的中断上下文, 并设置 tf->eax 为 0, 使 fork()在子进程中返回 0。

### Execution [#execution]

exec() 的主要行为:

- 读取文件的第一个块, 检查 Magic Number 是否正确
- 保存参数(argv)到临时分配的几个物理页, 其中的每个字符串单独一页
- 清空旧的进程地址空间(vm_clear()), 并结合可执行文件的 header, 初始化新的进程地址空间(vm_renew())
- 将 argv 与 argc 压入新地址空间中的栈
- 释放临时存放参数的几个物理页
- 关闭带有 FD_CLOEXEC 标识的文件描述符
- 清理信号处理例程
- 通过\`_retu()\`返回用户态
`:null}var a=e=>[{content:`资源分配单位:`},{content:`独立性: 无副作用(确定性), 可重现`},{content:`并发性(宏观并行, 微观串行): 提升效率, 共享资源, 高度模块化`},{content:`一个独立的逻辑控制流(并行执行)`},{content:`一个私有的地址空间(缓存与虚拟存储器)`},{content:`特权级`,id:`特权级`},{content:`处理机的态/处理机的特权级: 根据对资源和机器指令的使用权限, 将处理执行时的工作状态区分为不同的状态`},{content:`管理(supervisor mode)/系统态: 使用全部机器指令(包括特权指令), 可使用所有资源, 允许访问整个内存区, 运行系统程序`},{content:`用户态: 禁止使用特权指令(I/O 设备指令, 直接修改特殊寄存器指令, 改变机器状态指令),
不可**直接**取用资源与改变机器状态, 只可访问自己的存储区域, 运行用户程序`},{content:`用户态切换至管态: 错误/异常状态(除 0/缺页), 外部中断(I/O), 系统调用, 这一过程是由**硬件完成**的`},{content:`生命周期`,id:`生命周期`},{content:`创建, 就绪(ready), 运行(running), 等待(wait/sleeping),
挂起(suspend: 进程由内存换出至外存), 结束(抢占, 唤醒):
进程优先级与剩余内存单元在一定程度上会影响进程状态`},{content:`进程首先在 cpu 初始化或者 sys_fork 的时候被创建,当为该进程分配了一个进程控制块之后,该进程进入 uninit 态`},{content:`当进程完全完成初始化之后,该进程转为 runnable 态`},{content:`当到达调度点时,由调度器 sched_class 根据运行队列 rq 的内容来判断一个进程是否应该被运行,
即把处于 runnable 态的进程转换成 running 状态,从而占用 CPU 执行`},{content:`running 态的进程通过 wait 等系统调用被阻塞,进入 sleeping 态`},{content:`sleeping 态的进程被 wake up 变成 runnable 态的进程`},{content:`running 态的进程主动 exit 变成 zombie 态, 然后由其父进程完成对其资源的最后释放,子进程的进程控制块成为 unused`},{content:`所有从 runnable 态变成其他状态的进程都要出运行队列(dequeue), 反之，被放入某个运行队列中(enqueue)`},{content:`上下文`,id:`上下文`},{content:`代码/数据,堆/栈,通用寄存器,程序计数器,环境变量,文件描述符集合`},{content:`上下文切换:用户模式与内核模式的切换`},{content:`高速缓存污染(pollution): 每次切换后,总是会发生 cold cache miss`},{content:`控制`,id:`控制`},{content:`Process control block:`},{content:"通过组织管理 `PCB` (链表/索引表) 来组织管理进程; 在进程创建/终止的同时, 生成/回收改进程的 PCB:"},{content:"进程信息: 名字/`pid`/`uid`"},{content:"链表信息: 父进程指针/所属队列指针(就绪队列/`I/O` 等待队列/挂起队列)"},{content:"CPU 调度/运行时信息: `eflags`/`cr3`/状态"},{content:`内存资源信息: 堆指针/栈指针/虚拟内存页面指针`},{content:`上下文信息(用于进程/上下文切换时保存/恢复上下文): trap frame/context (register files)`},{content:`创建和终止进程`,id:`创建和终止进程`},{content:"父进程与子进程获得 2 份独立的私有空间与 2 份独立的上下文, 不同的 `PID` (process id)"},{content:`由于指针(如打开的文件描述符),有可能互相影响,但大体上互不影响`},{content:`回收子进程`,id:`回收子进程`},{content:`通信`,id:`通信`},{content:"直接通信: send(proc, msg), receive(proc, msg) `shmctl() shm*`"},{content:"间接通信: send(msg_que, msg), receive(msg_que, msg) `msgctl() msg*`"},{content:`线程`,id:`线程`},{content:`CPU 调度单位:`},{content:`进程缺陷: 共享数据不便, 系统开销大`},{content:`线程共享段表/共享库/数据/代码/环境变量/文件描述符集合/地址空间, 但拥有独立的堆/栈/通用寄存器`},{content:`线程控制块(Thread Control Block)`},{content:`用户线程与内核线程: 多为 1 对 1`},{content:`IDLE`,id:`idle`},{content:`0 号内核线程:`},{content:`工作就是不停地查询，直至有其他内核线程处于就绪状态, 令调度器执行那个内核线程`},{content:`IDLE 内核线程是在操作系统没有其他内核线程可执行的情况下才会被调用`},{content:`在所有进程中，只有 IDLE (内核创建的第一个内核线程) 没有父进程`},{content:`内核线程与用户进程`,id:`内核线程与用户进程`},{content:`内核线程只运行在内核态`},{content:`用户进程会交替运行在用户态和内核态(系统调用/外设中断/异常中断)`},{content:`所有内核线程直接使用共同的内核内存空间, 拥有相同的内核虚拟地址空间(包括物理地址空间)`},{content:`每个用户进程拥有单独的用户内存空间(虚拟内存单元)`},{content:`调度`,id:`调度`},{content:`Schedule:`},{content:`从就绪队列中挑选下一个占用 CPU 的进程(挑选进程的内核函数)`},{content:`从多个可用 CPU 中挑选使用 CPU 资源`},{content:`时机`,id:`时机`},{content:`基本调度时机:`},{content:`进程停止运行, 进入等待/挂起/终止状态`},{content:`进程的中断请求完成时, 由等待状态进入就绪状态, 准备抢占 CPU 资源(准备从内核态返回用户态)`},{content:`六大调度时机:`},{content:`proc.c::do_exit 用户线程执行结束,主动放弃 CPU 控制权`},{content:`proc.c::do_wait 用户线程等待子进程结束,主动放弃 CPU 控制权`},{content:`proc.c::init_main`},{content:`initproc 内核线程等待所有用户进程结束,如果没有结束,就主动放弃 CPU 控制权`},{content:`initproc 内核线程在所有用户进程结束后,让 kswapd 内核线程执行 10 次，用于回收空闲内存资源`},{content:`proc.c::cpu_idle idleproc 内核线程的工作就是等待有处于就绪态的进程或线程,如果有就调用 schedule 函数`},{content:`sync.h::lock 在获取锁的过程中,如果无法得到锁,则主动放弃 CPU 控制权`},{content:`trap.c::trap 如果在当前进程在用户态被打断,且当前进程控制块的成员变量 need_resched 设置为 1,则当前线程会放弃 CPU 控制权`},{content:`策略`,id:`策略`},{content:`CPU 有效使用率`},{content:`吞吐量 (高带宽): 单位时间内完成进程数量`},{content:`等待时间 (低延迟): 进程在就绪队列等待总时间`},{content:`周转时间 (低延迟): 进程从初始化到结束总时间`},{content:`响应时间 (低延迟): 从提交请求到产生响应总时间`},{content:`先来先服务`,id:`先来先服务`},{content:`First Come First Served (FCFS):`},{content:`依次执行就绪队列中的各进程(先进入就绪队列先执行)`},{content:`CPU 利用率较低`},{content:`短进程优先`,id:`短进程优先`},{content:`Shortest process next (shortest remaining time):`},{content:`优先执行周转耗时/剩余耗时最短的进程`},{content:`若短进程过多, 则导致长进程一直无法执行`},{content:`最高响应比优先`,id:`最高响应比优先`},{content:`Highest Response Ratio Next:`},{content:`R = (waitTime + serviceTime) / serviceTime: 已等待时间越长, 优先级上升`},{content:`修正短进程优先算法的缺点`},{content:`时间片轮转`,id:`时间片轮转`},{content:`Round Robin:`},{content:`在 FCFS 基础上, 设定一个基本时间单元, 每经过一个时间单元, 轮转至下一个先到进程(并进行循环轮转)`},{content:`额外的上下文切换`},{content:`时间片合适大小: 10 ms`},{content:`多级队列`,id:`多级队列`},{content:`MQ:`},{content:`将就绪队列分成多个独立子队列, 每个队列可采取不同调度算法`},{content:`前台交互队列使用时间片轮转算法, 后台 IO 队列使用先来先服务算法`},{content:`队列间使用时间片轮转算法`},{content:`多级反馈队列`,id:`多级反馈队列`},{content:`MLFQ:`},{content:`优先级高的子队列时间片小, 优先级低的子队列时间片大`},{content:`CPU 密集型进程(耗时高)优先级下降很快`},{content:`IO 密集型进程(耗时低)停留在高优先级`},{content:`APIs`,id:`apis`},{content:`Execution Context`,id:`execution-context`},{content:`执行现场/执行上下文:`},{content:`设置好执行现场后, 一旦调度器选择了 initproc 执行, 就需要根据 initproc->context 中保存的执行现场来恢复 initproc 的执行`},{content:`通过 proc_run 和进一步的 switch_to 函数完成两个执行现场的切换，具体流程如下:`},{content:`让 current 指向 next 内核线程 initproc`},{content:`设置任务状态段 ts 中特权态 0 下的栈顶指针 esp0 为 next 内核线程 initproc 的内核栈的栈顶,
即 next->kstack + KSTACKSIZE`},{content:`设置 CR3 寄存器的值为 next 内核线程 initproc 的页目录表起始地址 next->cr3`},{content:`由 switch_to 函数完成具体的两个线程的执行现场切换, 即切换各个寄存器`},{content:`Fork`,id:`fork`},{content:`分配并初始化进程控制块(alloc_proc 函数)`},{content:`分配并初始化内核栈(setup_stack 函数)`},{content:`根据 clone_flag 标志复制或共享进程内存管理结构(copy_mm 函数)`},{content:`设置进程在内核(或用户态)正常运行和调度所需的中断帧和执行上下文(copy_thread 函数)`},{content:`把设置好的进程控制块放入 hash_list 和 proc_list 两个全局进程链表中`},{content:`把进程状态设置为"就绪"态`},{content:`设置返回码为子进程的 id 号`},{content:`fork() 的主要行为:`},{content:`申请 pid 与进程结构`},{content:`设置 ppid 为父进程的 pid`},{content:`复制用户相关的字段, 如 p_pgrp/p_gid/p_ruid/p_euid/p_rgid/p_egid`},{content:`复制调度相关的字段, 如 p_cpu/p_nice/p_pri`},{content:`复制父进程的文件描述符 (p_ofile), 并增加引用计数`},{content:`复制父进程的信号处理例程 (p_sigact)`},{content:`通过 vm_clone(), 复制父进程的地址空间(p_vm)`},{content:`复制父进程的寄存器状态 (p_context)`},{content:`复制父进程的中断上下文, 并设置 tf->eax 为 0, 使 fork()在子进程中返回 0。`},{content:`Execution`,id:`execution`},{content:`exec() 的主要行为:`},{content:`读取文件的第一个块, 检查 Magic Number 是否正确`},{content:`保存参数(argv)到临时分配的几个物理页, 其中的每个字符串单独一页`},{content:`清空旧的进程地址空间(vm_clear()), 并结合可执行文件的 header, 初始化新的进程地址空间(vm_renew())`},{content:`将 argv 与 argc 压入新地址空间中的栈`},{content:`释放临时存放参数的几个物理页`},{content:`关闭带有 FD_CLOEXEC 标识的文件描述符`},{content:`清理信号处理例程`},{content:"通过`_retu()`返回用户态"}],o=e=>[{depth:2,url:`#特权级`,title:n.jsx(n.Fragment,{children:`特权级`})},{depth:2,url:`#生命周期`,title:n.jsx(n.Fragment,{children:`生命周期`})},{depth:2,url:`#上下文`,title:n.jsx(n.Fragment,{children:`上下文`})},{depth:2,url:`#控制`,title:n.jsx(n.Fragment,{children:`控制`})},{depth:3,url:`#创建和终止进程`,title:n.jsx(n.Fragment,{children:`创建和终止进程`})},{depth:3,url:`#回收子进程`,title:n.jsx(n.Fragment,{children:`回收子进程`})},{depth:2,url:`#通信`,title:n.jsx(n.Fragment,{children:`通信`})},{depth:2,url:`#线程`,title:n.jsx(n.Fragment,{children:`线程`})},{depth:3,url:`#idle`,title:n.jsx(n.Fragment,{children:`IDLE`})},{depth:3,url:`#内核线程与用户进程`,title:n.jsx(n.Fragment,{children:`内核线程与用户进程`})},{depth:2,url:`#调度`,title:n.jsx(n.Fragment,{children:`调度`})},{depth:3,url:`#时机`,title:n.jsx(n.Fragment,{children:`时机`})},{depth:3,url:`#策略`,title:n.jsx(n.Fragment,{children:`策略`})},{depth:3,url:`#先来先服务`,title:n.jsx(n.Fragment,{children:`先来先服务`})},{depth:3,url:`#短进程优先`,title:n.jsx(n.Fragment,{children:`短进程优先`})},{depth:3,url:`#最高响应比优先`,title:n.jsx(n.Fragment,{children:`最高响应比优先`})},{depth:3,url:`#时间片轮转`,title:n.jsx(n.Fragment,{children:`时间片轮转`})},{depth:3,url:`#多级队列`,title:n.jsx(n.Fragment,{children:`多级队列`})},{depth:3,url:`#多级反馈队列`,title:n.jsx(n.Fragment,{children:`多级反馈队列`})},{depth:2,url:`#apis`,title:n.jsx(n.Fragment,{children:`APIs`})},{depth:3,url:`#execution-context`,title:n.jsx(n.Fragment,{children:`Execution Context`})},{depth:3,url:`#fork`,title:n.jsx(n.Fragment,{children:`Fork`})},{depth:3,url:`#execution`,title:n.jsx(n.Fragment,{children:`Execution`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`资源分配单位:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`独立性: 无副作用(确定性), 可重现`}),`
`,n.jsx(t.li,{children:`并发性(宏观并行, 微观串行): 提升效率, 共享资源, 高度模块化`}),`
`,n.jsx(t.li,{children:`一个独立的逻辑控制流(并行执行)`}),`
`,n.jsx(t.li,{children:`一个私有的地址空间(缓存与虚拟存储器)`}),`
`]}),`
`,n.jsx(t.h2,{id:`特权级`,children:`特权级`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`处理机的态/处理机的特权级: 根据对资源和机器指令的使用权限, 将处理执行时的工作状态区分为不同的状态`}),`
`,n.jsx(t.li,{children:`管理(supervisor mode)/系统态: 使用全部机器指令(包括特权指令), 可使用所有资源, 允许访问整个内存区, 运行系统程序`}),`
`,n.jsxs(t.li,{children:[`用户态: 禁止使用特权指令(I/O 设备指令, 直接修改特殊寄存器指令, 改变机器状态指令),
不可`,n.jsx(t.strong,{children:`直接`}),`取用资源与改变机器状态, 只可访问自己的存储区域, 运行用户程序`]}),`
`,n.jsxs(t.li,{children:[`用户态切换至管态: 错误/异常状态(除 0/缺页), 外部中断(I/O), 系统调用, 这一过程是由`,n.jsx(t.strong,{children:`硬件完成`}),`的`]}),`
`]}),`
`,n.jsx(t.h2,{id:`生命周期`,children:`生命周期`}),`
`,n.jsx(t.p,{children:`创建, 就绪(ready), 运行(running), 等待(wait/sleeping),
挂起(suspend: 进程由内存换出至外存), 结束(抢占, 唤醒):
进程优先级与剩余内存单元在一定程度上会影响进程状态`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`进程首先在 cpu 初始化或者 sys_fork 的时候被创建,当为该进程分配了一个进程控制块之后,该进程进入 uninit 态`}),`
`,n.jsx(t.li,{children:`当进程完全完成初始化之后,该进程转为 runnable 态`}),`
`,n.jsx(t.li,{children:`当到达调度点时,由调度器 sched_class 根据运行队列 rq 的内容来判断一个进程是否应该被运行,
即把处于 runnable 态的进程转换成 running 状态,从而占用 CPU 执行`}),`
`,n.jsx(t.li,{children:`running 态的进程通过 wait 等系统调用被阻塞,进入 sleeping 态`}),`
`,n.jsx(t.li,{children:`sleeping 态的进程被 wake up 变成 runnable 态的进程`}),`
`,n.jsx(t.li,{children:`running 态的进程主动 exit 变成 zombie 态, 然后由其父进程完成对其资源的最后释放,子进程的进程控制块成为 unused`}),`
`,n.jsx(t.li,{children:`所有从 runnable 态变成其他状态的进程都要出运行队列(dequeue), 反之，被放入某个运行队列中(enqueue)`}),`
`]}),`
`,n.jsx(t.h2,{id:`上下文`,children:`上下文`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`代码/数据,堆/栈,通用寄存器,程序计数器,环境变量,文件描述符集合`}),`
`,n.jsxs(t.li,{children:[`上下文切换`,`:用户模式与内核模式的切换`]}),`
`,n.jsx(t.li,{children:`高速缓存污染(pollution): 每次切换后,总是会发生 cold cache miss`}),`
`]}),`
`,n.jsx(t.h2,{id:`控制`,children:`控制`}),`
`,n.jsx(t.p,{children:`Process control block:`}),`
`,n.jsxs(t.p,{children:[`通过组织管理 `,n.jsx(t.code,{children:`PCB`}),` (链表/索引表) 来组织管理进程; 在进程创建/终止的同时, 生成/回收改进程的 PCB:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`进程信息: 名字/`,n.jsx(t.code,{children:`pid`}),`/`,n.jsx(t.code,{children:`uid`})]}),`
`,n.jsxs(t.li,{children:[`链表信息: 父进程指针/所属队列指针(就绪队列/`,n.jsx(t.code,{children:`I/O`}),` 等待队列/挂起队列)`]}),`
`,n.jsxs(t.li,{children:[`CPU 调度/运行时信息: `,n.jsx(t.code,{children:`eflags`}),`/`,n.jsx(t.code,{children:`cr3`}),`/状态`]}),`
`,n.jsx(t.li,{children:`内存资源信息: 堆指针/栈指针/虚拟内存页面指针`}),`
`,n.jsx(t.li,{children:`上下文信息(用于进程/上下文切换时保存/恢复上下文): trap frame/context (register files)`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#include </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&lt;sys/types.h&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#include </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&lt;unistd.h&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#include </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&lt;sys/wait.h&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#include </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&lt;errno.h&gt;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`创建和终止进程`,children:`创建和终止进程`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`父进程与子进程获得 2 份独立的私有空间与 2 份独立的上下文, 不同的 `,n.jsx(t.code,{children:`PID`}),` (process id)`]}),`
`,n.jsx(t.li,{children:`由于指针(如打开的文件描述符),有可能互相影响,但大体上互不影响`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * output: parent: x=0</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * output: child: x=2</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * 独立上下文代表拥有独立的通用寄存器与栈,代表拥有拷贝的自动变量(局部变量),互不影响地进行修改</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    pid_t pid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    pid </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fork</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pid </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) { </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// child</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        printf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;child: x=%d</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        exit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // parent</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    printf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;parent: x=%d</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">--</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    exit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`回收子进程`,children:`回收子进程`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define N 2</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">status</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    pid_t pid</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">N</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ret_pid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">N</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pid</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fork</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) { </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// child</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            exit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // parent reaps(回收) N children in order</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    while</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ret_pid </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">waitpid</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pid</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">status</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">WIFEXITED</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">status</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            printf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;child: %d terminated normally with exit status=%d</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">              ret_pid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">WEXITSTATUS</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">status</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            printf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;child %d terminated abnormally</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ret_pid</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // only if there are no more children, it can exit normally</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">errno </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">ECHILD</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        unix_error</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;waitpid error&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// exit with error log</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    exit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// exit normally</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`通信`,children:`通信`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`直接通信: send(proc, msg), receive(proc, msg) `,n.jsx(t.code,{children:`shmctl() shm*`})]}),`
`,n.jsxs(t.li,{children:[`间接通信: send(msg_que, msg), receive(msg_que, msg) `,n.jsx(t.code,{children:`msgctl() msg*`})]}),`
`]}),`
`,n.jsx(t.h2,{id:`线程`,children:`线程`}),`
`,n.jsx(t.p,{children:`CPU 调度单位:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`进程缺陷: 共享数据不便, 系统开销大`}),`
`,n.jsx(t.li,{children:`线程共享段表/共享库/数据/代码/环境变量/文件描述符集合/地址空间, 但拥有独立的堆/栈/通用寄存器`}),`
`,n.jsx(t.li,{children:`线程控制块(Thread Control Block)`}),`
`,n.jsx(t.li,{children:`用户线程与内核线程: 多为 1 对 1`}),`
`]}),`
`,n.jsx(t.h3,{id:`idle`,children:`IDLE`}),`
`,n.jsx(t.p,{children:`0 号内核线程:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`工作就是不停地查询，直至有其他内核线程处于就绪状态, 令调度器执行那个内核线程`}),`
`,n.jsx(t.li,{children:`IDLE 内核线程是在操作系统没有其他内核线程可执行的情况下才会被调用`}),`
`,n.jsx(t.li,{children:`在所有进程中，只有 IDLE (内核创建的第一个内核线程) 没有父进程`}),`
`]}),`
`,n.jsx(t.h3,{id:`内核线程与用户进程`,children:`内核线程与用户进程`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`内核线程只运行在内核态`}),`
`,n.jsx(t.li,{children:`用户进程会交替运行在用户态和内核态(系统调用/外设中断/异常中断)`}),`
`,n.jsx(t.li,{children:`所有内核线程直接使用共同的内核内存空间, 拥有相同的内核虚拟地址空间(包括物理地址空间)`}),`
`,n.jsx(t.li,{children:`每个用户进程拥有单独的用户内存空间(虚拟内存单元)`}),`
`]}),`
`,n.jsx(t.h2,{id:`调度`,children:`调度`}),`
`,n.jsx(t.p,{children:`Schedule:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`从就绪队列中挑选下一个占用 CPU 的进程(挑选进程的内核函数)`}),`
`,n.jsx(t.li,{children:`从多个可用 CPU 中挑选使用 CPU 资源`}),`
`]}),`
`,n.jsx(t.h3,{id:`时机`,children:`时机`}),`
`,n.jsx(t.p,{children:`基本调度时机:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`进程停止运行, 进入等待/挂起/终止状态`}),`
`,n.jsx(t.li,{children:`进程的中断请求完成时, 由等待状态进入就绪状态, 准备抢占 CPU 资源(准备从内核态返回用户态)`}),`
`]}),`
`,n.jsx(t.p,{children:`六大调度时机:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`proc.c::do_exit 用户线程执行结束,主动放弃 CPU 控制权`}),`
`,n.jsx(t.li,{children:`proc.c::do_wait 用户线程等待子进程结束,主动放弃 CPU 控制权`}),`
`,n.jsxs(t.li,{children:[`proc.c::init_main`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`initproc 内核线程等待所有用户进程结束,如果没有结束,就主动放弃 CPU 控制权`}),`
`,n.jsx(t.li,{children:`initproc 内核线程在所有用户进程结束后,让 kswapd 内核线程执行 10 次，用于回收空闲内存资源`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`proc.c::cpu_idle idleproc 内核线程的工作就是等待有处于就绪态的进程或线程,如果有就调用 schedule 函数`}),`
`,n.jsx(t.li,{children:`sync.h::lock 在获取锁的过程中,如果无法得到锁,则主动放弃 CPU 控制权`}),`
`,n.jsx(t.li,{children:`trap.c::trap 如果在当前进程在用户态被打断,且当前进程控制块的成员变量 need_resched 设置为 1,则当前线程会放弃 CPU 控制权`}),`
`]}),`
`,n.jsx(t.h3,{id:`策略`,children:`策略`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`CPU 有效使用率`}),`
`,n.jsx(t.li,{children:`吞吐量 (高带宽): 单位时间内完成进程数量`}),`
`,n.jsx(t.li,{children:`等待时间 (低延迟): 进程在就绪队列等待总时间`}),`
`,n.jsx(t.li,{children:`周转时间 (低延迟): 进程从初始化到结束总时间`}),`
`,n.jsx(t.li,{children:`响应时间 (低延迟): 从提交请求到产生响应总时间`}),`
`]}),`
`,n.jsx(t.h3,{id:`先来先服务`,children:`先来先服务`}),`
`,n.jsx(t.p,{children:`First Come First Served (FCFS):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`依次执行就绪队列中的各进程(先进入就绪队列先执行)`}),`
`,n.jsx(t.li,{children:`CPU 利用率较低`}),`
`]}),`
`,n.jsx(t.h3,{id:`短进程优先`,children:`短进程优先`}),`
`,n.jsx(t.p,{children:`Shortest process next (shortest remaining time):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`优先执行周转耗时/剩余耗时最短的进程`}),`
`,n.jsx(t.li,{children:`若短进程过多, 则导致长进程一直无法执行`}),`
`]}),`
`,n.jsx(t.h3,{id:`最高响应比优先`,children:`最高响应比优先`}),`
`,n.jsx(t.p,{children:`Highest Response Ratio Next:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`R = (waitTime + serviceTime) / serviceTime: 已等待时间越长, 优先级上升`}),`
`,n.jsx(t.li,{children:`修正短进程优先算法的缺点`}),`
`]}),`
`,n.jsx(t.h3,{id:`时间片轮转`,children:`时间片轮转`}),`
`,n.jsx(t.p,{children:`Round Robin:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`在 FCFS 基础上, 设定一个基本时间单元, 每经过一个时间单元, 轮转至下一个先到进程(并进行循环轮转)`}),`
`,n.jsx(t.li,{children:`额外的上下文切换`}),`
`,n.jsx(t.li,{children:`时间片合适大小: 10 ms`}),`
`]}),`
`,n.jsx(t.h3,{id:`多级队列`,children:`多级队列`}),`
`,n.jsx(t.p,{children:`MQ:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`将就绪队列分成多个独立子队列, 每个队列可采取不同调度算法`}),`
`,n.jsx(t.li,{children:`前台交互队列使用时间片轮转算法, 后台 IO 队列使用先来先服务算法`}),`
`,n.jsx(t.li,{children:`队列间使用时间片轮转算法`}),`
`]}),`
`,n.jsx(t.h3,{id:`多级反馈队列`,children:`多级反馈队列`}),`
`,n.jsx(t.p,{children:`MLFQ:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`优先级高的子队列时间片小, 优先级低的子队列时间片大`}),`
`,n.jsx(t.li,{children:`CPU 密集型进程(耗时高)优先级下降很快`}),`
`,n.jsx(t.li,{children:`IO 密集型进程(耗时低)停留在高优先级`}),`
`]}),`
`,n.jsx(t.h2,{id:`apis`,children:`APIs`}),`
`,n.jsx(t.h3,{id:`execution-context`,children:`Execution Context`}),`
`,n.jsx(t.p,{children:`执行现场/执行上下文:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`设置好执行现场后, 一旦调度器选择了 initproc 执行, 就需要根据 initproc->context 中保存的执行现场来恢复 initproc 的执行`}),`
`,n.jsxs(t.li,{children:[`通过 proc_run 和进一步的 switch_to 函数完成两个执行现场的切换，具体流程如下:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`让 current 指向 next 内核线程 initproc`}),`
`,n.jsx(t.li,{children:`设置任务状态段 ts 中特权态 0 下的栈顶指针 esp0 为 next 内核线程 initproc 的内核栈的栈顶,
即 next->kstack + KSTACKSIZE`}),`
`,n.jsx(t.li,{children:`设置 CR3 寄存器的值为 next 内核线程 initproc 的页目录表起始地址 next->cr3`}),`
`,n.jsx(t.li,{children:`由 switch_to 函数完成具体的两个线程的执行现场切换, 即切换各个寄存器`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`fork`,children:`Fork`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`分配并初始化进程控制块(alloc_proc 函数)`}),`
`,n.jsx(t.li,{children:`分配并初始化内核栈(setup_stack 函数)`}),`
`,n.jsx(t.li,{children:`根据 clone_flag 标志复制或共享进程内存管理结构(copy_mm 函数)`}),`
`,n.jsx(t.li,{children:`设置进程在内核(或用户态)正常运行和调度所需的中断帧和执行上下文(copy_thread 函数)`}),`
`,n.jsx(t.li,{children:`把设置好的进程控制块放入 hash_list 和 proc_list 两个全局进程链表中`}),`
`,n.jsx(t.li,{children:`把进程状态设置为"就绪"态`}),`
`,n.jsx(t.li,{children:`设置返回码为子进程的 id 号`}),`
`]}),`
`,n.jsx(t.p,{children:`fork() 的主要行为:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`申请 pid 与进程结构`}),`
`,n.jsx(t.li,{children:`设置 ppid 为父进程的 pid`}),`
`,n.jsx(t.li,{children:`复制用户相关的字段, 如 p_pgrp/p_gid/p_ruid/p_euid/p_rgid/p_egid`}),`
`,n.jsx(t.li,{children:`复制调度相关的字段, 如 p_cpu/p_nice/p_pri`}),`
`,n.jsx(t.li,{children:`复制父进程的文件描述符 (p_ofile), 并增加引用计数`}),`
`,n.jsx(t.li,{children:`复制父进程的信号处理例程 (p_sigact)`}),`
`,n.jsx(t.li,{children:`通过 vm_clone(), 复制父进程的地址空间(p_vm)`}),`
`,n.jsx(t.li,{children:`复制父进程的寄存器状态 (p_context)`}),`
`,n.jsx(t.li,{children:`复制父进程的中断上下文, 并设置 tf->eax 为 0, 使 fork()在子进程中返回 0。`}),`
`]}),`
`,n.jsx(t.h3,{id:`execution`,children:`Execution`}),`
`,n.jsx(t.p,{children:`exec() 的主要行为:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`读取文件的第一个块, 检查 Magic Number 是否正确`}),`
`,n.jsx(t.li,{children:`保存参数(argv)到临时分配的几个物理页, 其中的每个字符串单独一页`}),`
`,n.jsx(t.li,{children:`清空旧的进程地址空间(vm_clear()), 并结合可执行文件的 header, 初始化新的进程地址空间(vm_renew())`}),`
`,n.jsx(t.li,{children:`将 argv 与 argc 压入新地址空间中的栈`}),`
`,n.jsx(t.li,{children:`释放临时存放参数的几个物理页`}),`
`,n.jsx(t.li,{children:`关闭带有 FD_CLOEXEC 标识的文件描述符`}),`
`,n.jsx(t.li,{children:`清理信号处理例程`}),`
`,n.jsxs(t.li,{children:[`通过`,n.jsx(t.code,{children:`_retu()`}),`返回用户态`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};