import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/ctype.h-CTdQ-FhM.jpg`,i={title:`C`,tags:[`Language`,`C`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`## 类型转换 [#类型转换]

### 机器码转换 [#机器码转换]

- 有符号类型转换: 进行符号扩展
- 无符号类型转换: 进行零扩展

## Types [#types]

- 可检测字符

getc、fgetc、getchar 函数可返回值(EOF 值/unsigned char 类型)

- 不可检测字符

非 EOF 值/非 unsigned char 类型(_会引发严重错误_)

![CType Functions](<`,r.src??r,`> "CType Functions")

## String [#string]

- men 系函数：操作任意字符序列
- strn 系函数：操作非空字符序列
- str 系函数：操作字符串序列('\\0')

### Strdup [#strdup]

string duplicate - \`char *strdup(string)\` 封装 allocator 细节

### Strchr and Strstr [#strchr-and-strstr]

返回字符/串在字符串中出现的位置(地址)

### Strtok [#strtok]

### Strcasecmp [#strcasecmp]

### Getopt [#getopt]

解析命令行参数, 轻松地提取以 - 或 / 开头的参数

## Float and Limits [#float-and-limits]

- 宏定义：\`CHAR/UCHAR/SCHAR/SHRT/USHRT/INT/UINT/LONG/ULONG/FLT/DBL/LDBL\`有关的\`MIN/MAX/EPSILON\`

## 联合体 [#联合体]

- 机器码 e.g. 理解 IEEE 754 标准
- 区分大/小端模式

## Pointer [#pointer]

### Error Prone [#error-prone]

\`\`\`cpp
int i = 37;
float f = *(float *)&i;

float f = 7.0;
short s = *(short *)&f;
\`\`\`

- 悬挂指针
- 未初始化
- 改写未知区域
  - 下标越界
  - 内存上溢 e.g. \`gets(string);\`
- 指针相关运算符优先级与结合性
- 返回局部变量的地址
- 重复释放内存空间
- 内存泄漏 e.g. 未释放空间/未释放部分深度空间(多维数组)
- 不能引用 void 指针指向的内存单元

### Debugging Malloc [#debugging-malloc]

Tips: 中途运用强制类型转换,使得 void 指针可以执行指针加减运算

\`\`\`cpp
void *target = (char *)void_pointer + ...;
\`\`\`

## Generics [#generics]

### Swap [#swap]

\`\`\`cpp
void swap(void *vp1, void *vp2, int size) {
    char buffer[size];
    memcpy(buffer, vp1, size);
    memcpy(vp1, vp2, size);
    memcpy(vp2, buffer, size);
}
\`\`\`

### Search [#search]

\`\`\`cpp
void *lsearch(void *key, void *base, int n, int elemSize,
  int (*cmp_fn)(void *, void *)) {
    for (int i = 0;i < n;i++) {
        void * elemAddr = (char *)base + i * elemSize;
        if (cmp_fn(key, elemAddr) == 0) {
            return elemAddr;
        }
    }

    return NULL;
}
\`\`\`

\`\`\`cpp
int IntCmp(void *elem1, void *elem2) {
    int *ip1 = (int *)elem1;
    int *ip2 = (int *)elem2;
    return *ip1 - *ip2;
}
\`\`\`

\`\`\`cpp
int array[] = {4, 2, 3, 7, 11, 6},
    size = 6,
    target = 7;

// 应进行强制类型转换
int * found = (int *)lsearch(&target, array, 6, sizeof(int), IntCmp);

if (found == NULL) {
    printf("Not Found");
} else {
    printf("Found");
}
\`\`\`

\`\`\`cpp
int StrCmp(void *vp1, void *vp2) {
    // 必须进行强制类型转换
    char *s1 = *(char **)vp1;
    char *s2 = *(char **)vp2;
    return strcmp(s1, s2);
}
\`\`\`

\`\`\`cpp
char *notes[] = {"Ab", "F#", "B", "Gb", "D"},
    *target = "Eb";
char ** found = lsearch(&target, notes, 5, sizeof(char *), StrCmp);
\`\`\`

### Stack [#stack]

\`\`\`cpp
typedef struct {
    void *elements;
    int elemSize;
    int logLen;
    int allocLen;
} stack;

void StackNew(stack *s, int elemSize);
void StackDispose(stack *s);
void StackPush(stack *s, void *elemAddr);
void StackPop(stack *s, void *elemAddr);
\`\`\`

\`\`\`cpp
void StackNew(stack *s, int elemSize) {
    // 参数合法性检查
    if (s->elemSize <= 0) {
        perror("ElemSize <= 0");
        return;
    }

    s->elemSize = elemSize;
    s->logLen = 0;
    s->allocLen = 4;
    s->elements = (int *)malloc(s->allocLen * elemSize);

    // NULL检查
    if (s->elements == NULL) {
        perror("No Mem");
        exit(0);
    }
}

void StackPush(stack *s, void *elemAddr) {
    // 满栈检查
    if (s->logLen == s->allocLen) {
        s->allocLen *= 2;
        s->elements = (int *)malloc(s->elements, s->allocLen * s->elemSize);
    }

    void *target = (char *)s->elements + s->logLen * s->elemSize;
    memcpy(target, elemAddr, s->elemSize);
    s->logLen++;
}

void StackPop(stack *s, void *elemAddr) {
    // 空栈检查
    if (s->logLen == 0) {
        perror("Empty Stack");
        return;
    }

    s->logLen--;
    void *source = (char *)s->elements + s->logLen * s->elemSize;
    memcpy(elemAddr, source, s->elemSize);
}
\`\`\`

## Memory [#memory]

### Memset [#memset]

### Free [#free]

**free 函数会回退 4/8 字节，取出 heap 块的长度/信息,根据此信息进行 heap 块的释放.**

## Locale [#locale]

- 实现时间/单位/货币等一系列的国际化
- 常用函数

\`\`\`cpp
_CRTIMP char * __cdecl setlocale(int, const char *);
_CRTIMP struct lconv * __cdecl localeconv(void);
\`\`\`

- int 值

\`\`\`cpp
#define LC_ALL          0
#define LC_COLLATE      1
#define LC_CTYPE        2
#define LC_MONETARY     3
#define LC_NUMERIC      4
#define LC_TIME         5
\`\`\`

## Math [#math]

数学函数库(包括后缀 f(float)/l(long double))

## Process [#process]

- \`getpid()\`.
- \`wait(int *child_status)\`/\`waitpid(pid)\`.
- \`exit()\`.

### Fork and Execve [#fork-and-execve]

- fork(): 创建当前进程的拷贝
- execve(): 用另一程序的代码代替当前进程的代码
  - \`int execve(char *filename, char *argv[], char *env_p[])\`

\`\`\`cpp
void fork_exec(char *path, char *argv[]) {
    pid_t pid = fork();

    if (0 != pid) {
        printf("Parent: created a child %d\\n", pid);
    } else {
        printf("Child: exec-ing new program now\\n");
        execv(path, argv);
    }

    printf("This line printed by parent only!\\n");
}
\`\`\`

## Thread [#thread]

### PThread [#pthread]

\`\`\`cpp
typedef unsigned long int pthread_t;

/**
 * create thread
 * @param  {指向线程标识符的指针}   pthread_t *__thread
 * @param  {设置线程属性}         __const pthread_attr_t *__attr
 * @param  {线程运行函数的起始地址} void *(*__start_routine) (void *)
 * @param  {运行函数的参数}        void *__arg
 */
extern int pthread_create __P ((
  pthread_t *__thread,
  __const pthread_attr_t *__attr,
  void *(*__start_routine) (void *)， void *__arg)
);

/**
 * 等待线程
 * @param  {被等待的线程标识符}                              pthread_t __th
 * @param  {一个用户定义的指针，它可以用来存储被等待线程的返回值} void **__thread_return
 */
extern int pthread_join __P ((pthread_t __th, void **__thread_return));

/**
 * 退出线程
 * @param  {函数的返回代码} (void *__retval)) __attribute__ ((__noreturn__)
 */
extern void pthread_exit __P ((void *__retval)) __attribute__ ((__noreturn__));

// 一个线程不能被多个线程等待，否则第一个接收到信号的线程成功返回，其余调用pthread_join的线程则返回错误代码 ESRCH

// 以下为互斥锁相关函数

pthread_mutex_init
pthread_mutexattr_init

/**
 * 设置属性 pshared
 * PTHREAD_PROCESS_PRIVATE
 * PTHREAD_PROCESS_SHARED
 */
pthread_mutexattr_setpshared

/**
 * 设置互斥锁类型
 * PTHREAD_MUTEX_NORMAL
 * PTHREAD_MUTEX_ERRORCHECK
 * PTHREAD_MUTEX_RECURSIVE
 * PTHREAD_MUTEX_DEFAULT
 */
pthread_mutexattr_settype

pthread_mutex_lock
pthread_mutex_unlock
pthread_delay_np
\`\`\`

\`\`\`cpp
InitThreadPackage;
ThreadNew;
ThreadSleep;
RunAllThreads;
SemaphoreNew(int > 0);
SemaphoreWait(lock);
SemaphoreSignal(lock);
\`\`\`

### Semaphore [#semaphore]

- 哲学家就餐问题
- 将 Semaphore 变量的值在允许范围内(不至于使得线程锁失效)使得其取最大值，减少线程阻塞
- EmptyBuf 8, FullBuf 0
- 双向通信，互相唤醒 - \`Writer:sw(empty),ss(full);\` \`Reader:sw(full),ss(empty);\`

\`\`\`cpp
void SellTickets(int agent, int *ticketsNum, Semaphore lock) {
  while (true) {
    // 当 lock == 0 时,当前进程阻塞, 等待 lock > 0
    // 当 lock > 0 时, 当前进程继续进行, 并且 lock--
    SemaphoreWait(lock);

    if (*ticketsNum == 0) break;  // 票已售磬

    (*ticketsNum)--;  // 售出一张票
    printf("Sell One Ticket.\\n");

    // lock++ 使得 lock > 0
    // 若有其他进程调用了SemaphoreWait, 且因之前 lock == 0 而被阻塞, 则此时其他进程可继续进行
    SemaphoreSignal(lock);
  }

    // break to here
  // 作用同循环内的 Signal 函数
  SemaphoreSignal(lock);
}
\`\`\`

## Exceptions [#exceptions]

perror(string) - 用来将上一个函数发生错误的原因输出到标准设备(stderr)

## Errno [#errno]

- errno 的值在程序启动时为零，但是不会被任何库函数设为零

\`\`\`cpp
errno = 0;
y = sqrt(x);
if (errno != 0) {
    printf("invalid x : %e\\n", x);
}
\`\`\`

\`\`\`cpp
#ifndef _I386_ERRNO_H
#define _I386_ERRNO_H
#define EPERM 1 /* Operation not permitted */
#define ENOENT 2 /* No such file or directory */
#define ESRCH 3 /* No such process */
#define EINTR 4 /* Interrupted system call */
#define EIO 5 /* I/O error */
#define ENXIO 6 /* No such device or address */
#define E2BIG 7 /* Arg list too long */
#define ENOEXEC 8 /* Exec format error */
#define EBADF 9 /* Bad file number */
#define ECHILD 10 /* No child processes */
#define EAGAIN 11 /* Try again */
#define ENOMEM 12 /* Out of memory */
#define EACCES 13 /* Permission denied */
#define EFAULT 14 /* Bad address */
#define ENOTBLK 15 /* Block device required */
#define EBUSY 16 /* Device or resource busy */
#define EEXIST 17 /* File exists */
#define EXDEV 18 /* Cross-device link */
#define ENODEV 19 /* No such device */
#define ENOTDIR 20 /* Not a directory */
#define EISDIR 21 /* Is a directory */
#define EINVAL 22 /* Invalid argument */
#define ENFILE 23 /* File table overflow */
#define EMFILE 24 /* Too many open files */
#define ENOTTY 25 /* Not a typewriter */
#define ETXTBSY 26 /* Text file busy */
#define EFBIG 27 /* File too large */
#define ENOSPC 28 /* No space left on device */
#define ESPIPE 29 /* Illegal seek */
#define EROFS 30 /* Read-only file system */
#define EMLINK 31 /* Too many links */
#define EPIPE 32 /* Broken pipe */
#define EDOM 33 /* Math argument out of domain of func */
#define ERANGE 34 /* Math result not representable */
#define EDEADLK 35 /* Resource deadlock would occur */
#define ENAMETOOLONG 36 /* File name too long */
#define ENOLCK 37 /* No record locks available */
#define ENOSYS 38 /* Function not implemented */
#define ENOTEMPTY 39 /* Directory not empty */
#define ELOOP 40 /* Too many symbolic links encountered */
#define EWOULDBLOCK EAGAIN /* Operation would block */
#define ENOMSG 42 /* No message of desired type */
#define EIDRM 43 /* Identifier removed */
#define ECHRNG 44 /* Channel number out of range */
#define EL2NSYNC 45 /* Level 2 not synchronized */
#define EL3HLT 46 /* Level 3 halted */
#define EL3RST 47 /* Level 3 reset */
#define ELNRNG 48 /* Link number out of range */
#define EUNATCH 49 /* Protocol driver not attached */
#define ENOCSI 50 /* No CSI structure available */
#define EL2HLT 51 /* Level 2 halted */
#define EBADE 52 /* Invalid exchange */
#define EBADR 53 /* Invalid request descriptor */
#define EXFULL 54 /* Exchange full */
#define ENOANO 55 /* No anode */
#define EBADRQC 56 /* Invalid request code */
#define EBADSLT 57 /* Invalid slot */
#define EDEADLOCK EDEADLK
#define EBFONT 59 /* Bad font file format */
#define ENOSTR 60 /* Device not a stream */
#define ENODATA 61 /* No data available */
#define ETIME 62 /* Timer expired */
#define ENOSR 63 /* Out of streams resources */
#define ENONET 64 /* Machine is not on the network */
#define ENOPKG 65 /* Package not installed */
#define EREMOTE 66 /* Object is remote */
#define ENOLINK 67 /* Link has been severed */
#define EADV 68 /* Advertise error */
#define ESRMNT 69 /* Srmount error */
#define ECOMM 70 /* Communication error on send */
#define EPROTO 71 /* Protocol error */
#define EMULTIHOP 72 /* Multi hop attempted */
#define EDOTDOT 73 /* RFS specific error */
#define EBADMSG 74 /* Not a data message */
#define EOVERFLOW 75 /* Value too large for defined data type */
#define ENOTUNIQ 76 /* Name not unique on network */
#define EBADFD 77 /* File descriptor in bad state */
#define EREMCHG 78 /* Remote address changed */
#define ELIBACC 79 /* Can not access a needed shared library */
#define ELIBBAD 80 /* Accessing a corrupted shared library */
#define ELIBSCN 81 /* .lib section in a.out corrupted */
#define ELIBMAX 82 /* Attempting to link in too many shared libraries */
#define ELIBEXEC 83 /* Cannot exec a shared library directly */
#define EILSEQ 84 /* Illegal byte sequence */
#define ERESTART 85 /* Interrupted system call should be restarted */
#define ESTRPIPE 86 /* Streams pipe error */
#define EUSERS 87 /* Too many users */
#define ENOTSOCK 88 /* Socket operation on non-socket */
#define EDESTADDRREQ 89 /* Destination address required */
#define EMSGSIZE 90 /* Message too long */
#define EPROTOTYPE 91 /* Protocol wrong type for socket */
#define ENOPROTOOPT 92 /* Protocol not available */
#define EPROTONOSUPPORT 93 /* Protocol not supported */
#define ESOCKTNOSUPPORT 94 /* Socket type not supported */
#define EOPNOTSUPP 95 /* Operation not supported on transport endpoint */
#define EPFNOSUPPORT 96 /* Protocol family not supported */
#define EAFNOSUPPORT 97 /* Address family not supported by protocol */
#define EADDRINUSE 98 /* Address already in use */
#define EADDRNOTAVAIL 99 /* Cannot assign requested address */
#define ENETDOWN 100 /* Network is down */
#define ENETUNREACH 101 /* Network is unreachable */
#define ENETRESET 102 /* Network dropped connection because of reset */
#define ECONNABORTED 103 /* Software caused connection abort */
#define ECONNRESET 104 /* Connection reset by peer */
#define ENOBUFS 105 /* No buffer space available */
#define EISCONN 106 /* Transport endpoint is already connected */
#define ENOTCONN 107 /* Transport endpoint is not connected */
#define ESHUTDOWN 108 /* Cannot send after transport endpoint shutdown */
#define ETOOMANYREFS 109 /* Too many references: cannot splice */
#define ETIMEDOUT 110 /* Connection timed out */
#define ECONNREFUSED 111 /* Connection refused */
#define EHOSTDOWN 112 /* Host is down */
#define EHOSTUNREACH 113 /* No route to host */
#define EALREADY 114 /* Operation already in progress */
#define EINPROGRESS 115 /* Operation now in progress */
#define ESTALE 116 /* Stale NFS file handle */
#define EUCLEAN 117 /* Structure needs cleaning */
#define ENOTNAM 118 /* Not a XENIX named type file */
#define ENAVAIL 119 /* No XENIX semaphores available */
#define EISNAM 120 /* Is a named type file */
#define EREMOTEIO 121 /* Remote I/O error */
#define EDQUOT 122 /* Quota exceeded */
#define ENOMEDIUM 123 /* No medium found */
#define EMEDIUMTYPE 124 /* Wrong medium type */
#endif
\`\`\`

## I/O [#io]

### String Scanf [#string-scanf]

可以用作简易匹配读取函数

\`\`\`cpp
// 提取除 http:// 外的字符串
sscanf(buf, "http://%s", url_part);
\`\`\`

## SetJMP [#setjmp]

- 常用函数

\`\`\`cpp
int setjmp(jmp_buf env);
void longjmp(jmp_buf env, int val);
\`\`\`

- 使用：用于 if/else、loop、switch 语句
  1. 直接调用 setjmp 函数时，返回值为 0;
  2. 调用 longjmp 函数时，若 val 值不为 0,则跳转至上次 setjmp 返回值为 0 处，继续向后执行语句
- 功能
  1. 实现非本地(局部)跳转(跨越多层函数调用栈进行跳转)
  2. 实现类 Java 异常机制(异常抛出及捕获)

## Signal [#signal]

信号处理程序中所有数据应为 volatile 类型

\`\`\`cpp
_CRTIMP int __cdecl raise(int);
_CRTIMP void (__cdecl * __cdecl signal(int, void (__cdecl *)(int)))(int);
\`\`\`

## Stdarg [#stdarg]

用于编写可变参数函数

\`\`\`cpp
void printargs(int arg1, ...) /* 输出所有int类型的参数，直到-1结束 */
{
    va_list ap;
    int i;
    va_start(ap, arg1);
    for (i = arg1; i != -1; i = va_arg(ap, int))
    printf("%d ", i);
    va_end(ap);
    putchar('\\n');

}
\`\`\`

## Stddef [#stddef]

- 宏
  - NULL Null 指针常量
  - \`offsetof(type, member-designator)\`
    获得字段在结构体中的偏移量
- 类型
  - \`ptrdiff_t\`
    带符号的整数类型, 用来表示指针相减的结果类型
  - \`wchar_t\`
    宽字符类型
  - \`size_t\`
    无符号整数类型, 用来表示 sizeof 操作符的结果类型

## Assert [#assert]

- 关闭断言

\`\`\`cpp
#define NDEBUG
#include <assert.h>
\`\`\`

- 开启断言

\`\`\`cpp
#undef NDEBUG
#include <assert.h>
\`\`\`

## GCC [#gcc]

- -E: cpp(c preprocessor) 预处理 => .i
- -S: cll 编译 => .s
- -c: as(assemble) 汇编 => .o
- -time Time the execution of each subprocess
- \`-std=<standard>\` Assume that the input sources are for \`<standard>\`
- \`-B <directory>\` Add \`<directory>\` to the compiler's search paths
- -v Display the programs invoked by the compiler
- \`-o <file>\` Place the output into \`<file>\`
- -shared Create a shared library
- \`-Wall\`
- \`-v --help\`

## GDB [#gdb]

### Commands [#commands]

- r(run)
- l(list)
- b(break)
  - b line_num
  - b filename:line_num
- display/format address

e.g. \`display $pc\`/\`i $pc\`.

- t 按二进制格式显示变量.
- d 按十进制格式显示变量.
- o 按八进制格式显示变量.
- u 按十六进制格式显示无符号整型.
- x 按十六进制格式显示变量.
- a 按十六进制格式显示变量.
- f 按浮点数格式显示变量.
- c 按字符格式显示变量.
- s 按字符串格式显示变量.
- disas 显示汇编代码.
- x /num-size-format \`$pc\`/rsp/rbp.

e.g. size:w(2 字节) format:x/d/s(十六进制/十进制/字符串)
2wx

- examine - 查看内存
  n、f、u 是可选的参数
  - n 是一个正整数，表示显示内存的长度，也就是说从当前地址向后显示几个地址的内容。
  - f 表示显示的格式，参见上面。如果地址所指的是字符串，那么格式可以是 s，如果地十是指令地址，那么格式可以是 i。
  - u 表示从当前地址往后请求的字节数，如果不指定的话，GDB 默认是 4 个 bytes.
    u 参数可以用下面的字符来代替，b 表示单字节，h 表示双字节，w 表示四字节，g 表示八字节.
    当我们指定了字节长度后，GDB 会从指内存定的内存地址开始，读写指定字节，并把其当作一个值取出来.
    表示一个内存地址.

> 命令：x/3uh 0x54320 表示，从内存地址 0x54320 读取内容，h 表示以双字节为一个单位，3 表示三个单位，u 表示按十六进制显示。

- s step into
  - step1 下一条汇编指令
- n next line
- p print
- q quit
- up last stack
- bt(back trace) function stack 显示堆栈回溯信息
- info breakpoints/register

### Set [#set]

- set disassembly
- set variable

### Shell [#shell]

shell command

### Core Dump [#core-dump]

\`\`\`bash
ulimit -c unlimited
gdb -c core_file_path target_exe_path
\`\`\`

### Disasm [#disasm]

- CS Segment

\`\`\`bash
(gdb) disass
(gdb) x/i
(gdb) x/5i $pc
(gdb) ni/si
\`\`\`

- Registers

\`\`\`bash
(gdb) i r
(gdb) i r a
(gdb) i r ds
\`\`\`

- DS Segment
- SS Segment

### Stack Frame [#stack-frame]

\`\`\`bash
(gdb) bt
(gdb) frame n
(gdb) info locals
\`\`\`

## Style Guide [#style-guide]

### Abbreviations [#abbreviations]

| 原词           | 缩写        |
| :------------- | :---------- |
| addition       | add         |
| answer         | ans         |
| array          | arr         |
| average        | avg         |
| buffer         | buf 或 buff |
| capture        | cap 或 capt |
| check          | chk         |
| count          | cnt         |
| column         | col         |
| control        | ctrl        |
| decode         | dec         |
| define         | def         |
| delete         | del         |
| destination    | dst 或 dest |
| display        | disp        |
| division       | div         |
| encode         | enc         |
| environment    | env         |
| error          | err         |
| float          | flt         |
| frequency      | freq        |
| header         | hdr         |
| index          | idx         |
| image          | img         |
| increment      | inc         |
| initialize     | init        |
| iteration      | itr         |
| length         | len         |
| memory         | mem         |
| middle         | mid         |
| make           | mk          |
| message        | msg         |
| multiplication | mul         |
| number         | num         |
| operand        | opnd        |
| optimization   | opt         |
| operator       | optr        |
| packet         | pkt         |
| position       | pos         |
| previous       | pre/prev    |
| payload        | type        |
| pointer        | ptr/pt      |
| return         | code        |
| record         | rcd/rc      |
| receive        | recv        |
| result         | res         |
| return         | ret         |
| source         | src         |
| stack          | stk         |
| string         | str         |
| subtraction    | sub         |
| table          | tab         |
| temporary      | tmp 或 temp |
| total          | tot         |
| time           | stamp       |
| value          | val         |

### Macro [#macro]

尽量添加足够的括号,减少宏定义的二义性:

- \`#\`: 字符串化
- \`##\`: 强制连接符
- \`do { ... } while (0)\`: 防止语法错误

## Best Practices [#best-practices]

### Header File [#header-file]

防止其他文件重复 \`#include\` 本文件

\`\`\`cpp
#ifndef MONGOOSE_HEADER_INCLUDED
#define MONGOOSE_HEADER_INCLUDED

/*.................................
 * do something here
 *.................................
 */

#endif /* MONGOOSE_HEADER_INCLUDED */
\`\`\`

- 除了全局共享静态变量外, 头文件中的定义不允许申请实际的内存单元.
- 缺少标准库头文件:
  - 缺少函数原型: **链接成功**, 链接器自动装载库函数，不影响程序执行 **只警告，不报错**
  - 缺少宏定义: **链接失败**, 宏定义会被识别为函数，但链接器查找不到相应库函数
  - 覆盖标准库函数原型:
    - 定义过多参数原型，调用时传入过多参数，函数正确执行(无视多余参数)
    - 定义缺少参数原型，调用时传入不完整参数，函数错误执行，误把 0xc(%ebp)，0x10(%ebp)，…等更多内存单元当作函数参数

### 检查 [#检查]

#### 边界检查 [#边界检查]

- 空/满栈检查
- 参数合法性检查 e.g. elemSize > 0 检查

#### 指针检查 [#指针检查]

- Alloctor 失败，需添加 NULL 检查:
  - assert
  - exit

## Library [#library]

- 用于创建代码文档资料的 NDoc
- 用于生成解决方案的 NAnt
- 用于生成代码的 CodeSmith
- 用于监视代码的 FxCop
- 用于编译少量代码的 Snippet Compiler
- 两种不同的转换器工具：ASP.NET 版本转换器和 Visual Studio .NET 项目转换器
- 用于生成正则表达式的 Regulator
- 用于分析程序集的 .NET Reflector
- 用于单元测试的 NUnit
- Valgrind: 内存分析工具.
`]}):null}var o=e=>[{content:`类型转换`,id:`类型转换`},{content:`机器码转换`,id:`机器码转换`},{content:`有符号类型转换: 进行符号扩展`},{content:`无符号类型转换: 进行零扩展`},{content:`Types`,id:`types`},{content:`可检测字符`},{content:`getc、fgetc、getchar 函数可返回值(EOF 值/unsigned char 类型)`},{content:`不可检测字符`},{content:`非 EOF 值/非 unsigned char 类型(_会引发严重错误_)`},{content:`String`,id:`string`},{content:`men 系函数：操作任意字符序列`},{content:`strn 系函数：操作非空字符序列`},{content:`str 系函数：操作字符串序列('\\0')`},{content:`Strdup`,id:`strdup`},{content:"string duplicate - `char *strdup(string)` 封装 allocator 细节"},{content:`Strchr and Strstr`,id:`strchr-and-strstr`},{content:`返回字符/串在字符串中出现的位置(地址)`},{content:`Strtok`,id:`strtok`},{content:`Strcasecmp`,id:`strcasecmp`},{content:`Getopt`,id:`getopt`},{content:`解析命令行参数, 轻松地提取以 - 或 / 开头的参数`},{content:`Float and Limits`,id:`float-and-limits`},{content:"宏定义：`CHAR/UCHAR/SCHAR/SHRT/USHRT/INT/UINT/LONG/ULONG/FLT/DBL/LDBL`有关的`MIN/MAX/EPSILON`"},{content:`联合体`,id:`联合体`},{content:`机器码 e.g. 理解 IEEE 754 标准`},{content:`区分大/小端模式`},{content:`Pointer`,id:`pointer`},{content:`Error Prone`,id:`error-prone`},{content:`悬挂指针`},{content:`未初始化`},{content:`改写未知区域`},{content:`下标越界`},{content:"内存上溢 e.g. `gets(string);`"},{content:`指针相关运算符优先级与结合性`},{content:`返回局部变量的地址`},{content:`重复释放内存空间`},{content:`内存泄漏 e.g. 未释放空间/未释放部分深度空间(多维数组)`},{content:`不能引用 void 指针指向的内存单元`},{content:`Debugging Malloc`,id:`debugging-malloc`},{content:`Tips: 中途运用强制类型转换,使得 void 指针可以执行指针加减运算`},{content:`Generics`,id:`generics`},{content:`Swap`,id:`swap`},{content:`Search`,id:`search`},{content:`Stack`,id:`stack`},{content:`Memory`,id:`memory`},{content:`Memset`,id:`memset`},{content:`Free`,id:`free`},{content:`**free 函数会回退 4/8 字节，取出 heap 块的长度/信息,根据此信息进行 heap 块的释放.**`},{content:`Locale`,id:`locale`},{content:`实现时间/单位/货币等一系列的国际化`},{content:`常用函数`},{content:`int 值`},{content:`Math`,id:`math`},{content:`数学函数库(包括后缀 f(float)/l(long double))`},{content:`Process`,id:`process`},{content:"`getpid()`."},{content:"`wait(int *child_status)`/`waitpid(pid)`."},{content:"`exit()`."},{content:`Fork and Execve`,id:`fork-and-execve`},{content:`fork(): 创建当前进程的拷贝`},{content:`execve(): 用另一程序的代码代替当前进程的代码`},{content:"`int execve(char *filename, char *argv[], char *env_p[])`"},{content:`Thread`,id:`thread`},{content:`PThread`,id:`pthread`},{content:`Semaphore`,id:`semaphore`},{content:`哲学家就餐问题`},{content:`将 Semaphore 变量的值在允许范围内(不至于使得线程锁失效)使得其取最大值，减少线程阻塞`},{content:`EmptyBuf 8, FullBuf 0`},{content:"双向通信，互相唤醒 - `Writer:sw(empty),ss(full);` `Reader:sw(full),ss(empty);`"},{content:`Exceptions`,id:`exceptions`},{content:`perror(string) - 用来将上一个函数发生错误的原因输出到标准设备(stderr)`},{content:`Errno`,id:`errno`},{content:`errno 的值在程序启动时为零，但是不会被任何库函数设为零`},{content:`I/O`,id:`io`},{content:`String Scanf`,id:`string-scanf`},{content:`可以用作简易匹配读取函数`},{content:`SetJMP`,id:`setjmp`},{content:`常用函数`},{content:`使用：用于 if/else、loop、switch 语句`},{content:`直接调用 setjmp 函数时，返回值为 0;`},{content:`调用 longjmp 函数时，若 val 值不为 0,则跳转至上次 setjmp 返回值为 0 处，继续向后执行语句`},{content:`功能`},{content:`实现非本地(局部)跳转(跨越多层函数调用栈进行跳转)`},{content:`实现类 Java 异常机制(异常抛出及捕获)`},{content:`Signal`,id:`signal`},{content:`信号处理程序中所有数据应为 volatile 类型`},{content:`Stdarg`,id:`stdarg`},{content:`用于编写可变参数函数`},{content:`Stddef`,id:`stddef`},{content:`宏`},{content:`NULL Null 指针常量`},{content:"`offsetof(type, member-designator)`\n获得字段在结构体中的偏移量"},{content:`类型`},{content:"`ptrdiff_t`\n带符号的整数类型, 用来表示指针相减的结果类型"},{content:"`wchar_t`\n宽字符类型"},{content:"`size_t`\n无符号整数类型, 用来表示 sizeof 操作符的结果类型"},{content:`Assert`,id:`assert`},{content:`关闭断言`},{content:`开启断言`},{content:`GCC`,id:`gcc`},{content:`-E: cpp(c preprocessor) 预处理 => .i`},{content:`-S: cll 编译 => .s`},{content:`-c: as(assemble) 汇编 => .o`},{content:`-time Time the execution of each subprocess`},{content:"`-std=<standard>` Assume that the input sources are for `<standard>`"},{content:"`-B <directory>` Add `<directory>` to the compiler's search paths"},{content:`-v Display the programs invoked by the compiler`},{content:"`-o <file>` Place the output into `<file>`"},{content:`-shared Create a shared library`},{content:"`-Wall`"},{content:"`-v --help`"},{content:`GDB`,id:`gdb`},{content:`Commands`,id:`commands`},{content:`r(run)`},{content:`l(list)`},{content:`b(break)`},{content:`b line_num`},{content:`b filename:line_num`},{content:`display/format address`},{content:"e.g. `display $pc`/`i $pc`."},{content:`t 按二进制格式显示变量.`},{content:`d 按十进制格式显示变量.`},{content:`o 按八进制格式显示变量.`},{content:`u 按十六进制格式显示无符号整型.`},{content:`x 按十六进制格式显示变量.`},{content:`a 按十六进制格式显示变量.`},{content:`f 按浮点数格式显示变量.`},{content:`c 按字符格式显示变量.`},{content:`s 按字符串格式显示变量.`},{content:`disas 显示汇编代码.`},{content:"x /num-size-format `$pc`/rsp/rbp."},{content:`e.g. size:w(2 字节) format:x/d/s(十六进制/十进制/字符串)
2wx`},{content:`examine - 查看内存
n、f、u 是可选的参数`},{content:`n 是一个正整数，表示显示内存的长度，也就是说从当前地址向后显示几个地址的内容。`},{content:`f 表示显示的格式，参见上面。如果地址所指的是字符串，那么格式可以是 s，如果地十是指令地址，那么格式可以是 i。`},{content:`u 表示从当前地址往后请求的字节数，如果不指定的话，GDB 默认是 4 个 bytes.
u 参数可以用下面的字符来代替，b 表示单字节，h 表示双字节，w 表示四字节，g 表示八字节.
当我们指定了字节长度后，GDB 会从指内存定的内存地址开始，读写指定字节，并把其当作一个值取出来.
表示一个内存地址.`},{content:`> 命令：x/3uh 0x54320 表示，从内存地址 0x54320 读取内容，h 表示以双字节为一个单位，3 表示三个单位，u 表示按十六进制显示。`},{content:`s step into`},{content:`step1 下一条汇编指令`},{content:`n next line`},{content:`p print`},{content:`q quit`},{content:`up last stack`},{content:`bt(back trace) function stack 显示堆栈回溯信息`},{content:`info breakpoints/register`},{content:`Set`,id:`set`},{content:`set disassembly`},{content:`set variable`},{content:`Shell`,id:`shell`},{content:`shell command`},{content:`Core Dump`,id:`core-dump`},{content:`Disasm`,id:`disasm`},{content:`CS Segment`},{content:`Registers`},{content:`DS Segment`},{content:`SS Segment`},{content:`Stack Frame`,id:`stack-frame`},{content:`Style Guide`,id:`style-guide`},{content:`Abbreviations`,id:`abbreviations`},{content:`| 原词       | 缩写  |
| -------- | --- |
| addition | add |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| answer | ans |`,table:`table-0`},{content:`| 原词    | 缩写  |
| ----- | --- |
| array | arr |`,table:`table-0`},{content:`| 原词      | 缩写  |
| ------- | --- |
| average | avg |`,table:`table-0`},{content:`| 原词     | 缩写         |
| ------ | ---------- |
| buffer | buf 或 buff |`,table:`table-0`},{content:`| 原词      | 缩写         |
| ------- | ---------- |
| capture | cap 或 capt |`,table:`table-0`},{content:`| 原词    | 缩写  |
| ----- | --- |
| check | chk |`,table:`table-0`},{content:`| 原词    | 缩写  |
| ----- | --- |
| count | cnt |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| column | col |`,table:`table-0`},{content:`| 原词      | 缩写   |
| ------- | ---- |
| control | ctrl |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| decode | dec |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| define | def |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| delete | del |`,table:`table-0`},{content:`| 原词          | 缩写         |
| ----------- | ---------- |
| destination | dst 或 dest |`,table:`table-0`},{content:`| 原词      | 缩写   |
| ------- | ---- |
| display | disp |`,table:`table-0`},{content:`| 原词       | 缩写  |
| -------- | --- |
| division | div |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| encode | enc |`,table:`table-0`},{content:`| 原词          | 缩写  |
| ----------- | --- |
| environment | env |`,table:`table-0`},{content:`| 原词    | 缩写  |
| ----- | --- |
| error | err |`,table:`table-0`},{content:`| 原词    | 缩写  |
| ----- | --- |
| float | flt |`,table:`table-0`},{content:`| 原词        | 缩写   |
| --------- | ---- |
| frequency | freq |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| header | hdr |`,table:`table-0`},{content:`| 原词    | 缩写  |
| ----- | --- |
| index | idx |`,table:`table-0`},{content:`| 原词    | 缩写  |
| ----- | --- |
| image | img |`,table:`table-0`},{content:`| 原词        | 缩写  |
| --------- | --- |
| increment | inc |`,table:`table-0`},{content:`| 原词         | 缩写   |
| ---------- | ---- |
| initialize | init |`,table:`table-0`},{content:`| 原词        | 缩写  |
| --------- | --- |
| iteration | itr |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| length | len |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| memory | mem |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| middle | mid |`,table:`table-0`},{content:`| 原词   | 缩写  |
| ---- | --- |
| make | mk  |`,table:`table-0`},{content:`| 原词      | 缩写  |
| ------- | --- |
| message | msg |`,table:`table-0`},{content:`| 原词             | 缩写  |
| -------------- | --- |
| multiplication | mul |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| number | num |`,table:`table-0`},{content:`| 原词      | 缩写   |
| ------- | ---- |
| operand | opnd |`,table:`table-0`},{content:`| 原词           | 缩写  |
| ------------ | --- |
| optimization | opt |`,table:`table-0`},{content:`| 原词       | 缩写   |
| -------- | ---- |
| operator | optr |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| packet | pkt |`,table:`table-0`},{content:`| 原词       | 缩写  |
| -------- | --- |
| position | pos |`,table:`table-0`},{content:`| 原词       | 缩写       |
| -------- | -------- |
| previous | pre/prev |`,table:`table-0`},{content:`| 原词      | 缩写   |
| ------- | ---- |
| payload | type |`,table:`table-0`},{content:`| 原词      | 缩写     |
| ------- | ------ |
| pointer | ptr/pt |`,table:`table-0`},{content:`| 原词     | 缩写   |
| ------ | ---- |
| return | code |`,table:`table-0`},{content:`| 原词     | 缩写     |
| ------ | ------ |
| record | rcd/rc |`,table:`table-0`},{content:`| 原词      | 缩写   |
| ------- | ---- |
| receive | recv |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| result | res |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| return | ret |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| source | src |`,table:`table-0`},{content:`| 原词    | 缩写  |
| ----- | --- |
| stack | stk |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| string | str |`,table:`table-0`},{content:`| 原词          | 缩写  |
| ----------- | --- |
| subtraction | sub |`,table:`table-0`},{content:`| 原词    | 缩写  |
| ----- | --- |
| table | tab |`,table:`table-0`},{content:`| 原词        | 缩写         |
| --------- | ---------- |
| temporary | tmp 或 temp |`,table:`table-0`},{content:`| 原词    | 缩写  |
| ----- | --- |
| total | tot |`,table:`table-0`},{content:`| 原词   | 缩写    |
| ---- | ----- |
| time | stamp |`,table:`table-0`},{content:`| 原词    | 缩写  |
| ----- | --- |
| value | val |`,table:`table-0`},{content:`Macro`,id:`macro`},{content:`尽量添加足够的括号,减少宏定义的二义性:`},{content:"`#`: 字符串化"},{content:"`##`: 强制连接符"},{content:"`do { ... } while (0)`: 防止语法错误"},{content:`Best Practices`,id:`best-practices`},{content:`Header File`,id:`header-file`},{content:"防止其他文件重复 `#include` 本文件"},{content:`除了全局共享静态变量外, 头文件中的定义不允许申请实际的内存单元.`},{content:`缺少标准库头文件:`},{content:`缺少函数原型: **链接成功**, 链接器自动装载库函数，不影响程序执行 **只警告，不报错**`},{content:`缺少宏定义: **链接失败**, 宏定义会被识别为函数，但链接器查找不到相应库函数`},{content:`覆盖标准库函数原型:`},{content:`定义过多参数原型，调用时传入过多参数，函数正确执行(无视多余参数)`},{content:`定义缺少参数原型，调用时传入不完整参数，函数错误执行，误把 0xc(%ebp)，0x10(%ebp)，…等更多内存单元当作函数参数`},{content:`检查`,id:`检查`},{content:`边界检查`,id:`边界检查`},{content:`空/满栈检查`},{content:`参数合法性检查 e.g. elemSize > 0 检查`},{content:`指针检查`,id:`指针检查`},{content:`Alloctor 失败，需添加 NULL 检查:`},{content:`assert`},{content:`exit`},{content:`Library`,id:`library`},{content:`用于创建代码文档资料的 NDoc`},{content:`用于生成解决方案的 NAnt`},{content:`用于生成代码的 CodeSmith`},{content:`用于监视代码的 FxCop`},{content:`用于编译少量代码的 Snippet Compiler`},{content:`两种不同的转换器工具：ASP.NET 版本转换器和 Visual Studio .NET 项目转换器`},{content:`用于生成正则表达式的 Regulator`},{content:`用于分析程序集的 .NET Reflector`},{content:`用于单元测试的 NUnit`},{content:`Valgrind: 内存分析工具.`}],s=e=>[{depth:2,url:`#类型转换`,title:n.jsx(n.Fragment,{children:`类型转换`})},{depth:3,url:`#机器码转换`,title:n.jsx(n.Fragment,{children:`机器码转换`})},{depth:2,url:`#types`,title:n.jsx(n.Fragment,{children:`Types`})},{depth:2,url:`#string`,title:n.jsx(n.Fragment,{children:`String`})},{depth:3,url:`#strdup`,title:n.jsx(n.Fragment,{children:`Strdup`})},{depth:3,url:`#strchr-and-strstr`,title:n.jsx(n.Fragment,{children:`Strchr and Strstr`})},{depth:3,url:`#strtok`,title:n.jsx(n.Fragment,{children:`Strtok`})},{depth:3,url:`#strcasecmp`,title:n.jsx(n.Fragment,{children:`Strcasecmp`})},{depth:3,url:`#getopt`,title:n.jsx(n.Fragment,{children:`Getopt`})},{depth:2,url:`#float-and-limits`,title:n.jsx(n.Fragment,{children:`Float and Limits`})},{depth:2,url:`#联合体`,title:n.jsx(n.Fragment,{children:`联合体`})},{depth:2,url:`#pointer`,title:n.jsx(n.Fragment,{children:`Pointer`})},{depth:3,url:`#error-prone`,title:n.jsx(n.Fragment,{children:`Error Prone`})},{depth:3,url:`#debugging-malloc`,title:n.jsx(n.Fragment,{children:`Debugging Malloc`})},{depth:2,url:`#generics`,title:n.jsx(n.Fragment,{children:`Generics`})},{depth:3,url:`#swap`,title:n.jsx(n.Fragment,{children:`Swap`})},{depth:3,url:`#search`,title:n.jsx(n.Fragment,{children:`Search`})},{depth:3,url:`#stack`,title:n.jsx(n.Fragment,{children:`Stack`})},{depth:2,url:`#memory`,title:n.jsx(n.Fragment,{children:`Memory`})},{depth:3,url:`#memset`,title:n.jsx(n.Fragment,{children:`Memset`})},{depth:3,url:`#free`,title:n.jsx(n.Fragment,{children:`Free`})},{depth:2,url:`#locale`,title:n.jsx(n.Fragment,{children:`Locale`})},{depth:2,url:`#math`,title:n.jsx(n.Fragment,{children:`Math`})},{depth:2,url:`#process`,title:n.jsx(n.Fragment,{children:`Process`})},{depth:3,url:`#fork-and-execve`,title:n.jsx(n.Fragment,{children:`Fork and Execve`})},{depth:2,url:`#thread`,title:n.jsx(n.Fragment,{children:`Thread`})},{depth:3,url:`#pthread`,title:n.jsx(n.Fragment,{children:`PThread`})},{depth:3,url:`#semaphore`,title:n.jsx(n.Fragment,{children:`Semaphore`})},{depth:2,url:`#exceptions`,title:n.jsx(n.Fragment,{children:`Exceptions`})},{depth:2,url:`#errno`,title:n.jsx(n.Fragment,{children:`Errno`})},{depth:2,url:`#io`,title:n.jsx(n.Fragment,{children:`I/O`})},{depth:3,url:`#string-scanf`,title:n.jsx(n.Fragment,{children:`String Scanf`})},{depth:2,url:`#setjmp`,title:n.jsx(n.Fragment,{children:`SetJMP`})},{depth:2,url:`#signal`,title:n.jsx(n.Fragment,{children:`Signal`})},{depth:2,url:`#stdarg`,title:n.jsx(n.Fragment,{children:`Stdarg`})},{depth:2,url:`#stddef`,title:n.jsx(n.Fragment,{children:`Stddef`})},{depth:2,url:`#assert`,title:n.jsx(n.Fragment,{children:`Assert`})},{depth:2,url:`#gcc`,title:n.jsx(n.Fragment,{children:`GCC`})},{depth:2,url:`#gdb`,title:n.jsx(n.Fragment,{children:`GDB`})},{depth:3,url:`#commands`,title:n.jsx(n.Fragment,{children:`Commands`})},{depth:3,url:`#set`,title:n.jsx(n.Fragment,{children:`Set`})},{depth:3,url:`#shell`,title:n.jsx(n.Fragment,{children:`Shell`})},{depth:3,url:`#core-dump`,title:n.jsx(n.Fragment,{children:`Core Dump`})},{depth:3,url:`#disasm`,title:n.jsx(n.Fragment,{children:`Disasm`})},{depth:3,url:`#stack-frame`,title:n.jsx(n.Fragment,{children:`Stack Frame`})},{depth:2,url:`#style-guide`,title:n.jsx(n.Fragment,{children:`Style Guide`})},{depth:3,url:`#abbreviations`,title:n.jsx(n.Fragment,{children:`Abbreviations`})},{depth:3,url:`#macro`,title:n.jsx(n.Fragment,{children:`Macro`})},{depth:2,url:`#best-practices`,title:n.jsx(n.Fragment,{children:`Best Practices`})},{depth:3,url:`#header-file`,title:n.jsx(n.Fragment,{children:`Header File`})},{depth:3,url:`#检查`,title:n.jsx(n.Fragment,{children:`检查`})},{depth:4,url:`#边界检查`,title:n.jsx(n.Fragment,{children:`边界检查`})},{depth:4,url:`#指针检查`,title:n.jsx(n.Fragment,{children:`指针检查`})},{depth:2,url:`#library`,title:n.jsx(n.Fragment,{children:`Library`})}];function c(e){let t={blockquote:`blockquote`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`类型转换`,children:`类型转换`}),`
`,n.jsx(t.h3,{id:`机器码转换`,children:`机器码转换`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`有符号类型转换: 进行符号扩展`}),`
`,n.jsx(t.li,{children:`无符号类型转换: 进行零扩展`}),`
`]}),`
`,n.jsx(t.h2,{id:`types`,children:`Types`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`可检测字符`}),`
`]}),`
`,n.jsx(t.p,{children:`getc、fgetc、getchar 函数可返回值(EOF 值/unsigned char 类型)`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`不可检测字符`}),`
`]}),`
`,n.jsxs(t.p,{children:[`非 EOF 值/非 unsigned char 类型(`,n.jsx(t.em,{children:`会引发严重错误`}),`)`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`CType Functions`,src:r,title:`CType Functions`})}),`
`,n.jsx(t.h2,{id:`string`,children:`String`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`men 系函数：操作任意字符序列`}),`
`,n.jsx(t.li,{children:`strn 系函数：操作非空字符序列`}),`
`,n.jsx(t.li,{children:`str 系函数：操作字符串序列('\\0')`}),`
`]}),`
`,n.jsx(t.h3,{id:`strdup`,children:`Strdup`}),`
`,n.jsxs(t.p,{children:[`string duplicate - `,n.jsx(t.code,{children:`char *strdup(string)`}),` 封装 allocator 细节`]}),`
`,n.jsx(t.h3,{id:`strchr-and-strstr`,children:`Strchr and Strstr`}),`
`,n.jsx(t.p,{children:`返回字符/串在字符串中出现的位置(地址)`}),`
`,n.jsx(t.h3,{id:`strtok`,children:`Strtok`}),`
`,n.jsx(t.h3,{id:`strcasecmp`,children:`Strcasecmp`}),`
`,n.jsx(t.h3,{id:`getopt`,children:`Getopt`}),`
`,n.jsx(t.p,{children:`解析命令行参数, 轻松地提取以 - 或 / 开头的参数`}),`
`,n.jsx(t.h2,{id:`float-and-limits`,children:`Float and Limits`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`宏定义：`,n.jsx(t.code,{children:`CHAR/UCHAR/SCHAR/SHRT/USHRT/INT/UINT/LONG/ULONG/FLT/DBL/LDBL`}),`有关的`,n.jsx(t.code,{children:`MIN/MAX/EPSILON`})]}),`
`]}),`
`,n.jsx(t.h2,{id:`联合体`,children:`联合体`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`机器码 e.g. 理解 IEEE 754 标准`}),`
`,n.jsx(t.li,{children:`区分大/小端模式`}),`
`]}),`
`,n.jsx(t.h2,{id:`pointer`,children:`Pointer`}),`
`,n.jsx(t.h3,{id:`error-prone`,children:`Error Prone`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">37</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">float </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= *</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">float </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">float </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7.0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">short </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= *</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">short </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`悬挂指针`}),`
`,n.jsx(t.li,{children:`未初始化`}),`
`,n.jsxs(t.li,{children:[`改写未知区域`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`下标越界`}),`
`,n.jsxs(t.li,{children:[`内存上溢 e.g. `,n.jsx(t.code,{children:`gets(string);`})]}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`指针相关运算符优先级与结合性`}),`
`,n.jsx(t.li,{children:`返回局部变量的地址`}),`
`,n.jsx(t.li,{children:`重复释放内存空间`}),`
`,n.jsx(t.li,{children:`内存泄漏 e.g. 未释放空间/未释放部分深度空间(多维数组)`}),`
`,n.jsx(t.li,{children:`不能引用 void 指针指向的内存单元`}),`
`]}),`
`,n.jsx(t.h3,{id:`debugging-malloc`,children:`Debugging Malloc`}),`
`,n.jsx(t.p,{children:`Tips: 中途运用强制类型转换,使得 void 指针可以执行指针加减运算`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">target </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">char </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">void_pointer </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ ...</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`generics`,children:`Generics`}),`
`,n.jsx(t.h3,{id:`swap`,children:`Swap`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">swap</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vp1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vp2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">size</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    char </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">buffer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">size</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    memcpy</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">buffer</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vp1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">size</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    memcpy</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vp1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vp2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">size</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    memcpy</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vp2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">buffer</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">size</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`search`,children:`Search`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lsearch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">key</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">base</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elemSize</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  int </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cmp_fn</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elemAddr </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">char </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">base </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elemSize</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cmp_fn</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">key</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elemAddr</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elemAddr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">NULL</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">IntCmp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elem1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elem2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ip1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elem1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ip2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elem2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ip1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- *</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ip2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">array</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">11</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    size </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    target </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 应进行强制类型转换</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">found </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lsearch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">target</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">array</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">sizeof</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">IntCmp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">found </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">NULL</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    printf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Not Found&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    printf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Found&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">StrCmp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vp1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vp2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 必须进行强制类型转换</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    char </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= *</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">char </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">**</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vp1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    char </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= *</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">char </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">**</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vp2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">strcmp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">char </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">notes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Ab&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;F#&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;B&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Gb&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;D&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    *</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">target </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Eb&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">char </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">** </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">found </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lsearch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">target</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">notes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">sizeof</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">char </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">StrCmp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`stack`,children:`Stack`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typedef struct </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elements</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elemSize</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">logLen</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">allocLen</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stack</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">StackNew</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stack </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elemSize</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">StackDispose</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stack </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">StackPush</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stack </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elemAddr</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">StackPop</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stack </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elemAddr</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">StackNew</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stack </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elemSize</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 参数合法性检查</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">elemSize </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        perror</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;ElemSize &lt;= 0&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        return</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">elemSize </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elemSize</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">logLen </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">allocLen </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">elements </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">malloc</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">allocLen </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elemSize</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // NULL检查</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">elements </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">NULL</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        perror</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;No Mem&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        exit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">StackPush</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stack </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elemAddr</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 满栈检查</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">logLen </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">allocLen</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">allocLen </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">elements </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">malloc</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">elements</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">allocLen </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">elemSize</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">target </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">char </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">elements </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">logLen </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">elemSize</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    memcpy</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">target</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elemAddr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">elemSize</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">logLen</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">StackPop</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stack </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elemAddr</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 空栈检查</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">logLen </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        perror</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Empty Stack&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        return</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">logLen</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">--</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">source </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">char </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">elements </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">logLen </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">elemSize</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    memcpy</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">elemAddr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">source</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">elemSize</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`memory`,children:`Memory`}),`
`,n.jsx(t.h3,{id:`memset`,children:`Memset`}),`
`,n.jsx(t.h3,{id:`free`,children:`Free`}),`
`,n.jsx(t.p,{children:n.jsx(t.strong,{children:`free 函数会回退 4/8 字节，取出 heap 块的长度/信息,根据此信息进行 heap 块的释放.`})}),`
`,n.jsx(t.h2,{id:`locale`,children:`Locale`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`实现时间/单位/货币等一系列的国际化`}),`
`,n.jsx(t.li,{children:`常用函数`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">_CRTIMP </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">char </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">__cdecl </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setlocale</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">char </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">_CRTIMP </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">struct </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lconv </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">__cdecl </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">localeconv</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`int 值`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define LC_ALL          0</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define LC_COLLATE      1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define LC_CTYPE        2</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define LC_MONETARY     3</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define LC_NUMERIC      4</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define LC_TIME         5</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`math`,children:`Math`}),`
`,n.jsx(t.p,{children:`数学函数库(包括后缀 f(float)/l(long double))`}),`
`,n.jsx(t.h2,{id:`process`,children:`Process`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`getpid()`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`wait(int *child_status)`}),`/`,n.jsx(t.code,{children:`waitpid(pid)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`exit()`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`fork-and-execve`,children:`Fork and Execve`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`fork(): 创建当前进程的拷贝`}),`
`,n.jsxs(t.li,{children:[`execve(): 用另一程序的代码代替当前进程的代码`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`int execve(char *filename, char *argv[], char *env_p[])`})}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fork_exec</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">char </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">char </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">argv</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[]) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    pid_t pid </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fork</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pid</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        printf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Parent: created a child %d</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pid</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        printf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Child: exec-ing new program now</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        execv</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">argv</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    printf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;This line printed by parent only!</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`thread`,children:`Thread`}),`
`,n.jsx(t.h3,{id:`pthread`,children:`PThread`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">typedef </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unsigned long int </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pthread_t</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * create thread</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * @param  {指向线程标识符的指针}   pthread_t *__thread</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * @param  {设置线程属性}         __const pthread_attr_t *__attr</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * @param  {线程运行函数的起始地址} void *(*__start_routine) (void *)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * @param  {运行函数的参数}        void *__arg</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extern </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pthread_create </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">__P </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  pthread_t </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">__thread</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  __const pthread_attr_t </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">__attr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">__start_routine</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) (</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">， </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">__arg</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * 等待线程</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * @param  {被等待的线程标识符}                              pthread_t __th</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * @param  {一个用户定义的指针，它可以用来存储被等待线程的返回值} void **__thread_return</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extern </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pthread_join </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">__P </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pthread_t __th</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">**</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">__thread_return</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * 退出线程</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * @param  {函数的返回代码} (void *__retval)) __attribute__ ((__noreturn__)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extern </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pthread_exit </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">__P </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">__retval</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)) </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">__attribute__ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">__noreturn__</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 一个线程不能被多个线程等待，否则第一个接收到信号的线程成功返回，其余调用pthread_join的线程则返回错误代码 ESRCH</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 以下为互斥锁相关函数</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pthread_mutex_init</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pthread_mutexattr_init</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * 设置属性 pshared</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * PTHREAD_PROCESS_PRIVATE</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * PTHREAD_PROCESS_SHARED</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pthread_mutexattr_setpshared</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * 设置互斥锁类型</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * PTHREAD_MUTEX_NORMAL</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * PTHREAD_MUTEX_ERRORCHECK</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * PTHREAD_MUTEX_RECURSIVE</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * PTHREAD_MUTEX_DEFAULT</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pthread_mutexattr_settype</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pthread_mutex_lock</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pthread_mutex_unlock</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pthread_delay_np</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">InitThreadPackage</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ThreadNew</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ThreadSleep</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">RunAllThreads</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SemaphoreNew</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SemaphoreWait</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SemaphoreSignal</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`semaphore`,children:`Semaphore`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`哲学家就餐问题`}),`
`,n.jsx(t.li,{children:`将 Semaphore 变量的值在允许范围内(不至于使得线程锁失效)使得其取最大值，减少线程阻塞`}),`
`,n.jsx(t.li,{children:`EmptyBuf 8, FullBuf 0`}),`
`,n.jsxs(t.li,{children:[`双向通信，互相唤醒 - `,n.jsx(t.code,{children:`Writer:sw(empty),ss(full);`}),` `,n.jsx(t.code,{children:`Reader:sw(full),ss(empty);`})]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SellTickets</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">agent</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ticketsNum</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Semaphore </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 当 lock == 0 时,当前进程阻塞, 等待 lock &gt; 0</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 当 lock &gt; 0 时, 当前进程继续进行, 并且 lock--</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    SemaphoreWait</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ticketsNum </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">break</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 票已售磬</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    (</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ticketsNum</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">--</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 售出一张票</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    printf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Sell One Ticket.</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // lock++ 使得 lock &gt; 0</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 若有其他进程调用了SemaphoreWait, 且因之前 lock == 0 而被阻塞, 则此时其他进程可继续进行</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    SemaphoreSignal</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // break to here</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 作用同循环内的 Signal 函数</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  SemaphoreSignal</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`exceptions`,children:`Exceptions`}),`
`,n.jsx(t.p,{children:`perror(string) - 用来将上一个函数发生错误的原因输出到标准设备(stderr)`}),`
`,n.jsx(t.h2,{id:`errno`,children:`Errno`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`errno 的值在程序启动时为零，但是不会被任何库函数设为零`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">errno </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sqrt</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">errno </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    printf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;invalid x : %e</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#ifndef _I386_ERRNO_H</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define _I386_ERRNO_H</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EPERM 1 /* Operation not permitted */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOENT 2 /* No such file or directory */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ESRCH 3 /* No such process */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EINTR 4 /* Interrupted system call */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EIO 5 /* I/O error */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENXIO 6 /* No such device or address */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define E2BIG 7 /* Arg list too long */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOEXEC 8 /* Exec format error */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EBADF 9 /* Bad file number */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ECHILD 10 /* No child processes */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EAGAIN 11 /* Try again */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOMEM 12 /* Out of memory */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EACCES 13 /* Permission denied */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EFAULT 14 /* Bad address */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOTBLK 15 /* Block device required */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EBUSY 16 /* Device or resource busy */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EEXIST 17 /* File exists */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EXDEV 18 /* Cross-device link */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENODEV 19 /* No such device */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOTDIR 20 /* Not a directory */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EISDIR 21 /* Is a directory */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EINVAL 22 /* Invalid argument */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENFILE 23 /* File table overflow */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EMFILE 24 /* Too many open files */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOTTY 25 /* Not a typewriter */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ETXTBSY 26 /* Text file busy */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EFBIG 27 /* File too large */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOSPC 28 /* No space left on device */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ESPIPE 29 /* Illegal seek */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EROFS 30 /* Read-only file system */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EMLINK 31 /* Too many links */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EPIPE 32 /* Broken pipe */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EDOM 33 /* Math argument out of domain of func */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ERANGE 34 /* Math result not representable */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EDEADLK 35 /* Resource deadlock would occur */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENAMETOOLONG 36 /* File name too long */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOLCK 37 /* No record locks available */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOSYS 38 /* Function not implemented */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOTEMPTY 39 /* Directory not empty */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ELOOP 40 /* Too many symbolic links encountered */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EWOULDBLOCK EAGAIN /* Operation would block */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOMSG 42 /* No message of desired type */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EIDRM 43 /* Identifier removed */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ECHRNG 44 /* Channel number out of range */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EL2NSYNC 45 /* Level 2 not synchronized */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EL3HLT 46 /* Level 3 halted */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EL3RST 47 /* Level 3 reset */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ELNRNG 48 /* Link number out of range */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EUNATCH 49 /* Protocol driver not attached */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOCSI 50 /* No CSI structure available */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EL2HLT 51 /* Level 2 halted */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EBADE 52 /* Invalid exchange */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EBADR 53 /* Invalid request descriptor */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EXFULL 54 /* Exchange full */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOANO 55 /* No anode */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EBADRQC 56 /* Invalid request code */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EBADSLT 57 /* Invalid slot */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EDEADLOCK EDEADLK</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EBFONT 59 /* Bad font file format */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOSTR 60 /* Device not a stream */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENODATA 61 /* No data available */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ETIME 62 /* Timer expired */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOSR 63 /* Out of streams resources */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENONET 64 /* Machine is not on the network */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOPKG 65 /* Package not installed */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EREMOTE 66 /* Object is remote */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOLINK 67 /* Link has been severed */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EADV 68 /* Advertise error */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ESRMNT 69 /* Srmount error */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ECOMM 70 /* Communication error on send */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EPROTO 71 /* Protocol error */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EMULTIHOP 72 /* Multi hop attempted */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EDOTDOT 73 /* RFS specific error */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EBADMSG 74 /* Not a data message */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EOVERFLOW 75 /* Value too large for defined data type */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOTUNIQ 76 /* Name not unique on network */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EBADFD 77 /* File descriptor in bad state */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EREMCHG 78 /* Remote address changed */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ELIBACC 79 /* Can not access a needed shared library */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ELIBBAD 80 /* Accessing a corrupted shared library */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ELIBSCN 81 /* .lib section in a.out corrupted */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ELIBMAX 82 /* Attempting to link in too many shared libraries */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ELIBEXEC 83 /* Cannot exec a shared library directly */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EILSEQ 84 /* Illegal byte sequence */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ERESTART 85 /* Interrupted system call should be restarted */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ESTRPIPE 86 /* Streams pipe error */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EUSERS 87 /* Too many users */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOTSOCK 88 /* Socket operation on non-socket */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EDESTADDRREQ 89 /* Destination address required */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EMSGSIZE 90 /* Message too long */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EPROTOTYPE 91 /* Protocol wrong type for socket */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOPROTOOPT 92 /* Protocol not available */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EPROTONOSUPPORT 93 /* Protocol not supported */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ESOCKTNOSUPPORT 94 /* Socket type not supported */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EOPNOTSUPP 95 /* Operation not supported on transport endpoint */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EPFNOSUPPORT 96 /* Protocol family not supported */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EAFNOSUPPORT 97 /* Address family not supported by protocol */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EADDRINUSE 98 /* Address already in use */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EADDRNOTAVAIL 99 /* Cannot assign requested address */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENETDOWN 100 /* Network is down */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENETUNREACH 101 /* Network is unreachable */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENETRESET 102 /* Network dropped connection because of reset */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ECONNABORTED 103 /* Software caused connection abort */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ECONNRESET 104 /* Connection reset by peer */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOBUFS 105 /* No buffer space available */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EISCONN 106 /* Transport endpoint is already connected */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOTCONN 107 /* Transport endpoint is not connected */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ESHUTDOWN 108 /* Cannot send after transport endpoint shutdown */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ETOOMANYREFS 109 /* Too many references: cannot splice */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ETIMEDOUT 110 /* Connection timed out */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ECONNREFUSED 111 /* Connection refused */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EHOSTDOWN 112 /* Host is down */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EHOSTUNREACH 113 /* No route to host */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EALREADY 114 /* Operation already in progress */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EINPROGRESS 115 /* Operation now in progress */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ESTALE 116 /* Stale NFS file handle */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EUCLEAN 117 /* Structure needs cleaning */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOTNAM 118 /* Not a XENIX named type file */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENAVAIL 119 /* No XENIX semaphores available */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EISNAM 120 /* Is a named type file */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EREMOTEIO 121 /* Remote I/O error */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EDQUOT 122 /* Quota exceeded */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define ENOMEDIUM 123 /* No medium found */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define EMEDIUMTYPE 124 /* Wrong medium type */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#endif</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`io`,children:`I/O`}),`
`,n.jsx(t.h3,{id:`string-scanf`,children:`String Scanf`}),`
`,n.jsx(t.p,{children:`可以用作简易匹配读取函数`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 提取除 http:// 外的字符串</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sscanf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">buf</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;http://%s&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">url_part</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`setjmp`,children:`SetJMP`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`常用函数`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setjmp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">jmp_buf env</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">longjmp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">jmp_buf env</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">val</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`使用：用于 if/else、loop、switch 语句`,`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`直接调用 setjmp 函数时，返回值为 0;`}),`
`,n.jsx(t.li,{children:`调用 longjmp 函数时，若 val 值不为 0,则跳转至上次 setjmp 返回值为 0 处，继续向后执行语句`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`功能`,`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`实现非本地(局部)跳转(跨越多层函数调用栈进行跳转)`}),`
`,n.jsx(t.li,{children:`实现类 Java 异常机制(异常抛出及捕获)`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`signal`,children:`Signal`}),`
`,n.jsx(t.p,{children:`信号处理程序中所有数据应为 volatile 类型`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">_CRTIMP </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">__cdecl </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">raise</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">_CRTIMP </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">__cdecl </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">__cdecl </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">signal</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">__cdecl </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)))(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`stdarg`,children:`Stdarg`}),`
`,n.jsx(t.p,{children:`用于编写可变参数函数`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">printargs</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">arg1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* 输出所有int类型的参数，直到-1结束 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    va_list ap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    va_start</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">arg1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">arg1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!= -</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">va_arg</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    printf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;%d &quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    va_end</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ap</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    putchar</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`stddef`,children:`Stddef`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`宏`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`NULL Null 指针常量`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`offsetof(type, member-designator)`}),`
获得字段在结构体中的偏移量`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`类型`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ptrdiff_t`}),`
带符号的整数类型, 用来表示指针相减的结果类型`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`wchar_t`}),`
宽字符类型`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`size_t`}),`
无符号整数类型, 用来表示 sizeof 操作符的结果类型`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`assert`,children:`Assert`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`关闭断言`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define NDEBUG</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#include </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&lt;assert.h&gt;</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`开启断言`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#undef NDEBUG</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#include </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&lt;assert.h&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`gcc`,children:`GCC`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`-E: cpp(c preprocessor) 预处理 => .i`}),`
`,n.jsx(t.li,{children:`-S: cll 编译 => .s`}),`
`,n.jsx(t.li,{children:`-c: as(assemble) 汇编 => .o`}),`
`,n.jsx(t.li,{children:`-time Time the execution of each subprocess`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-std=<standard>`}),` Assume that the input sources are for `,n.jsx(t.code,{children:`<standard>`})]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-B <directory>`}),` Add `,n.jsx(t.code,{children:`<directory>`}),` to the compiler's search paths`]}),`
`,n.jsx(t.li,{children:`-v Display the programs invoked by the compiler`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-o <file>`}),` Place the output into `,n.jsx(t.code,{children:`<file>`})]}),`
`,n.jsx(t.li,{children:`-shared Create a shared library`}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`-Wall`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`-v --help`})}),`
`]}),`
`,n.jsx(t.h2,{id:`gdb`,children:`GDB`}),`
`,n.jsx(t.h3,{id:`commands`,children:`Commands`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`r(run)`}),`
`,n.jsx(t.li,{children:`l(list)`}),`
`,n.jsxs(t.li,{children:[`b(break)`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`b line_num`}),`
`,n.jsxs(t.li,{children:[`b filename`,`:line_num`]}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`display/format address`}),`
`]}),`
`,n.jsxs(t.p,{children:[`e.g. `,n.jsx(t.code,{children:`display $pc`}),`/`,n.jsx(t.code,{children:`i $pc`}),`.`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`t 按二进制格式显示变量.`}),`
`,n.jsx(t.li,{children:`d 按十进制格式显示变量.`}),`
`,n.jsx(t.li,{children:`o 按八进制格式显示变量.`}),`
`,n.jsx(t.li,{children:`u 按十六进制格式显示无符号整型.`}),`
`,n.jsx(t.li,{children:`x 按十六进制格式显示变量.`}),`
`,n.jsx(t.li,{children:`a 按十六进制格式显示变量.`}),`
`,n.jsx(t.li,{children:`f 按浮点数格式显示变量.`}),`
`,n.jsx(t.li,{children:`c 按字符格式显示变量.`}),`
`,n.jsx(t.li,{children:`s 按字符串格式显示变量.`}),`
`,n.jsx(t.li,{children:`disas 显示汇编代码.`}),`
`,n.jsxs(t.li,{children:[`x /num-size-format `,n.jsx(t.code,{children:`$pc`}),`/rsp/rbp.`]}),`
`]}),`
`,n.jsxs(t.p,{children:[`e.g. size`,`:w`,`(2 字节) format`,`:x`,`/d/s(十六进制/十进制/字符串)
2wx`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`examine - 查看内存
n、f、u 是可选的参数`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`n 是一个正整数，表示显示内存的长度，也就是说从当前地址向后显示几个地址的内容。`}),`
`,n.jsx(t.li,{children:`f 表示显示的格式，参见上面。如果地址所指的是字符串，那么格式可以是 s，如果地十是指令地址，那么格式可以是 i。`}),`
`,n.jsx(t.li,{children:`u 表示从当前地址往后请求的字节数，如果不指定的话，GDB 默认是 4 个 bytes.
u 参数可以用下面的字符来代替，b 表示单字节，h 表示双字节，w 表示四字节，g 表示八字节.
当我们指定了字节长度后，GDB 会从指内存定的内存地址开始，读写指定字节，并把其当作一个值取出来.
表示一个内存地址.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`命令：x/3uh 0x54320 表示，从内存地址 0x54320 读取内容，h 表示以双字节为一个单位，3 表示三个单位，u 表示按十六进制显示。`}),`
`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`s step into`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`step1 下一条汇编指令`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`n next line`}),`
`,n.jsx(t.li,{children:`p print`}),`
`,n.jsx(t.li,{children:`q quit`}),`
`,n.jsx(t.li,{children:`up last stack`}),`
`,n.jsx(t.li,{children:`bt(back trace) function stack 显示堆栈回溯信息`}),`
`,n.jsx(t.li,{children:`info breakpoints/register`}),`
`]}),`
`,n.jsx(t.h3,{id:`set`,children:`Set`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`set disassembly`}),`
`,n.jsx(t.li,{children:`set variable`}),`
`]}),`
`,n.jsx(t.h3,{id:`shell`,children:`Shell`}),`
`,n.jsx(t.p,{children:`shell command`}),`
`,n.jsx(t.h3,{id:`core-dump`,children:`Core Dump`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ulimit </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c unlimited</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gdb </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c core_file_path target_exe_path</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`disasm`,children:`Disasm`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`CS Segment`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gdb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">disass</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gdb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x/i</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gdb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x/5i $pc</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gdb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ni/si</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Registers`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gdb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i r</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gdb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i r a</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gdb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i r ds</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`DS Segment`}),`
`,n.jsx(t.li,{children:`SS Segment`}),`
`]}),`
`,n.jsx(t.h3,{id:`stack-frame`,children:`Stack Frame`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gdb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bt</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gdb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">frame n</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gdb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">info locals</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`style-guide`,children:`Style Guide`}),`
`,n.jsx(t.h3,{id:`abbreviations`,children:`Abbreviations`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`原词`}),n.jsx(t.th,{style:{textAlign:`left`},children:`缩写`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`addition`}),n.jsx(t.td,{style:{textAlign:`left`},children:`add`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`answer`}),n.jsx(t.td,{style:{textAlign:`left`},children:`ans`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`array`}),n.jsx(t.td,{style:{textAlign:`left`},children:`arr`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`average`}),n.jsx(t.td,{style:{textAlign:`left`},children:`avg`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`buffer`}),n.jsx(t.td,{style:{textAlign:`left`},children:`buf 或 buff`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`capture`}),n.jsx(t.td,{style:{textAlign:`left`},children:`cap 或 capt`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`check`}),n.jsx(t.td,{style:{textAlign:`left`},children:`chk`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`count`}),n.jsx(t.td,{style:{textAlign:`left`},children:`cnt`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`column`}),n.jsx(t.td,{style:{textAlign:`left`},children:`col`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`control`}),n.jsx(t.td,{style:{textAlign:`left`},children:`ctrl`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`decode`}),n.jsx(t.td,{style:{textAlign:`left`},children:`dec`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`define`}),n.jsx(t.td,{style:{textAlign:`left`},children:`def`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`delete`}),n.jsx(t.td,{style:{textAlign:`left`},children:`del`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`destination`}),n.jsx(t.td,{style:{textAlign:`left`},children:`dst 或 dest`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`display`}),n.jsx(t.td,{style:{textAlign:`left`},children:`disp`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`division`}),n.jsx(t.td,{style:{textAlign:`left`},children:`div`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`encode`}),n.jsx(t.td,{style:{textAlign:`left`},children:`enc`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`environment`}),n.jsx(t.td,{style:{textAlign:`left`},children:`env`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`error`}),n.jsx(t.td,{style:{textAlign:`left`},children:`err`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`float`}),n.jsx(t.td,{style:{textAlign:`left`},children:`flt`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`frequency`}),n.jsx(t.td,{style:{textAlign:`left`},children:`freq`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`header`}),n.jsx(t.td,{style:{textAlign:`left`},children:`hdr`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`index`}),n.jsx(t.td,{style:{textAlign:`left`},children:`idx`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`image`}),n.jsx(t.td,{style:{textAlign:`left`},children:`img`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`increment`}),n.jsx(t.td,{style:{textAlign:`left`},children:`inc`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`initialize`}),n.jsx(t.td,{style:{textAlign:`left`},children:`init`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`iteration`}),n.jsx(t.td,{style:{textAlign:`left`},children:`itr`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`length`}),n.jsx(t.td,{style:{textAlign:`left`},children:`len`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`memory`}),n.jsx(t.td,{style:{textAlign:`left`},children:`mem`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`middle`}),n.jsx(t.td,{style:{textAlign:`left`},children:`mid`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`make`}),n.jsx(t.td,{style:{textAlign:`left`},children:`mk`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`message`}),n.jsx(t.td,{style:{textAlign:`left`},children:`msg`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`multiplication`}),n.jsx(t.td,{style:{textAlign:`left`},children:`mul`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`number`}),n.jsx(t.td,{style:{textAlign:`left`},children:`num`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`operand`}),n.jsx(t.td,{style:{textAlign:`left`},children:`opnd`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`optimization`}),n.jsx(t.td,{style:{textAlign:`left`},children:`opt`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`operator`}),n.jsx(t.td,{style:{textAlign:`left`},children:`optr`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`packet`}),n.jsx(t.td,{style:{textAlign:`left`},children:`pkt`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`position`}),n.jsx(t.td,{style:{textAlign:`left`},children:`pos`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`previous`}),n.jsx(t.td,{style:{textAlign:`left`},children:`pre/prev`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`payload`}),n.jsx(t.td,{style:{textAlign:`left`},children:`type`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`pointer`}),n.jsx(t.td,{style:{textAlign:`left`},children:`ptr/pt`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`return`}),n.jsx(t.td,{style:{textAlign:`left`},children:`code`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`record`}),n.jsx(t.td,{style:{textAlign:`left`},children:`rcd/rc`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`receive`}),n.jsx(t.td,{style:{textAlign:`left`},children:`recv`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`result`}),n.jsx(t.td,{style:{textAlign:`left`},children:`res`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`return`}),n.jsx(t.td,{style:{textAlign:`left`},children:`ret`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`source`}),n.jsx(t.td,{style:{textAlign:`left`},children:`src`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`stack`}),n.jsx(t.td,{style:{textAlign:`left`},children:`stk`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`string`}),n.jsx(t.td,{style:{textAlign:`left`},children:`str`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`subtraction`}),n.jsx(t.td,{style:{textAlign:`left`},children:`sub`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`table`}),n.jsx(t.td,{style:{textAlign:`left`},children:`tab`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`temporary`}),n.jsx(t.td,{style:{textAlign:`left`},children:`tmp 或 temp`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`total`}),n.jsx(t.td,{style:{textAlign:`left`},children:`tot`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`time`}),n.jsx(t.td,{style:{textAlign:`left`},children:`stamp`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`value`}),n.jsx(t.td,{style:{textAlign:`left`},children:`val`})]})]})]}),`
`,n.jsx(t.h3,{id:`macro`,children:`Macro`}),`
`,n.jsx(t.p,{children:`尽量添加足够的括号,减少宏定义的二义性:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`#`}),`: 字符串化`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`##`}),`: 强制连接符`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`do { ... } while (0)`}),`: 防止语法错误`]}),`
`]}),`
`,n.jsx(t.h2,{id:`best-practices`,children:`Best Practices`}),`
`,n.jsx(t.h3,{id:`header-file`,children:`Header File`}),`
`,n.jsxs(t.p,{children:[`防止其他文件重复 `,n.jsx(t.code,{children:`#include`}),` 本文件`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#ifndef MONGOOSE_HEADER_INCLUDED</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#define MONGOOSE_HEADER_INCLUDED</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*.................................</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * do something here</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> *.................................</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#endif /* MONGOOSE_HEADER_INCLUDED */</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`除了全局共享静态变量外, 头文件中的定义不允许申请实际的内存单元.`}),`
`,n.jsxs(t.li,{children:[`缺少标准库头文件:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`缺少函数原型: `,n.jsx(t.strong,{children:`链接成功`}),`, 链接器自动装载库函数，不影响程序执行 `,n.jsx(t.strong,{children:`只警告，不报错`})]}),`
`,n.jsxs(t.li,{children:[`缺少宏定义: `,n.jsx(t.strong,{children:`链接失败`}),`, 宏定义会被识别为函数，但链接器查找不到相应库函数`]}),`
`,n.jsxs(t.li,{children:[`覆盖标准库函数原型:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`定义过多参数原型，调用时传入过多参数，函数正确执行(无视多余参数)`}),`
`,n.jsx(t.li,{children:`定义缺少参数原型，调用时传入不完整参数，函数错误执行，误把 0xc(%ebp)，0x10(%ebp)，…等更多内存单元当作函数参数`}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`检查`,children:`检查`}),`
`,n.jsx(t.h4,{id:`边界检查`,children:`边界检查`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`空/满栈检查`}),`
`,n.jsx(t.li,{children:`参数合法性检查 e.g. elemSize > 0 检查`}),`
`]}),`
`,n.jsx(t.h4,{id:`指针检查`,children:`指针检查`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Alloctor 失败，需添加 NULL 检查:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`assert`}),`
`,n.jsx(t.li,{children:`exit`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`library`,children:`Library`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`用于创建代码文档资料的 NDoc`}),`
`,n.jsx(t.li,{children:`用于生成解决方案的 NAnt`}),`
`,n.jsx(t.li,{children:`用于生成代码的 CodeSmith`}),`
`,n.jsx(t.li,{children:`用于监视代码的 FxCop`}),`
`,n.jsx(t.li,{children:`用于编译少量代码的 Snippet Compiler`}),`
`,n.jsx(t.li,{children:`两种不同的转换器工具：ASP.NET 版本转换器和 Visual Studio .NET 项目转换器`}),`
`,n.jsx(t.li,{children:`用于生成正则表达式的 Regulator`}),`
`,n.jsx(t.li,{children:`用于分析程序集的 .NET Reflector`}),`
`,n.jsx(t.li,{children:`用于单元测试的 NUnit`}),`
`,n.jsx(t.li,{children:`Valgrind: 内存分析工具.`}),`
`]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}var u=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,u as lastModified,o as structuredData,s as toc};