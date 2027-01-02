import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";import{t as n}from"./context-stack-and-scope-chain-DlI0zo76.js";var r=e(),i=`/notes/assets/event-loop-hq2RVwts.jpg`,a=`/notes/assets/rendering-ng-CREhEqva.webp`,o=`/notes/assets/rendering-ng-pipeline-BBjRU9pj.webp`,s=`/notes/assets/render-process-CRMnj1EB.webp`,c=`/notes/assets/rendering-ng-video-engine-HPT2ZAqG.webp`,l=`/notes/assets/rendering-ng-animation-BHcYo7nu.webp`,u={title:`Engine`,tags:[`Web`,`JavaScript`,`ECMAScript`,`Engine`]};function d(e){return t()?r.jsxs(r.Fragment,{children:[`## Variables Lifecycle [#variables-lifecycle]

- Creation phase (**Hoisting**)
  - Declaration phase: 在作用域中注册变量
  - Initialization phase: 分配内存, 在作用域中绑定变量 (\`undefined\`)
- Execution phase/Assignment phase

## Execution Context [#execution-context]

### Global [#global]

- Create global object (\`window\`).
- Create \`this\` object (refer to \`window\`).
- Declare and initialize variable/function (\`undefined\`),
  setup memory space for them.

### Function [#function]

- Create arguments object.
- Create \`this\` object.
- Declare and initialize variable(\`undefined\`)/function, store them into memory.

如果 JavaScript 引擎在函数执行上下文中找不到变量,
它会在最近的父级执行上下文中查找该变量.
这个查找链将会一直持续, 直到引擎查找到全局执行上下文.
这种情况下, 如果全局执行上下文也没有该变量, 那么将会抛出引用错误 (Reference Error).
子函数**包含**它父级函数的变量环境, 把这个概念称为**闭包(Closure)**,
即使父级函数执行环境已经从执行栈弹出了, 子函数还是可以访问父级函数变量 x (通过作用域链).

![Scope Chain](<`,n.src??n,`> "Scope Chain")

## Event Loop [#event-loop]

### Browser [#browser]

![Event Loop](<`,i.src??i,`> "Event Loop")

The job of the **event loop** is to look into the call stack
and determine if the call stack is empty or not.
If the **call stack** is empty,
it looks into the **ES6 job queue** and **message queue** to see
if there’s any pending call back waiting to be executed:

- ES6 job queue: used by \`Promises\` (higher priority).
- Message queue: used by \`setTimeout\`, \`DOM events\`.
- 微任务 MicroTask (Jobs), 有特权, 可以插队:
  - \`process.nextTick\`.
  - \`Promises.then\` (**Promise 构造函数是同步函数**).
  - \`Object.observer\`, \`MutationObserver\`.
  - \`catch finally\`.
- 宏任务 MacroTask (Tasks), 没有特权:
  - \`scripts\`: 整体脚本视作一个宏任务.
  - \`MessageChannel\`, \`postMessage\`.
  - \`setImmediate\`, \`I/O\`.
  - \`setTimeout\`, \`setInterval\`.
  - \`XHR\` callback function.
  - \`requestAnimationFrame\`.
  - UI interaction \`events\` callback function.
  - UI rendering.
- MicroTask 优先于 MacroTask.
- 浏览器为了能够使得 JS 内部 (macro)task 与 DOM 任务能够有序的执行,
  会在一个 (macro)task 执行结束后, 在下一个 (macro)task 执行开始前, 对页面进行重新渲染.
  当 JS 引擎从任务队列中取出一个宏任务来执行, 如果执行过程中有遇到微任务,
  那么执行完该宏任务就会去执行宏任务内的所有微任务, 然后更新 UI.
  后面就是再从任务队列中取出下一个宏任务来继续执行, 以此类推.
- \`Event Loop\` 与 \`Call Stack\` 有且仅有一个, \`Task/Job/Message Queue\` 可以有多个.

:::tip[Event Loop]

宏任务队列取宏任务 -> 执行 1 个宏任务 -> 检查微任务队列并执行所有微任务
-> requestAnimationFrame -> 浏览器重排/重绘 -> requestIdleCallback
-> 宏任务队列取宏任务

:::

\`Event Loop\` simple model:

\`\`\`ts
for (const macroTask of macroTaskQueue) {
  // 1. Handle current MacroTask.
  runTask(macroTask)

  // 2. Handle all MicroTasks.
  for (const microTask of microTaskQueue)
    runTask(microTask)

  // 3. Handle Animation Frame.
  if (shouldRepaint()) {
    if (!animationFrameCallbackQueue.isEmpty()) {
      const animationTasks = animationFrameCallbackQueue.copyTasks()

      for (const animationTask of animationTasks)
        runTask(animationTask)
    }

    repaint()
  }
}
\`\`\`

Using \`setTimeout\` with \`0\` seconds timer
helps to defer execution of \`Promise\` and \`bar\` until the **stack** is **empty**.

\`\`\`ts
function bar() {
  console.log('bar')
}

function baz() {
  console.log('baz')
}

function foo() {
  console.log('foo')
  setTimeout(bar, 0)
  new Promise((resolve, reject) => {
    resolve('Promise resolved')
  })
    .then(res => console.log(res))
    .catch(err => console.log(err))
  baz()
}

foo()

// foo
// baz
// Promised resolved
// bar
\`\`\`

\`process.nextTick()\` run before \`Promise.then()\`:

\`\`\`ts
console.log('1')

setTimeout(() => {
  console.log(2)
  Promise.resolve().then(() => {
    console.log(3)
    process.nextTick(() => {
      console.log(4)
    })
  })
})

Promise.resolve().then(() => {
  console.log(5)
  setTimeout(() => {
    console.log(6)
  })
  Promise.resolve().then(() => {
    console.log(7)
  })
})

process.nextTick(() => {
  console.log(8)
  process.nextTick(() => {
    console.log(9)
  })
})

console.log('10')
// 1 10 8 9 5 7 2 3 4 6
\`\`\`

Promise 构造函数本身是同步函数:

\`\`\`ts
console.log('script start')

const promise1 = new Promise((resolve) => {
  console.log('promise1')
  resolve()
  console.log('promise1 end')
}).then(() => {
  console.log('promise2')
})

setTimeout(() => {
  console.log('setTimeout')
})

console.log('script end')

// 输出顺序:
// script start
// promise1
// promise1 end
// script end
// promise2
// setTimeout.
\`\`\`

\`await a(); b()\` 等价于 \`Promise(a()).then(b())\`,
\`a\` 是同步执行, \`b\` 是 MicroTask:

\`\`\`ts
async function async1() {
  console.log('async1 start')
  await async2()
  console.log('async1 end')
}

async function async2() {
  console.log('async2')
}

console.log('script start')

setTimeout(() => {
  console.log('setTimeout')
}, 0)

async1()

new Promise((resolve) => {
  console.log('promise1')
  resolve()
}).then(() => {
  console.log('promise2')
})

console.log('script end')

// script start
// async1 start
// async2
// promise1
// script end
// async1 end
// promise2
// setTimeout
\`\`\`

当调用栈没有同步函数时, 清空 MicroTask 任务队列里的函数,
再从 MacroTask 任务队列里取出一个函数执行 (第二次 Event Loop):

\`\`\`ts
function test() {
  console.log('start')

  setTimeout(() => {
    console.log('children2')
    Promise.resolve().then(() => {
      console.log('children2-1')
    })
  }, 0)

  setTimeout(() => {
    console.log('children3')
    Promise.resolve().then(() => {
      console.log('children3-1')
    })
  }, 0)

  Promise.resolve().then(() => {
    console.log('children1')
  })

  console.log('end')
}

test()

// start
// end
// children1
// children2
// children2-1
// children3
// children3-1
\`\`\`

### Node.js [#nodejs]

Node.js can run I/O operations in a non-blocking way,
meaning other code (and even other I/O operations) can be executed
while an I/O operation is in progress.

Instead of having to **wait** for an I/O operation to complete
(and essentially waste CPU cycles sitting idle),
Node.js can use the time to execute other tasks.

When the I/O operation completes,
**event loop** give back control to the piece of code
that is waiting for the result of that I/O operation.

The Node.js execution model was designed to cater to the needs of most web servers,
which tend to be **I/O-intensive** (due to non-blocking I/O).

\`\`\`ts
console.log('glob1')

setTimeout(() => {
  console.log('timeout1')
  process.nextTick(() => {
    console.log('timeout1_nextTick')
  })
  new Promise((resolve) => {
    console.log('timeout1_promise')
    resolve()
  }).then(() => {
    console.log('timeout1_then')
  })
})

setImmediate(() => {
  console.log('immediate1')
  process.nextTick(() => {
    console.log('immediate1_nextTick')
  })
  new Promise((resolve) => {
    console.log('immediate1_promise')
    resolve()
  }).then(() => {
    console.log('immediate1_then')
  })
})

process.nextTick(() => {
  console.log('glob1_nextTick')
})
new Promise((resolve) => {
  console.log('glob1_promise')
  resolve()
}).then(() => {
  console.log('glob1_then')
})

setTimeout(() => {
  console.log('timeout2')
  process.nextTick(() => {
    console.log('timeout2_nextTick')
  })
  new Promise((resolve) => {
    console.log('timeout2_promise')
    resolve()
  }).then(() => {
    console.log('timeout2_then')
  })
})

process.nextTick(() => {
  console.log('glob2_nextTick')
})
new Promise((resolve) => {
  console.log('glob2_promise')
  resolve()
}).then(() => {
  console.log('glob2_then')
})

setImmediate(() => {
  console.log('immediate2')
  process.nextTick(() => {
    console.log('immediate2_nextTick')
  })
  new Promise((resolve) => {
    console.log('immediate2_promise')
    resolve()
  }).then(() => {
    console.log('immediate2_then')
  })
})

console.log('glob2')

// glob1
// glob1_promise
// glob2_promise
// glob2
// glob1_nextTick
// glob2_nextTick
// glob1_then
// glob2_then
// timeout1
// timeout1_promise
// timeout1_nextTick
// timeout1_then
// timeout2
// timeout2_promise
// timeout2_nextTick
// timeout2_then
// immediate1
// immediate1_promise
// immediate1_nextTick
// immediate1_then
// immediate2
// immediate2_promise
// immediate2_nextTick
// immediate2_then
\`\`\`

## V8 [#v8]

- source code (parser) AST (interpreter) bytecode
- send profiling data from bytecode to optimizing compiler, generate optimized code
- **Ignition** interpreter
- **TurboFan** optimizing compiler (2 for SpiderMonkey/Edge, 3 for Safari)
- JavaScript implementation [list](https://notes.eatonphil.com/javascript-implementations.html).

### Object Shape [#object-shape]

V8 object [shapes](https://mathiasbynens.be/notes/shapes-ics):

\`\`\`ts
// o1 and o2 have the same shape
// JSObject(1, 2) => Shape('x', 'y')
// JSObject(3, 4) => Shape('x', 'y')
// 'x' => 0 Offset, Writable, Enumerable, Configurable
// 'y' => 1 Offset, Writable, Enumerable, Configurable
const o1 = { x: 1, y: 2 }
const o2 = { x: 3, y: 4 }
\`\`\`

Shape transform:

\`\`\`ts
// Shape chain: Shape(empty) => Shape(x) => Shape(x, y)
const o = {}
o.x = 1
o.y = 2

// Shape chain: Shape(empty) => Shape(y) => Shape(y, x)
const o = {}
o.y = 2
o.x = 1

// Shape chain: Shape(x)
const o = { x: 1 }
\`\`\`

Array shape: \`Shape('length'), 'length' => 0 Offset, Writable\`.

### Inline Cache [#inline-cache]

V8 use [ICs](https://blog.frontend-almanac.com/js-optimisation-ic)
to memorize information (same shape) where to find properties on objects:

- always initialize objects in the same way (generate the same shape)
- don't add property to objects dynamically (invalid inline cache)
- don't mess with property attributes of array elements

V8 为了提高对象属性的访问效率, 将属性分为[多种类型](https://v8.dev/blog/fast-properties):

- 排序属性 (elements): 符合数组索引类型的属性 (正整数), 存储为线性结构, 可快速访问.
- 常规属性 (properties): 字符串类型的属性 (包括负数/浮点数/Symbol), 存储为线性结构, 可快速访问.
- 慢属性: 属性需要反复增删时, 会将属性存储类型从线性结构 (快属性) 改为字典结构 (慢属性).

### Object Structure [#object-structure]

Basic [object structure](https://blog.frontend-almanac.com/js-object-structure):

- Every object in JavaScript has its main internal class
  and a [hidden class](https://v8.dev/docs/hidden-classes) that describes its shape.
- [Hidden classes](https://v8.dev/docs/hidden-classes)
  inherit from each other and are organized into class trees.
  The shape of an object \`{ a: 1 }\` will be the parent
  for the shape of an object \`{ a: 1, b: 2 }\`.
- The order of properties matters.
  Objects \`{ a: 1, b: 2 }\` and \`{ b: 2, a: 1 }\` will have two different shapes.
- A subclass holds a reference to the superclass
  and information about what has changed (transition).
- In the class tree of each object,
  the number of levels is not less than the number of properties in the object.
- The fastest properties of an object will be those declared at initialization,
  in-object property faster than external property.
- Atypical changes in the object's structure, such as property removal (\`delete\`),
  can lead to a change in the storage type of properties to a slower one.

\`\`\`ts
const obj1 = { a: undefined }
obj1.a = 1 // <- "a" - in-object property.

const obj2 = {}
obj2.a = 1 // <- "a" - external property.

// Change storage type to NameDictionary.
const obj1 = { a: 1, b: 2 }
delete obj1.a

// Storage type is not changed.
const obj2 = { a: 1, b: 2 }
obj2.a = undefined
\`\`\`

An array is a regular class whose structure looks like \`{ length: [W__] }\`.
The elements of the array are stored in special structures,
and references to these structures are placed inside the object:

- Adding or removing elements from the array
  **does not** lead to an increase in the class tree.
- The use of atypical keys in an array,
  such as non-numeric keys or keys outside the range \`[0 .. 2**32 - 2]\`,
  leads to the creation of new shapes in the class tree.
- Attempting to modify an array element's attribute
  will result in a switch to a slower storage type.

\`\`\`ts
// 1. New element of the array doesn't extends the shapes tree.
const arr = []
arr[0] = 1

// 2. Leads to the shapes tree generation:
// { length } => { length, [-1] } => { length, [-1], [2**32 - 1] }.
const arr = []
arr[-1] = 1
arr[2 ** 32 - 1] = 2

// 3. Modify element's attribute result in switch to slower storage type.
const arr = [1, 2, 3]
// { elements: {
//   #0: 1,
//   #1: 2,
//   #2: 3
// }}

Object.defineProperty(arr, '0', { writable: false })
// { elements: {
//   #0: { value: 1, attrs: [_EC] },
//   #1: { value: 2, attrs: [WEC] },
//   #2: { value: 3, attrs: [WEC] }
// }}
\`\`\`

### Garbage Collection [#garbage-collection]

V8 [garbage collection](https://mp.weixin.qq.com/s/VbAUPGt3sUVzEQHxWYmlBw)
分代垃圾回收算法, 将堆分为两个空间:

- 新生代: 存放短周期对象, 空间小, 使用 \`Scavenge\` 回收算法, 副垃圾回收器.
- 老生代: 存放长周期对象, 空间大, 使用 \`Mark-Sweep-Compact\` 回收算法, 主垃圾回收器.

### Scavenge [#scavenge]

- 空间换时间算法 (复制算法).
- 标记活动对象和非活动对象.
- 复制 from-space 中的活动对象到 to-space 中并进行排序.
- 清除 from-space 中的所有对象.
- 将 from-space 和 to-space 进行角色互换, 等待下一次 GC.
- 新生代对象晋升 (计算存活周期, 初始为 nursery 子代):
  allocation -> nursery 子代 -> intermediate 子代 -> 老生代.

### Mark-Sweep-Compact [#mark-sweep-compact]

- 老生代空间大, 无法使用空间换时间 (复制) 算法.
- 标记阶段: 对老生代对象进行第一次扫描, 对活动对象进行标记.
- 清理阶段: 对老生代对象进行第二次扫描, 清除未标记的对象.
- 压缩阶段: 每次清理完非活动对象, 把剩下活动对象整理到内存的一侧, 回收掉边界上的内存 (以备后续大对象老生代).

### Stop-The-World [#stop-the-world]

垃圾回收优先于代码执行, 会先停止代码的执行,
等到垃圾回收完毕, 再执行 JS 代码, 成为全停顿.

Orinoco 优化 (优化全停顿现象):

- Incremental marking (time slice): \`JS + Mark + JS + Mark ...\`.
- Lazy sweeping.
- Concurrent GC.
- Parallel GC.

### Performance [#performance]

- [Deoptigate](https://github.com/thlorenz/deoptigate)
- [Turbolizer](https://github.com/thlorenz/turbolizer)
- [v8 map processor](https://github.com/thlorenz/v8-map-processor)
- [v8 perf](https://github.com/thlorenz/v8-perf)

## Browser Engine [#browser-engine]

- Chrome: Blink (fork of \`WebCore\` component from \`WebKit\`) + V8.
- Edge: Trident/EdgeHTML + Chakra -> Chromium.
- Firefox: Gecko + SpiderMonkey.
- Safari: Webkit (fork of \`KHTML\` and \`KJS\` from \`KDE\`) + JavaScriptCore (Nitro).

Browser process architecture:

- 浏览器进程:
  - Singleton.
  - 浏览器界面显示, 提供用户交互, e.g. 前进/后退.
  - 子进程管理.
  - 网络资源管理.
  - 存储管理.
- 网络进程:
  - Singleton.
  - 主要负责页面的网络资源加载.
- [\`Viz\` process](https://developer.chrome.com/articles/renderingng-architecture/#viz-process):
  - Singleton.
  - 实现 3D CSS, 绘制 UI 界面.
  - GPU main thread:
    rasters display lists and video frames into GPU texture tiles,
    draws compositor frames to screen using GPU,
    Out-of-Process display compositor, raster and iframes (OOP-D, OOP-R, OOPIFs).
  - Display compositor thread:
    **aggregates and optimizes** compositing from render processes and browser process.
- 渲染进程:
  - 核心任务是将 HTML/CSS 和 JavaScript 转换为用户可以与之交互的网页 (页面渲染, 脚本执行, 事件处理).
  - 排版引擎 Blink 和 JavaScript 引擎 V8 都是运行在该进程中.
  - 默认情况下, Chrome 会为每个 Tab 标签创建一个渲染进程.
  - Within a single browser tab,
    frames (\`<iframe>\`) from different sites are always in different render processes
    (OOPIFs, [Out-of-Process iframes](https://www.chromium.org/developers/design-documents/oop-iframes)),
    but frames (\`<iframe>\`) from same site are always in same render process.
  - 出于安全考虑, 渲染进程都是运行在沙箱模式下.
- 插件进程:
  主要是负责插件的运行, 因插件易崩溃, 所以需要通过隔离以保证插件进程崩溃不会对浏览器和页面造成影响.

## RenderingNG [#renderingng]

Chromium rendering engine.

### Architecture [#architecture]

[![RenderingNG Architecture](<`,a.src??a,`>)](https://developer.chrome.com/articles/renderingng)

\`RenderingNG\` key goals:

- [Reliability](https://developer.chrome.com/articles/renderingng/#reliability)
- [Scalable Performance](https://developer.chrome.com/articles/renderingng/#scalable-performance)
- [Extensibility](https://developer.chrome.com/articles/renderingng/#extensibility-the-right-tools-for-the-job)

\`RenderingNG\` key changes:

- Uniform point of entry:
  always enter the pipeline at the beginning
  (no longer possible to enter the pipeline starting at an intermediate phase).
- **Functional** stages:
  each stage should have well-defined inputs and outputs,
  and its behavior should be functional.
- Constant inputs:
  inputs should be effectively constant while the stage is running.
- Immutable outputs:
  outputs should be immutable for the remainder of the rendering update.
- Checkpoint consistency:
  rendering data produced thus far should be in a self-consistent state
  at the end of each stage.
- De-duplication of work:
  only compute each thing once.

### Pipeline [#pipeline]

[RenderingNG](https://developer.chrome.com/articles/renderingng-architecture)
[pipeline](https://developer.chrome.com/articles/renderingng-architecture/#the-pipeline-stages)
(green \`main\` thread -> yellow \`compositor\` thread -> orange \`Viz\` process):

- Animate.
- Style.
- Layout.
- [Pre-paint](https://developer.chrome.com/articles/blinkng/#the-pre-paint-phase).
- Scroll.
- Paint.
- Commit.
- Layerize.
- Raster, decode and paint worklet (GPU hardware acceleration).
- Activate.
- Aggregate (GPU hardware acceleration).
- Draw (GPU hardware acceleration).

[![RenderingNG Pipeline](<`,o.src??o,`>)](https://developer.chrome.com/articles/renderingng-architecture/#rendering-pipeline-structure)

Stages of the rendering pipeline can be skipped if they aren't needed:
Scrolling and visual effects animation can skip \`layout\`, \`pre-paint\` and \`paint\`.
If \`layout\`, \`pre-paint\`, and \`paint\` can be skipped for visual effects,
they can be run entirely on \`compositor\` thread and **skip \`main\` thread**.

### Render Process [#render-process]

- Download HTML.
- Parser/Script.
- DOM and CSSOM Construction.
- Render Tree = DOM Tree + Styled Tree.
- Layout.
- Paint.
- Composite.

[![Render Process](<`,s.src??s,`>)](https://developer.chrome.com/articles/renderingng-architecture/#threads)

- GUI 渲染线程 ([\`main\` thread](https://developer.chrome.com/articles/renderingng-architecture/#render-process-main-thread-components)):
  - Parse \`HTML\`/\`CSS\`.
  - Construct \`DOM\` tree, \`CSSOM\` tree and \`RenderObject\` tree.
  - Layout render tree.
  - Paint render tree.
  - Send information to GPU (Composite render tree):
    separating
    [\`main\`](https://developer.chrome.com/articles/renderingng-architecture/#render-process-main-thread-components)
    and
    [\`compositor\`](https://developer.chrome.com/articles/renderingng-architecture/#render-process-compositor-thread-structure)
    threads is critically important for
    \`performance isolation\` of animation and scrolling from main thread work.
- JS 引擎线程:
  - JS 内核运行线程, 负责解析 \`JavaScript\` 脚本, 运行代码.
  - 一个 Tab 页 (渲染进程) 中只有一个 JS 引擎线程在运行 JS 程序.
  - JS 引擎一直等待着任务队列中任务的到来, 然后加以处理.
- 事件触发线程:
  - 负责控制事件循环.
  - JS 引擎线程触发 MacroTask/MicroTask, 事件线程将任务添加到任务队列, 等待 JS 引擎线程执行.
- 定时触发器线程:
  - \`setInterval\` 与 \`setTimeout\` 执行线程.
  - 此线程计时并触发定时器任务, 计时完毕后, 事件线程将定时器任务添加到任务队列, 等待 JS 引擎线程执行.
- 异步 HTTP 请求线程:
  - \`XMLHttpRequest\` 连接后, 通过浏览器产生一个新的异步 HTTP 请求线程.
  - 当检测到 HTTP 请求状态变更时, 此线程产生状态变更事件,
    并将 HTTP 响应处理函数 (用户回调函数) 添加到任务队列, 等待 JS 引擎线程执行.

:::danger[GUI and JS Thread]

GUI 渲染线程与 JS 引擎线程互斥.

:::

:::tip[Multi-threads Architecture]

Threads help achieve:

- Performance isolation and responsiveness in spite of slow tasks.
- Helper threads:
  sending long-running subtasks off to additional threads,
  to keep parent thread responsive to other requests happening simultaneously.
- Multiple buffering:
  showing previously rendered content while rendering new content,
  to hide latency of rendering.
- Pipeline parallelization:
  running rendering pipeline in multiple places simultaneously
  (fast scrolling and animation).

:::

### HTML Parser [#html-parser]

DTD is context-sensitive grammar.
Use State Machine pattern to implement a tokenizer:

:::tip[Tokenizer]

Data -> Tag Open -> Tag Name -> Tag Close -> Data.

:::

tokenizer send tokens to constructor, constructing DOM tree:

:::tip[DOM Tree Constructor]

initial -> before HTML -> before head -> in head -> after head
-> in body -> after body -> after after body -> EOF token.

:::

HTML parser performance:

- \`<= 1500\` DOM nodes.
- \`<= 60\` children nodes.
- \`<= 32\` levels.

### CSS Parser [#css-parser]

CSS is context-free grammar.
Webkit use flex/bison (bottom-to-up), Gecko use up-to-bottom.

\`\`\`bash
ruleSet
  : selector [ ',' S* selector ]*
    '{' S* declaration [ ';' S* declaration ]* '}' S*
  ;
selector
  : simple_selector [ combinator selector | S+ [ combinator? selector ]? ]?
  ;
simple_selector
  : element_name [ HASH | class | attrib | pseudo ]*
  | [ HASH | class | attrib | pseudo ]+
  ;
class
  : '.' IDENT
  ;
element_name
  : IDENT | '*'
  ;
attrib
  : '[' S* IDENT S* [ [ '=' | INCLUDES | DASHMATCH ] S*
    [ IDENT | STRING ] S* ] ']'
  ;
pseudo
  : ':' [ IDENT | FUNCTION S* [IDENT S*] ')' ]
  ;
\`\`\`

### Layout Engine [#layout-engine]

为避免对所有细小更改都进行整体布局, 浏览器采用了一种 \`dirty bit\` 系统.
如果某个呈现器发生了更改, 或者将自身及其子代标注为 \`dirty\`, 则需要进行布局:

- 父呈现器确定自己的宽度.
- 父呈现器依次处理子呈现器, 并且:
  - 放置子呈现器 (设置 \`(x, y)\` 坐标).
  - 如果有必要, 调用子呈现器的布局 (如果子呈现器是 dirty 的, 或者这是全局布局, 或出于其他某些原因),
    这会计算子呈现器的高度.
- 父呈现器根据子呈现器的累加高度以及边距和补白的高度来设置自身高度, 此值也可供父呈现器的父呈现器使用.
- 将其 \`dirty 位\` 设置为 \`false\`.

\`RenderingNG\` [layout engine](https://developer.chrome.com/articles/layoutng)
generate
[immutable fragment tree](https://developer.chrome.com/articles/renderingng-data-structures/#the-immutable-fragment-tree)
and
[immutable flat list](https://developer.chrome.com/articles/renderingng-data-structures/#inline-fragment-items).
It helps mitigate layout bugs including:

- [Correctness](https://developer.chrome.com/articles/layoutng/#correctness).
- [Under-invalidation](https://developer.chrome.com/articles/layoutng/#under-invalidation).
- [Over-invalidation](https://developer.chrome.com/articles/layoutng/#over-invalidation-and-performance).
- [Hysteresis](https://developer.chrome.com/articles/layoutng/#hysteresis).

### Paint Engine [#paint-engine]

Paint order:

- 背景颜色.
- 背景图片.
- 边框.
- 子代.
- 轮廓.

[Property trees](https://developer.chrome.com/articles/renderingng-data-structures/#property-trees)
are data structures that explain how visual and scrolling effects apply to DOM elements.
Every web document has four separate property trees:

- Transform tree represents CSS transforms and scrolling.
- Clip tree represents overflow clips.
- Effect tree represents all other visual effects:
  opacity, filters, masks, blend modes, and other kinds of clips such as clip-path.
- Scroll tree represents information about scrolling,.
  such as how scrolls chain together

JavaScript 阻塞渲染:

- 渲染进程 (\`Render\` process) 中主线程 (\`main\` thread) \`Layout\` 阶段与 \`Paint\` 阶段不负责实际的绘制操作:
  \`Layout\` 阶段执行 \`Update Layer Tree\`, 更新每层信息,
  \`Paint\` 阶段整理每层页面的绘制信息, 构建绘制列表.
- 以上阶段的数据最终会交给
  渲染进程 (\`Render\` process) 中合成线程 (\`compositor\` thread) 与 \`Viz\` process 执行实际的绘制操作.
- JavaScript 阻塞了同在主线程的 \`Layout\` 阶段与 \`Paint\` 阶段,
  间接阻塞了 \`compositor\` thread 与 \`Viz\` process 的绘制操作.

### Video Engine [#video-engine]

[![RenderingNG Video Engine](<`,c.src??c,`>)](https://developer.chrome.com/articles/videong)

- Each video talks directly to \`Viz\` process:
  video rendering is largely decoupled from \`RenderingNG\` main rendering pipeline.

### Scrolling Performance [#scrolling-performance]

- Cached GPU textures and display lists:
  help battery life and animation frame rate for scrolling.
- Every possible scroll is threaded:
  don't have to depend on the JavaScript and layout thread.

### Animation Performance [#animation-performance]

[![RenderingNG Transform Animation](<`,l.src??l,`>)](https://developer.chrome.com/articles/renderingng-architecture/#an-example-in-practice)

CSS transform animation only runs on \`compositor\` thread and \`Viz\` process.

## References [#references]

- Chromium rendering engine: [RenderingNG](https://developer.chrome.com/blog/renderingng).
- Chromium \`RenderingNG\` [architecture](https://developer.chrome.com/blog/renderingng-architecture).
- Chromium \`RenderingNG\` [key data structures](https://developer.chrome.com/blog/renderingng-data-structures).
- Chromium [video engine architecture](https://developer.chrome.com/blog/videong).
- Chromium [layout engine architecture](https://developer.chrome.com/articles/layoutng).
- Chromium \`Blink\` [architecture](https://developer.chrome.com/articles/blinkng).
- Web platform [tests](https://wpt.fyi).
- Google Chrome platform feature [status](https://github.com/GoogleChrome/chromium-dashboard).
- Mozilla Firefox platform feature [status](https://github.com/mozilla/standards-positions).
- Thin wrappers around [native APIs](https://polypane.app/blog/not-all-browser-apis-are-web-apis).
- JavaScript [runtimes](https://buttondown.com/whatever_jamie/archive/the-many-many-many-javascript-runtimes-of-the-last-decade).
`]}):null}var f=e=>[{content:`Variables Lifecycle`,id:`variables-lifecycle`},{content:`Creation phase (**Hoisting**)`},{content:`Declaration phase: 在作用域中注册变量`},{content:"Initialization phase: 分配内存, 在作用域中绑定变量 (`undefined`)"},{content:`Execution phase/Assignment phase`},{content:`Execution Context`,id:`execution-context`},{content:`Global`,id:`global`},{content:"Create global object (`window`)."},{content:"Create `this` object (refer to `window`)."},{content:"Declare and initialize variable/function (`undefined`),\nsetup memory space for them."},{content:`Function`,id:`function`},{content:`Create arguments object.`},{content:"Create `this` object."},{content:"Declare and initialize variable(`undefined`)/function, store them into memory."},{content:`如果 JavaScript 引擎在函数执行上下文中找不到变量,
它会在最近的父级执行上下文中查找该变量.
这个查找链将会一直持续, 直到引擎查找到全局执行上下文.
这种情况下, 如果全局执行上下文也没有该变量, 那么将会抛出引用错误 (Reference Error).
子函数**包含**它父级函数的变量环境, 把这个概念称为**闭包(Closure)**,
即使父级函数执行环境已经从执行栈弹出了, 子函数还是可以访问父级函数变量 x (通过作用域链).`},{content:`Event Loop`,id:`event-loop`},{content:`Browser`,id:`browser`},{content:`The job of the **event loop** is to look into the call stack
and determine if the call stack is empty or not.
If the **call stack** is empty,
it looks into the **ES6 job queue** and **message queue** to see
if there’s any pending call back waiting to be executed:`},{content:"ES6 job queue: used by `Promises` (higher priority)."},{content:"Message queue: used by `setTimeout`, `DOM events`."},{content:`微任务 MicroTask (Jobs), 有特权, 可以插队:`},{content:"`process.nextTick`."},{content:"`Promises.then` (**Promise 构造函数是同步函数**)."},{content:"`Object.observer`, `MutationObserver`."},{content:"`catch finally`."},{content:`宏任务 MacroTask (Tasks), 没有特权:`},{content:"`scripts`: 整体脚本视作一个宏任务."},{content:"`MessageChannel`, `postMessage`."},{content:"`setImmediate`, `I/O`."},{content:"`setTimeout`, `setInterval`."},{content:"`XHR` callback function."},{content:"`requestAnimationFrame`."},{content:"UI interaction `events` callback function."},{content:`UI rendering.`},{content:`MicroTask 优先于 MacroTask.`},{content:`浏览器为了能够使得 JS 内部 (macro)task 与 DOM 任务能够有序的执行,
会在一个 (macro)task 执行结束后, 在下一个 (macro)task 执行开始前, 对页面进行重新渲染.
当 JS 引擎从任务队列中取出一个宏任务来执行, 如果执行过程中有遇到微任务,
那么执行完该宏任务就会去执行宏任务内的所有微任务, 然后更新 UI.
后面就是再从任务队列中取出下一个宏任务来继续执行, 以此类推.`},{content:"`Event Loop` 与 `Call Stack` 有且仅有一个, `Task/Job/Message Queue` 可以有多个."},{content:`宏任务队列取宏任务 -> 执行 1 个宏任务 -> 检查微任务队列并执行所有微任务
-> requestAnimationFrame -> 浏览器重排/重绘 -> requestIdleCallback
-> 宏任务队列取宏任务`},{content:"`Event Loop` simple model:"},{content:"Using `setTimeout` with `0` seconds timer\nhelps to defer execution of `Promise` and `bar` until the **stack** is **empty**."},{content:"`process.nextTick()` run before `Promise.then()`:"},{content:`Promise 构造函数本身是同步函数:`},{content:"`await a(); b()` 等价于 `Promise(a()).then(b())`,\n`a` 是同步执行, `b` 是 MicroTask:"},{content:`当调用栈没有同步函数时, 清空 MicroTask 任务队列里的函数,
再从 MacroTask 任务队列里取出一个函数执行 (第二次 Event Loop):`},{content:`Node.js`,id:`nodejs`},{content:`Node.js can run I/O operations in a non-blocking way,
meaning other code (and even other I/O operations) can be executed
while an I/O operation is in progress.`},{content:`Instead of having to **wait** for an I/O operation to complete
(and essentially waste CPU cycles sitting idle),
Node.js can use the time to execute other tasks.`},{content:`When the I/O operation completes,
**event loop** give back control to the piece of code
that is waiting for the result of that I/O operation.`},{content:`The Node.js execution model was designed to cater to the needs of most web servers,
which tend to be **I/O-intensive** (due to non-blocking I/O).`},{content:`V8`,id:`v8`},{content:`source code (parser) AST (interpreter) bytecode`},{content:`send profiling data from bytecode to optimizing compiler, generate optimized code`},{content:`**Ignition** interpreter`},{content:`**TurboFan** optimizing compiler (2 for SpiderMonkey/Edge, 3 for Safari)`},{content:`JavaScript implementation list.`},{content:`Object Shape`,id:`object-shape`},{content:`V8 object shapes:`},{content:`Shape transform:`},{content:"Array shape: `Shape('length'), 'length' => 0 Offset, Writable`."},{content:`Inline Cache`,id:`inline-cache`},{content:`V8 use ICs
to memorize information (same shape) where to find properties on objects:`},{content:`always initialize objects in the same way (generate the same shape)`},{content:`don't add property to objects dynamically (invalid inline cache)`},{content:`don't mess with property attributes of array elements`},{content:`V8 为了提高对象属性的访问效率, 将属性分为多种类型:`},{content:`排序属性 (elements): 符合数组索引类型的属性 (正整数), 存储为线性结构, 可快速访问.`},{content:`常规属性 (properties): 字符串类型的属性 (包括负数/浮点数/Symbol), 存储为线性结构, 可快速访问.`},{content:`慢属性: 属性需要反复增删时, 会将属性存储类型从线性结构 (快属性) 改为字典结构 (慢属性).`},{content:`Object Structure`,id:`object-structure`},{content:`Basic object structure:`},{content:`Every object in JavaScript has its main internal class
and a hidden class that describes its shape.`},{content:"Hidden classes\ninherit from each other and are organized into class trees.\nThe shape of an object `{ a: 1 }` will be the parent\nfor the shape of an object `{ a: 1, b: 2 }`."},{content:"The order of properties matters.\nObjects `{ a: 1, b: 2 }` and `{ b: 2, a: 1 }` will have two different shapes."},{content:`A subclass holds a reference to the superclass
and information about what has changed (transition).`},{content:`In the class tree of each object,
the number of levels is not less than the number of properties in the object.`},{content:`The fastest properties of an object will be those declared at initialization,
in-object property faster than external property.`},{content:"Atypical changes in the object's structure, such as property removal (`delete`),\ncan lead to a change in the storage type of properties to a slower one."},{content:`An array is a regular class whose structure looks like \`{ length: [W__] }\`.
The elements of the array are stored in special structures,
and references to these structures are placed inside the object:`},{content:`Adding or removing elements from the array
**does not** lead to an increase in the class tree.`},{content:`The use of atypical keys in an array,
such as non-numeric keys or keys outside the range \`[0 .. 2**32 - 2]\`,
leads to the creation of new shapes in the class tree.`},{content:`Attempting to modify an array element's attribute
will result in a switch to a slower storage type.`},{content:`Garbage Collection`,id:`garbage-collection`},{content:`V8 garbage collection
分代垃圾回收算法, 将堆分为两个空间:`},{content:"新生代: 存放短周期对象, 空间小, 使用 `Scavenge` 回收算法, 副垃圾回收器."},{content:"老生代: 存放长周期对象, 空间大, 使用 `Mark-Sweep-Compact` 回收算法, 主垃圾回收器."},{content:`Scavenge`,id:`scavenge`},{content:`空间换时间算法 (复制算法).`},{content:`标记活动对象和非活动对象.`},{content:`复制 from-space 中的活动对象到 to-space 中并进行排序.`},{content:`清除 from-space 中的所有对象.`},{content:`将 from-space 和 to-space 进行角色互换, 等待下一次 GC.`},{content:`新生代对象晋升 (计算存活周期, 初始为 nursery 子代):
allocation -> nursery 子代 -> intermediate 子代 -> 老生代.`},{content:`Mark-Sweep-Compact`,id:`mark-sweep-compact`},{content:`老生代空间大, 无法使用空间换时间 (复制) 算法.`},{content:`标记阶段: 对老生代对象进行第一次扫描, 对活动对象进行标记.`},{content:`清理阶段: 对老生代对象进行第二次扫描, 清除未标记的对象.`},{content:`压缩阶段: 每次清理完非活动对象, 把剩下活动对象整理到内存的一侧, 回收掉边界上的内存 (以备后续大对象老生代).`},{content:`Stop-The-World`,id:`stop-the-world`},{content:`垃圾回收优先于代码执行, 会先停止代码的执行,
等到垃圾回收完毕, 再执行 JS 代码, 成为全停顿.`},{content:`Orinoco 优化 (优化全停顿现象):`},{content:"Incremental marking (time slice): `JS + Mark + JS + Mark ...`."},{content:`Lazy sweeping.`},{content:`Concurrent GC.`},{content:`Parallel GC.`},{content:`Performance`,id:`performance`},{content:`Deoptigate`},{content:`Turbolizer`},{content:`v8 map processor`},{content:`v8 perf`},{content:`Browser Engine`,id:`browser-engine`},{content:"Chrome: Blink (fork of `WebCore` component from `WebKit`) + V8."},{content:`Edge: Trident/EdgeHTML + Chakra -> Chromium.`},{content:`Firefox: Gecko + SpiderMonkey.`},{content:"Safari: Webkit (fork of `KHTML` and `KJS` from `KDE`) + JavaScriptCore (Nitro)."},{content:`Browser process architecture:`},{content:`浏览器进程:`},{content:`Singleton.`},{content:`浏览器界面显示, 提供用户交互, e.g. 前进/后退.`},{content:`子进程管理.`},{content:`网络资源管理.`},{content:`存储管理.`},{content:`网络进程:`},{content:`Singleton.`},{content:`主要负责页面的网络资源加载.`},{content:"`Viz` process:"},{content:`Singleton.`},{content:`实现 3D CSS, 绘制 UI 界面.`},{content:`GPU main thread:
rasters display lists and video frames into GPU texture tiles,
draws compositor frames to screen using GPU,
Out-of-Process display compositor, raster and iframes (OOP-D, OOP-R, OOPIFs).`},{content:`Display compositor thread:
**aggregates and optimizes** compositing from render processes and browser process.`},{content:`渲染进程:`},{content:`核心任务是将 HTML/CSS 和 JavaScript 转换为用户可以与之交互的网页 (页面渲染, 脚本执行, 事件处理).`},{content:`排版引擎 Blink 和 JavaScript 引擎 V8 都是运行在该进程中.`},{content:`默认情况下, Chrome 会为每个 Tab 标签创建一个渲染进程.`},{content:"Within a single browser tab,\nframes (`<iframe>`) from different sites are always in different render processes\n(OOPIFs, Out-of-Process iframes),\nbut frames (`<iframe>`) from same site are always in same render process."},{content:`出于安全考虑, 渲染进程都是运行在沙箱模式下.`},{content:`插件进程:
主要是负责插件的运行, 因插件易崩溃, 所以需要通过隔离以保证插件进程崩溃不会对浏览器和页面造成影响.`},{content:`RenderingNG`,id:`renderingng`},{content:`Chromium rendering engine.`},{content:`Architecture`,id:`architecture`},{content:"`RenderingNG` key goals:"},{content:`Reliability`},{content:`Scalable Performance`},{content:`Extensibility`},{content:"`RenderingNG` key changes:"},{content:`Uniform point of entry:
always enter the pipeline at the beginning
(no longer possible to enter the pipeline starting at an intermediate phase).`},{content:`**Functional** stages:
each stage should have well-defined inputs and outputs,
and its behavior should be functional.`},{content:`Constant inputs:
inputs should be effectively constant while the stage is running.`},{content:`Immutable outputs:
outputs should be immutable for the remainder of the rendering update.`},{content:`Checkpoint consistency:
rendering data produced thus far should be in a self-consistent state
at the end of each stage.`},{content:`De-duplication of work:
only compute each thing once.`},{content:`Pipeline`,id:`pipeline`},{content:"RenderingNG\npipeline\n(green `main` thread -> yellow `compositor` thread -> orange `Viz` process):"},{content:`Animate.`},{content:`Style.`},{content:`Layout.`},{content:`Pre-paint.`},{content:`Scroll.`},{content:`Paint.`},{content:`Commit.`},{content:`Layerize.`},{content:`Raster, decode and paint worklet (GPU hardware acceleration).`},{content:`Activate.`},{content:`Aggregate (GPU hardware acceleration).`},{content:`Draw (GPU hardware acceleration).`},{content:"Stages of the rendering pipeline can be skipped if they aren't needed:\nScrolling and visual effects animation can skip `layout`, `pre-paint` and `paint`.\nIf `layout`, `pre-paint`, and `paint` can be skipped for visual effects,\nthey can be run entirely on `compositor` thread and **skip `main` thread**."},{content:`Render Process`,id:`render-process`},{content:`Download HTML.`},{content:`Parser/Script.`},{content:`DOM and CSSOM Construction.`},{content:`Render Tree = DOM Tree + Styled Tree.`},{content:`Layout.`},{content:`Paint.`},{content:`Composite.`},{content:"GUI 渲染线程 (`main` thread):"},{content:"Parse `HTML`/`CSS`."},{content:"Construct `DOM` tree, `CSSOM` tree and `RenderObject` tree."},{content:`Layout render tree.`},{content:`Paint render tree.`},{content:`Send information to GPU (Composite render tree):
separating
\`main\`
and
\`compositor\`
threads is critically important for
\`performance isolation\` of animation and scrolling from main thread work.`},{content:`JS 引擎线程:`},{content:"JS 内核运行线程, 负责解析 `JavaScript` 脚本, 运行代码."},{content:`一个 Tab 页 (渲染进程) 中只有一个 JS 引擎线程在运行 JS 程序.`},{content:`JS 引擎一直等待着任务队列中任务的到来, 然后加以处理.`},{content:`事件触发线程:`},{content:`负责控制事件循环.`},{content:`JS 引擎线程触发 MacroTask/MicroTask, 事件线程将任务添加到任务队列, 等待 JS 引擎线程执行.`},{content:`定时触发器线程:`},{content:"`setInterval` 与 `setTimeout` 执行线程."},{content:`此线程计时并触发定时器任务, 计时完毕后, 事件线程将定时器任务添加到任务队列, 等待 JS 引擎线程执行.`},{content:`异步 HTTP 请求线程:`},{content:"`XMLHttpRequest` 连接后, 通过浏览器产生一个新的异步 HTTP 请求线程."},{content:`当检测到 HTTP 请求状态变更时, 此线程产生状态变更事件,
并将 HTTP 响应处理函数 (用户回调函数) 添加到任务队列, 等待 JS 引擎线程执行.`},{content:`GUI 渲染线程与 JS 引擎线程互斥.`},{content:`Threads help achieve:`},{content:`Performance isolation and responsiveness in spite of slow tasks.`},{content:`Helper threads:
sending long-running subtasks off to additional threads,
to keep parent thread responsive to other requests happening simultaneously.`},{content:`Multiple buffering:
showing previously rendered content while rendering new content,
to hide latency of rendering.`},{content:`Pipeline parallelization:
running rendering pipeline in multiple places simultaneously
(fast scrolling and animation).`},{content:`HTML Parser`,id:`html-parser`},{content:`DTD is context-sensitive grammar.
Use State Machine pattern to implement a tokenizer:`},{content:`Data -> Tag Open -> Tag Name -> Tag Close -> Data.`},{content:`tokenizer send tokens to constructor, constructing DOM tree:`},{content:`initial -> before HTML -> before head -> in head -> after head
-> in body -> after body -> after after body -> EOF token.`},{content:`HTML parser performance:`},{content:"`<= 1500` DOM nodes."},{content:"`<= 60` children nodes."},{content:"`<= 32` levels."},{content:`CSS Parser`,id:`css-parser`},{content:`CSS is context-free grammar.
Webkit use flex/bison (bottom-to-up), Gecko use up-to-bottom.`},{content:`Layout Engine`,id:`layout-engine`},{content:"为避免对所有细小更改都进行整体布局, 浏览器采用了一种 `dirty bit` 系统.\n如果某个呈现器发生了更改, 或者将自身及其子代标注为 `dirty`, 则需要进行布局:"},{content:`父呈现器确定自己的宽度.`},{content:`父呈现器依次处理子呈现器, 并且:`},{content:"放置子呈现器 (设置 `(x, y)` 坐标)."},{content:`如果有必要, 调用子呈现器的布局 (如果子呈现器是 dirty 的, 或者这是全局布局, 或出于其他某些原因),
这会计算子呈现器的高度.`},{content:`父呈现器根据子呈现器的累加高度以及边距和补白的高度来设置自身高度, 此值也可供父呈现器的父呈现器使用.`},{content:"将其 `dirty 位` 设置为 `false`."},{content:`\`RenderingNG\` layout engine
generate
immutable fragment tree
and
immutable flat list.
It helps mitigate layout bugs including:`},{content:`Correctness.`},{content:`Under-invalidation.`},{content:`Over-invalidation.`},{content:`Hysteresis.`},{content:`Paint Engine`,id:`paint-engine`},{content:`Paint order:`},{content:`背景颜色.`},{content:`背景图片.`},{content:`边框.`},{content:`子代.`},{content:`轮廓.`},{content:`Property trees
are data structures that explain how visual and scrolling effects apply to DOM elements.
Every web document has four separate property trees:`},{content:`Transform tree represents CSS transforms and scrolling.`},{content:`Clip tree represents overflow clips.`},{content:`Effect tree represents all other visual effects:
opacity, filters, masks, blend modes, and other kinds of clips such as clip-path.`},{content:`Scroll tree represents information about scrolling,.
such as how scrolls chain together`},{content:`JavaScript 阻塞渲染:`},{content:"渲染进程 (`Render` process) 中主线程 (`main` thread) `Layout` 阶段与 `Paint` 阶段不负责实际的绘制操作:\n`Layout` 阶段执行 `Update Layer Tree`, 更新每层信息,\n`Paint` 阶段整理每层页面的绘制信息, 构建绘制列表."},{content:"以上阶段的数据最终会交给\n渲染进程 (`Render` process) 中合成线程 (`compositor` thread) 与 `Viz` process 执行实际的绘制操作."},{content:"JavaScript 阻塞了同在主线程的 `Layout` 阶段与 `Paint` 阶段,\n间接阻塞了 `compositor` thread 与 `Viz` process 的绘制操作."},{content:`Video Engine`,id:`video-engine`},{content:"Each video talks directly to `Viz` process:\nvideo rendering is largely decoupled from `RenderingNG` main rendering pipeline."},{content:`Scrolling Performance`,id:`scrolling-performance`},{content:`Cached GPU textures and display lists:
help battery life and animation frame rate for scrolling.`},{content:`Every possible scroll is threaded:
don't have to depend on the JavaScript and layout thread.`},{content:`Animation Performance`,id:`animation-performance`},{content:"CSS transform animation only runs on `compositor` thread and `Viz` process."},{content:`References`,id:`references`},{content:`Chromium rendering engine: RenderingNG.`},{content:"Chromium `RenderingNG` architecture."},{content:"Chromium `RenderingNG` key data structures."},{content:`Chromium video engine architecture.`},{content:`Chromium layout engine architecture.`},{content:"Chromium `Blink` architecture."},{content:`Web platform tests.`},{content:`Google Chrome platform feature status.`},{content:`Mozilla Firefox platform feature status.`},{content:`Thin wrappers around native APIs.`},{content:`JavaScript runtimes.`}],p=e=>[{depth:2,url:`#variables-lifecycle`,title:r.jsx(r.Fragment,{children:`Variables Lifecycle`})},{depth:2,url:`#execution-context`,title:r.jsx(r.Fragment,{children:`Execution Context`})},{depth:3,url:`#global`,title:r.jsx(r.Fragment,{children:`Global`})},{depth:3,url:`#function`,title:r.jsx(r.Fragment,{children:`Function`})},{depth:2,url:`#event-loop`,title:r.jsx(r.Fragment,{children:`Event Loop`})},{depth:3,url:`#browser`,title:r.jsx(r.Fragment,{children:`Browser`})},{depth:3,url:`#nodejs`,title:r.jsx(r.Fragment,{children:`Node.js`})},{depth:2,url:`#v8`,title:r.jsx(r.Fragment,{children:`V8`})},{depth:3,url:`#object-shape`,title:r.jsx(r.Fragment,{children:`Object Shape`})},{depth:3,url:`#inline-cache`,title:r.jsx(r.Fragment,{children:`Inline Cache`})},{depth:3,url:`#object-structure`,title:r.jsx(r.Fragment,{children:`Object Structure`})},{depth:3,url:`#garbage-collection`,title:r.jsx(r.Fragment,{children:`Garbage Collection`})},{depth:3,url:`#scavenge`,title:r.jsx(r.Fragment,{children:`Scavenge`})},{depth:3,url:`#mark-sweep-compact`,title:r.jsx(r.Fragment,{children:`Mark-Sweep-Compact`})},{depth:3,url:`#stop-the-world`,title:r.jsx(r.Fragment,{children:`Stop-The-World`})},{depth:3,url:`#performance`,title:r.jsx(r.Fragment,{children:`Performance`})},{depth:2,url:`#browser-engine`,title:r.jsx(r.Fragment,{children:`Browser Engine`})},{depth:2,url:`#renderingng`,title:r.jsx(r.Fragment,{children:`RenderingNG`})},{depth:3,url:`#architecture`,title:r.jsx(r.Fragment,{children:`Architecture`})},{depth:3,url:`#pipeline`,title:r.jsx(r.Fragment,{children:`Pipeline`})},{depth:3,url:`#render-process`,title:r.jsx(r.Fragment,{children:`Render Process`})},{depth:3,url:`#html-parser`,title:r.jsx(r.Fragment,{children:`HTML Parser`})},{depth:3,url:`#css-parser`,title:r.jsx(r.Fragment,{children:`CSS Parser`})},{depth:3,url:`#layout-engine`,title:r.jsx(r.Fragment,{children:`Layout Engine`})},{depth:3,url:`#paint-engine`,title:r.jsx(r.Fragment,{children:`Paint Engine`})},{depth:3,url:`#video-engine`,title:r.jsx(r.Fragment,{children:`Video Engine`})},{depth:3,url:`#scrolling-performance`,title:r.jsx(r.Fragment,{children:`Scrolling Performance`})},{depth:3,url:`#animation-performance`,title:r.jsx(r.Fragment,{children:`Animation Performance`})},{depth:2,url:`#references`,title:r.jsx(r.Fragment,{children:`References`})}];function m(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:u,CalloutDescription:d,CalloutTitle:f}=t;return u||g(`CalloutContainer`,!0),d||g(`CalloutDescription`,!0),f||g(`CalloutTitle`,!0),r.jsxs(r.Fragment,{children:[r.jsx(t.h2,{id:`variables-lifecycle`,children:`Variables Lifecycle`}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[`Creation phase (`,r.jsx(t.strong,{children:`Hoisting`}),`)`,`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`Declaration phase: 在作用域中注册变量`}),`
`,r.jsxs(t.li,{children:[`Initialization phase: 分配内存, 在作用域中绑定变量 (`,r.jsx(t.code,{children:`undefined`}),`)`]}),`
`]}),`
`]}),`
`,r.jsx(t.li,{children:`Execution phase/Assignment phase`}),`
`]}),`
`,r.jsx(t.h2,{id:`execution-context`,children:`Execution Context`}),`
`,r.jsx(t.h3,{id:`global`,children:`Global`}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[`Create global object (`,r.jsx(t.code,{children:`window`}),`).`]}),`
`,r.jsxs(t.li,{children:[`Create `,r.jsx(t.code,{children:`this`}),` object (refer to `,r.jsx(t.code,{children:`window`}),`).`]}),`
`,r.jsxs(t.li,{children:[`Declare and initialize variable/function (`,r.jsx(t.code,{children:`undefined`}),`),
setup memory space for them.`]}),`
`]}),`
`,r.jsx(t.h3,{id:`function`,children:`Function`}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`Create arguments object.`}),`
`,r.jsxs(t.li,{children:[`Create `,r.jsx(t.code,{children:`this`}),` object.`]}),`
`,r.jsxs(t.li,{children:[`Declare and initialize variable(`,r.jsx(t.code,{children:`undefined`}),`)/function, store them into memory.`]}),`
`]}),`
`,r.jsxs(t.p,{children:[`如果 JavaScript 引擎在函数执行上下文中找不到变量,
它会在最近的父级执行上下文中查找该变量.
这个查找链将会一直持续, 直到引擎查找到全局执行上下文.
这种情况下, 如果全局执行上下文也没有该变量, 那么将会抛出引用错误 (Reference Error).
子函数`,r.jsx(t.strong,{children:`包含`}),`它父级函数的变量环境, 把这个概念称为`,r.jsx(t.strong,{children:`闭包(Closure)`}),`,
即使父级函数执行环境已经从执行栈弹出了, 子函数还是可以访问父级函数变量 x (通过作用域链).`]}),`
`,r.jsx(t.p,{children:r.jsx(t.img,{alt:`Scope Chain`,src:n,title:`Scope Chain`})}),`
`,r.jsx(t.h2,{id:`event-loop`,children:`Event Loop`}),`
`,r.jsx(t.h3,{id:`browser`,children:`Browser`}),`
`,r.jsx(t.p,{children:r.jsx(t.img,{alt:`Event Loop`,src:i,title:`Event Loop`})}),`
`,r.jsxs(t.p,{children:[`The job of the `,r.jsx(t.strong,{children:`event loop`}),` is to look into the call stack
and determine if the call stack is empty or not.
If the `,r.jsx(t.strong,{children:`call stack`}),` is empty,
it looks into the `,r.jsx(t.strong,{children:`ES6 job queue`}),` and `,r.jsx(t.strong,{children:`message queue`}),` to see
if there’s any pending call back waiting to be executed:`]}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[`ES6 job queue: used by `,r.jsx(t.code,{children:`Promises`}),` (higher priority).`]}),`
`,r.jsxs(t.li,{children:[`Message queue: used by `,r.jsx(t.code,{children:`setTimeout`}),`, `,r.jsx(t.code,{children:`DOM events`}),`.`]}),`
`,r.jsxs(t.li,{children:[`微任务 MicroTask (Jobs), 有特权, 可以插队:`,`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[r.jsx(t.code,{children:`process.nextTick`}),`.`]}),`
`,r.jsxs(t.li,{children:[r.jsx(t.code,{children:`Promises.then`}),` (`,r.jsx(t.strong,{children:`Promise 构造函数是同步函数`}),`).`]}),`
`,r.jsxs(t.li,{children:[r.jsx(t.code,{children:`Object.observer`}),`, `,r.jsx(t.code,{children:`MutationObserver`}),`.`]}),`
`,r.jsxs(t.li,{children:[r.jsx(t.code,{children:`catch finally`}),`.`]}),`
`]}),`
`]}),`
`,r.jsxs(t.li,{children:[`宏任务 MacroTask (Tasks), 没有特权:`,`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[r.jsx(t.code,{children:`scripts`}),`: 整体脚本视作一个宏任务.`]}),`
`,r.jsxs(t.li,{children:[r.jsx(t.code,{children:`MessageChannel`}),`, `,r.jsx(t.code,{children:`postMessage`}),`.`]}),`
`,r.jsxs(t.li,{children:[r.jsx(t.code,{children:`setImmediate`}),`, `,r.jsx(t.code,{children:`I/O`}),`.`]}),`
`,r.jsxs(t.li,{children:[r.jsx(t.code,{children:`setTimeout`}),`, `,r.jsx(t.code,{children:`setInterval`}),`.`]}),`
`,r.jsxs(t.li,{children:[r.jsx(t.code,{children:`XHR`}),` callback function.`]}),`
`,r.jsxs(t.li,{children:[r.jsx(t.code,{children:`requestAnimationFrame`}),`.`]}),`
`,r.jsxs(t.li,{children:[`UI interaction `,r.jsx(t.code,{children:`events`}),` callback function.`]}),`
`,r.jsx(t.li,{children:`UI rendering.`}),`
`]}),`
`]}),`
`,r.jsx(t.li,{children:`MicroTask 优先于 MacroTask.`}),`
`,r.jsx(t.li,{children:`浏览器为了能够使得 JS 内部 (macro)task 与 DOM 任务能够有序的执行,
会在一个 (macro)task 执行结束后, 在下一个 (macro)task 执行开始前, 对页面进行重新渲染.
当 JS 引擎从任务队列中取出一个宏任务来执行, 如果执行过程中有遇到微任务,
那么执行完该宏任务就会去执行宏任务内的所有微任务, 然后更新 UI.
后面就是再从任务队列中取出下一个宏任务来继续执行, 以此类推.`}),`
`,r.jsxs(t.li,{children:[r.jsx(t.code,{children:`Event Loop`}),` 与 `,r.jsx(t.code,{children:`Call Stack`}),` 有且仅有一个, `,r.jsx(t.code,{children:`Task/Job/Message Queue`}),` 可以有多个.`]}),`
`]}),`
`,r.jsxs(u,{type:`info`,children:[r.jsx(f,{children:`Event Loop`}),r.jsx(d,{children:r.jsx(t.p,{children:`宏任务队列取宏任务 -> 执行 1 个宏任务 -> 检查微任务队列并执行所有微任务
-> requestAnimationFrame -> 浏览器重排/重绘 -> requestIdleCallback
-> 宏任务队列取宏任务`})})]}),`
`,r.jsxs(t.p,{children:[r.jsx(t.code,{children:`Event Loop`}),` simple model:`]}),`
`,r.jsx(r.Fragment,{children:r.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:r.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">macroTask </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">of </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">macroTaskQueue</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 1. Handle current MacroTask.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  runTask</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">macroTask</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 2. Handle all MicroTasks.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">microTask </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">of </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">microTaskQueue</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    runTask</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">microTask</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 3. Handle Animation Frame.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">shouldRepaint</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">animationFrameCallbackQueue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">isEmpty</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">animationTasks </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">animationFrameCallbackQueue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">copyTasks</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">animationTask </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">of </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">animationTasks</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        runTask</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">animationTask</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    repaint</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,r.jsxs(t.p,{children:[`Using `,r.jsx(t.code,{children:`setTimeout`}),` with `,r.jsx(t.code,{children:`0`}),` seconds timer
helps to defer execution of `,r.jsx(t.code,{children:`Promise`}),` and `,r.jsx(t.code,{children:`bar`}),` until the `,r.jsx(t.strong,{children:`stack`}),` is `,r.jsx(t.strong,{children:`empty`}),`.`]}),`
`,r.jsx(r.Fragment,{children:r.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:r.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">bar</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;bar&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">baz</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;baz&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">foo</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;foo&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  setTimeout</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bar</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Promise</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">resolve</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reject</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Promise resolved&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">res </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">res</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">catch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">err </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">err</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  baz</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">foo</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// foo</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// baz</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Promised resolved</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// bar</span></span>`}})})}),`
`,r.jsxs(t.p,{children:[r.jsx(t.code,{children:`process.nextTick()`}),` run before `,r.jsx(t.code,{children:`Promise.then()`}),`:`]}),`
`,r.jsx(r.Fragment,{children:r.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:r.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;1&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setTimeout</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  Promise</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    process</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nextTick</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    })</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Promise</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  setTimeout</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  Promise</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">process</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nextTick</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  process</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nextTick</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">9</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;10&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 1 10 8 9 5 7 2 3 4 6</span></span>`}})})}),`
`,r.jsx(t.p,{children:`Promise 构造函数本身是同步函数:`}),`
`,r.jsx(r.Fragment,{children:r.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:r.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;script start&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">promise1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Promise</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;promise1&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;promise1 end&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;promise2&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setTimeout</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;setTimeout&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;script end&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 输出顺序:</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// script start</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// promise1</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// promise1 end</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// script end</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// promise2</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// setTimeout.</span></span>`}})})}),`
`,r.jsxs(t.p,{children:[r.jsx(t.code,{children:`await a(); b()`}),` 等价于 `,r.jsx(t.code,{children:`Promise(a()).then(b())`}),`,
`,r.jsx(t.code,{children:`a`}),` 是同步执行, `,r.jsx(t.code,{children:`b`}),` 是 MicroTask:`]}),`
`,r.jsx(r.Fragment,{children:r.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:r.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">async </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">async1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;async1 start&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">async2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;async1 end&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">async </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">async2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;async2&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;script start&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setTimeout</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;setTimeout&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">async1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Promise</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;promise1&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;promise2&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;script end&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// script start</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// async1 start</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// async2</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// promise1</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// script end</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// async1 end</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// promise2</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// setTimeout</span></span>`}})})}),`
`,r.jsx(t.p,{children:`当调用栈没有同步函数时, 清空 MicroTask 任务队列里的函数,
再从 MacroTask 任务队列里取出一个函数执行 (第二次 Event Loop):`}),`
`,r.jsx(r.Fragment,{children:r.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:r.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">test</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;start&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  setTimeout</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;children2&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    Promise</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;children2-1&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    })</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  setTimeout</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;children3&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    Promise</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;children3-1&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    })</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  Promise</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;children1&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;end&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">test</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// start</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// end</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// children1</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// children2</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// children2-1</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// children3</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// children3-1</span></span>`}})})}),`
`,r.jsx(t.h3,{id:`nodejs`,children:`Node.js`}),`
`,r.jsx(t.p,{children:`Node.js can run I/O operations in a non-blocking way,
meaning other code (and even other I/O operations) can be executed
while an I/O operation is in progress.`}),`
`,r.jsxs(t.p,{children:[`Instead of having to `,r.jsx(t.strong,{children:`wait`}),` for an I/O operation to complete
(and essentially waste CPU cycles sitting idle),
Node.js can use the time to execute other tasks.`]}),`
`,r.jsxs(t.p,{children:[`When the I/O operation completes,
`,r.jsx(t.strong,{children:`event loop`}),` give back control to the piece of code
that is waiting for the result of that I/O operation.`]}),`
`,r.jsxs(t.p,{children:[`The Node.js execution model was designed to cater to the needs of most web servers,
which tend to be `,r.jsx(t.strong,{children:`I/O-intensive`}),` (due to non-blocking I/O).`]}),`
`,r.jsx(r.Fragment,{children:r.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:r.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;glob1&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setTimeout</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;timeout1&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  process</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nextTick</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;timeout1_nextTick&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Promise</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;timeout1_promise&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;timeout1_then&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setImmediate</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;immediate1&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  process</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nextTick</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;immediate1_nextTick&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Promise</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;immediate1_promise&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;immediate1_then&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">process</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nextTick</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;glob1_nextTick&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Promise</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;glob1_promise&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;glob1_then&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setTimeout</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;timeout2&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  process</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nextTick</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;timeout2_nextTick&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Promise</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;timeout2_promise&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;timeout2_then&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">process</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nextTick</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;glob2_nextTick&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Promise</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;glob2_promise&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;glob2_then&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setImmediate</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;immediate2&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  process</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nextTick</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;immediate2_nextTick&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Promise</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;immediate2_promise&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;immediate2_then&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;glob2&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// glob1</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// glob1_promise</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// glob2_promise</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// glob2</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// glob1_nextTick</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// glob2_nextTick</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// glob1_then</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// glob2_then</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// timeout1</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// timeout1_promise</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// timeout1_nextTick</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// timeout1_then</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// timeout2</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// timeout2_promise</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// timeout2_nextTick</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// timeout2_then</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// immediate1</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// immediate1_promise</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// immediate1_nextTick</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// immediate1_then</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// immediate2</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// immediate2_promise</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// immediate2_nextTick</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// immediate2_then</span></span>`}})})}),`
`,r.jsx(t.h2,{id:`v8`,children:`V8`}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`source code (parser) AST (interpreter) bytecode`}),`
`,r.jsx(t.li,{children:`send profiling data from bytecode to optimizing compiler, generate optimized code`}),`
`,r.jsxs(t.li,{children:[r.jsx(t.strong,{children:`Ignition`}),` interpreter`]}),`
`,r.jsxs(t.li,{children:[r.jsx(t.strong,{children:`TurboFan`}),` optimizing compiler (2 for SpiderMonkey/Edge, 3 for Safari)`]}),`
`,r.jsxs(t.li,{children:[`JavaScript implementation `,r.jsx(t.a,{href:`https://notes.eatonphil.com/javascript-implementations.html`,children:`list`}),`.`]}),`
`]}),`
`,r.jsx(t.h3,{id:`object-shape`,children:`Object Shape`}),`
`,r.jsxs(t.p,{children:[`V8 object `,r.jsx(t.a,{href:`https://mathiasbynens.be/notes/shapes-ics`,children:`shapes`}),`:`]}),`
`,r.jsx(r.Fragment,{children:r.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:r.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// o1 and o2 have the same shape</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// JSObject(1, 2) =&gt; Shape(&#x27;x&#x27;, &#x27;y&#x27;)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// JSObject(3, 4) =&gt; Shape(&#x27;x&#x27;, &#x27;y&#x27;)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// &#x27;x&#x27; =&gt; 0 Offset, Writable, Enumerable, Configurable</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// &#x27;y&#x27; =&gt; 1 Offset, Writable, Enumerable, Configurable</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">o1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">o2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,r.jsx(t.p,{children:`Shape transform:`}),`
`,r.jsx(r.Fragment,{children:r.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:r.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Shape chain: Shape(empty) =&gt; Shape(x) =&gt; Shape(x, y)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">o </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{}</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">o</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">o</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Shape chain: Shape(empty) =&gt; Shape(y) =&gt; Shape(y, x)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">o </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{}</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">o</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">o</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Shape chain: Shape(x)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">o </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,r.jsxs(t.p,{children:[`Array shape: `,r.jsx(t.code,{children:`Shape('length'), 'length' => 0 Offset, Writable`}),`.`]}),`
`,r.jsx(t.h3,{id:`inline-cache`,children:`Inline Cache`}),`
`,r.jsxs(t.p,{children:[`V8 use `,r.jsx(t.a,{href:`https://blog.frontend-almanac.com/js-optimisation-ic`,children:`ICs`}),`
to memorize information (same shape) where to find properties on objects:`]}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`always initialize objects in the same way (generate the same shape)`}),`
`,r.jsx(t.li,{children:`don't add property to objects dynamically (invalid inline cache)`}),`
`,r.jsx(t.li,{children:`don't mess with property attributes of array elements`}),`
`]}),`
`,r.jsxs(t.p,{children:[`V8 为了提高对象属性的访问效率, 将属性分为`,r.jsx(t.a,{href:`https://v8.dev/blog/fast-properties`,children:`多种类型`}),`:`]}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`排序属性 (elements): 符合数组索引类型的属性 (正整数), 存储为线性结构, 可快速访问.`}),`
`,r.jsx(t.li,{children:`常规属性 (properties): 字符串类型的属性 (包括负数/浮点数/Symbol), 存储为线性结构, 可快速访问.`}),`
`,r.jsx(t.li,{children:`慢属性: 属性需要反复增删时, 会将属性存储类型从线性结构 (快属性) 改为字典结构 (慢属性).`}),`
`]}),`
`,r.jsx(t.h3,{id:`object-structure`,children:`Object Structure`}),`
`,r.jsxs(t.p,{children:[`Basic `,r.jsx(t.a,{href:`https://blog.frontend-almanac.com/js-object-structure`,children:`object structure`}),`:`]}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[`Every object in JavaScript has its main internal class
and a `,r.jsx(t.a,{href:`https://v8.dev/docs/hidden-classes`,children:`hidden class`}),` that describes its shape.`]}),`
`,r.jsxs(t.li,{children:[r.jsx(t.a,{href:`https://v8.dev/docs/hidden-classes`,children:`Hidden classes`}),`
inherit from each other and are organized into class trees.
The shape of an object `,r.jsx(t.code,{children:`{ a: 1 }`}),` will be the parent
for the shape of an object `,r.jsx(t.code,{children:`{ a: 1, b: 2 }`}),`.`]}),`
`,r.jsxs(t.li,{children:[`The order of properties matters.
Objects `,r.jsx(t.code,{children:`{ a: 1, b: 2 }`}),` and `,r.jsx(t.code,{children:`{ b: 2, a: 1 }`}),` will have two different shapes.`]}),`
`,r.jsx(t.li,{children:`A subclass holds a reference to the superclass
and information about what has changed (transition).`}),`
`,r.jsx(t.li,{children:`In the class tree of each object,
the number of levels is not less than the number of properties in the object.`}),`
`,r.jsx(t.li,{children:`The fastest properties of an object will be those declared at initialization,
in-object property faster than external property.`}),`
`,r.jsxs(t.li,{children:[`Atypical changes in the object's structure, such as property removal (`,r.jsx(t.code,{children:`delete`}),`),
can lead to a change in the storage type of properties to a slower one.`]}),`
`]}),`
`,r.jsx(r.Fragment,{children:r.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:r.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">obj1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">undefined </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">obj1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// &lt;- &quot;a&quot; - in-object property.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">obj2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{}</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">obj2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// &lt;- &quot;a&quot; - external property.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Change storage type to NameDictionary.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">obj1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">b</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">delete </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">obj1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">a</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Storage type is not changed.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">obj2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">b</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">obj2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">undefined</span></span>`}})})}),`
`,r.jsxs(t.p,{children:[`An array is a regular class whose structure looks like `,r.jsx(t.code,{children:`{ length: [W__] }`}),`.
The elements of the array are stored in special structures,
and references to these structures are placed inside the object:`]}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[`Adding or removing elements from the array
`,r.jsx(t.strong,{children:`does not`}),` lead to an increase in the class tree.`]}),`
`,r.jsxs(t.li,{children:[`The use of atypical keys in an array,
such as non-numeric keys or keys outside the range `,r.jsx(t.code,{children:`[0 .. 2**32 - 2]`}),`,
leads to the creation of new shapes in the class tree.`]}),`
`,r.jsx(t.li,{children:`Attempting to modify an array element's attribute
will result in a switch to a slower storage type.`}),`
`]}),`
`,r.jsx(r.Fragment,{children:r.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:r.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 1. New element of the array doesn&#x27;t extends the shapes tree.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">arr </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">arr</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 2. Leads to the shapes tree generation:</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// { length } =&gt; { length, [-1] } =&gt; { length, [-1], [2**32 - 1] }.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">arr </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">arr</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">arr</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">** </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">32 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 3. Modify element&#x27;s attribute result in switch to slower storage type.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">arr </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// { elements: {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   #0: 1,</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   #1: 2,</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   #2: 3</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// }}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Object</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">defineProperty</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">arr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;0&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">writable</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// { elements: {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   #0: { value: 1, attrs: [_EC] },</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   #1: { value: 2, attrs: [WEC] },</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   #2: { value: 3, attrs: [WEC] }</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// }}</span></span>`}})})}),`
`,r.jsx(t.h3,{id:`garbage-collection`,children:`Garbage Collection`}),`
`,r.jsxs(t.p,{children:[`V8 `,r.jsx(t.a,{href:`https://mp.weixin.qq.com/s/VbAUPGt3sUVzEQHxWYmlBw`,children:`garbage collection`}),`
分代垃圾回收算法, 将堆分为两个空间:`]}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[`新生代: 存放短周期对象, 空间小, 使用 `,r.jsx(t.code,{children:`Scavenge`}),` 回收算法, 副垃圾回收器.`]}),`
`,r.jsxs(t.li,{children:[`老生代: 存放长周期对象, 空间大, 使用 `,r.jsx(t.code,{children:`Mark-Sweep-Compact`}),` 回收算法, 主垃圾回收器.`]}),`
`]}),`
`,r.jsx(t.h3,{id:`scavenge`,children:`Scavenge`}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`空间换时间算法 (复制算法).`}),`
`,r.jsx(t.li,{children:`标记活动对象和非活动对象.`}),`
`,r.jsx(t.li,{children:`复制 from-space 中的活动对象到 to-space 中并进行排序.`}),`
`,r.jsx(t.li,{children:`清除 from-space 中的所有对象.`}),`
`,r.jsx(t.li,{children:`将 from-space 和 to-space 进行角色互换, 等待下一次 GC.`}),`
`,r.jsx(t.li,{children:`新生代对象晋升 (计算存活周期, 初始为 nursery 子代):
allocation -> nursery 子代 -> intermediate 子代 -> 老生代.`}),`
`]}),`
`,r.jsx(t.h3,{id:`mark-sweep-compact`,children:`Mark-Sweep-Compact`}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`老生代空间大, 无法使用空间换时间 (复制) 算法.`}),`
`,r.jsx(t.li,{children:`标记阶段: 对老生代对象进行第一次扫描, 对活动对象进行标记.`}),`
`,r.jsx(t.li,{children:`清理阶段: 对老生代对象进行第二次扫描, 清除未标记的对象.`}),`
`,r.jsx(t.li,{children:`压缩阶段: 每次清理完非活动对象, 把剩下活动对象整理到内存的一侧, 回收掉边界上的内存 (以备后续大对象老生代).`}),`
`]}),`
`,r.jsx(t.h3,{id:`stop-the-world`,children:`Stop-The-World`}),`
`,r.jsx(t.p,{children:`垃圾回收优先于代码执行, 会先停止代码的执行,
等到垃圾回收完毕, 再执行 JS 代码, 成为全停顿.`}),`
`,r.jsx(t.p,{children:`Orinoco 优化 (优化全停顿现象):`}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[`Incremental marking (time slice): `,r.jsx(t.code,{children:`JS + Mark + JS + Mark ...`}),`.`]}),`
`,r.jsx(t.li,{children:`Lazy sweeping.`}),`
`,r.jsx(t.li,{children:`Concurrent GC.`}),`
`,r.jsx(t.li,{children:`Parallel GC.`}),`
`]}),`
`,r.jsx(t.h3,{id:`performance`,children:`Performance`}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:r.jsx(t.a,{href:`https://github.com/thlorenz/deoptigate`,children:`Deoptigate`})}),`
`,r.jsx(t.li,{children:r.jsx(t.a,{href:`https://github.com/thlorenz/turbolizer`,children:`Turbolizer`})}),`
`,r.jsx(t.li,{children:r.jsx(t.a,{href:`https://github.com/thlorenz/v8-map-processor`,children:`v8 map processor`})}),`
`,r.jsx(t.li,{children:r.jsx(t.a,{href:`https://github.com/thlorenz/v8-perf`,children:`v8 perf`})}),`
`]}),`
`,r.jsx(t.h2,{id:`browser-engine`,children:`Browser Engine`}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[`Chrome: Blink (fork of `,r.jsx(t.code,{children:`WebCore`}),` component from `,r.jsx(t.code,{children:`WebKit`}),`) + V8.`]}),`
`,r.jsx(t.li,{children:`Edge: Trident/EdgeHTML + Chakra -> Chromium.`}),`
`,r.jsx(t.li,{children:`Firefox: Gecko + SpiderMonkey.`}),`
`,r.jsxs(t.li,{children:[`Safari: Webkit (fork of `,r.jsx(t.code,{children:`KHTML`}),` and `,r.jsx(t.code,{children:`KJS`}),` from `,r.jsx(t.code,{children:`KDE`}),`) + JavaScriptCore (Nitro).`]}),`
`]}),`
`,r.jsx(t.p,{children:`Browser process architecture:`}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[`浏览器进程:`,`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`Singleton.`}),`
`,r.jsx(t.li,{children:`浏览器界面显示, 提供用户交互, e.g. 前进/后退.`}),`
`,r.jsx(t.li,{children:`子进程管理.`}),`
`,r.jsx(t.li,{children:`网络资源管理.`}),`
`,r.jsx(t.li,{children:`存储管理.`}),`
`]}),`
`]}),`
`,r.jsxs(t.li,{children:[`网络进程:`,`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`Singleton.`}),`
`,r.jsx(t.li,{children:`主要负责页面的网络资源加载.`}),`
`]}),`
`]}),`
`,r.jsxs(t.li,{children:[r.jsxs(t.a,{href:`https://developer.chrome.com/articles/renderingng-architecture/#viz-process`,children:[r.jsx(t.code,{children:`Viz`}),` process`]}),`:`,`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`Singleton.`}),`
`,r.jsx(t.li,{children:`实现 3D CSS, 绘制 UI 界面.`}),`
`,r.jsx(t.li,{children:`GPU main thread:
rasters display lists and video frames into GPU texture tiles,
draws compositor frames to screen using GPU,
Out-of-Process display compositor, raster and iframes (OOP-D, OOP-R, OOPIFs).`}),`
`,r.jsxs(t.li,{children:[`Display compositor thread:
`,r.jsx(t.strong,{children:`aggregates and optimizes`}),` compositing from render processes and browser process.`]}),`
`]}),`
`]}),`
`,r.jsxs(t.li,{children:[`渲染进程:`,`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`核心任务是将 HTML/CSS 和 JavaScript 转换为用户可以与之交互的网页 (页面渲染, 脚本执行, 事件处理).`}),`
`,r.jsx(t.li,{children:`排版引擎 Blink 和 JavaScript 引擎 V8 都是运行在该进程中.`}),`
`,r.jsx(t.li,{children:`默认情况下, Chrome 会为每个 Tab 标签创建一个渲染进程.`}),`
`,r.jsxs(t.li,{children:[`Within a single browser tab,
frames (`,r.jsx(t.code,{children:`<iframe>`}),`) from different sites are always in different render processes
(OOPIFs, `,r.jsx(t.a,{href:`https://www.chromium.org/developers/design-documents/oop-iframes`,children:`Out-of-Process iframes`}),`),
but frames (`,r.jsx(t.code,{children:`<iframe>`}),`) from same site are always in same render process.`]}),`
`,r.jsx(t.li,{children:`出于安全考虑, 渲染进程都是运行在沙箱模式下.`}),`
`]}),`
`]}),`
`,r.jsx(t.li,{children:`插件进程:
主要是负责插件的运行, 因插件易崩溃, 所以需要通过隔离以保证插件进程崩溃不会对浏览器和页面造成影响.`}),`
`]}),`
`,r.jsx(t.h2,{id:`renderingng`,children:`RenderingNG`}),`
`,r.jsx(t.p,{children:`Chromium rendering engine.`}),`
`,r.jsx(t.h3,{id:`architecture`,children:`Architecture`}),`
`,r.jsx(t.p,{children:r.jsx(t.a,{href:`https://developer.chrome.com/articles/renderingng`,children:r.jsx(t.img,{alt:`RenderingNG Architecture`,src:a})})}),`
`,r.jsxs(t.p,{children:[r.jsx(t.code,{children:`RenderingNG`}),` key goals:`]}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:r.jsx(t.a,{href:`https://developer.chrome.com/articles/renderingng/#reliability`,children:`Reliability`})}),`
`,r.jsx(t.li,{children:r.jsx(t.a,{href:`https://developer.chrome.com/articles/renderingng/#scalable-performance`,children:`Scalable Performance`})}),`
`,r.jsx(t.li,{children:r.jsx(t.a,{href:`https://developer.chrome.com/articles/renderingng/#extensibility-the-right-tools-for-the-job`,children:`Extensibility`})}),`
`]}),`
`,r.jsxs(t.p,{children:[r.jsx(t.code,{children:`RenderingNG`}),` key changes:`]}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`Uniform point of entry:
always enter the pipeline at the beginning
(no longer possible to enter the pipeline starting at an intermediate phase).`}),`
`,r.jsxs(t.li,{children:[r.jsx(t.strong,{children:`Functional`}),` stages:
each stage should have well-defined inputs and outputs,
and its behavior should be functional.`]}),`
`,r.jsx(t.li,{children:`Constant inputs:
inputs should be effectively constant while the stage is running.`}),`
`,r.jsx(t.li,{children:`Immutable outputs:
outputs should be immutable for the remainder of the rendering update.`}),`
`,r.jsx(t.li,{children:`Checkpoint consistency:
rendering data produced thus far should be in a self-consistent state
at the end of each stage.`}),`
`,r.jsx(t.li,{children:`De-duplication of work:
only compute each thing once.`}),`
`]}),`
`,r.jsx(t.h3,{id:`pipeline`,children:`Pipeline`}),`
`,r.jsxs(t.p,{children:[r.jsx(t.a,{href:`https://developer.chrome.com/articles/renderingng-architecture`,children:`RenderingNG`}),`
`,r.jsx(t.a,{href:`https://developer.chrome.com/articles/renderingng-architecture/#the-pipeline-stages`,children:`pipeline`}),`
(green `,r.jsx(t.code,{children:`main`}),` thread -> yellow `,r.jsx(t.code,{children:`compositor`}),` thread -> orange `,r.jsx(t.code,{children:`Viz`}),` process):`]}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`Animate.`}),`
`,r.jsx(t.li,{children:`Style.`}),`
`,r.jsx(t.li,{children:`Layout.`}),`
`,r.jsxs(t.li,{children:[r.jsx(t.a,{href:`https://developer.chrome.com/articles/blinkng/#the-pre-paint-phase`,children:`Pre-paint`}),`.`]}),`
`,r.jsx(t.li,{children:`Scroll.`}),`
`,r.jsx(t.li,{children:`Paint.`}),`
`,r.jsx(t.li,{children:`Commit.`}),`
`,r.jsx(t.li,{children:`Layerize.`}),`
`,r.jsx(t.li,{children:`Raster, decode and paint worklet (GPU hardware acceleration).`}),`
`,r.jsx(t.li,{children:`Activate.`}),`
`,r.jsx(t.li,{children:`Aggregate (GPU hardware acceleration).`}),`
`,r.jsx(t.li,{children:`Draw (GPU hardware acceleration).`}),`
`]}),`
`,r.jsx(t.p,{children:r.jsx(t.a,{href:`https://developer.chrome.com/articles/renderingng-architecture/#rendering-pipeline-structure`,children:r.jsx(t.img,{alt:`RenderingNG Pipeline`,src:o})})}),`
`,r.jsxs(t.p,{children:[`Stages of the rendering pipeline can be skipped if they aren't needed:
Scrolling and visual effects animation can skip `,r.jsx(t.code,{children:`layout`}),`, `,r.jsx(t.code,{children:`pre-paint`}),` and `,r.jsx(t.code,{children:`paint`}),`.
If `,r.jsx(t.code,{children:`layout`}),`, `,r.jsx(t.code,{children:`pre-paint`}),`, and `,r.jsx(t.code,{children:`paint`}),` can be skipped for visual effects,
they can be run entirely on `,r.jsx(t.code,{children:`compositor`}),` thread and `,r.jsxs(t.strong,{children:[`skip `,r.jsx(t.code,{children:`main`}),` thread`]}),`.`]}),`
`,r.jsx(t.h3,{id:`render-process`,children:`Render Process`}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`Download HTML.`}),`
`,r.jsx(t.li,{children:`Parser/Script.`}),`
`,r.jsx(t.li,{children:`DOM and CSSOM Construction.`}),`
`,r.jsx(t.li,{children:`Render Tree = DOM Tree + Styled Tree.`}),`
`,r.jsx(t.li,{children:`Layout.`}),`
`,r.jsx(t.li,{children:`Paint.`}),`
`,r.jsx(t.li,{children:`Composite.`}),`
`]}),`
`,r.jsx(t.p,{children:r.jsx(t.a,{href:`https://developer.chrome.com/articles/renderingng-architecture/#threads`,children:r.jsx(t.img,{alt:`Render Process`,src:s})})}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[`GUI 渲染线程 (`,r.jsxs(t.a,{href:`https://developer.chrome.com/articles/renderingng-architecture/#render-process-main-thread-components`,children:[r.jsx(t.code,{children:`main`}),` thread`]}),`):`,`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[`Parse `,r.jsx(t.code,{children:`HTML`}),`/`,r.jsx(t.code,{children:`CSS`}),`.`]}),`
`,r.jsxs(t.li,{children:[`Construct `,r.jsx(t.code,{children:`DOM`}),` tree, `,r.jsx(t.code,{children:`CSSOM`}),` tree and `,r.jsx(t.code,{children:`RenderObject`}),` tree.`]}),`
`,r.jsx(t.li,{children:`Layout render tree.`}),`
`,r.jsx(t.li,{children:`Paint render tree.`}),`
`,r.jsxs(t.li,{children:[`Send information to GPU (Composite render tree):
separating
`,r.jsx(t.a,{href:`https://developer.chrome.com/articles/renderingng-architecture/#render-process-main-thread-components`,children:r.jsx(t.code,{children:`main`})}),`
and
`,r.jsx(t.a,{href:`https://developer.chrome.com/articles/renderingng-architecture/#render-process-compositor-thread-structure`,children:r.jsx(t.code,{children:`compositor`})}),`
threads is critically important for
`,r.jsx(t.code,{children:`performance isolation`}),` of animation and scrolling from main thread work.`]}),`
`]}),`
`]}),`
`,r.jsxs(t.li,{children:[`JS 引擎线程:`,`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[`JS 内核运行线程, 负责解析 `,r.jsx(t.code,{children:`JavaScript`}),` 脚本, 运行代码.`]}),`
`,r.jsx(t.li,{children:`一个 Tab 页 (渲染进程) 中只有一个 JS 引擎线程在运行 JS 程序.`}),`
`,r.jsx(t.li,{children:`JS 引擎一直等待着任务队列中任务的到来, 然后加以处理.`}),`
`]}),`
`]}),`
`,r.jsxs(t.li,{children:[`事件触发线程:`,`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`负责控制事件循环.`}),`
`,r.jsx(t.li,{children:`JS 引擎线程触发 MacroTask/MicroTask, 事件线程将任务添加到任务队列, 等待 JS 引擎线程执行.`}),`
`]}),`
`]}),`
`,r.jsxs(t.li,{children:[`定时触发器线程:`,`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[r.jsx(t.code,{children:`setInterval`}),` 与 `,r.jsx(t.code,{children:`setTimeout`}),` 执行线程.`]}),`
`,r.jsx(t.li,{children:`此线程计时并触发定时器任务, 计时完毕后, 事件线程将定时器任务添加到任务队列, 等待 JS 引擎线程执行.`}),`
`]}),`
`]}),`
`,r.jsxs(t.li,{children:[`异步 HTTP 请求线程:`,`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[r.jsx(t.code,{children:`XMLHttpRequest`}),` 连接后, 通过浏览器产生一个新的异步 HTTP 请求线程.`]}),`
`,r.jsx(t.li,{children:`当检测到 HTTP 请求状态变更时, 此线程产生状态变更事件,
并将 HTTP 响应处理函数 (用户回调函数) 添加到任务队列, 等待 JS 引擎线程执行.`}),`
`]}),`
`]}),`
`]}),`
`,r.jsxs(u,{type:`error`,children:[r.jsx(f,{children:`GUI and JS Thread`}),r.jsx(d,{children:r.jsx(t.p,{children:`GUI 渲染线程与 JS 引擎线程互斥.`})})]}),`
`,r.jsxs(u,{type:`info`,children:[r.jsx(f,{children:`Multi-threads Architecture`}),r.jsxs(d,{children:[r.jsx(t.p,{children:`Threads help achieve:`}),r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`Performance isolation and responsiveness in spite of slow tasks.`}),`
`,r.jsx(t.li,{children:`Helper threads:
sending long-running subtasks off to additional threads,
to keep parent thread responsive to other requests happening simultaneously.`}),`
`,r.jsx(t.li,{children:`Multiple buffering:
showing previously rendered content while rendering new content,
to hide latency of rendering.`}),`
`,r.jsx(t.li,{children:`Pipeline parallelization:
running rendering pipeline in multiple places simultaneously
(fast scrolling and animation).`}),`
`]})]})]}),`
`,r.jsx(t.h3,{id:`html-parser`,children:`HTML Parser`}),`
`,r.jsx(t.p,{children:`DTD is context-sensitive grammar.
Use State Machine pattern to implement a tokenizer:`}),`
`,r.jsxs(u,{type:`info`,children:[r.jsx(f,{children:`Tokenizer`}),r.jsx(d,{children:r.jsx(t.p,{children:`Data -> Tag Open -> Tag Name -> Tag Close -> Data.`})})]}),`
`,r.jsx(t.p,{children:`tokenizer send tokens to constructor, constructing DOM tree:`}),`
`,r.jsxs(u,{type:`info`,children:[r.jsx(f,{children:`DOM Tree Constructor`}),r.jsx(d,{children:r.jsx(t.p,{children:`initial -> before HTML -> before head -> in head -> after head
-> in body -> after body -> after after body -> EOF token.`})})]}),`
`,r.jsx(t.p,{children:`HTML parser performance:`}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[r.jsx(t.code,{children:`<= 1500`}),` DOM nodes.`]}),`
`,r.jsxs(t.li,{children:[r.jsx(t.code,{children:`<= 60`}),` children nodes.`]}),`
`,r.jsxs(t.li,{children:[r.jsx(t.code,{children:`<= 32`}),` levels.`]}),`
`]}),`
`,r.jsx(t.h3,{id:`css-parser`,children:`CSS Parser`}),`
`,r.jsx(t.p,{children:`CSS is context-free grammar.
Webkit use flex/bison (bottom-to-up), Gecko use up-to-bottom.`}),`
`,r.jsx(r.Fragment,{children:r.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:r.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ruleSet</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  : </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">selector </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;,&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">S</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">selector </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;{&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">S</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">declaration </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;;&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">S</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">declaration </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">* </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;}&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">S</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  ;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">selector</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  : </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">simple_selector </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">combinator selector </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">S</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">combinator</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">? </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">selector </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">? </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">?</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  ;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">simple_selector</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  : </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">element_name </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">HASH </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">attrib </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pseudo </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  | </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">HASH </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">attrib </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pseudo </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">+</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  ;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  : </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;.&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">IDENT</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  ;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">element_name</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  : </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">IDENT </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;*&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  ;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">attrib</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  : </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;[&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">S</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">IDENT S</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">* </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ [ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;=&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">INCLUDES </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">DASHMATCH </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">S</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    [ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">IDENT </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">STRING </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">S</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">* </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;]&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  ;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pseudo</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  : </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;:&#x27; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">IDENT </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">FUNCTION </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">S</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">* </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">IDENT S</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;)&#x27; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  ;</span></span>`}})})}),`
`,r.jsx(t.h3,{id:`layout-engine`,children:`Layout Engine`}),`
`,r.jsxs(t.p,{children:[`为避免对所有细小更改都进行整体布局, 浏览器采用了一种 `,r.jsx(t.code,{children:`dirty bit`}),` 系统.
如果某个呈现器发生了更改, 或者将自身及其子代标注为 `,r.jsx(t.code,{children:`dirty`}),`, 则需要进行布局:`]}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`父呈现器确定自己的宽度.`}),`
`,r.jsxs(t.li,{children:[`父呈现器依次处理子呈现器, 并且:`,`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[`放置子呈现器 (设置 `,r.jsx(t.code,{children:`(x, y)`}),` 坐标).`]}),`
`,r.jsx(t.li,{children:`如果有必要, 调用子呈现器的布局 (如果子呈现器是 dirty 的, 或者这是全局布局, 或出于其他某些原因),
这会计算子呈现器的高度.`}),`
`]}),`
`]}),`
`,r.jsx(t.li,{children:`父呈现器根据子呈现器的累加高度以及边距和补白的高度来设置自身高度, 此值也可供父呈现器的父呈现器使用.`}),`
`,r.jsxs(t.li,{children:[`将其 `,r.jsx(t.code,{children:`dirty 位`}),` 设置为 `,r.jsx(t.code,{children:`false`}),`.`]}),`
`]}),`
`,r.jsxs(t.p,{children:[r.jsx(t.code,{children:`RenderingNG`}),` `,r.jsx(t.a,{href:`https://developer.chrome.com/articles/layoutng`,children:`layout engine`}),`
generate
`,r.jsx(t.a,{href:`https://developer.chrome.com/articles/renderingng-data-structures/#the-immutable-fragment-tree`,children:`immutable fragment tree`}),`
and
`,r.jsx(t.a,{href:`https://developer.chrome.com/articles/renderingng-data-structures/#inline-fragment-items`,children:`immutable flat list`}),`.
It helps mitigate layout bugs including:`]}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[r.jsx(t.a,{href:`https://developer.chrome.com/articles/layoutng/#correctness`,children:`Correctness`}),`.`]}),`
`,r.jsxs(t.li,{children:[r.jsx(t.a,{href:`https://developer.chrome.com/articles/layoutng/#under-invalidation`,children:`Under-invalidation`}),`.`]}),`
`,r.jsxs(t.li,{children:[r.jsx(t.a,{href:`https://developer.chrome.com/articles/layoutng/#over-invalidation-and-performance`,children:`Over-invalidation`}),`.`]}),`
`,r.jsxs(t.li,{children:[r.jsx(t.a,{href:`https://developer.chrome.com/articles/layoutng/#hysteresis`,children:`Hysteresis`}),`.`]}),`
`]}),`
`,r.jsx(t.h3,{id:`paint-engine`,children:`Paint Engine`}),`
`,r.jsx(t.p,{children:`Paint order:`}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`背景颜色.`}),`
`,r.jsx(t.li,{children:`背景图片.`}),`
`,r.jsx(t.li,{children:`边框.`}),`
`,r.jsx(t.li,{children:`子代.`}),`
`,r.jsx(t.li,{children:`轮廓.`}),`
`]}),`
`,r.jsxs(t.p,{children:[r.jsx(t.a,{href:`https://developer.chrome.com/articles/renderingng-data-structures/#property-trees`,children:`Property trees`}),`
are data structures that explain how visual and scrolling effects apply to DOM elements.
Every web document has four separate property trees:`]}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`Transform tree represents CSS transforms and scrolling.`}),`
`,r.jsx(t.li,{children:`Clip tree represents overflow clips.`}),`
`,r.jsx(t.li,{children:`Effect tree represents all other visual effects:
opacity, filters, masks, blend modes, and other kinds of clips such as clip-path.`}),`
`,r.jsx(t.li,{children:`Scroll tree represents information about scrolling,.
such as how scrolls chain together`}),`
`]}),`
`,r.jsx(t.p,{children:`JavaScript 阻塞渲染:`}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[`渲染进程 (`,r.jsx(t.code,{children:`Render`}),` process) 中主线程 (`,r.jsx(t.code,{children:`main`}),` thread) `,r.jsx(t.code,{children:`Layout`}),` 阶段与 `,r.jsx(t.code,{children:`Paint`}),` 阶段不负责实际的绘制操作:
`,r.jsx(t.code,{children:`Layout`}),` 阶段执行 `,r.jsx(t.code,{children:`Update Layer Tree`}),`, 更新每层信息,
`,r.jsx(t.code,{children:`Paint`}),` 阶段整理每层页面的绘制信息, 构建绘制列表.`]}),`
`,r.jsxs(t.li,{children:[`以上阶段的数据最终会交给
渲染进程 (`,r.jsx(t.code,{children:`Render`}),` process) 中合成线程 (`,r.jsx(t.code,{children:`compositor`}),` thread) 与 `,r.jsx(t.code,{children:`Viz`}),` process 执行实际的绘制操作.`]}),`
`,r.jsxs(t.li,{children:[`JavaScript 阻塞了同在主线程的 `,r.jsx(t.code,{children:`Layout`}),` 阶段与 `,r.jsx(t.code,{children:`Paint`}),` 阶段,
间接阻塞了 `,r.jsx(t.code,{children:`compositor`}),` thread 与 `,r.jsx(t.code,{children:`Viz`}),` process 的绘制操作.`]}),`
`]}),`
`,r.jsx(t.h3,{id:`video-engine`,children:`Video Engine`}),`
`,r.jsx(t.p,{children:r.jsx(t.a,{href:`https://developer.chrome.com/articles/videong`,children:r.jsx(t.img,{alt:`RenderingNG Video Engine`,src:c})})}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[`Each video talks directly to `,r.jsx(t.code,{children:`Viz`}),` process:
video rendering is largely decoupled from `,r.jsx(t.code,{children:`RenderingNG`}),` main rendering pipeline.`]}),`
`]}),`
`,r.jsx(t.h3,{id:`scrolling-performance`,children:`Scrolling Performance`}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsx(t.li,{children:`Cached GPU textures and display lists:
help battery life and animation frame rate for scrolling.`}),`
`,r.jsx(t.li,{children:`Every possible scroll is threaded:
don't have to depend on the JavaScript and layout thread.`}),`
`]}),`
`,r.jsx(t.h3,{id:`animation-performance`,children:`Animation Performance`}),`
`,r.jsx(t.p,{children:r.jsx(t.a,{href:`https://developer.chrome.com/articles/renderingng-architecture/#an-example-in-practice`,children:r.jsx(t.img,{alt:`RenderingNG Transform Animation`,src:l})})}),`
`,r.jsxs(t.p,{children:[`CSS transform animation only runs on `,r.jsx(t.code,{children:`compositor`}),` thread and `,r.jsx(t.code,{children:`Viz`}),` process.`]}),`
`,r.jsx(t.h2,{id:`references`,children:`References`}),`
`,r.jsxs(t.ul,{children:[`
`,r.jsxs(t.li,{children:[`Chromium rendering engine: `,r.jsx(t.a,{href:`https://developer.chrome.com/blog/renderingng`,children:`RenderingNG`}),`.`]}),`
`,r.jsxs(t.li,{children:[`Chromium `,r.jsx(t.code,{children:`RenderingNG`}),` `,r.jsx(t.a,{href:`https://developer.chrome.com/blog/renderingng-architecture`,children:`architecture`}),`.`]}),`
`,r.jsxs(t.li,{children:[`Chromium `,r.jsx(t.code,{children:`RenderingNG`}),` `,r.jsx(t.a,{href:`https://developer.chrome.com/blog/renderingng-data-structures`,children:`key data structures`}),`.`]}),`
`,r.jsxs(t.li,{children:[`Chromium `,r.jsx(t.a,{href:`https://developer.chrome.com/blog/videong`,children:`video engine architecture`}),`.`]}),`
`,r.jsxs(t.li,{children:[`Chromium `,r.jsx(t.a,{href:`https://developer.chrome.com/articles/layoutng`,children:`layout engine architecture`}),`.`]}),`
`,r.jsxs(t.li,{children:[`Chromium `,r.jsx(t.code,{children:`Blink`}),` `,r.jsx(t.a,{href:`https://developer.chrome.com/articles/blinkng`,children:`architecture`}),`.`]}),`
`,r.jsxs(t.li,{children:[`Web platform `,r.jsx(t.a,{href:`https://wpt.fyi`,children:`tests`}),`.`]}),`
`,r.jsxs(t.li,{children:[`Google Chrome platform feature `,r.jsx(t.a,{href:`https://github.com/GoogleChrome/chromium-dashboard`,children:`status`}),`.`]}),`
`,r.jsxs(t.li,{children:[`Mozilla Firefox platform feature `,r.jsx(t.a,{href:`https://github.com/mozilla/standards-positions`,children:`status`}),`.`]}),`
`,r.jsxs(t.li,{children:[`Thin wrappers around `,r.jsx(t.a,{href:`https://polypane.app/blog/not-all-browser-apis-are-web-apis`,children:`native APIs`}),`.`]}),`
`,r.jsxs(t.li,{children:[`JavaScript `,r.jsx(t.a,{href:`https://buttondown.com/whatever_jamie/archive/the-many-many-many-javascript-runtimes-of-the-last-decade`,children:`runtimes`}),`.`]}),`
`]})]})}function h(e={}){let{wrapper:t}=e.components||{};return t?r.jsx(t,{...e,children:r.jsx(m,{...e})}):m(e)}function g(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var _=new Date(1798796683e3);export{d as _markdown,h as default,u as frontmatter,_ as lastModified,f as structuredData,p as toc};