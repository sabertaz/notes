import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/react-fiber-trees-DZx5ozrj.png`,i=`/notes/assets/react-fiber-work-loop-BYwy6Mrs.png`,a={title:`Fiber`,tags:[`Web`,`React`,`Internals`,`Fiber`]};function o(e){return t()?n.jsxs(n.Fragment,{children:[`[React Fiber](https://tigerabrodi.blog/reacts-evolution-from-hooks-to-concurrent-react#heading-react-fiber)
的目标是提高其在动画、布局和手势等领域的适用性:

- 它的主要特性是 \`Incremental Rendering\`:
  将渲染任务拆分为小的任务块并将任务分配到多个帧上的能力.
- Ability to pause and resume rendering.
- Ability to prioritize updates.
- Ability to work on multiple tasks concurrently.

## Type [#type]

\`Fiber\` [definition](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactInternalTypes.js):

- Component type.
- Current props and state.
- Pointers to parent, sibling, and child components,
- Pointer to DOM/class instance.
- Other internal metadata to track rendering process.

\`\`\`ts
export interface Fiber {
  tag: WorkTag
  key: string | null
  elementType: any
  type: any // Tag/Class/Function.
  stateNode: any // DOM/class instance.
  ref: (((handle: mixed) => void) & { _stringRef: ?string }) | RefObject | null

  // Singly Linked List Tree Structure.
  return: Fiber | null // DFS parent Fiber node.
  child: Fiber | null
  sibling: Fiber | null
  index: number

  // Props and state for output.
  pendingProps: any
  memoizedProps: any
  updateQueue: mixed // Updates from diff(pendingProps, memoizedProps).
  memoizedState: any

  // Context API.
  dependencies: Dependencies | null // (Contexts, Events) dependencies.

  mode: TypeOfMode // NoMode/BlockingMode/ConcurrentMode bit.

  // Effects.
  flags: Flags
  subtreeFlags: Flags
  deletions: Array<Fiber> | null
  nextEffect: Fiber | null // Next effect Fiber node.
  firstEffect: Fiber | null // First effect Fiber node.
  lastEffect: Fiber | null // Last effect Fiber node.

  // Priority.
  lanes: Lanes
  childLanes: Lanes
  alternate: Fiber | null // \`current\` Fiber and \`workInProgress\` Fiber.

  // Performance statistics for React DevTool.
  actualDuration?: number
  actualStartTime?: number
  selfBaseDuration?: number
  treeBaseDuration?: number
}
\`\`\`

## Work Tag [#work-tag]

常见的 Fiber [类型](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactWorkTags.js):

- HostComponent: HTML native tag.
- ClassComponent.
- FunctionComponent.

\`\`\`ts
type WorkTag
  = | 'FunctionComponent'
    | 'ClassComponent'
    | 'IndeterminateComponent'
    | 'HostRoot'
    | 'HostPortal'
    | 'HostComponent'
    | 'HostText'
    | 'Fragment'
    | 'Mode'
    | 'ContextConsumer'
    | 'ContextProvider'
    | 'ForwardRef'
    | 'Profiler'
    | 'SuspenseComponent'
    | 'MemoComponent'
    | 'SimpleMemoComponent'
    | 'LazyComponent'
    | 'IncompleteClassComponent'
    | 'DehydratedFragment'
    | 'SuspenseListComponent'
    | 'FundamentalComponent'
    | 'ScopeComponent'
    | 'Block'
    | 'OffscreenComponent'
    | 'LegacyHiddenComponent'
\`\`\`

## Mode [#mode]

React [运行模式](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactTypeOfMode.js):
所有 \`Fiber.mode\` 保持一致 (包括 \`FiberRoot\`).

\`\`\`ts
type TypeOfMode = number

const NoMode = /*                         */ 0b000000
const ConcurrentMode = /*                 */ 0b000001
const ProfileMode = /*                    */ 0b000010
const DebugTracingMode = /*               */ 0b000100
const StrictLegacyMode = /*               */ 0b001000
const StrictEffectsMode = /*              */ 0b010000
const ConcurrentUpdatesByDefaultMode = /* */ 0b100000
\`\`\`

## Effects [#effects]

- Insert DOM elements: \`Placement\` tag.
- Update DOM elements: \`Update\` tag.
- Delete DOM elements: \`Deletion\` tag.
- Update Ref property: \`Ref\` tag.
- \`useEffect\` callback: \`got Passive\` tag.
  - \`useEffect(fn)\`: \`Mount\` and \`Update\` lifecycle.
  - \`useEffect(fn, [])\`: \`Mount\` lifecycle.
  - \`useEffect(fn, [deps])\`:
    \`Mount\` lifecycle and
    \`Update\` lifecycle with \`deps\` changed.

React create effects when \`Render\` stage,
then update effects to real DOM when \`Commit\` stage.

常见的 Effect [标志位](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberFlags.js):

\`\`\`ts
type Flags = number

const NoFlags = /*                      */ 0b000000000000000000
const PerformedWork = /*                */ 0b000000000000000001
const Placement = /*                    */ 0b000000000000000010
const Update = /*                       */ 0b000000000000000100
const PlacementAndUpdate = /*           */ 0b000000000000000110
const Deletion = /*                     */ 0b000000000000001000
const ContentReset = /*                 */ 0b000000000000010000
const Callback = /*                     */ 0b000000000000100000
const DidCapture = /*                   */ 0b000000000001000000
const Ref = /*                          */ 0b000000000010000000
const Snapshot = /*                     */ 0b000000000100000000
const Passive = /*                      */ 0b000000001000000000
const PassiveUnmountPendingDev = /*     */ 0b000010000000000000
const Hydrating = /*                    */ 0b000000010000000000
const HydratingAndUpdate = /*           */ 0b000000010000000100
const LifecycleEffectMask = /*          */ 0b000000001110100100
const HostEffectMask = /*               */ 0b000000011111111111
const Incomplete = /*                   */ 0b000000100000000000
const ShouldCapture = /*                */ 0b000001000000000000
const ForceUpdateForLegacySuspense = /* */ 0b000100000000000000
const PassiveStatic = /*                */ 0b001000000000000000
const BeforeMutationMask = /*           */ 0b000000001100001010
const MutationMask = /*                 */ 0b000000010010011110
const LayoutMask = /*                   */ 0b000000000010100100
const PassiveMask = /*                  */ 0b000000001000001000
const StaticMask = /*                   */ 0b001000000000000000
const MountLayoutDev = /*               */ 0b010000000000000000
const MountPassiveDev = /*              */ 0b100000000000000000
\`\`\`

## Lanes [#lanes]

[Assign \`Lane\` to \`Update\`](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js):

- Legacy 模式: 返回 SyncLane.
- Blocking 模式: 返回 SyncLane.
- Concurrent 模式:
  - 正常情况: 根据当前的调度优先级来生成一个 lane.
  - 处于 Suspense 过程中: 会优先选择 \`TransitionLanes\` 通道中的空闲通道 (或最高优先级).

\`\`\`ts
export function requestUpdateLane(fiber: Fiber): Lane {
  const mode = fiber.mode

  if ((mode & BlockingMode) === NoMode) {
    // Legacy 模式.
    return SyncLane
  } else if ((mode & ConcurrentMode) === NoMode) {
    // Blocking 模式.
    return getCurrentPriorityLevel() === ImmediateSchedulerPriority
      ? SyncLane
      : SyncBatchedLane
  }

  // Concurrent 模式.
  if (currentEventWipLanes === NoLanes)
    currentEventWipLanes = workInProgressRootIncludedLanes

  const isTransition = requestCurrentTransition() !== NoTransition

  if (isTransition) {
    // 特殊情况, 处于 Suspense 过程中.
    if (currentEventPendingLanes !== NoLanes) {
      currentEventPendingLanes
        = mostRecentlyUpdatedRoot !== null
          ? mostRecentlyUpdatedRoot.pendingLanes
          : NoLanes
    }

    return findTransitionLane(currentEventWipLanes, currentEventPendingLanes)
  }

  // 正常情况, 获取调度优先级.
  let lane
  const schedulerPriority = getCurrentPriorityLevel()

  if (
    (executionContext & DiscreteEventContext) !== NoContext
    && schedulerPriority === UserBlockingSchedulerPriority
  ) {
    // \`executionContext\` 存在输入事件, 且调度优先级是用户阻塞性质.
    lane = findUpdateLane(InputDiscreteLanePriority, currentEventWipLanes)
  } else {
    // 调度优先级转换为车道模型.
    const schedulerLanePriority
      = schedulerPriorityToLanePriority(schedulerPriority)
    lane = findUpdateLane(schedulerLanePriority, currentEventWipLanes)
  }

  return lane
}
\`\`\`

[Global \`renderLanes\`](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberLane.js):

Fiber 树构造过程中 (\`Render Phase\`),
若 Fiber 对象或 Update 对象优先级 (\`fiber.lanes\`/\`update.lane\`) 比全局渲染优先级低,
则将会被忽略 (节点未更新, 可以直接复用).

\`\`\`ts
export function getNextLanes(root: FiberRoot, wipLanes: Lanes): Lanes {
  const pendingLanes = root.pendingLanes

  if (pendingLanes === NoLanes)
    return NoLanes

  let nextLanes = NoLanes
  const suspendedLanes = root.suspendedLanes
  const pingedLanes = root.pingedLanes
  const nonIdlePendingLanes = pendingLanes & NonIdleLanes

  if (nonIdlePendingLanes !== NoLanes) {
    const nonIdleUnblockedLanes = nonIdlePendingLanes & ~suspendedLanes

    if (nonIdleUnblockedLanes !== NoLanes) {
      nextLanes = getHighestPriorityLanes(nonIdleUnblockedLanes)
    } else {
      const nonIdlePingedLanes = nonIdlePendingLanes & pingedLanes

      if (nonIdlePingedLanes !== NoLanes)
        nextLanes = getHighestPriorityLanes(nonIdlePingedLanes)
    }
  } else {
    const unblockedLanes = pendingLanes & ~suspendedLanes

    if (unblockedLanes !== NoLanes) {
      nextLanes = getHighestPriorityLanes(unblockedLanes)
    } else {
      if (pingedLanes !== NoLanes)
        nextLanes = getHighestPriorityLanes(pingedLanes)
    }
  }

  if (nextLanes === NoLanes)
    return NoLanes

  if (
    wipLanes !== NoLanes
    && wipLanes !== nextLanes
    && (wipLanes & suspendedLanes) === NoLanes
  ) {
    const nextLane = getHighestPriorityLane(nextLanes)
    const wipLane = getHighestPriorityLane(wipLanes)

    if (
      nextLane >= wipLane
      || (nextLane === DefaultLane && (wipLane & TransitionLanes) !== NoLanes)
    ) {
      return wipLanes
    }
  }

  if (
    allowConcurrentByDefault
    && (root.current.mode & ConcurrentUpdatesByDefaultMode) !== NoMode
  ) {
    // Do nothing, use lanes as they were assigned.
  } else if ((nextLanes & InputContinuousLane) !== NoLanes) {
    nextLanes |= pendingLanes & DefaultLane
  }

  const entangledLanes = root.entangledLanes

  if (entangledLanes !== NoLanes) {
    const entanglements = root.entanglements
    let lanes = nextLanes & entangledLanes

    while (lanes > 0) {
      const index = pickArbitraryLaneIndex(lanes)
      const lane = 1 << index
      nextLanes |= entanglements[index]
      lanes &= ~lane
    }
  }

  return nextLanes
}
\`\`\`

Lanes model [use case](https://github.com/facebook/react/pull/18796):

\`\`\`ts
// task 与 batchTask 的优先级是否重叠:
// 1. expirationTime:
const isTaskIncludedInBatch = priorityOfTask >= priorityOfBatch
// 2. Lanes:
const isTaskIncludedInBatch = (task & batchOfTasks) !== 0

// 当同时处理一组任务, 该组内有多个任务, 且每个任务的优先级不一致:
// 1. expirationTime:
const isTaskIncludedInBatch
  = taskPriority <= highestPriorityInRange
    && taskPriority >= lowestPriorityInRange
// 2. Lanes:
const isTaskIncludedInBatch = (task & batchOfTasks) !== 0

// 从 group 中增删 task:
// 1. expirationTime (need list):
task.prev.next = task.next

let current = queue
while (task.expirationTime >= current.expirationTime)
  current = current.next

task.next = current.next
current.next = task

const isTaskIncludedInBatch
  = taskPriority <= highestPriorityInRange
    && taskPriority >= lowestPriorityInRange

// 2. Lanes:
batchOfTasks &= ~task // Delete task.
batchOfTasks |= task // Add task.
const isTaskIncludedInBatch = (task & batchOfTasks) !== 0
\`\`\`

## Trees [#trees]

- \`current\` Fiber tree: rendered to screen.
- \`workInProgress\` Fiber tree: under reconciliation.
- When \`workInProgress\` Fiber tree complete \`render\` + \`commit\`,
  swap 2 Fiber tree:
  - Reuse Fiber objects.
  - Reduce memory usage and GC time.
- \`FiberRoot\`:
  - \`FiberRoot.current = currentHostRootFiber\`.
  - \`FiberRoot.finishedWork = workInProgressHostRootFiber\`.
  - \`currentHostRootFiber.stateNode = FiberRoot\`.
  - \`workInProgressHostRootFiber.stateNode = FiberRoot\`.
  - \`currentHostRootFiber.alternate = workInProgressHostRootFiber\`
  - \`workInProgressHostRootFiber.alternate = currentHostRootFiber\`
- \`ReactElement\` tree -> \`Fiber\` tree -> \`DOM\` tree.

[![React Fiber Trees](<`,r.src??r,`>)](https://7kms.github.io/react-illustration-series/main/fibertree-prepare)

## Work Loop [#work-loop]

[![React Fiber Work Loop](<`,i.src??i,`>)](https://7kms.github.io/react-illustration-series/main/reconciler-workflow)
`]}):null}var s=e=>[{content:`React Fiber
的目标是提高其在动画、布局和手势等领域的适用性:`},{content:"它的主要特性是 `Incremental Rendering`:\n将渲染任务拆分为小的任务块并将任务分配到多个帧上的能力."},{content:`Ability to pause and resume rendering.`},{content:`Ability to prioritize updates.`},{content:`Ability to work on multiple tasks concurrently.`},{content:`Type`,id:`type`},{content:"`Fiber` definition:"},{content:`Component type.`},{content:`Current props and state.`},{content:`Pointers to parent, sibling, and child components,`},{content:`Pointer to DOM/class instance.`},{content:`Other internal metadata to track rendering process.`},{content:`Work Tag`,id:`work-tag`},{content:`常见的 Fiber 类型:`},{content:`HostComponent: HTML native tag.`},{content:`ClassComponent.`},{content:`FunctionComponent.`},{content:`Mode`,id:`mode`},{content:"React 运行模式:\n所有 `Fiber.mode` 保持一致 (包括 `FiberRoot`)."},{content:`Effects`,id:`effects`},{content:"Insert DOM elements: `Placement` tag."},{content:"Update DOM elements: `Update` tag."},{content:"Delete DOM elements: `Deletion` tag."},{content:"Update Ref property: `Ref` tag."},{content:"`useEffect` callback: `got Passive` tag."},{content:"`useEffect(fn)`: `Mount` and `Update` lifecycle."},{content:"`useEffect(fn, [])`: `Mount` lifecycle."},{content:"`useEffect(fn, [deps])`:\n`Mount` lifecycle and\n`Update` lifecycle with `deps` changed."},{content:"React create effects when `Render` stage,\nthen update effects to real DOM when `Commit` stage."},{content:`常见的 Effect 标志位:`},{content:`Lanes`,id:`lanes`},{content:"Assign `Lane` to `Update`:"},{content:`Legacy 模式: 返回 SyncLane.`},{content:`Blocking 模式: 返回 SyncLane.`},{content:`Concurrent 模式:`},{content:`正常情况: 根据当前的调度优先级来生成一个 lane.`},{content:"处于 Suspense 过程中: 会优先选择 `TransitionLanes` 通道中的空闲通道 (或最高优先级)."},{content:"Global `renderLanes`:"},{content:"Fiber 树构造过程中 (`Render Phase`),\n若 Fiber 对象或 Update 对象优先级 (`fiber.lanes`/`update.lane`) 比全局渲染优先级低,\n则将会被忽略 (节点未更新, 可以直接复用)."},{content:`Lanes model use case:`},{content:`Trees`,id:`trees`},{content:"`current` Fiber tree: rendered to screen."},{content:"`workInProgress` Fiber tree: under reconciliation."},{content:"When `workInProgress` Fiber tree complete `render` + `commit`,\nswap 2 Fiber tree:"},{content:`Reuse Fiber objects.`},{content:`Reduce memory usage and GC time.`},{content:"`FiberRoot`:"},{content:"`FiberRoot.current = currentHostRootFiber`."},{content:"`FiberRoot.finishedWork = workInProgressHostRootFiber`."},{content:"`currentHostRootFiber.stateNode = FiberRoot`."},{content:"`workInProgressHostRootFiber.stateNode = FiberRoot`."},{content:"`currentHostRootFiber.alternate = workInProgressHostRootFiber`"},{content:"`workInProgressHostRootFiber.alternate = currentHostRootFiber`"},{content:"`ReactElement` tree -> `Fiber` tree -> `DOM` tree."},{content:`Work Loop`,id:`work-loop`}],c=e=>[{depth:2,url:`#type`,title:n.jsx(n.Fragment,{children:`Type`})},{depth:2,url:`#work-tag`,title:n.jsx(n.Fragment,{children:`Work Tag`})},{depth:2,url:`#mode`,title:n.jsx(n.Fragment,{children:`Mode`})},{depth:2,url:`#effects`,title:n.jsx(n.Fragment,{children:`Effects`})},{depth:2,url:`#lanes`,title:n.jsx(n.Fragment,{children:`Lanes`})},{depth:2,url:`#trees`,title:n.jsx(n.Fragment,{children:`Trees`})},{depth:2,url:`#work-loop`,title:n.jsx(n.Fragment,{children:`Work Loop`})}];function l(e){let t={a:`a`,code:`code`,h2:`h2`,img:`img`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://tigerabrodi.blog/reacts-evolution-from-hooks-to-concurrent-react#heading-react-fiber`,children:`React Fiber`}),`
的目标是提高其在动画、布局和手势等领域的适用性:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`它的主要特性是 `,n.jsx(t.code,{children:`Incremental Rendering`}),`:
将渲染任务拆分为小的任务块并将任务分配到多个帧上的能力.`]}),`
`,n.jsx(t.li,{children:`Ability to pause and resume rendering.`}),`
`,n.jsx(t.li,{children:`Ability to prioritize updates.`}),`
`,n.jsx(t.li,{children:`Ability to work on multiple tasks concurrently.`}),`
`]}),`
`,n.jsx(t.h2,{id:`type`,children:`Type`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`Fiber`}),` `,n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactInternalTypes.js`,children:`definition`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Component type.`}),`
`,n.jsx(t.li,{children:`Current props and state.`}),`
`,n.jsx(t.li,{children:`Pointers to parent, sibling, and child components,`}),`
`,n.jsx(t.li,{children:`Pointer to DOM/class instance.`}),`
`,n.jsx(t.li,{children:`Other internal metadata to track rendering process.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">interface </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Fiber </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  tag</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">WorkTag</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  key</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">string </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  elementType</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">any</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  type</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">any </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Tag/Class/Function.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  stateNode</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">any </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// DOM/class instance.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  ref</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">handle</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mixed</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">void</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">_stringRef</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">?</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">string </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">RefObject </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Singly Linked List Tree Structure.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Fiber </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// DFS parent Fiber node.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  child</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Fiber </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  sibling</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Fiber </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  index</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">number</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Props and state for output.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  pendingProps</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">any</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  memoizedProps</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">any</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  updateQueue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mixed </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Updates from diff(pendingProps, memoizedProps).</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  memoizedState</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">any</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Context API.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  dependencies</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Dependencies </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// (Contexts, Events) dependencies.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  mode</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">TypeOfMode </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// NoMode/BlockingMode/ConcurrentMode bit.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Effects.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  flags</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Flags</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  subtreeFlags</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Flags</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  deletions</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Array</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Fiber</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; | </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  nextEffect</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Fiber </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Next effect Fiber node.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  firstEffect</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Fiber </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// First effect Fiber node.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  lastEffect</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Fiber </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Last effect Fiber node.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Priority.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  lanes</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Lanes</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  childLanes</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Lanes</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  alternate</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Fiber </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// \`current\` Fiber and \`workInProgress\` Fiber.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Performance statistics for React DevTool.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  actualDuration</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">?: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">number</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  actualStartTime</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">?: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">number</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  selfBaseDuration</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">?: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">number</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  treeBaseDuration</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">?: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">number</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`work-tag`,children:`Work Tag`}),`
`,n.jsxs(t.p,{children:[`常见的 Fiber `,n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactWorkTags.js`,children:`类型`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`HostComponent: HTML native tag.`}),`
`,n.jsx(t.li,{children:`ClassComponent.`}),`
`,n.jsx(t.li,{children:`FunctionComponent.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">type </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">WorkTag</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  = | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;FunctionComponent&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;ClassComponent&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;IndeterminateComponent&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;HostRoot&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;HostPortal&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;HostComponent&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;HostText&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Fragment&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Mode&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;ContextConsumer&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;ContextProvider&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;ForwardRef&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Profiler&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;SuspenseComponent&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;MemoComponent&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;SimpleMemoComponent&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;LazyComponent&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;IncompleteClassComponent&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;DehydratedFragment&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;SuspenseListComponent&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;FundamentalComponent&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;ScopeComponent&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Block&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;OffscreenComponent&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    | </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;LegacyHiddenComponent&#x27;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`mode`,children:`Mode`}),`
`,n.jsxs(t.p,{children:[`React `,n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactTypeOfMode.js`,children:`运行模式`}),`:
所有 `,n.jsx(t.code,{children:`Fiber.mode`}),` 保持一致 (包括 `,n.jsx(t.code,{children:`FiberRoot`}),`).`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">type </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">TypeOfMode </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">number</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoMode </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                         */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ConcurrentMode </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                 */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000001</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ProfileMode </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                    */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000010</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">DebugTracingMode </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*               */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000100</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">StrictLegacyMode </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*               */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b001000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">StrictEffectsMode </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*              */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b010000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ConcurrentUpdatesByDefaultMode </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b100000</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`effects`,children:`Effects`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Insert DOM elements: `,n.jsx(t.code,{children:`Placement`}),` tag.`]}),`
`,n.jsxs(t.li,{children:[`Update DOM elements: `,n.jsx(t.code,{children:`Update`}),` tag.`]}),`
`,n.jsxs(t.li,{children:[`Delete DOM elements: `,n.jsx(t.code,{children:`Deletion`}),` tag.`]}),`
`,n.jsxs(t.li,{children:[`Update Ref property: `,n.jsx(t.code,{children:`Ref`}),` tag.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`useEffect`}),` callback: `,n.jsx(t.code,{children:`got Passive`}),` tag.`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`useEffect(fn)`}),`: `,n.jsx(t.code,{children:`Mount`}),` and `,n.jsx(t.code,{children:`Update`}),` lifecycle.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`useEffect(fn, [])`}),`: `,n.jsx(t.code,{children:`Mount`}),` lifecycle.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`useEffect(fn, [deps])`}),`:
`,n.jsx(t.code,{children:`Mount`}),` lifecycle and
`,n.jsx(t.code,{children:`Update`}),` lifecycle with `,n.jsx(t.code,{children:`deps`}),` changed.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(t.p,{children:[`React create effects when `,n.jsx(t.code,{children:`Render`}),` stage,
then update effects to real DOM when `,n.jsx(t.code,{children:`Commit`}),` stage.`]}),`
`,n.jsxs(t.p,{children:[`常见的 Effect `,n.jsx(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberFlags.js`,children:`标志位`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">type </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Flags </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">number</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoFlags </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                      */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000000000000000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">PerformedWork </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000000000000001</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Placement </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                    */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000000000000010</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Update </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                       */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000000000000100</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">PlacementAndUpdate </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*           */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000000000000110</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Deletion </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                     */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000000000001000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ContentReset </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                 */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000000000010000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Callback </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                     */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000000000100000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">DidCapture </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                   */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000000001000000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Ref </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                          */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000000010000000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Snapshot </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                     */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000000100000000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Passive </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                      */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000001000000000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">PassiveUnmountPendingDev </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*     */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000010000000000000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Hydrating </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                    */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000010000000000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">HydratingAndUpdate </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*           */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000010000000100</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">LifecycleEffectMask </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*          */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000001110100100</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">HostEffectMask </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*               */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000011111111111</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Incomplete </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                   */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000100000000000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ShouldCapture </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000001000000000000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ForceUpdateForLegacySuspense </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000100000000000000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">PassiveStatic </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b001000000000000000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">BeforeMutationMask </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*           */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000001100001010</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">MutationMask </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                 */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000010010011110</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">LayoutMask </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                   */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000000010100100</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">PassiveMask </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                  */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b000000001000001000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">StaticMask </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*                   */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b001000000000000000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">MountLayoutDev </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*               */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b010000000000000000</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">MountPassiveDev </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/*              */ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0b100000000000000000</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`lanes`,children:`Lanes`}),`
`,n.jsxs(t.p,{children:[n.jsxs(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js`,children:[`Assign `,n.jsx(t.code,{children:`Lane`}),` to `,n.jsx(t.code,{children:`Update`})]}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Legacy 模式: 返回 SyncLane.`}),`
`,n.jsx(t.li,{children:`Blocking 模式: 返回 SyncLane.`}),`
`,n.jsxs(t.li,{children:[`Concurrent 模式:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`正常情况: 根据当前的调度优先级来生成一个 lane.`}),`
`,n.jsxs(t.li,{children:[`处于 Suspense 过程中: 会优先选择 `,n.jsx(t.code,{children:`TransitionLanes`}),` 通道中的空闲通道 (或最高优先级).`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">requestUpdateLane</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fiber</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Fiber</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Lane </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mode </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fiber</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">mode</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mode </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">BlockingMode</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoMode</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // Legacy 模式.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SyncLane</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mode </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ConcurrentMode</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoMode</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // Blocking 模式.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getCurrentPriorityLevel</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ImmediateSchedulerPriority</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      ? </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SyncLane</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      : </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SyncBatchedLane</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Concurrent 模式.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">currentEventWipLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    currentEventWipLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">workInProgressRootIncludedLanes</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">isTransition </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">requestCurrentTransition</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoTransition</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">isTransition</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 特殊情况, 处于 Suspense 过程中.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">currentEventPendingLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      currentEventPendingLanes</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        = </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mostRecentlyUpdatedRoot </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">          ? </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mostRecentlyUpdatedRoot</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">pendingLanes</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">          : </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">findTransitionLane</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">currentEventWipLanes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">currentEventPendingLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 正常情况, 获取调度优先级.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lane</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">schedulerPriority </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getCurrentPriorityLevel</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    (</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">executionContext </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">DiscreteEventContext</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoContext</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    &amp;&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">schedulerPriority </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">UserBlockingSchedulerPriority</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  ) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // \`executionContext\` 存在输入事件, 且调度优先级是用户阻塞性质.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    lane </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">findUpdateLane</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">InputDiscreteLanePriority</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">currentEventWipLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 调度优先级转换为车道模型.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">schedulerLanePriority</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      = </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">schedulerPriorityToLanePriority</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">schedulerPriority</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    lane </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">findUpdateLane</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">schedulerLanePriority</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">currentEventWipLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lane</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsxs(t.a,{href:`https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberLane.js`,children:[`Global `,n.jsx(t.code,{children:`renderLanes`})]}),`:`]}),`
`,n.jsxs(t.p,{children:[`Fiber 树构造过程中 (`,n.jsx(t.code,{children:`Render Phase`}),`),
若 Fiber 对象或 Update 对象优先级 (`,n.jsx(t.code,{children:`fiber.lanes`}),`/`,n.jsx(t.code,{children:`update.lane`}),`) 比全局渲染优先级低,
则将会被忽略 (节点未更新, 可以直接复用).`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getNextLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">root</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">FiberRoot</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wipLanes</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Lanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Lanes </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pendingLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">root</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">pendingLanes</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pendingLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nextLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">suspendedLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">root</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">suspendedLanes</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pingedLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">root</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">pingedLanes</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nonIdlePendingLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pendingLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NonIdleLanes</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nonIdlePendingLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nonIdleUnblockedLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nonIdlePendingLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; ~</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">suspendedLanes</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nonIdleUnblockedLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      nextLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getHighestPriorityLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nonIdleUnblockedLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nonIdlePingedLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nonIdlePendingLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pingedLanes</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nonIdlePingedLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        nextLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getHighestPriorityLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nonIdlePingedLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unblockedLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pendingLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; ~</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">suspendedLanes</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unblockedLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      nextLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getHighestPriorityLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unblockedLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pingedLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        nextLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getHighestPriorityLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pingedLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nextLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    wipLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    &amp;&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wipLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nextLanes</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    &amp;&amp; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wipLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">suspendedLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  ) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nextLane </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getHighestPriorityLane</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nextLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wipLane </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getHighestPriorityLane</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wipLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      nextLane </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wipLane</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      || </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nextLane </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">DefaultLane </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wipLane </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">TransitionLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    ) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wipLanes</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    allowConcurrentByDefault</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    &amp;&amp; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">root</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">current</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">mode </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ConcurrentUpdatesByDefaultMode</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoMode</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  ) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // Do nothing, use lanes as they were assigned.</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nextLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">InputContinuousLane</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    nextLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pendingLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">DefaultLane</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">entangledLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">root</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">entangledLanes</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">entangledLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NoLanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">entanglements </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">root</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">entanglements</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nextLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">entangledLanes</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">index </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pickArbitraryLaneIndex</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lanes</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lane </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">index</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      nextLanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">entanglements</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">index</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      lanes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;= ~</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lane</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nextLanes</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Lanes model `,n.jsx(t.a,{href:`https://github.com/facebook/react/pull/18796`,children:`use case`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// task 与 batchTask 的优先级是否重叠:</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 1. expirationTime:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">isTaskIncludedInBatch </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">priorityOfTask </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">priorityOfBatch</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 2. Lanes:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">isTaskIncludedInBatch </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">task </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">batchOfTasks</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 当同时处理一组任务, 该组内有多个任务, 且每个任务的优先级不一致:</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 1. expirationTime:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">isTaskIncludedInBatch</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  = </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">taskPriority </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">highestPriorityInRange</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    &amp;&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">taskPriority </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lowestPriorityInRange</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 2. Lanes:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">isTaskIncludedInBatch </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">task </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">batchOfTasks</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 从 group 中增删 task:</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 1. expirationTime (need list):</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">task</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">prev</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">next </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">task</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">next</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">current </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">queue</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">task</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">expirationTime </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">current</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">expirationTime</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  current </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">current</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">next</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">task</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">next </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">current</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">next</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">current</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">next </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">task</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">isTaskIncludedInBatch</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  = </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">taskPriority </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">highestPriorityInRange</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    &amp;&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">taskPriority </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lowestPriorityInRange</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 2. Lanes:</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">batchOfTasks </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;= ~</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">task </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Delete task.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">batchOfTasks </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">task </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Add task.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">isTaskIncludedInBatch </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">task </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">batchOfTasks</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`trees`,children:`Trees`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`current`}),` Fiber tree: rendered to screen.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`workInProgress`}),` Fiber tree: under reconciliation.`]}),`
`,n.jsxs(t.li,{children:[`When `,n.jsx(t.code,{children:`workInProgress`}),` Fiber tree complete `,n.jsx(t.code,{children:`render`}),` + `,n.jsx(t.code,{children:`commit`}),`,
swap 2 Fiber tree:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Reuse Fiber objects.`}),`
`,n.jsx(t.li,{children:`Reduce memory usage and GC time.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`FiberRoot`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`FiberRoot.current = currentHostRootFiber`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`FiberRoot.finishedWork = workInProgressHostRootFiber`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`currentHostRootFiber.stateNode = FiberRoot`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`workInProgressHostRootFiber.stateNode = FiberRoot`}),`.`]}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`currentHostRootFiber.alternate = workInProgressHostRootFiber`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`workInProgressHostRootFiber.alternate = currentHostRootFiber`})}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ReactElement`}),` tree -> `,n.jsx(t.code,{children:`Fiber`}),` tree -> `,n.jsx(t.code,{children:`DOM`}),` tree.`]}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://7kms.github.io/react-illustration-series/main/fibertree-prepare`,children:n.jsx(t.img,{alt:`React Fiber Trees`,src:r})})}),`
`,n.jsx(t.h2,{id:`work-loop`,children:`Work Loop`}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://7kms.github.io/react-illustration-series/main/reconciler-workflow`,children:n.jsx(t.img,{alt:`React Fiber Work Loop`,src:i})})})]})}function u(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(l,{...e})}):l(e)}var d=new Date(1798796683e3);export{o as _markdown,u as default,a as frontmatter,d as lastModified,s as structuredData,c as toc};