import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Concurrency`,tags:[`CS`,`System`,`OS`,`Concurrency`,`Synchronization`,`Thread`,`Mutex`,`Semaphore`]};function i(e){return t()?`## 同步互斥 [#同步互斥]

- 互斥 (Mutual Exclusion)
- 死锁 (Deadlock)
- 饥饿 (Starvation)

## 临界区的访问原则 [#临界区的访问原则]

- 空闲则入
- 忙则等待
- 有限等待

## 基于软件方法的同步互斥 [#基于软件方法的同步互斥]

\`\`\`cpp
int turn; // 表示谁该进入临界区
bool flag[]; // 表示进程是否准备好进入临界区
\`\`\`

\`\`\`cpp
// 对于 2 个线程的情况
// Peterson Algorithm
// 线程 i
flag[i] = true;
turn = j; // 后设置 turn 标志的进程不可进入临界区, 会在 while 循环进行等待
while (flag[j] && turn == j) ;

...// critical section

flag[i] = false;
\`\`\`

\`\`\`cpp
// Dekkers Algorithm
// 线程 i
turn = 0;
flag[] = {false};

do {
  flag[i] = true;
  while (flag[j] == true) {
    if (turn != i) {
      flag[i] = false;
      while (turn != i) ;
      flag[i] = true;
    }
  }

  // critical section

  turn = j;
  flag[i] = false;
} while (true);
\`\`\`

## Lock and Semaphore [#lock-and-semaphore]

利用原子操作实现互斥数据结构

\`\`\`cpp
struct lock/semaphore {
  bool locked/sem = n; // n: 并发数/可用资源数
  wait_queue q;

  void acquire/prolaag() {
    locked/sem--;
    if (locked/sem < 0) sleep_and_enqueue(this_thread);
  };

  void release/verhoog() {
    locked/sem++;
    if (locked/sem <= 0) wakeup_and_dequeue(other_thread);
  };
};
\`\`\`

## Monitor [#monitor]

- 与 semaphore 相反, 初始 0, \`wait(++ && sleep)\`, \`signal(-- && wakeup)\`
- 管程内可以中断执行, 并 notify 其他等待线程

## 死锁 [#死锁]

非抢占持有互斥循环等待

防止死锁: 每对互斥锁(s, t), 每个线程顺序请求锁, 逆序释放锁

## Mutex [#mutex]

### Mutual Exclusion and Spinlock [#mutual-exclusion-and-spinlock]

- 当资源等待的时间较长,
  用互斥锁让线程休眠,
  会消耗更少的资源。
- 当资源等待的时间较短时,
  使用自旋锁将减少线程的切换,
  获得更高的性能。

### Readers–writer Lock [#readerswriter-lock]

- 读写锁允许同一时刻被多个读线程访问。
- 写线程访问时, 所有的读线程和其他的写线程都会被阻塞。
- 读读不互斥, 读写互斥, 写写互斥。

## Prolaag and Verhoog [#prolaag-and-verhoog]

### Prolaag Semaphore [#prolaag-semaphore]

- 关中断。
- 判断当前信号量的 value 是否大于 0。
- 如果是> 0, 则表明可以获得信号量,
  故让 value 减一, 并打开中断返回。
- 如果不是> 0, 则表明无法获得信号量,
  故需要将当前的进程加入到等待队列中,
  并打开中断, 然后运行调度器选择另外一个进程执行。
- 如果被 V 操作唤醒,
  则把自身关联的 wait 从等待队列中删除
  (此过程需要先关中断, 完成后开中断).

### Verhoog Semaphore [#verhoog-semaphore]

- 关中断。
- 如果信号量对应的 wait queue 中没有进程在等待,
  直接把信号量的 value 加一，然后开中断返回。
- 如果有进程在等待且进程等待的原因是 semaphore 设置的,
  则调用 \`wakeup_wait\` 函数将 wait queue 中等待的第一个 wait 删除,
  且把此 wait 关联的进程唤醒, 最后开中断返回。

## 管程 [#管程]

管程由四部分组成：

- 管程内部的共享变量(mutex):
  一个二值信号量,
  是实现每次只允许一个进程进入管程的关键元素,
  确保了互斥访问性质。
- 管程内部的条件变量:
  通过执行 \`wait_cv\`, 会使得等待某个条件 C 为真的进程能够离开管程并睡眠,
  且让其他进程进入管程继续执行;
  而进入管程的某进程设置条件 C 为真并执行 \`signal_cv\` 时,
  能够让等待某个条件 C 为真的睡眠进程被唤醒, 从而继续进入管程中执行。
- 管程内部并发执行的进程。
- 对局部于管程内部的共享数据设置初始值的语句。
- 成员变量信号量 \`next\`:
  配合进程对条件变量 cv 的操作而设置的,
  由于发出 \`signal_cv\` 的进程 A 会唤醒睡眠进程 B,
  进程 B 执行会导致进程 A 睡眠,
  直到进程 B 离开管程,
  进程 A 才能继续执行,
  这个同步过程是通过信号量 \`next\` 完成。
- 整形变量 \`next_count\`:
  表示由于发出 \`signal_cv\` 而睡眠的进程个数。

\`\`\`cpp
typedef struct monitor{
    // 管程内部的共享变量
    // 用于让进程互斥地进入管程
    semaphore_t mutex;
    // 用于发出信号后的进程睡眠
    semaphore_t next;
    int next_count;     // 由于发出 signal 而睡眠的进程个数
    proc condvar_t *cv; // 管程内的条件变量
} monitor_t;
\`\`\`

### Conditional Variable [#conditional-variable]

- wait_cv： 被一个进程调用, 以等待断言 Pc 被满足后该进程可恢复执行。 进程挂在该条件变量上等待时, 不被认为是占用了管程
- signal_cv：被一个进程调用, 以指出断言 Pc 现在为真, 从而可以唤醒等待断言 Pc 被满足的进程继续执行
- 信号量 sem: 用于让发出 wait_cv 操作的等待某个条件 C 为真的进程睡眠, 而让发出 signal_cv 操作的进程通过这个 sem 来唤醒睡眠的进程
- count: 表示等在这个条件变量上的睡眠进程的个数
- owner: 表示此条件变量的宿主是哪个管程

\`\`\`cpp
typedef struct condvar{
// 用于让进程在该条件变量上睡眠
semaphore_t sem;
int count; // 等在该条件变量上的睡眠进程个数
condvar monitor_t * owner; // 该条件变量属于哪个管程
} condvar_t;
\`\`\`
`:null}var a=e=>[{content:`同步互斥`,id:`同步互斥`},{content:`互斥 (Mutual Exclusion)`},{content:`死锁 (Deadlock)`},{content:`饥饿 (Starvation)`},{content:`临界区的访问原则`,id:`临界区的访问原则`},{content:`空闲则入`},{content:`忙则等待`},{content:`有限等待`},{content:`基于软件方法的同步互斥`,id:`基于软件方法的同步互斥`},{content:`Lock and Semaphore`,id:`lock-and-semaphore`},{content:`利用原子操作实现互斥数据结构`},{content:`Monitor`,id:`monitor`},{content:"与 semaphore 相反, 初始 0, `wait(++ && sleep)`, `signal(-- && wakeup)`"},{content:`管程内可以中断执行, 并 notify 其他等待线程`},{content:`死锁`,id:`死锁`},{content:`非抢占持有互斥循环等待`},{content:`防止死锁: 每对互斥锁(s, t), 每个线程顺序请求锁, 逆序释放锁`},{content:`Mutex`,id:`mutex`},{content:`Mutual Exclusion and Spinlock`,id:`mutual-exclusion-and-spinlock`},{content:`当资源等待的时间较长,
用互斥锁让线程休眠,
会消耗更少的资源。`},{content:`当资源等待的时间较短时,
使用自旋锁将减少线程的切换,
获得更高的性能。`},{content:`Readers–writer Lock`,id:`readerswriter-lock`},{content:`读写锁允许同一时刻被多个读线程访问。`},{content:`写线程访问时, 所有的读线程和其他的写线程都会被阻塞。`},{content:`读读不互斥, 读写互斥, 写写互斥。`},{content:`Prolaag and Verhoog`,id:`prolaag-and-verhoog`},{content:`Prolaag Semaphore`,id:`prolaag-semaphore`},{content:`关中断。`},{content:`判断当前信号量的 value 是否大于 0。`},{content:`如果是> 0, 则表明可以获得信号量,
故让 value 减一, 并打开中断返回。`},{content:`如果不是> 0, 则表明无法获得信号量,
故需要将当前的进程加入到等待队列中,
并打开中断, 然后运行调度器选择另外一个进程执行。`},{content:`如果被 V 操作唤醒,
则把自身关联的 wait 从等待队列中删除
(此过程需要先关中断, 完成后开中断).`},{content:`Verhoog Semaphore`,id:`verhoog-semaphore`},{content:`关中断。`},{content:`如果信号量对应的 wait queue 中没有进程在等待,
直接把信号量的 value 加一，然后开中断返回。`},{content:`如果有进程在等待且进程等待的原因是 semaphore 设置的,
则调用 \`wakeup_wait\` 函数将 wait queue 中等待的第一个 wait 删除,
且把此 wait 关联的进程唤醒, 最后开中断返回。`},{content:`管程`,id:`管程`},{content:`管程由四部分组成：`},{content:`管程内部的共享变量(mutex):
一个二值信号量,
是实现每次只允许一个进程进入管程的关键元素,
确保了互斥访问性质。`},{content:`管程内部的条件变量:
通过执行 \`wait_cv\`, 会使得等待某个条件 C 为真的进程能够离开管程并睡眠,
且让其他进程进入管程继续执行;
而进入管程的某进程设置条件 C 为真并执行 \`signal_cv\` 时,
能够让等待某个条件 C 为真的睡眠进程被唤醒, 从而继续进入管程中执行。`},{content:`管程内部并发执行的进程。`},{content:`对局部于管程内部的共享数据设置初始值的语句。`},{content:`成员变量信号量 \`next\`:
配合进程对条件变量 cv 的操作而设置的,
由于发出 \`signal_cv\` 的进程 A 会唤醒睡眠进程 B,
进程 B 执行会导致进程 A 睡眠,
直到进程 B 离开管程,
进程 A 才能继续执行,
这个同步过程是通过信号量 \`next\` 完成。`},{content:"整形变量 `next_count`:\n表示由于发出 `signal_cv` 而睡眠的进程个数。"},{content:`Conditional Variable`,id:`conditional-variable`},{content:`wait_cv： 被一个进程调用, 以等待断言 Pc 被满足后该进程可恢复执行。 进程挂在该条件变量上等待时, 不被认为是占用了管程`},{content:`signal_cv：被一个进程调用, 以指出断言 Pc 现在为真, 从而可以唤醒等待断言 Pc 被满足的进程继续执行`},{content:`信号量 sem: 用于让发出 wait_cv 操作的等待某个条件 C 为真的进程睡眠, 而让发出 signal_cv 操作的进程通过这个 sem 来唤醒睡眠的进程`},{content:`count: 表示等在这个条件变量上的睡眠进程的个数`},{content:`owner: 表示此条件变量的宿主是哪个管程`}],o=e=>[{depth:2,url:`#同步互斥`,title:n.jsx(n.Fragment,{children:`同步互斥`})},{depth:2,url:`#临界区的访问原则`,title:n.jsx(n.Fragment,{children:`临界区的访问原则`})},{depth:2,url:`#基于软件方法的同步互斥`,title:n.jsx(n.Fragment,{children:`基于软件方法的同步互斥`})},{depth:2,url:`#lock-and-semaphore`,title:n.jsx(n.Fragment,{children:`Lock and Semaphore`})},{depth:2,url:`#monitor`,title:n.jsx(n.Fragment,{children:`Monitor`})},{depth:2,url:`#死锁`,title:n.jsx(n.Fragment,{children:`死锁`})},{depth:2,url:`#mutex`,title:n.jsx(n.Fragment,{children:`Mutex`})},{depth:3,url:`#mutual-exclusion-and-spinlock`,title:n.jsx(n.Fragment,{children:`Mutual Exclusion and Spinlock`})},{depth:3,url:`#readerswriter-lock`,title:n.jsx(n.Fragment,{children:`Readers–writer Lock`})},{depth:2,url:`#prolaag-and-verhoog`,title:n.jsx(n.Fragment,{children:`Prolaag and Verhoog`})},{depth:3,url:`#prolaag-semaphore`,title:n.jsx(n.Fragment,{children:`Prolaag Semaphore`})},{depth:3,url:`#verhoog-semaphore`,title:n.jsx(n.Fragment,{children:`Verhoog Semaphore`})},{depth:2,url:`#管程`,title:n.jsx(n.Fragment,{children:`管程`})},{depth:3,url:`#conditional-variable`,title:n.jsx(n.Fragment,{children:`Conditional Variable`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`同步互斥`,children:`同步互斥`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`互斥 (Mutual Exclusion)`}),`
`,n.jsx(t.li,{children:`死锁 (Deadlock)`}),`
`,n.jsx(t.li,{children:`饥饿 (Starvation)`}),`
`]}),`
`,n.jsx(t.h2,{id:`临界区的访问原则`,children:`临界区的访问原则`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`空闲则入`}),`
`,n.jsx(t.li,{children:`忙则等待`}),`
`,n.jsx(t.li,{children:`有限等待`}),`
`]}),`
`,n.jsx(t.h2,{id:`基于软件方法的同步互斥`,children:`基于软件方法的同步互斥`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">turn</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 表示谁该进入临界区</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">bool </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">flag</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 表示进程是否准备好进入临界区</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 对于 2 个线程的情况</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Peterson Algorithm</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 线程 i</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">flag</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">turn </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">j</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 后设置 turn 标志的进程不可进入临界区, 会在 while 循环进行等待</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">flag</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">j</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">turn </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">j</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...</span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// critical section</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">flag</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Dekkers Algorithm</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 线程 i</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">turn </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">flag</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  flag</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">flag</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">j</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">turn </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      flag</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">turn </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      flag</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // critical section</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  turn </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">j</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  flag</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`lock-and-semaphore`,children:`Lock and Semaphore`}),`
`,n.jsx(t.p,{children:`利用原子操作实现互斥数据结构`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">struct </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lock</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">semaphore </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  bool </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">locked</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// n: 并发数/可用资源数</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  wait_queue q</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  void </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">acquire</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">prolaag</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    locked</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">--</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">locked</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sleep_and_enqueue</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">this_thread</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  void </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">release</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">verhoog</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    locked</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">locked</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">wakeup_and_dequeue</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">other_thread</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`monitor`,children:`Monitor`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`与 semaphore 相反, 初始 0, `,n.jsx(t.code,{children:`wait(++ && sleep)`}),`, `,n.jsx(t.code,{children:`signal(-- && wakeup)`})]}),`
`,n.jsx(t.li,{children:`管程内可以中断执行, 并 notify 其他等待线程`}),`
`]}),`
`,n.jsx(t.h2,{id:`死锁`,children:`死锁`}),`
`,n.jsx(t.p,{children:`非抢占持有互斥循环等待`}),`
`,n.jsx(t.p,{children:`防止死锁: 每对互斥锁(s, t), 每个线程顺序请求锁, 逆序释放锁`}),`
`,n.jsx(t.h2,{id:`mutex`,children:`Mutex`}),`
`,n.jsx(t.h3,{id:`mutual-exclusion-and-spinlock`,children:`Mutual Exclusion and Spinlock`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`当资源等待的时间较长,
用互斥锁让线程休眠,
会消耗更少的资源。`}),`
`,n.jsx(t.li,{children:`当资源等待的时间较短时,
使用自旋锁将减少线程的切换,
获得更高的性能。`}),`
`]}),`
`,n.jsx(t.h3,{id:`readerswriter-lock`,children:`Readers–writer Lock`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`读写锁允许同一时刻被多个读线程访问。`}),`
`,n.jsx(t.li,{children:`写线程访问时, 所有的读线程和其他的写线程都会被阻塞。`}),`
`,n.jsx(t.li,{children:`读读不互斥, 读写互斥, 写写互斥。`}),`
`]}),`
`,n.jsx(t.h2,{id:`prolaag-and-verhoog`,children:`Prolaag and Verhoog`}),`
`,n.jsx(t.h3,{id:`prolaag-semaphore`,children:`Prolaag Semaphore`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`关中断。`}),`
`,n.jsx(t.li,{children:`判断当前信号量的 value 是否大于 0。`}),`
`,n.jsx(t.li,{children:`如果是> 0, 则表明可以获得信号量,
故让 value 减一, 并打开中断返回。`}),`
`,n.jsx(t.li,{children:`如果不是> 0, 则表明无法获得信号量,
故需要将当前的进程加入到等待队列中,
并打开中断, 然后运行调度器选择另外一个进程执行。`}),`
`,n.jsx(t.li,{children:`如果被 V 操作唤醒,
则把自身关联的 wait 从等待队列中删除
(此过程需要先关中断, 完成后开中断).`}),`
`]}),`
`,n.jsx(t.h3,{id:`verhoog-semaphore`,children:`Verhoog Semaphore`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`关中断。`}),`
`,n.jsx(t.li,{children:`如果信号量对应的 wait queue 中没有进程在等待,
直接把信号量的 value 加一，然后开中断返回。`}),`
`,n.jsxs(t.li,{children:[`如果有进程在等待且进程等待的原因是 semaphore 设置的,
则调用 `,n.jsx(t.code,{children:`wakeup_wait`}),` 函数将 wait queue 中等待的第一个 wait 删除,
且把此 wait 关联的进程唤醒, 最后开中断返回。`]}),`
`]}),`
`,n.jsx(t.h2,{id:`管程`,children:`管程`}),`
`,n.jsx(t.p,{children:`管程由四部分组成：`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`管程内部的共享变量(mutex):
一个二值信号量,
是实现每次只允许一个进程进入管程的关键元素,
确保了互斥访问性质。`}),`
`,n.jsxs(t.li,{children:[`管程内部的条件变量:
通过执行 `,n.jsx(t.code,{children:`wait_cv`}),`, 会使得等待某个条件 C 为真的进程能够离开管程并睡眠,
且让其他进程进入管程继续执行;
而进入管程的某进程设置条件 C 为真并执行 `,n.jsx(t.code,{children:`signal_cv`}),` 时,
能够让等待某个条件 C 为真的睡眠进程被唤醒, 从而继续进入管程中执行。`]}),`
`,n.jsx(t.li,{children:`管程内部并发执行的进程。`}),`
`,n.jsx(t.li,{children:`对局部于管程内部的共享数据设置初始值的语句。`}),`
`,n.jsxs(t.li,{children:[`成员变量信号量 `,n.jsx(t.code,{children:`next`}),`:
配合进程对条件变量 cv 的操作而设置的,
由于发出 `,n.jsx(t.code,{children:`signal_cv`}),` 的进程 A 会唤醒睡眠进程 B,
进程 B 执行会导致进程 A 睡眠,
直到进程 B 离开管程,
进程 A 才能继续执行,
这个同步过程是通过信号量 `,n.jsx(t.code,{children:`next`}),` 完成。`]}),`
`,n.jsxs(t.li,{children:[`整形变量 `,n.jsx(t.code,{children:`next_count`}),`:
表示由于发出 `,n.jsx(t.code,{children:`signal_cv`}),` 而睡眠的进程个数。`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typedef struct </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">monitor</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 管程内部的共享变量</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 用于让进程互斥地进入管程</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    semaphore_t mutex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 用于发出信号后的进程睡眠</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    semaphore_t next</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">next_count</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;     </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 由于发出 signal 而睡眠的进程个数</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    proc condvar_t </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cv</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 管程内的条件变量</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">monitor_t</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`conditional-variable`,children:`Conditional Variable`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`wait_cv： 被一个进程调用, 以等待断言 Pc 被满足后该进程可恢复执行。 进程挂在该条件变量上等待时, 不被认为是占用了管程`}),`
`,n.jsx(t.li,{children:`signal_cv：被一个进程调用, 以指出断言 Pc 现在为真, 从而可以唤醒等待断言 Pc 被满足的进程继续执行`}),`
`,n.jsx(t.li,{children:`信号量 sem: 用于让发出 wait_cv 操作的等待某个条件 C 为真的进程睡眠, 而让发出 signal_cv 操作的进程通过这个 sem 来唤醒睡眠的进程`}),`
`,n.jsx(t.li,{children:`count: 表示等在这个条件变量上的睡眠进程的个数`}),`
`,n.jsx(t.li,{children:`owner: 表示此条件变量的宿主是哪个管程`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typedef struct </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">condvar</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 用于让进程在该条件变量上睡眠</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">semaphore_t sem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">count</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 等在该条件变量上的睡眠进程个数</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">condvar monitor_t </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">owner</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 该条件变量属于哪个管程</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">condvar_t</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};