import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/react-core-packages-BzQQ1b2U.png`,i=`/notes/assets/react-core-workflow-Bi2H-MmB.png`,a={title:`Architecture`,tags:[`Web`,`React`,`Internals`,`Architecture`]};function o(e){return t()?n.jsxs(n.Fragment,{children:["## Virtual DOM [#virtual-dom]\n\n- Reduce rendering times with reconciliation algorithm,\n  improving rendering efficiency:\n  Declarative UI performance = Diff performance + DOM performance,\n  `Virtual DOM` 主要是为了最小化 Diff 性能消耗.\n- Cross platform code.\n- Functional programming without details on DOM manipulation.\n- Virtual DOM 很多时候都不是最优的操作,\n  但它具有普适性, 在效率与可维护性之间达到平衡.\n- [SnabbDOM](https://github.com/snabbdom/snabbdom):\n  virtual DOM library focus on modularity and performance.\n\n## Packages [#packages]\n\n- `Scheduler` 调度器: 调度任务的优先级, 高优任务优先进入 `Reconciler`.\n- `Reconciler` 协调器:\n  - 装载 `Renderer`.\n  - 接收 `ReactDOM` 和 `React` 模块 (用户代码) 发起的更新请求:\n    - `ReactFiberReconciler.updateContainer`.\n    - `ReactFiberClassComponent.setState`.\n    - `ReactFiberHooks.dispatchAction`.\n  - 找出变化组件, 构建 Fiber Tree.\n- `Renderer` 渲染器:\n  - 引导 `React` 应用启动 (e.g. `ReactDOM.createRoot(rootNode).render(<App />)`).\n  - 实现 `HostConfig` 协议, 将变化的组件渲染到页面上.\n\n其中 `Reconciler` 构建 Fiber Tree 的过程被包装成一个回调函数, 传入 `Scheduler` 模块等待调度.\n`Scheduler` 将回调函数进一步包装成任务对象, 放入多优先级调度的任务队列, 循环消费任务队列, 直至队列清空.\nScheduler work loop (任务调度循环) 负责调度 `Task`,\nReconciler work loop (`Fiber` 构造循环) 负责实现 `Task`.\n\n`React` runtime main logic:\n\n- Updates: `Add`/`Delete`/`Mutation` updates from `User Code`.\n- Registration:\n  - `Reconciler` receive updates request from `User Code`.\n  - `Scheduler` register new `Task`.\n- Execution:\n  - `Scheduler` consume `Task` in `TaskQueue` in work loop.\n  - `Reconciler` execute `Task` work.\n    - `Fiber` 构造循环: construct `Fiber` tree.\n    - `commitRoot`: render `Fiber` tree with `Renderer`.\n- 任务调度循环与 `Fiber` 构造循环相互配合可实现**可中断渲染**:\n  - 渲染中断 (`Reconciler.renderRootConcurrent().shouldYield()`):\n    - 存在更高优先级任务 (Priority Scheduling).\n    - 当前帧没有剩余时间 (Time Slicing).\n  - 渲染恢复 (`Scheduler.workLoop()`):\n    将 `callback()` 返回的任务放入任务队列, 继续进行调度直至清空任务队列.\n\n[![React Core Packages](<",r.src??r,`>)](https://7kms.github.io/react-illustration-series/main/macro-structure)

## Workflow [#workflow]

[![React Core Workflow](<`,i.src??i,`>)](https://jser.dev/2023-07-14-initial-mount/#how-react-does-initial-mount-first-time-render-)

### Create RootContainer [#create-rootcontainer]

#### Legacy Root [#legacy-root]

- [react-dom/src/client/ReactDOMLegacy](https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMLegacy.js):
  - **render**.
  - legacyRenderSubtreeIntoContainer.
  - legacyCreateRootFromDOMContainer.
- [react-reconciler/src/ReactFiberReconciler](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberReconciler.js):
  - **createContainer**.
- [react-dom/src/client/ReactDOMComponentTree](https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMComponentTree.js):
  - markContainerAsRoot.
- [react-reconciler/src/ReactFiberRoot](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberRoot.js):
  - **createFiberRoot**.
- [react-reconciler/src/ReactFiber](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiber.js):
  - createHostRootFiber.
- [react-reconciler/src/ReactUpdateQueue](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactUpdateQueue.js):
  - **initializeUpdateQueue**.
- [react-dom/src/events/DOMPluginEventSystem](https://github.com/facebook/react/blob/main/packages/react-dom/src/events/DOMPluginEventSystem.js):
  - listenToAllSupportedEvents:
    事件统一在 rootContainer 上处理 dispatchDiscreteEvent.

#### Concurrent Root [#concurrent-root]

- [react-dom/src/client/ReactDOMRoot](https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMRoot.js):
  - **createRoot**.
- [react-reconciler/src/ReactFiberReconciler](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberReconciler.js):
  - **createContainer**.
- [react-dom/src/client/ReactDOMComponentTree](https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMComponentTree.js):
  - markContainerAsRoot.
- [react-reconciler/src/ReactFiberRoot](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberRoot.js):
  - **createFiberRoot**.
- [react-reconciler/src/ReactFiber](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiber.js):
  - createHostRootFiber.
- [react-reconciler/src/ReactUpdateQueue](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactUpdateQueue.js):
  - **initializeUpdateQueue**.
- [react-dom/src/events/DOMPluginEventSystem](https://github.com/facebook/react/blob/main/packages/react-dom/src/events/DOMPluginEventSystem.js):
  - listenToAllSupportedEvents:
    事件统一在 rootContainer 上处理 dispatchDiscreteEvent.
- \`ReactDOMRoot.render(<App />)\`.

### Update RootContainer [#update-rootcontainer]

- [react-dom/src/client/ReactDOMLegacy](https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMLegacy.js):
  - render.
  - legacyRenderSubtreeIntoContainer.
- [react-dom/src/client/ReactDOMRoot](https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMRoot.js):
  - render.
- [react-reconciler/src/ReactFiberReconciler](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberReconciler.js):
  - **updateContainer**.
- [react-reconciler/src/ReactUpdateQueue](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactUpdateQueue.js):
  - createUpdate.
  - enqueueUpdate.
- [react-reconciler/src/ReactFiberWorkLoop](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js):
  - **scheduleUpdateOnFiber**.
  - **ensureRootIsScheduled**.
- [react-reconciler/src/ReactFiberSyncTaskQueue](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberSyncTaskQueue.js):
  - flushSyncCallbacks.
- [react-reconciler/src/ReactFiberWorkLoop](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js):
  - **performSyncWorkOnRoot**.
  - renderRootSync.
  - workLoopSync.
  - **performUnitOfWork**.
- [react-reconciler/src/ReactFiberBeginWork](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberBeginWork.js):
  - **beginWork**.
  - **updateHostRoot**/**updateXXXComponent**.
  - \`ReactDOMComponent.createElement\`.
  - reconcileChildren.
- [react-reconciler/src/ReactChildFiber](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactChildFiber.js):
  - reconcileChildFibers.
- [react-reconciler/src/ReactFiberWorkLoop](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js):
  - **completeUnitOfWork**.
- [react-reconciler/src/ReactFiberCompleteWork](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberCompleteWork.js)
  - **completeWork**.
- [react-reconciler/src/ReactFiberWorkLoop](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js):
  - **commitRoot**.
- [react-dom/src/client/ReactDOMHostConfig](https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMHostConfig.js):
  - appendChildToContainer.
  - finalizeInitialChildren.
- [react-dom/src/client/ReactDOMComponent](https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMComponent.js):
  - setInitialProperties:
    设置初始化属性, 处理特殊元素和事件.

\`\`\`ts
// Legacy Mode
import type { ReactElement } from 'react'
import type { Container } from './types'
import Reconciler from './reconciler'

const Renderer = {
  render: (
    element: ReactElement,
    container: Container | null,
    callback?: Function
  ): void => {
    if (container) {
      const root = Reconciler.createContainer(container, 0, false, null)
      Reconciler.updateContainer(element, root, null)
    }
  },
}

export default Renderer
\`\`\`

\`\`\`ts
// Modern Mode
import type { ReactElement } from 'react'
import type { Container, OpaqueRoot } from './types'
import Reconciler from './reconciler'

const Renderer = {
  createRoot: (
    container: Container | null,
    callback?: Function
  ): OpaqueRoot => {
    if (container) {
      const root = Reconciler.createContainer(container, 0, false, null)

      root.render = function (element: ReactElement) {
        Reconciler.updateContainer(element, this, null)
      }

      return root
    }
  },
}

export default Renderer
\`\`\`

### SetState [#setstate]

- [react-dom/src/events/ReactDOMEventListener](https://github.com/facebook/react/blob/main/packages/react-dom/src/events/ReactDOMEventListener.js):
  - dispatchDiscreteEvent.
- [react/src/ReactBaseClasses](https://github.com/facebook/react/blob/main/packages/react/src/ReactBaseClasses.js):
  - **setState**.
- [react-reconciler/src/ReactFiberClassComponent](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberClassComponent.js):
  - enqueueSetState.
- [react-reconciler/src/ReactUpdateQueue](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactUpdateQueue.js):
  - createUpdate.
  - enqueueUpdate.
- [react-reconciler/src/ReactFiberWorkLoop](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js):
  - **scheduleUpdateOnFiber**.
  - discreteUpdates.
- [react-reconciler/src/ReactFiberSyncTaskQueue](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberSyncTaskQueue.js):
  - flushSyncCallbacks.
- [react-reconciler/src/ReactFiberWorkLoop](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js):
  - **performSyncWorkOnRoot**.
  - workLoopSync.
  - **performUnitOfWork**.
- [react-reconciler/src/ReactFiberBeginWork](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberBeginWork.js):
  - **beginWork**.
  - **updateXXXComponent**.
  - reconcileChildren.
- [react-reconciler/src/ReactChildFiber](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactChildFiber.js):
  - reconcileChildFibers.
- [react-reconciler/src/ReactFiberWorkLoop](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js):
  - **completeUnitOfWork**.
- [react-reconciler/src/ReactFiberCompleteWork](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberCompleteWork.js)
  - **completeWork**.
- [react-reconciler/src/ReactFiberWorkLoop](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js):
  - **commitRoot**.
  - commitMutationEffects.
- [react-reconciler/src/ReactFiberCommitWork](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberCommitWork.js):
  - commitWork.
- [react-dom/src/client/ReactDOMHostConfig](https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMHostConfig.js):
  - commitUpdate.
- [react-dom/src/client/ReactDOMComponentTree](https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMComponentTree.js):
  - updateFiberProps.
- [react-dom/src/client/ReactDOMComponent](https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMComponent.js):
  - updateProperties:
    Apply diff.

### ClassComponent [#classcomponent]

- [react-reconciler/src/ReactFiberWorkLoop](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js):
  - performSyncWorkOnRoot.
  - workLoopSync.
  - performUnitOfWork.
- [react-reconciler/src/ReactFiberBeginWork](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberBeginWork.js):
  - beginWork
  - **updateClassComponent**.
- [react-reconciler/src/ReactFiberClassComponent](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberClassComponent.js):
  - updateClassInstance.
- [react-reconciler/src/ReactFiberBeginWork](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberBeginWork.js):
  - finishClassComponent.
  - **instance.render** (User defined Component).
  - **reconcileChildren**.
- [react-reconciler/src/ReactChildFiber](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactChildFiber.js):
  - reconcileChildFibers.

### FunctionComponent [#functioncomponent]

- [react-reconciler/src/ReactFiberWorkLoop](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js):
  - performSyncWorkOnRoot.
  - workLoopSync.
  - performUnitOfWork.
- [react-reconciler/src/ReactFiberBeginWork](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberBeginWork.js):
  - beginWork.
  - **updateFunctionComponent**.
- [react-reconciler/src/ReactFiberHooks](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberHooks.js):
  - renderWithHooks.
  - **FunctionComponent()** (User defined Function).
  - **Hooks**: useXXX -> mountXXX -> updateXXX.
- [react-reconciler/src/ReactFiberBeginWork](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberBeginWork.js):
  - **reconcileChildren**.
- [react-reconciler/src/ReactChildFiber](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactChildFiber.js):
  - reconcileChildFibers.
`]}):null}var s=e=>[{content:`Virtual DOM`,id:`virtual-dom`},{content:`Reduce rendering times with reconciliation algorithm,
improving rendering efficiency:
Declarative UI performance = Diff performance + DOM performance,
\`Virtual DOM\` 主要是为了最小化 Diff 性能消耗.`},{content:`Cross platform code.`},{content:`Functional programming without details on DOM manipulation.`},{content:`Virtual DOM 很多时候都不是最优的操作,
但它具有普适性, 在效率与可维护性之间达到平衡.`},{content:`SnabbDOM:
virtual DOM library focus on modularity and performance.`},{content:`Packages`,id:`packages`},{content:"`Scheduler` 调度器: 调度任务的优先级, 高优任务优先进入 `Reconciler`."},{content:"`Reconciler` 协调器:"},{content:"装载 `Renderer`."},{content:"接收 `ReactDOM` 和 `React` 模块 (用户代码) 发起的更新请求:"},{content:"`ReactFiberReconciler.updateContainer`."},{content:"`ReactFiberClassComponent.setState`."},{content:"`ReactFiberHooks.dispatchAction`."},{content:`找出变化组件, 构建 Fiber Tree.`},{content:"`Renderer` 渲染器:"},{content:"引导 `React` 应用启动 (e.g. `ReactDOM.createRoot(rootNode).render(<App />)`)."},{content:"实现 `HostConfig` 协议, 将变化的组件渲染到页面上."},{content:"其中 `Reconciler` 构建 Fiber Tree 的过程被包装成一个回调函数, 传入 `Scheduler` 模块等待调度.\n`Scheduler` 将回调函数进一步包装成任务对象, 放入多优先级调度的任务队列, 循环消费任务队列, 直至队列清空.\nScheduler work loop (任务调度循环) 负责调度 `Task`,\nReconciler work loop (`Fiber` 构造循环) 负责实现 `Task`."},{content:"`React` runtime main logic:"},{content:"Updates: `Add`/`Delete`/`Mutation` updates from `User Code`."},{content:`Registration:`},{content:"`Reconciler` receive updates request from `User Code`."},{content:"`Scheduler` register new `Task`."},{content:`Execution:`},{content:"`Scheduler` consume `Task` in `TaskQueue` in work loop."},{content:"`Reconciler` execute `Task` work."},{content:"`Fiber` 构造循环: construct `Fiber` tree."},{content:"`commitRoot`: render `Fiber` tree with `Renderer`."},{content:"任务调度循环与 `Fiber` 构造循环相互配合可实现**可中断渲染**:"},{content:"渲染中断 (`Reconciler.renderRootConcurrent().shouldYield()`):"},{content:`存在更高优先级任务 (Priority Scheduling).`},{content:`当前帧没有剩余时间 (Time Slicing).`},{content:"渲染恢复 (`Scheduler.workLoop()`):\n将 `callback()` 返回的任务放入任务队列, 继续进行调度直至清空任务队列."},{content:`Workflow`,id:`workflow`},{content:`Create RootContainer`,id:`create-rootcontainer`},{content:`Legacy Root`,id:`legacy-root`},{content:`react-dom/src/client/ReactDOMLegacy:`},{content:`**render**.`},{content:`legacyRenderSubtreeIntoContainer.`},{content:`legacyCreateRootFromDOMContainer.`},{content:`react-reconciler/src/ReactFiberReconciler:`},{content:`**createContainer**.`},{content:`react-dom/src/client/ReactDOMComponentTree:`},{content:`markContainerAsRoot.`},{content:`react-reconciler/src/ReactFiberRoot:`},{content:`**createFiberRoot**.`},{content:`react-reconciler/src/ReactFiber:`},{content:`createHostRootFiber.`},{content:`react-reconciler/src/ReactUpdateQueue:`},{content:`**initializeUpdateQueue**.`},{content:`react-dom/src/events/DOMPluginEventSystem:`},{content:`listenToAllSupportedEvents:
事件统一在 rootContainer 上处理 dispatchDiscreteEvent.`},{content:`Concurrent Root`,id:`concurrent-root`},{content:`react-dom/src/client/ReactDOMRoot:`},{content:`**createRoot**.`},{content:`react-reconciler/src/ReactFiberReconciler:`},{content:`**createContainer**.`},{content:`react-dom/src/client/ReactDOMComponentTree:`},{content:`markContainerAsRoot.`},{content:`react-reconciler/src/ReactFiberRoot:`},{content:`**createFiberRoot**.`},{content:`react-reconciler/src/ReactFiber:`},{content:`createHostRootFiber.`},{content:`react-reconciler/src/ReactUpdateQueue:`},{content:`**initializeUpdateQueue**.`},{content:`react-dom/src/events/DOMPluginEventSystem:`},{content:`listenToAllSupportedEvents:
事件统一在 rootContainer 上处理 dispatchDiscreteEvent.`},{content:"`ReactDOMRoot.render(<App />)`."},{content:`Update RootContainer`,id:`update-rootcontainer`},{content:`react-dom/src/client/ReactDOMLegacy:`},{content:`render.`},{content:`legacyRenderSubtreeIntoContainer.`},{content:`react-dom/src/client/ReactDOMRoot:`},{content:`render.`},{content:`react-reconciler/src/ReactFiberReconciler:`},{content:`**updateContainer**.`},{content:`react-reconciler/src/ReactUpdateQueue:`},{content:`createUpdate.`},{content:`enqueueUpdate.`},{content:`react-reconciler/src/ReactFiberWorkLoop:`},{content:`**scheduleUpdateOnFiber**.`},{content:`**ensureRootIsScheduled**.`},{content:`react-reconciler/src/ReactFiberSyncTaskQueue:`},{content:`flushSyncCallbacks.`},{content:`react-reconciler/src/ReactFiberWorkLoop:`},{content:`**performSyncWorkOnRoot**.`},{content:`renderRootSync.`},{content:`workLoopSync.`},{content:`**performUnitOfWork**.`},{content:`react-reconciler/src/ReactFiberBeginWork:`},{content:`**beginWork**.`},{content:`**updateHostRoot**/**updateXXXComponent**.`},{content:"`ReactDOMComponent.createElement`."},{content:`reconcileChildren.`},{content:`react-reconciler/src/ReactChildFiber:`},{content:`reconcileChildFibers.`},{content:`react-reconciler/src/ReactFiberWorkLoop:`},{content:`**completeUnitOfWork**.`},{content:`react-reconciler/src/ReactFiberCompleteWork`},{content:`**completeWork**.`},{content:`react-reconciler/src/ReactFiberWorkLoop:`},{content:`**commitRoot**.`},{content:`react-dom/src/client/ReactDOMHostConfig:`},{content:`appendChildToContainer.`},{content:`finalizeInitialChildren.`},{content:`react-dom/src/client/ReactDOMComponent:`},{content:`setInitialProperties:
设置初始化属性, 处理特殊元素和事件.`},{content:`SetState`,id:`setstate`},{content:`react-dom/src/events/ReactDOMEventListener:`},{content:`dispatchDiscreteEvent.`},{content:`react/src/ReactBaseClasses:`},{content:`**setState**.`},{content:`react-reconciler/src/ReactFiberClassComponent:`},{content:`enqueueSetState.`},{content:`react-reconciler/src/ReactUpdateQueue:`},{content:`createUpdate.`},{content:`enqueueUpdate.`},{content:`react-reconciler/src/ReactFiberWorkLoop:`},{content:`**scheduleUpdateOnFiber**.`},{content:`discreteUpdates.`},{content:`react-reconciler/src/ReactFiberSyncTaskQueue:`},{content:`flushSyncCallbacks.`},{content:`react-reconciler/src/ReactFiberWorkLoop:`},{content:`**performSyncWorkOnRoot**.`},{content:`workLoopSync.`},{content:`**performUnitOfWork**.`},{content:`react-reconciler/src/ReactFiberBeginWork:`},{content:`**beginWork**.`},{content:`**updateXXXComponent**.`},{content:`reconcileChildren.`},{content:`react-reconciler/src/ReactChildFiber:`},{content:`reconcileChildFibers.`},{content:`react-reconciler/src/ReactFiberWorkLoop:`},{content:`**completeUnitOfWork**.`},{content:`react-reconciler/src/ReactFiberCompleteWork`},{content:`**completeWork**.`},{content:`react-reconciler/src/ReactFiberWorkLoop:`},{content:`**commitRoot**.`},{content:`commitMutationEffects.`},{content:`react-reconciler/src/ReactFiberCommitWork:`},{content:`commitWork.`},{content:`react-dom/src/client/ReactDOMHostConfig:`},{content:`commitUpdate.`},{content:`react-dom/src/client/ReactDOMComponentTree:`},{content:`updateFiberProps.`},{content:`react-dom/src/client/ReactDOMComponent:`},{content:`updateProperties:
Apply diff.`},{content:`ClassComponent`,id:`classcomponent`},{content:`react-reconciler/src/ReactFiberWorkLoop:`},{content:`performSyncWorkOnRoot.`},{content:`workLoopSync.`},{content:`performUnitOfWork.`},{content:`react-reconciler/src/ReactFiberBeginWork:`},{content:`beginWork`},{content:`**updateClassComponent**.`},{content:`react-reconciler/src/ReactFiberClassComponent:`},{content:`updateClassInstance.`},{content:`react-reconciler/src/ReactFiberBeginWork:`},{content:`finishClassComponent.`},{content:`**instance.render** (User defined Component).`},{content:`**reconcileChildren**.`},{content:`react-reconciler/src/ReactChildFiber:`},{content:`reconcileChildFibers.`},{content:`FunctionComponent`,id:`functioncomponent`},{content:`react-reconciler/src/ReactFiberWorkLoop:`},{content:`performSyncWorkOnRoot.`},{content:`workLoopSync.`},{content:`performUnitOfWork.`},{content:`react-reconciler/src/ReactFiberBeginWork:`},{content:`beginWork.`},{content:`**updateFunctionComponent**.`},{content:`react-reconciler/src/ReactFiberHooks:`},{content:`renderWithHooks.`},{content:`**FunctionComponent()** (User defined Function).`},{content:`**Hooks**: useXXX -> mountXXX -> updateXXX.`},{content:`react-reconciler/src/ReactFiberBeginWork:`},{content:`**reconcileChildren**.`},{content:`react-reconciler/src/ReactChildFiber:`},{content:`reconcileChildFibers.`}],c=e=>[{depth:2,url:`#virtual-dom`,title:n.jsx(n.Fragment,{children:`Virtual DOM`})},{depth:2,url:`#packages`,title:n.jsx(n.Fragment,{children:`Packages`})},{depth:2,url:`#workflow`,title:n.jsx(n.Fragment,{children:`Workflow`})},{depth:3,url:`#create-rootcontainer`,title:n.jsx(n.Fragment,{children:`Create RootContainer`})},{depth:4,url:`#legacy-root`,title:n.jsx(n.Fragment,{children:`Legacy Root`})},{depth:4,url:`#concurrent-root`,title:n.jsx(n.Fragment,{children:`Concurrent Root`})},{depth:3,url:`#update-rootcontainer`,title:n.jsx(n.Fragment,{children:`Update RootContainer`})},{depth:3,url:`#setstate`,title:n.jsx(n.Fragment,{children:`SetState`})},{depth:3,url:`#classcomponent`,title:n.jsx(n.Fragment,{children:`ClassComponent`})},{depth:3,url:`#functioncomponent`,title:n.jsx(n.Fragment,{children:`FunctionComponent`})}];function l(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`virtual-dom`,children:`Virtual DOM`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Reduce rendering times with reconciliation algorithm,
improving rendering efficiency:
Declarative UI performance = Diff performance + DOM performance,
`,n.jsx(t.code,{children:`Virtual DOM`}),` 主要是为了最小化 Diff 性能消耗.`]}),`
`,n.jsx(t.li,{children:`Cross platform code.`}),`
`,n.jsx(t.li,{children:`Functional programming without details on DOM manipulation.`}),`
`,n.jsx(t.li,{children:`Virtual DOM 很多时候都不是最优的操作,
但它具有普适性, 在效率与可维护性之间达到平衡.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/snabbdom/snabbdom`,children:`SnabbDOM`}),`:
virtual DOM library focus on modularity and performance.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`packages`,children:`Packages`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Scheduler`}),` 调度器: 调度任务的优先级, 高优任务优先进入 `,n.jsx(t.code,{children:`Reconciler`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Reconciler`}),` 协调器:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`装载 `,n.jsx(t.code,{children:`Renderer`}),`.`]}),`
`,n.jsxs(t.li,{children:[`接收 `,n.jsx(t.code,{children:`ReactDOM`}),` 和 `,n.jsx(t.code,{children:`React`}),` 模块 (用户代码) 发起的更新请求:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ReactFiberReconciler.updateContainer`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ReactFiberClassComponent.setState`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ReactFiberHooks.dispatchAction`}),`.`]}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`找出变化组件, 构建 Fiber Tree.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Renderer`}),` 渲染器:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`引导 `,n.jsx(t.code,{children:`React`}),` 应用启动 (e.g. `,n.jsx(t.code,{children:`ReactDOM.createRoot(rootNode).render(<App />)`}),`).`]}),`
`,n.jsxs(t.li,{children:[`实现 `,n.jsx(t.code,{children:`HostConfig`}),` 协议, 将变化的组件渲染到页面上.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(t.p,{children:[`其中 `,n.jsx(t.code,{children:`Reconciler`}),` 构建 Fiber Tree 的过程被包装成一个回调函数, 传入 `,n.jsx(t.code,{children:`Scheduler`}),` 模块等待调度.
`,n.jsx(t.code,{children:`Scheduler`}),` 将回调函数进一步包装成任务对象, 放入多优先级调度的任务队列, 循环消费任务队列, 直至队列清空.
Scheduler work loop (任务调度循环) 负责调度 `,n.jsx(t.code,{children:`Task`}),`,
Reconciler work loop (`,n.jsx(t.code,{children:`Fiber`}),` 构造循环) 负责实现 `,n.jsx(t.code,{children:`Task`}),`.`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`React`}),` runtime main logic:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Updates: `,n.jsx(t.code,{children:`Add`}),`/`,n.jsx(t.code,{children:`Delete`}),`/`,n.jsx(t.code,{children:`Mutation`}),` updates from `,n.jsx(t.code,{children:`User Code`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Registration:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Reconciler`}),` receive updates request from `,n.jsx(t.code,{children:`User Code`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Scheduler`}),` register new `,n.jsx(t.code,{children:`Task`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Execution:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Scheduler`}),` consume `,n.jsx(t.code,{children:`Task`}),` in `,n.jsx(t.code,{children:`TaskQueue`}),` in work loop.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Reconciler`}),` execute `,n.jsx(t.code,{children:`Task`}),` work.`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Fiber`}),` 构造循环: construct `,n.jsx(t.code,{children:`Fiber`}),` tree.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`commitRoot`}),`: render `,n.jsx(t.code,{children:`Fiber`}),` tree with `,n.jsx(t.code,{children:`Renderer`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`任务调度循环与 `,n.jsx(t.code,{children:`Fiber`}),` 构造循环相互配合可实现`,n.jsx(t.strong,{children:`可中断渲染`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`渲染中断 (`,n.jsx(t.code,{children:`Reconciler.renderRootConcurrent().shouldYield()`}),`):`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`存在更高优先级任务 (Priority Scheduling).`}),`
`,n.jsx(t.li,{children:`当前帧没有剩余时间 (Time Slicing).`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`渲染恢复 (`,n.jsx(t.code,{children:`Scheduler.workLoop()`}),`):
将 `,n.jsx(t.code,{children:`callback()`}),` 返回的任务放入任务队列, 继续进行调度直至清空任务队列.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://7kms.github.io/react-illustration-series/main/macro-structure`,children:n.jsx(t.img,{alt:`React Core Packages`,src:r})})}),`
`,n.jsx(t.h2,{id:`workflow`,children:`Workflow`}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://jser.dev/2023-07-14-initial-mount/#how-react-does-initial-mount-first-time-render-`,children:n.jsx(t.img,{alt:`React Core Workflow`,src:i})})}),`
`,n.jsx(t.h3,{id:`create-rootcontainer`,children:`Create RootContainer`}),`
`,n.jsx(t.h4,{id:`legacy-root`,children:`Legacy Root`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMLegacy.js`,children:`react-dom/src/client/ReactDOMLegacy`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`render`}),`.`]}),`
`,n.jsx(t.li,{children:`legacyRenderSubtreeIntoContainer.`}),`
`,n.jsx(t.li,{children:`legacyCreateRootFromDOMContainer.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberReconciler.js`,children:`react-reconciler/src/ReactFiberReconciler`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`createContainer`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMComponentTree.js`,children:`react-dom/src/client/ReactDOMComponentTree`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`markContainerAsRoot.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberRoot.js`,children:`react-reconciler/src/ReactFiberRoot`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`createFiberRoot`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiber.js`,children:`react-reconciler/src/ReactFiber`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`createHostRootFiber.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactUpdateQueue.js`,children:`react-reconciler/src/ReactUpdateQueue`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`initializeUpdateQueue`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-dom/src/events/DOMPluginEventSystem.js`,children:`react-dom/src/events/DOMPluginEventSystem`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`listenToAllSupportedEvents:
事件统一在 rootContainer 上处理 dispatchDiscreteEvent.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h4,{id:`concurrent-root`,children:`Concurrent Root`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMRoot.js`,children:`react-dom/src/client/ReactDOMRoot`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`createRoot`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberReconciler.js`,children:`react-reconciler/src/ReactFiberReconciler`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`createContainer`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMComponentTree.js`,children:`react-dom/src/client/ReactDOMComponentTree`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`markContainerAsRoot.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberRoot.js`,children:`react-reconciler/src/ReactFiberRoot`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`createFiberRoot`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiber.js`,children:`react-reconciler/src/ReactFiber`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`createHostRootFiber.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactUpdateQueue.js`,children:`react-reconciler/src/ReactUpdateQueue`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`initializeUpdateQueue`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-dom/src/events/DOMPluginEventSystem.js`,children:`react-dom/src/events/DOMPluginEventSystem`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`listenToAllSupportedEvents:
事件统一在 rootContainer 上处理 dispatchDiscreteEvent.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ReactDOMRoot.render(<App />)`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`update-rootcontainer`,children:`Update RootContainer`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMLegacy.js`,children:`react-dom/src/client/ReactDOMLegacy`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`render.`}),`
`,n.jsx(t.li,{children:`legacyRenderSubtreeIntoContainer.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMRoot.js`,children:`react-dom/src/client/ReactDOMRoot`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`render.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberReconciler.js`,children:`react-reconciler/src/ReactFiberReconciler`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`updateContainer`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactUpdateQueue.js`,children:`react-reconciler/src/ReactUpdateQueue`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`createUpdate.`}),`
`,n.jsx(t.li,{children:`enqueueUpdate.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js`,children:`react-reconciler/src/ReactFiberWorkLoop`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`scheduleUpdateOnFiber`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`ensureRootIsScheduled`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberSyncTaskQueue.js`,children:`react-reconciler/src/ReactFiberSyncTaskQueue`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`flushSyncCallbacks.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js`,children:`react-reconciler/src/ReactFiberWorkLoop`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`performSyncWorkOnRoot`}),`.`]}),`
`,n.jsx(t.li,{children:`renderRootSync.`}),`
`,n.jsx(t.li,{children:`workLoopSync.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`performUnitOfWork`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberBeginWork.js`,children:`react-reconciler/src/ReactFiberBeginWork`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`beginWork`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`updateHostRoot`}),`/`,n.jsx(t.strong,{children:`updateXXXComponent`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ReactDOMComponent.createElement`}),`.`]}),`
`,n.jsx(t.li,{children:`reconcileChildren.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactChildFiber.js`,children:`react-reconciler/src/ReactChildFiber`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`reconcileChildFibers.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js`,children:`react-reconciler/src/ReactFiberWorkLoop`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`completeUnitOfWork`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberCompleteWork.js`,children:`react-reconciler/src/ReactFiberCompleteWork`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`completeWork`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js`,children:`react-reconciler/src/ReactFiberWorkLoop`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`commitRoot`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMHostConfig.js`,children:`react-dom/src/client/ReactDOMHostConfig`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`appendChildToContainer.`}),`
`,n.jsx(t.li,{children:`finalizeInitialChildren.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMComponent.js`,children:`react-dom/src/client/ReactDOMComponent`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`setInitialProperties:
设置初始化属性, 处理特殊元素和事件.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Legacy Mode</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">type </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ReactElement </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;react&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">type </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Container </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;./types&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Reconciler </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;./reconciler&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Renderer </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  render</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    element</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ReactElement</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    container</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Container </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    callback</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">?: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Function</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  )</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">void </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">container</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">root </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Reconciler</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createContainer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">container</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      Reconciler</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">updateContainer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">element</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">root</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">default </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Renderer</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Modern Mode</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">type </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ReactElement </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;react&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">type </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Container</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">OpaqueRoot </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;./types&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Reconciler </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;./reconciler&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Renderer </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  createRoot</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    container</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Container </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    callback</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">?: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Function</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  )</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">OpaqueRoot </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">container</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">root </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Reconciler</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createContainer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">container</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      root</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">render </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">element</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ReactElement</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        Reconciler</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">updateContainer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">element</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">root</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">default </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Renderer</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`setstate`,children:`SetState`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-dom/src/events/ReactDOMEventListener.js`,children:`react-dom/src/events/ReactDOMEventListener`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`dispatchDiscreteEvent.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react/src/ReactBaseClasses.js`,children:`react/src/ReactBaseClasses`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`setState`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberClassComponent.js`,children:`react-reconciler/src/ReactFiberClassComponent`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`enqueueSetState.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactUpdateQueue.js`,children:`react-reconciler/src/ReactUpdateQueue`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`createUpdate.`}),`
`,n.jsx(t.li,{children:`enqueueUpdate.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js`,children:`react-reconciler/src/ReactFiberWorkLoop`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`scheduleUpdateOnFiber`}),`.`]}),`
`,n.jsx(t.li,{children:`discreteUpdates.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberSyncTaskQueue.js`,children:`react-reconciler/src/ReactFiberSyncTaskQueue`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`flushSyncCallbacks.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js`,children:`react-reconciler/src/ReactFiberWorkLoop`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`performSyncWorkOnRoot`}),`.`]}),`
`,n.jsx(t.li,{children:`workLoopSync.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`performUnitOfWork`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberBeginWork.js`,children:`react-reconciler/src/ReactFiberBeginWork`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`beginWork`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`updateXXXComponent`}),`.`]}),`
`,n.jsx(t.li,{children:`reconcileChildren.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactChildFiber.js`,children:`react-reconciler/src/ReactChildFiber`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`reconcileChildFibers.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js`,children:`react-reconciler/src/ReactFiberWorkLoop`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`completeUnitOfWork`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberCompleteWork.js`,children:`react-reconciler/src/ReactFiberCompleteWork`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`completeWork`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js`,children:`react-reconciler/src/ReactFiberWorkLoop`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`commitRoot`}),`.`]}),`
`,n.jsx(t.li,{children:`commitMutationEffects.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberCommitWork.js`,children:`react-reconciler/src/ReactFiberCommitWork`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`commitWork.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMHostConfig.js`,children:`react-dom/src/client/ReactDOMHostConfig`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`commitUpdate.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMComponentTree.js`,children:`react-dom/src/client/ReactDOMComponentTree`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`updateFiberProps.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-dom/src/client/ReactDOMComponent.js`,children:`react-dom/src/client/ReactDOMComponent`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`updateProperties:
Apply diff.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`classcomponent`,children:`ClassComponent`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js`,children:`react-reconciler/src/ReactFiberWorkLoop`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`performSyncWorkOnRoot.`}),`
`,n.jsx(t.li,{children:`workLoopSync.`}),`
`,n.jsx(t.li,{children:`performUnitOfWork.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberBeginWork.js`,children:`react-reconciler/src/ReactFiberBeginWork`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`beginWork`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`updateClassComponent`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberClassComponent.js`,children:`react-reconciler/src/ReactFiberClassComponent`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`updateClassInstance.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberBeginWork.js`,children:`react-reconciler/src/ReactFiberBeginWork`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`finishClassComponent.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`instance.render`}),` (User defined Component).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`reconcileChildren`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactChildFiber.js`,children:`react-reconciler/src/ReactChildFiber`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`reconcileChildFibers.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`functioncomponent`,children:`FunctionComponent`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js`,children:`react-reconciler/src/ReactFiberWorkLoop`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`performSyncWorkOnRoot.`}),`
`,n.jsx(t.li,{children:`workLoopSync.`}),`
`,n.jsx(t.li,{children:`performUnitOfWork.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberBeginWork.js`,children:`react-reconciler/src/ReactFiberBeginWork`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`beginWork.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`updateFunctionComponent`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberHooks.js`,children:`react-reconciler/src/ReactFiberHooks`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`renderWithHooks.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`FunctionComponent()`}),` (User defined Function).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Hooks`}),`: useXXX -> mountXXX -> updateXXX.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberBeginWork.js`,children:`react-reconciler/src/ReactFiberBeginWork`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`reconcileChildren`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactChildFiber.js`,children:`react-reconciler/src/ReactChildFiber`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`reconcileChildFibers.`}),`
`]}),`
`]}),`
`]})]})}function u(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(l,{...e})}):l(e)}var d=new Date(1798796683e3);export{o as _markdown,u as default,a as frontmatter,d as lastModified,s as structuredData,c as toc};