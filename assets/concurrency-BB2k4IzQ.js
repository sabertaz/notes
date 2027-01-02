import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Concurrency`,tags:[`Language`,`Java`,`Concurrency`]};function i(e){return t()?`## Thread [#thread]

线程: 分享 CPU、共享内存(多个线程访问同一数据/对象)

线程一般用于需长时间执行的任务: 循环、下载、浏览图片

### Create [#create]

创建线程的方法:

- 父类:继承 Thread 类, 重写 run 方法
- 接口:new Thread(Runnable Task)实现 Runnable 接口的类: 实名类/匿名类/Lambda 表达式

### Runnable [#runnable]

\`thread.start()\` 线程处于可运行状态: 可能在运行, 可能不在运行, 不必始终保持运行

### Block [#block]

- blocked
- waiting
- timed waiting

#### Blocked [#blocked]

获取锁不得时, 进入阻塞状态

#### Waiting [#waiting]

等待调度器时, 进入等待状态

#### Timed Waiting [#timed-waiting]

调用含超时参数的方法时, 进入计时等待状态保持到超时或通知

\`Object.wait\`、\`Thread.sleep\`、\`Thread.join\`、\`Lock.tryLock\`、\`Condition.await\`

### Terminated [#terminated]

run 方法正常退出或抛出未捕获异常时, 进入(自然/意外)死亡状态

### 优先级 [#优先级]

- 默认情况下继承父线程的优先级
- 需防止低优先级线程被饿死(因此不要依赖优先级进行编程)
- \`MIN_PRIORITY\`(1), \`NORM_PRIORITY\`(5), \`MAX_PRIORITY\`(10)
- 每当线程调度器选择新线程时,首选具有较高优先级的线程

### Daemon [#daemon]

- \`Thread.setDaemon(true)\`
- 设置为后台线程: 随时可能中断
- 虚拟机会在只有后台线程时退出,后台线程不可访问固有资源(文件、数据库等)

### 未捕获异常 [#未捕获异常]

实现 \`Thread.UncaughtExceptionHandler\` 接口.
不安装默认处理器时,默认处理器为空.

### Context [#context]

\`\`\`java
public class UserContext implements AutoCloseable {
    static final ThreadLocal<String> ctx = new ThreadLocal<>();

    public UserContext(String user) {
        ctx.set(user);
    }

    public static String currentUser() {
        return ctx.get();
    }

    @Override
    public void close() {
        ctx.remove();
    }
}
\`\`\`

## 中断 [#中断]

### Interrupt [#interrupt]

对一个线程调用此方法时,线程将进入中断状态.

### Interrupted Exception [#interrupted-exception]

对一个阻塞线程(调用 sleep/wait 方法等)调用 interrupt 方法时, 抛出此异常.

## 同步 [#同步]

两个线程都有多个语句,
无法保证一个线程所有语句全部执行完再调用另一个线程,
必然会出现交错调用不同线程中的语句现象, 导致调用混乱现象.

### 锁对象 [#锁对象]

可重复(持有计数), 可共用(共用锁对象的方法可互相调用)

### 条件对象 [#条件对象]

管理有锁却不能正常工作的线程,
一个锁对象可以有多个相关的条件对象

### 内部锁 [#内部锁]

- synchronized 关键字
- 每个对象都有一个内部锁, 可将静态方法声明为 synchronized
- 等价于 \`wait\`/\`notifyAll\`
- 等价于 \`await\`/\`signalAll\`

\`\`\`java
class TaskQueue {
    Queue<String> queue = new LinkedList<>();

    public synchronized void addTask(String s) {
        this.queue.add(s);
        this.notifyAll();
    }

    public synchronized String getTask() throws InterruptedException {
        while (queue.isEmpty()) {
            this.wait();
        }
        return queue.remove();
    }
}
\`\`\`

### 读写锁 [#读写锁]

- 只允许一个线程写入 (其他线程既不能写入也不能读取)
- 没有写入时, 多个线程允许同时读 (提高性能)

\`\`\`java
public class Counter {
    private final ReadWriteLock rwlock = new ReentrantReadWriteLock();
    private final Lock rlock = rwlock.readLock();
    private final Lock wlock = rwlock.writeLock();
    private int[] counts = new int[10];

    public void inc(int index) {
        wlock.lock(); // 加写锁
        try {
            counts[index] += 1;
        } finally {
            wlock.unlock(); // 释放写锁
        }
    }

    public int[] get() {
        rlock.lock(); // 加读锁
        try {
            return Arrays.copyOf(counts, counts.length);
        } finally {
            rlock.unlock(); // 释放读锁
        }
    }
}
\`\`\`

### Semaphore [#semaphore]

\`\`\`java
public class AccessLimitControl {
    // 任意时刻仅允许最多 3 个线程获取许可
    final Semaphore semaphore = new Semaphore(3);

    public String access() throws Exception {
        // 如果超过了许可数量, 其他线程将在此等待
        semaphore.acquire();
        try {
            // TODO:
            return UUID.randomUUID().toString();
        } finally {
            semaphore.release();
        }
    }
}
\`\`\`

### Volatile [#volatile]

声明一个域可并发更新,通知编译器和虚拟器注意此特性.

### 死锁 [#死锁]

所有线程处于等待或阻塞状态:
e.g. 两个线程互相等待状态.

### Thread Local Helper [#thread-local-helper]

## 线程安全 [#线程安全]

\`java.util.concurrent\` 并发 API: 线程安全 (同时只有一个线程调用某对象).

### 原子整数 [#原子整数]

\`\`\`java
AtomicInteger.getAndIncrement();    // cnt++
AtomicInteger.getAndDecrement();    // cnt—
AtomicBoolean
AtomicLong
AtomicReference
\`\`\`

### 集合 [#集合]

- 阻塞队列
- 高效映射表、队列
- 写数组列表和写数组集的拷贝 - \`CopyOnWriteArrayList\` 类、\`CopyOnWriteArraySet\` 类
- 同步包装器(synchronization wrapper) - 任何集合类通过同步包装器变成线程安全集合类

| interface | non-thread-safe            | thread-safe                                 |
| :-------- | :------------------------- | :------------------------------------------ |
| \`List\`    | \`ArrayList\`                | \`CopyOnWriteArrayList\`                      |
| \`Map\`     | \`HashMap\`                  | \`ConcurrentHashMap\`                         |
| \`Set\`     | \`HashSet\` /\`TreeSet\`       | \`CopyOnWriteArraySet\`                       |
| \`Queue\`   | \`ArrayDeque\` /\`LinkedList\` | \`ArrayBlockingQueue\` /\`LinkedBlockingQueue\` |
| \`Deque\`   | \`ArrayDeque\` /\`LinkedList\` | \`LinkedBlockingDeque\`                       |

## 异步计算 [#异步计算]

### 执行器 [#执行器]

线程池 (创建大量生命周期短的线程):

- \`CachedThreadPool\`: 提交任务多, 创建新线程
- \`FixedThreadPool\`: 提交任务多, 等待当前任务完成再运行其他任务
- \`SingleThreadExecutor\`: 逐一执行提交任务
- \`ScheduledExecutorService\` 接口: 预定执行/重复执行任务

以上工厂方法返回: 实现 \`ExecutorService\` 接口的 \`ThreadPoolExecutor\` 对象

- 创建

\`\`\`java
ExecutorService pool = Executors.newCachedThreadPool();
\`\`\`

- 方法

\`\`\`java
pool.execute(myTask);
pool.shutdown();
\`\`\`

- Future 对象用于查询任务完成情况

## Swing [#swing]

事件分配线程不应进行 input/output/sleep 调用(可能使线程阻塞)

- Timer 类(亦是线程): 每隔一段时间重复执行 \`MyTask\`
- 更新图形化界面: \`SwingUtilities.invokeLater(Runnable MyTask)\`

\`\`\`java
EventQueue.invokeLater(new Runnable()
{
public void run()
{
    Statements;
}
});
\`\`\`

- 指定布局 (Layout)

以下可合成一个方法:

- 创建组件(\`Component\`)
- 添加组件(\`getContentPane.add(Component)\`)
- 响应事件(\`Event\`)
- 设置属性(\`size\`, \`location\`, \`bounds\`, \`locationByPlatform\`, \`title\`, \`iconImage\`, \`visible\`, \`resizable\`, \`undecorated\`, \`extendedState\`)

\`\`\`java
// 取得点击按钮的名字
String itemName = ((JRadioButton) e.getSource()).getText();
// Source: 事件源(点击按钮事件)
\`\`\`
`:null}var a=e=>[{content:`Thread`,id:`thread`},{content:`线程: 分享 CPU、共享内存(多个线程访问同一数据/对象)`},{content:`线程一般用于需长时间执行的任务: 循环、下载、浏览图片`},{content:`Create`,id:`create`},{content:`创建线程的方法:`},{content:`父类:继承 Thread 类, 重写 run 方法`},{content:`接口:new Thread(Runnable Task)实现 Runnable 接口的类: 实名类/匿名类/Lambda 表达式`},{content:`Runnable`,id:`runnable`},{content:"`thread.start()` 线程处于可运行状态: 可能在运行, 可能不在运行, 不必始终保持运行"},{content:`Block`,id:`block`},{content:`blocked`},{content:`waiting`},{content:`timed waiting`},{content:`Blocked`,id:`blocked`},{content:`获取锁不得时, 进入阻塞状态`},{content:`Waiting`,id:`waiting`},{content:`等待调度器时, 进入等待状态`},{content:`Timed Waiting`,id:`timed-waiting`},{content:`调用含超时参数的方法时, 进入计时等待状态保持到超时或通知`},{content:"`Object.wait`、`Thread.sleep`、`Thread.join`、`Lock.tryLock`、`Condition.await`"},{content:`Terminated`,id:`terminated`},{content:`run 方法正常退出或抛出未捕获异常时, 进入(自然/意外)死亡状态`},{content:`优先级`,id:`优先级`},{content:`默认情况下继承父线程的优先级`},{content:`需防止低优先级线程被饿死(因此不要依赖优先级进行编程)`},{content:"`MIN_PRIORITY`(1), `NORM_PRIORITY`(5), `MAX_PRIORITY`(10)"},{content:`每当线程调度器选择新线程时,首选具有较高优先级的线程`},{content:`Daemon`,id:`daemon`},{content:"`Thread.setDaemon(true)`"},{content:`设置为后台线程: 随时可能中断`},{content:`虚拟机会在只有后台线程时退出,后台线程不可访问固有资源(文件、数据库等)`},{content:`未捕获异常`,id:`未捕获异常`},{content:"实现 `Thread.UncaughtExceptionHandler` 接口.\n不安装默认处理器时,默认处理器为空."},{content:`Context`,id:`context`},{content:`中断`,id:`中断`},{content:`Interrupt`,id:`interrupt`},{content:`对一个线程调用此方法时,线程将进入中断状态.`},{content:`Interrupted Exception`,id:`interrupted-exception`},{content:`对一个阻塞线程(调用 sleep/wait 方法等)调用 interrupt 方法时, 抛出此异常.`},{content:`同步`,id:`同步`},{content:`两个线程都有多个语句,
无法保证一个线程所有语句全部执行完再调用另一个线程,
必然会出现交错调用不同线程中的语句现象, 导致调用混乱现象.`},{content:`锁对象`,id:`锁对象`},{content:`可重复(持有计数), 可共用(共用锁对象的方法可互相调用)`},{content:`条件对象`,id:`条件对象`},{content:`管理有锁却不能正常工作的线程,
一个锁对象可以有多个相关的条件对象`},{content:`内部锁`,id:`内部锁`},{content:`synchronized 关键字`},{content:`每个对象都有一个内部锁, 可将静态方法声明为 synchronized`},{content:"等价于 `wait`/`notifyAll`"},{content:"等价于 `await`/`signalAll`"},{content:`读写锁`,id:`读写锁`},{content:`只允许一个线程写入 (其他线程既不能写入也不能读取)`},{content:`没有写入时, 多个线程允许同时读 (提高性能)`},{content:`Semaphore`,id:`semaphore`},{content:`Volatile`,id:`volatile`},{content:`声明一个域可并发更新,通知编译器和虚拟器注意此特性.`},{content:`死锁`,id:`死锁`},{content:`所有线程处于等待或阻塞状态:
e.g. 两个线程互相等待状态.`},{content:`Thread Local Helper`,id:`thread-local-helper`},{content:`线程安全`,id:`线程安全`},{content:"`java.util.concurrent` 并发 API: 线程安全 (同时只有一个线程调用某对象)."},{content:`原子整数`,id:`原子整数`},{content:`集合`,id:`集合`},{content:`阻塞队列`},{content:`高效映射表、队列`},{content:"写数组列表和写数组集的拷贝 - `CopyOnWriteArrayList` 类、`CopyOnWriteArraySet` 类"},{content:`同步包装器(synchronization wrapper) - 任何集合类通过同步包装器变成线程安全集合类`},{content:"| interface | non-thread-safe | thread-safe            |\n| --------- | --------------- | ---------------------- |\n| `List`    | `ArrayList`     | `CopyOnWriteArrayList` |",table:`table-0`},{content:"| interface | non-thread-safe | thread-safe         |\n| --------- | --------------- | ------------------- |\n| `Map`     | `HashMap`       | `ConcurrentHashMap` |",table:`table-0`},{content:"| interface | non-thread-safe      | thread-safe           |\n| --------- | -------------------- | --------------------- |\n| `Set`     | `HashSet` /`TreeSet` | `CopyOnWriteArraySet` |",table:`table-0`},{content:"| interface | non-thread-safe            | thread-safe                                 |\n| --------- | -------------------------- | ------------------------------------------- |\n| `Queue`   | `ArrayDeque` /`LinkedList` | `ArrayBlockingQueue` /`LinkedBlockingQueue` |",table:`table-0`},{content:"| interface | non-thread-safe            | thread-safe           |\n| --------- | -------------------------- | --------------------- |\n| `Deque`   | `ArrayDeque` /`LinkedList` | `LinkedBlockingDeque` |",table:`table-0`},{content:`异步计算`,id:`异步计算`},{content:`执行器`,id:`执行器`},{content:`线程池 (创建大量生命周期短的线程):`},{content:"`CachedThreadPool`: 提交任务多, 创建新线程"},{content:"`FixedThreadPool`: 提交任务多, 等待当前任务完成再运行其他任务"},{content:"`SingleThreadExecutor`: 逐一执行提交任务"},{content:"`ScheduledExecutorService` 接口: 预定执行/重复执行任务"},{content:"以上工厂方法返回: 实现 `ExecutorService` 接口的 `ThreadPoolExecutor` 对象"},{content:`创建`},{content:`方法`},{content:`Future 对象用于查询任务完成情况`},{content:`Swing`,id:`swing`},{content:`事件分配线程不应进行 input/output/sleep 调用(可能使线程阻塞)`},{content:"Timer 类(亦是线程): 每隔一段时间重复执行 `MyTask`"},{content:"更新图形化界面: `SwingUtilities.invokeLater(Runnable MyTask)`"},{content:`指定布局 (Layout)`},{content:`以下可合成一个方法:`},{content:"创建组件(`Component`)"},{content:"添加组件(`getContentPane.add(Component)`)"},{content:"响应事件(`Event`)"},{content:"设置属性(`size`, `location`, `bounds`, `locationByPlatform`, `title`, `iconImage`, `visible`, `resizable`, `undecorated`, `extendedState`)"}],o=e=>[{depth:2,url:`#thread`,title:n.jsx(n.Fragment,{children:`Thread`})},{depth:3,url:`#create`,title:n.jsx(n.Fragment,{children:`Create`})},{depth:3,url:`#runnable`,title:n.jsx(n.Fragment,{children:`Runnable`})},{depth:3,url:`#block`,title:n.jsx(n.Fragment,{children:`Block`})},{depth:4,url:`#blocked`,title:n.jsx(n.Fragment,{children:`Blocked`})},{depth:4,url:`#waiting`,title:n.jsx(n.Fragment,{children:`Waiting`})},{depth:4,url:`#timed-waiting`,title:n.jsx(n.Fragment,{children:`Timed Waiting`})},{depth:3,url:`#terminated`,title:n.jsx(n.Fragment,{children:`Terminated`})},{depth:3,url:`#优先级`,title:n.jsx(n.Fragment,{children:`优先级`})},{depth:3,url:`#daemon`,title:n.jsx(n.Fragment,{children:`Daemon`})},{depth:3,url:`#未捕获异常`,title:n.jsx(n.Fragment,{children:`未捕获异常`})},{depth:3,url:`#context`,title:n.jsx(n.Fragment,{children:`Context`})},{depth:2,url:`#中断`,title:n.jsx(n.Fragment,{children:`中断`})},{depth:3,url:`#interrupt`,title:n.jsx(n.Fragment,{children:`Interrupt`})},{depth:3,url:`#interrupted-exception`,title:n.jsx(n.Fragment,{children:`Interrupted Exception`})},{depth:2,url:`#同步`,title:n.jsx(n.Fragment,{children:`同步`})},{depth:3,url:`#锁对象`,title:n.jsx(n.Fragment,{children:`锁对象`})},{depth:3,url:`#条件对象`,title:n.jsx(n.Fragment,{children:`条件对象`})},{depth:3,url:`#内部锁`,title:n.jsx(n.Fragment,{children:`内部锁`})},{depth:3,url:`#读写锁`,title:n.jsx(n.Fragment,{children:`读写锁`})},{depth:3,url:`#semaphore`,title:n.jsx(n.Fragment,{children:`Semaphore`})},{depth:3,url:`#volatile`,title:n.jsx(n.Fragment,{children:`Volatile`})},{depth:3,url:`#死锁`,title:n.jsx(n.Fragment,{children:`死锁`})},{depth:3,url:`#thread-local-helper`,title:n.jsx(n.Fragment,{children:`Thread Local Helper`})},{depth:2,url:`#线程安全`,title:n.jsx(n.Fragment,{children:`线程安全`})},{depth:3,url:`#原子整数`,title:n.jsx(n.Fragment,{children:`原子整数`})},{depth:3,url:`#集合`,title:n.jsx(n.Fragment,{children:`集合`})},{depth:2,url:`#异步计算`,title:n.jsx(n.Fragment,{children:`异步计算`})},{depth:3,url:`#执行器`,title:n.jsx(n.Fragment,{children:`执行器`})},{depth:2,url:`#swing`,title:n.jsx(n.Fragment,{children:`Swing`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`thread`,children:`Thread`}),`
`,n.jsx(t.p,{children:`线程: 分享 CPU、共享内存(多个线程访问同一数据/对象)`}),`
`,n.jsx(t.p,{children:`线程一般用于需长时间执行的任务: 循环、下载、浏览图片`}),`
`,n.jsx(t.h3,{id:`create`,children:`Create`}),`
`,n.jsx(t.p,{children:`创建线程的方法:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`父类`,`:继承`,` Thread 类, 重写 run 方法`]}),`
`,n.jsxs(t.li,{children:[`接口`,`:new`,` Thread(Runnable Task)实现 Runnable 接口的类: 实名类/匿名类/Lambda 表达式`]}),`
`]}),`
`,n.jsx(t.h3,{id:`runnable`,children:`Runnable`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`thread.start()`}),` 线程处于可运行状态: 可能在运行, 可能不在运行, 不必始终保持运行`]}),`
`,n.jsx(t.h3,{id:`block`,children:`Block`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`blocked`}),`
`,n.jsx(t.li,{children:`waiting`}),`
`,n.jsx(t.li,{children:`timed waiting`}),`
`]}),`
`,n.jsx(t.h4,{id:`blocked`,children:`Blocked`}),`
`,n.jsx(t.p,{children:`获取锁不得时, 进入阻塞状态`}),`
`,n.jsx(t.h4,{id:`waiting`,children:`Waiting`}),`
`,n.jsx(t.p,{children:`等待调度器时, 进入等待状态`}),`
`,n.jsx(t.h4,{id:`timed-waiting`,children:`Timed Waiting`}),`
`,n.jsx(t.p,{children:`调用含超时参数的方法时, 进入计时等待状态保持到超时或通知`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`Object.wait`}),`、`,n.jsx(t.code,{children:`Thread.sleep`}),`、`,n.jsx(t.code,{children:`Thread.join`}),`、`,n.jsx(t.code,{children:`Lock.tryLock`}),`、`,n.jsx(t.code,{children:`Condition.await`})]}),`
`,n.jsx(t.h3,{id:`terminated`,children:`Terminated`}),`
`,n.jsx(t.p,{children:`run 方法正常退出或抛出未捕获异常时, 进入(自然/意外)死亡状态`}),`
`,n.jsx(t.h3,{id:`优先级`,children:`优先级`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`默认情况下继承父线程的优先级`}),`
`,n.jsx(t.li,{children:`需防止低优先级线程被饿死(因此不要依赖优先级进行编程)`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`MIN_PRIORITY`}),`(1), `,n.jsx(t.code,{children:`NORM_PRIORITY`}),`(5), `,n.jsx(t.code,{children:`MAX_PRIORITY`}),`(10)`]}),`
`,n.jsx(t.li,{children:`每当线程调度器选择新线程时,首选具有较高优先级的线程`}),`
`]}),`
`,n.jsx(t.h3,{id:`daemon`,children:`Daemon`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`Thread.setDaemon(true)`})}),`
`,n.jsx(t.li,{children:`设置为后台线程: 随时可能中断`}),`
`,n.jsx(t.li,{children:`虚拟机会在只有后台线程时退出,后台线程不可访问固有资源(文件、数据库等)`}),`
`]}),`
`,n.jsx(t.h3,{id:`未捕获异常`,children:`未捕获异常`}),`
`,n.jsxs(t.p,{children:[`实现 `,n.jsx(t.code,{children:`Thread.UncaughtExceptionHandler`}),` 接口.
不安装默认处理器时,默认处理器为空.`]}),`
`,n.jsx(t.h3,{id:`context`,children:`Context`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">UserContext </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">implements </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">AutoCloseable </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    static final </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ThreadLocal</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ctx </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ThreadLocal</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">UserContext</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">user</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        ctx</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">set</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">user</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public static </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">currentUser</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ctx</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">get</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    @Override</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">close</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        ctx</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">remove</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`中断`,children:`中断`}),`
`,n.jsx(t.h3,{id:`interrupt`,children:`Interrupt`}),`
`,n.jsx(t.p,{children:`对一个线程调用此方法时,线程将进入中断状态.`}),`
`,n.jsx(t.h3,{id:`interrupted-exception`,children:`Interrupted Exception`}),`
`,n.jsx(t.p,{children:`对一个阻塞线程(调用 sleep/wait 方法等)调用 interrupt 方法时, 抛出此异常.`}),`
`,n.jsx(t.h2,{id:`同步`,children:`同步`}),`
`,n.jsx(t.p,{children:`两个线程都有多个语句,
无法保证一个线程所有语句全部执行完再调用另一个线程,
必然会出现交错调用不同线程中的语句现象, 导致调用混乱现象.`}),`
`,n.jsx(t.h3,{id:`锁对象`,children:`锁对象`}),`
`,n.jsx(t.p,{children:`可重复(持有计数), 可共用(共用锁对象的方法可互相调用)`}),`
`,n.jsx(t.h3,{id:`条件对象`,children:`条件对象`}),`
`,n.jsx(t.p,{children:`管理有锁却不能正常工作的线程,
一个锁对象可以有多个相关的条件对象`}),`
`,n.jsx(t.h3,{id:`内部锁`,children:`内部锁`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`synchronized 关键字`}),`
`,n.jsx(t.li,{children:`每个对象都有一个内部锁, 可将静态方法声明为 synchronized`}),`
`,n.jsxs(t.li,{children:[`等价于 `,n.jsx(t.code,{children:`wait`}),`/`,n.jsx(t.code,{children:`notifyAll`})]}),`
`,n.jsxs(t.li,{children:[`等价于 `,n.jsx(t.code,{children:`await`}),`/`,n.jsx(t.code,{children:`signalAll`})]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">TaskQueue </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    Queue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">queue </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">LinkedList</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public synchronized </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">addTask</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">queue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">add</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">notifyAll</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public synchronized </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getTask</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">throws </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">InterruptedException </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">queue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">isEmpty</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">wait</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">queue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">remove</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`读写锁`,children:`读写锁`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`只允许一个线程写入 (其他线程既不能写入也不能读取)`}),`
`,n.jsx(t.li,{children:`没有写入时, 多个线程允许同时读 (提高性能)`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Counter </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    private final </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ReadWriteLock </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rwlock </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ReentrantReadWriteLock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    private final </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Lock </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rlock </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rwlock</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">readLock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    private final </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Lock </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wlock </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rwlock</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">writeLock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    private </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">counts </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">inc</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">index</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        wlock</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 加写锁</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        try </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            counts</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">index</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">finally </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            wlock</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unlock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 释放写锁</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[] </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">get</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        rlock</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 加读锁</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        try </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Arrays</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">copyOf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">counts</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">counts</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">length</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">finally </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            rlock</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unlock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 释放读锁</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`semaphore`,children:`Semaphore`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">AccessLimitControl </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 任意时刻仅允许最多 3 个线程获取许可</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    final </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Semaphore </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">semaphore </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Semaphore</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">access</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">throws </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Exception </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">        // 如果超过了许可数量, 其他线程将在此等待</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        semaphore</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">acquire</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        try </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">            // TODO:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">UUID</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">randomUUID</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">toString</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">finally </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            semaphore</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">release</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`volatile`,children:`Volatile`}),`
`,n.jsx(t.p,{children:`声明一个域可并发更新,通知编译器和虚拟器注意此特性.`}),`
`,n.jsx(t.h3,{id:`死锁`,children:`死锁`}),`
`,n.jsx(t.p,{children:`所有线程处于等待或阻塞状态:
e.g. 两个线程互相等待状态.`}),`
`,n.jsx(t.h3,{id:`thread-local-helper`,children:`Thread Local Helper`}),`
`,n.jsx(t.h2,{id:`线程安全`,children:`线程安全`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`java.util.concurrent`}),` 并发 API: 线程安全 (同时只有一个线程调用某对象).`]}),`
`,n.jsx(t.h3,{id:`原子整数`,children:`原子整数`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">AtomicInteger</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getAndIncrement</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;    </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// cnt++</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">AtomicInteger</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getAndDecrement</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;    </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// cnt—</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">AtomicBoolean</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">AtomicLong</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">AtomicReference</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`集合`,children:`集合`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`阻塞队列`}),`
`,n.jsx(t.li,{children:`高效映射表、队列`}),`
`,n.jsxs(t.li,{children:[`写数组列表和写数组集的拷贝 - `,n.jsx(t.code,{children:`CopyOnWriteArrayList`}),` 类、`,n.jsx(t.code,{children:`CopyOnWriteArraySet`}),` 类`]}),`
`,n.jsx(t.li,{children:`同步包装器(synchronization wrapper) - 任何集合类通过同步包装器变成线程安全集合类`}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`interface`}),n.jsx(t.th,{style:{textAlign:`left`},children:`non-thread-safe`}),n.jsx(t.th,{style:{textAlign:`left`},children:`thread-safe`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`List`})}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`ArrayList`})}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`CopyOnWriteArrayList`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Map`})}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`HashMap`})}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`ConcurrentHashMap`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Set`})}),n.jsxs(t.td,{style:{textAlign:`left`},children:[n.jsx(t.code,{children:`HashSet`}),` /`,n.jsx(t.code,{children:`TreeSet`})]}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`CopyOnWriteArraySet`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Queue`})}),n.jsxs(t.td,{style:{textAlign:`left`},children:[n.jsx(t.code,{children:`ArrayDeque`}),` /`,n.jsx(t.code,{children:`LinkedList`})]}),n.jsxs(t.td,{style:{textAlign:`left`},children:[n.jsx(t.code,{children:`ArrayBlockingQueue`}),` /`,n.jsx(t.code,{children:`LinkedBlockingQueue`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Deque`})}),n.jsxs(t.td,{style:{textAlign:`left`},children:[n.jsx(t.code,{children:`ArrayDeque`}),` /`,n.jsx(t.code,{children:`LinkedList`})]}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`LinkedBlockingDeque`})})]})]})]}),`
`,n.jsx(t.h2,{id:`异步计算`,children:`异步计算`}),`
`,n.jsx(t.h3,{id:`执行器`,children:`执行器`}),`
`,n.jsx(t.p,{children:`线程池 (创建大量生命周期短的线程):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`CachedThreadPool`}),`: 提交任务多, 创建新线程`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`FixedThreadPool`}),`: 提交任务多, 等待当前任务完成再运行其他任务`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`SingleThreadExecutor`}),`: 逐一执行提交任务`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ScheduledExecutorService`}),` 接口: 预定执行/重复执行任务`]}),`
`]}),`
`,n.jsxs(t.p,{children:[`以上工厂方法返回: 实现 `,n.jsx(t.code,{children:`ExecutorService`}),` 接口的 `,n.jsx(t.code,{children:`ThreadPoolExecutor`}),` 对象`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`创建`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ExecutorService </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pool </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Executors</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">newCachedThreadPool</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`方法`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pool</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">execute</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">myTask</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pool</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">shutdown</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Future 对象用于查询任务完成情况`}),`
`]}),`
`,n.jsx(t.h2,{id:`swing`,children:`Swing`}),`
`,n.jsx(t.p,{children:`事件分配线程不应进行 input/output/sleep 调用(可能使线程阻塞)`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Timer 类(亦是线程): 每隔一段时间重复执行 `,n.jsx(t.code,{children:`MyTask`})]}),`
`,n.jsxs(t.li,{children:[`更新图形化界面: `,n.jsx(t.code,{children:`SwingUtilities.invokeLater(Runnable MyTask)`})]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">EventQueue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">invokeLater</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Runnable</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    Statements</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`指定布局 (Layout)`}),`
`]}),`
`,n.jsx(t.p,{children:`以下可合成一个方法:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`创建组件(`,n.jsx(t.code,{children:`Component`}),`)`]}),`
`,n.jsxs(t.li,{children:[`添加组件(`,n.jsx(t.code,{children:`getContentPane.add(Component)`}),`)`]}),`
`,n.jsxs(t.li,{children:[`响应事件(`,n.jsx(t.code,{children:`Event`}),`)`]}),`
`,n.jsxs(t.li,{children:[`设置属性(`,n.jsx(t.code,{children:`size`}),`, `,n.jsx(t.code,{children:`location`}),`, `,n.jsx(t.code,{children:`bounds`}),`, `,n.jsx(t.code,{children:`locationByPlatform`}),`, `,n.jsx(t.code,{children:`title`}),`, `,n.jsx(t.code,{children:`iconImage`}),`, `,n.jsx(t.code,{children:`visible`}),`, `,n.jsx(t.code,{children:`resizable`}),`, `,n.jsx(t.code,{children:`undecorated`}),`, `,n.jsx(t.code,{children:`extendedState`}),`)`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 取得点击按钮的名字</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">itemName </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">JRadioButton</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getSource</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">())</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getText</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Source: 事件源(点击按钮事件)</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};