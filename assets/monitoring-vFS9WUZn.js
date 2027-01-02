import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Monitoring`,tags:[`Web`,`Performance`,`Monitoring`]};function i(e){return t()?`前端性能监控分为两种方式,
一种叫做合成监控 (Synthetic Monitoring, SYN),
另一种是真实用户监控 (Real User Monitoring, RUM).

## Synthetic [#synthetic]

在一个模拟场景里, 去提交一个需要做性能审计的页面,
通过一系列的工具/规则去运行你的页面, 提取一些性能指标, 得出一个审计报告.

常见的工具有 Google 的 Lighthouse, WebPageTest, PageSpeed 等

| 优点                                   |             缺点             |
| :------------------------------------- | :--------------------------: |
| 实现简单                               |     无法还原全部真实场景     |
| 能采集到丰富的数据, 如硬件指标或瀑布图 |    登录等场景需要额外解决    |
| 不影响真实用户的访问性能               |       单次数据不够稳定       |
| 可以提供页面加载幻灯片等可视化分析途径 | 数据量较小, 无法发挥更大价值 |

## Real User [#real-user]

用户在页面访问之后就会产生各种各样的性能指标,
之后会将这些性能指标上传的我们的日志服务器上,
进行数据的提起清洗加工,
最后在监控平台上进行展示和分析的一个过程.

- 真实用户监控的优缺点

| 优点                                   | 缺点                             |
| :------------------------------------- | :------------------------------- |
| 无需配置模拟条件, 完全还原真实场景     | 影响真实用户的访问性能及流量消耗 |
| 不存在登录等需要额外解决的场景         | 无法采集硬件相关指标             |
| 数据样本足够庞大, 可以减少统计误差     | 无法采集完整的资源加载瀑布图     |
| 新年数据可与其它数据关联, 产生更大价值 | 无法可视化展示加载过程           |

:::tip[SYN vs RUM]

| 对比项         | 合成监控               | 真实用户监控               |
| :------------- | :--------------------- | :------------------------- |
| 实现难度及成本 | 较低                   | 较高                       |
| 采集数据丰富度 | 丰富                   | 基础                       |
| 数据样本量     | 较小                   | 大(视业务体量)             |
| 适合场景       | 定性分析, 小数据量分析 | 定量分析, 业务数据深度挖掘 |

:::

## Methods [#methods]

在真实用户性能数据采集时, 要关注四个方面的东西:

- 使用标准的 API.
- 定义合适的指标.
- 采集正确的数据.
- 上报关联的维度.

## APIs [#apis]

采集性能数据时先抹平 Navigation Timing spec 差异
优先使用 PerformanceTimeline API
(在复杂场景, 亦可考虑优先使用 PerformanceObserver):

- 重定向耗时 = redirectEnd - redirectStart.
- DNS 查询耗时 = domainLookupEnd - domainLookupStart.
- TCP 链接耗时 = connectEnd - connectStart.
- HTTP 请求耗时 = responseEnd - responseStart.
- 解析 DOM 树耗时 = domComplete - domInteractive.
- 白屏时间 = responseStart - navigationStart.
- DOMReady 时间 = domContentLoadedEventEnd - navigationStart.
- onload 时间 = loadEventEnd - navigationStart.

## Statistics [#statistics]

First Meaningful Paint: 首次有效渲染时长,
它的一个核心的想法是渲染并不一定代表着用户看到了主要内容,
Load 也不一定代表用户看到主要内容.
假设当一个网页的 DOM 结构发生剧烈的变化的时候,
就是这个网页主要内容出现的时候,
那么在这样的一个时间点上,
就是用户看到主要内容的一个时间点.

它的优点是相对校准的估算出内容渲染时间, 贴近用户感知.
但缺点是无原生 API 支持, 算法推导时 DOM 节点含权重.

- First Paint (FP): 0 ~ 1 ~ 2.5s.
- First Meaningful Paint (FMP)
- First Contentful Paint (FCP): 0 ~ 2 ~ 4s.
- Largest Contentful Paint (LCP): 0 ~ 2.5 ~ 4s.
- Interaction to Next Paint (INP): 0 ~ 0.2 ~ 0.5s.
- Cumulative Layout Shift (CLS): 0 ~ 0.1 ~ 0.25.
- Time to Interactive (TTI): 0 ~ 3.8 ~ 7.3s.

## Reporting [#reporting]

不同的页面操作/页面打开方式/浏览器环境都会对我们页面加载的性能会有影响,
需要上报这些维度的数据, 以便深入性能分析:

- 当前页面是否可见.
- 页面加载方式: 直接打开/刷新打开/前进后退打开.
- 是否启用 HTTP2.
- 是否启用 Service Worker.

解决上报对性能的影响问题有以下方案:

- 延迟合并上报: 延迟到 \`onload\` 事件后, 并合并多个上报请求.
- 使用 [Beacon API](https://developer.mozilla.org/docs/Web/API/Beacon_API):
  - Sent reliably (even if page unload).
  - Sent asynchronously.
  - Not impact loading of next page.
- 使用 \`post\` 上报.
- Prefer \`visibilitychange\`/\`pagehide\` event.
  \`unload\`/\`beforeunload\` event not precise for mobile users:
  e.g. switch to another app not trigger \`unload\` event.

\`\`\`ts
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM 挂载时间: ', Date.now() - timerStart)

  // 性能日志上报...
})

window.addEventListener('load', () => {
  console.log('所有资源加载完成时间: ', Date.now() - timerStart)

  // 性能日志上报...
})

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    const obj = { user: 1 }
    const blob = new Blob([JSON.stringify(obj, null, 2)], {
      type: 'application/json',
    })
    navigator.sendBeacon('/log', blob)
  }
})
\`\`\`

### Image Beacon [#image-beacon]

使用 \`GIF\` 图片进行前端监控上报:

- 跨域友好: \`img\` 天然支持跨域.
- 节省网络资源:
  - 图片请求不占用 AJAX 请求限额.
  - \`GIF\` 简单安全, 体积小, 对网页内容几乎无影响,
    相较 \`BMP\`/\`PNG\`, 可以节约 \`41%\`/\`35%\` 网络资源.
- 不会阻塞页面加载, 不影响用户体验:
  只需 \`new Image()\` 对象,
  通过 \`onerror\` 和 \`onload\` 事件来检测发送状态,
  一般情况下无需 \`append\` 到 \`DOM\` 中.

\`\`\`ts
const thisPage = window.location.href
const referringPage = document.referrer ? document.referrer : 'none'
const beacon = new Image()
beacon.src = \`http://www.example.com/logger/beacon.gif?page=\${encodeURI(thisPage)}&ref=\${encodeURI(referringPage)}\`
\`\`\`

## References [#references]

- Performance monitoring data collection and report [case](https://zhuanlan.zhihu.com/p/420330110).
- Performance monitoring real world [case](https://juejin.cn/post/7078512301665419295).
- Dangerous performance cheating [hacks](https://performance.shopify.com/blogs/blog/don-t-get-scammed-by-fake-performance-experts-and-apps).
`:null}var a=e=>[{content:`前端性能监控分为两种方式,
一种叫做合成监控 (Synthetic Monitoring, SYN),
另一种是真实用户监控 (Real User Monitoring, RUM).`},{content:`Synthetic`,id:`synthetic`},{content:`在一个模拟场景里, 去提交一个需要做性能审计的页面,
通过一系列的工具/规则去运行你的页面, 提取一些性能指标, 得出一个审计报告.`},{content:`常见的工具有 Google 的 Lighthouse, WebPageTest, PageSpeed 等`},{content:`| 优点   | 缺点         |
| ---- | ---------- |
| 实现简单 | 无法还原全部真实场景 |`,table:`table-0`},{content:`| 优点                   | 缺点          |
| -------------------- | ----------- |
| 能采集到丰富的数据, 如硬件指标或瀑布图 | 登录等场景需要额外解决 |`,table:`table-0`},{content:`| 优点           | 缺点       |
| ------------ | -------- |
| 不影响真实用户的访问性能 | 单次数据不够稳定 |`,table:`table-0`},{content:`| 优点                  | 缺点              |
| ------------------- | --------------- |
| 可以提供页面加载幻灯片等可视化分析途径 | 数据量较小, 无法发挥更大价值 |`,table:`table-0`},{content:`Real User`,id:`real-user`},{content:`用户在页面访问之后就会产生各种各样的性能指标,
之后会将这些性能指标上传的我们的日志服务器上,
进行数据的提起清洗加工,
最后在监控平台上进行展示和分析的一个过程.`},{content:`真实用户监控的优缺点`},{content:`| 优点                 | 缺点               |
| ------------------ | ---------------- |
| 无需配置模拟条件, 完全还原真实场景 | 影响真实用户的访问性能及流量消耗 |`,table:`table-1`},{content:`| 优点              | 缺点         |
| --------------- | ---------- |
| 不存在登录等需要额外解决的场景 | 无法采集硬件相关指标 |`,table:`table-1`},{content:`| 优点                 | 缺点             |
| ------------------ | -------------- |
| 数据样本足够庞大, 可以减少统计误差 | 无法采集完整的资源加载瀑布图 |`,table:`table-1`},{content:`| 优点                   | 缺点          |
| -------------------- | ----------- |
| 新年数据可与其它数据关联, 产生更大价值 | 无法可视化展示加载过程 |`,table:`table-1`},{content:`| 对比项     | 合成监控 | 真实用户监控 |
| ------- | ---- | ------ |
| 实现难度及成本 | 较低   | 较高     |`,table:`table-2`},{content:`| 对比项     | 合成监控 | 真实用户监控 |
| ------- | ---- | ------ |
| 采集数据丰富度 | 丰富   | 基础     |`,table:`table-2`},{content:`| 对比项   | 合成监控 | 真实用户监控   |
| ----- | ---- | -------- |
| 数据样本量 | 较小   | 大(视业务体量) |`,table:`table-2`},{content:`| 对比项  | 合成监控         | 真实用户监控         |
| ---- | ------------ | -------------- |
| 适合场景 | 定性分析, 小数据量分析 | 定量分析, 业务数据深度挖掘 |`,table:`table-2`},{content:`Methods`,id:`methods`},{content:`在真实用户性能数据采集时, 要关注四个方面的东西:`},{content:`使用标准的 API.`},{content:`定义合适的指标.`},{content:`采集正确的数据.`},{content:`上报关联的维度.`},{content:`APIs`,id:`apis`},{content:`采集性能数据时先抹平 Navigation Timing spec 差异
优先使用 PerformanceTimeline API
(在复杂场景, 亦可考虑优先使用 PerformanceObserver):`},{content:`重定向耗时 = redirectEnd - redirectStart.`},{content:`DNS 查询耗时 = domainLookupEnd - domainLookupStart.`},{content:`TCP 链接耗时 = connectEnd - connectStart.`},{content:`HTTP 请求耗时 = responseEnd - responseStart.`},{content:`解析 DOM 树耗时 = domComplete - domInteractive.`},{content:`白屏时间 = responseStart - navigationStart.`},{content:`DOMReady 时间 = domContentLoadedEventEnd - navigationStart.`},{content:`onload 时间 = loadEventEnd - navigationStart.`},{content:`Statistics`,id:`statistics`},{content:`First Meaningful Paint: 首次有效渲染时长,
它的一个核心的想法是渲染并不一定代表着用户看到了主要内容,
Load 也不一定代表用户看到主要内容.
假设当一个网页的 DOM 结构发生剧烈的变化的时候,
就是这个网页主要内容出现的时候,
那么在这样的一个时间点上,
就是用户看到主要内容的一个时间点.`},{content:`它的优点是相对校准的估算出内容渲染时间, 贴近用户感知.
但缺点是无原生 API 支持, 算法推导时 DOM 节点含权重.`},{content:`First Paint (FP): 0 ~ 1 ~ 2.5s.`},{content:`First Meaningful Paint (FMP)`},{content:`First Contentful Paint (FCP): 0 ~ 2 ~ 4s.`},{content:`Largest Contentful Paint (LCP): 0 ~ 2.5 ~ 4s.`},{content:`Interaction to Next Paint (INP): 0 ~ 0.2 ~ 0.5s.`},{content:`Cumulative Layout Shift (CLS): 0 ~ 0.1 ~ 0.25.`},{content:`Time to Interactive (TTI): 0 ~ 3.8 ~ 7.3s.`},{content:`Reporting`,id:`reporting`},{content:`不同的页面操作/页面打开方式/浏览器环境都会对我们页面加载的性能会有影响,
需要上报这些维度的数据, 以便深入性能分析:`},{content:`当前页面是否可见.`},{content:`页面加载方式: 直接打开/刷新打开/前进后退打开.`},{content:`是否启用 HTTP2.`},{content:`是否启用 Service Worker.`},{content:`解决上报对性能的影响问题有以下方案:`},{content:"延迟合并上报: 延迟到 `onload` 事件后, 并合并多个上报请求."},{content:`使用 Beacon API:`},{content:`Sent reliably (even if page unload).`},{content:`Sent asynchronously.`},{content:`Not impact loading of next page.`},{content:"使用 `post` 上报."},{content:"Prefer `visibilitychange`/`pagehide` event.\n`unload`/`beforeunload` event not precise for mobile users:\ne.g. switch to another app not trigger `unload` event."},{content:`Image Beacon`,id:`image-beacon`},{content:"使用 `GIF` 图片进行前端监控上报:"},{content:"跨域友好: `img` 天然支持跨域."},{content:`节省网络资源:`},{content:`图片请求不占用 AJAX 请求限额.`},{content:"`GIF` 简单安全, 体积小, 对网页内容几乎无影响,\n相较 `BMP`/`PNG`, 可以节约 `41%`/`35%` 网络资源."},{content:"不会阻塞页面加载, 不影响用户体验:\n只需 `new Image()` 对象,\n通过 `onerror` 和 `onload` 事件来检测发送状态,\n一般情况下无需 `append` 到 `DOM` 中."},{content:`References`,id:`references`},{content:`Performance monitoring data collection and report case.`},{content:`Performance monitoring real world case.`},{content:`Dangerous performance cheating hacks.`}],o=e=>[{depth:2,url:`#synthetic`,title:n.jsx(n.Fragment,{children:`Synthetic`})},{depth:2,url:`#real-user`,title:n.jsx(n.Fragment,{children:`Real User`})},{depth:2,url:`#methods`,title:n.jsx(n.Fragment,{children:`Methods`})},{depth:2,url:`#apis`,title:n.jsx(n.Fragment,{children:`APIs`})},{depth:2,url:`#statistics`,title:n.jsx(n.Fragment,{children:`Statistics`})},{depth:2,url:`#reporting`,title:n.jsx(n.Fragment,{children:`Reporting`})},{depth:3,url:`#image-beacon`,title:n.jsx(n.Fragment,{children:`Image Beacon`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`前端性能监控分为两种方式,
一种叫做合成监控 (Synthetic Monitoring, SYN),
另一种是真实用户监控 (Real User Monitoring, RUM).`}),`
`,n.jsx(t.h2,{id:`synthetic`,children:`Synthetic`}),`
`,n.jsx(t.p,{children:`在一个模拟场景里, 去提交一个需要做性能审计的页面,
通过一系列的工具/规则去运行你的页面, 提取一些性能指标, 得出一个审计报告.`}),`
`,n.jsx(t.p,{children:`常见的工具有 Google 的 Lighthouse, WebPageTest, PageSpeed 等`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`优点`}),n.jsx(t.th,{style:{textAlign:`center`},children:`缺点`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`实现简单`}),n.jsx(t.td,{style:{textAlign:`center`},children:`无法还原全部真实场景`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`能采集到丰富的数据, 如硬件指标或瀑布图`}),n.jsx(t.td,{style:{textAlign:`center`},children:`登录等场景需要额外解决`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`不影响真实用户的访问性能`}),n.jsx(t.td,{style:{textAlign:`center`},children:`单次数据不够稳定`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`可以提供页面加载幻灯片等可视化分析途径`}),n.jsx(t.td,{style:{textAlign:`center`},children:`数据量较小, 无法发挥更大价值`})]})]})]}),`
`,n.jsx(t.h2,{id:`real-user`,children:`Real User`}),`
`,n.jsx(t.p,{children:`用户在页面访问之后就会产生各种各样的性能指标,
之后会将这些性能指标上传的我们的日志服务器上,
进行数据的提起清洗加工,
最后在监控平台上进行展示和分析的一个过程.`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`真实用户监控的优缺点`}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`优点`}),n.jsx(t.th,{style:{textAlign:`left`},children:`缺点`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`无需配置模拟条件, 完全还原真实场景`}),n.jsx(t.td,{style:{textAlign:`left`},children:`影响真实用户的访问性能及流量消耗`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`不存在登录等需要额外解决的场景`}),n.jsx(t.td,{style:{textAlign:`left`},children:`无法采集硬件相关指标`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`数据样本足够庞大, 可以减少统计误差`}),n.jsx(t.td,{style:{textAlign:`left`},children:`无法采集完整的资源加载瀑布图`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`新年数据可与其它数据关联, 产生更大价值`}),n.jsx(t.td,{style:{textAlign:`left`},children:`无法可视化展示加载过程`})]})]})]}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`SYN vs RUM`}),n.jsx(i,{children:n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`对比项`}),n.jsx(t.th,{style:{textAlign:`left`},children:`合成监控`}),n.jsx(t.th,{style:{textAlign:`left`},children:`真实用户监控`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`实现难度及成本`}),n.jsx(t.td,{style:{textAlign:`left`},children:`较低`}),n.jsx(t.td,{style:{textAlign:`left`},children:`较高`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`采集数据丰富度`}),n.jsx(t.td,{style:{textAlign:`left`},children:`丰富`}),n.jsx(t.td,{style:{textAlign:`left`},children:`基础`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`数据样本量`}),n.jsx(t.td,{style:{textAlign:`left`},children:`较小`}),n.jsx(t.td,{style:{textAlign:`left`},children:`大(视业务体量)`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`适合场景`}),n.jsx(t.td,{style:{textAlign:`left`},children:`定性分析, 小数据量分析`}),n.jsx(t.td,{style:{textAlign:`left`},children:`定量分析, 业务数据深度挖掘`})]})]})]})})]}),`
`,n.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,n.jsx(t.p,{children:`在真实用户性能数据采集时, 要关注四个方面的东西:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`使用标准的 API.`}),`
`,n.jsx(t.li,{children:`定义合适的指标.`}),`
`,n.jsx(t.li,{children:`采集正确的数据.`}),`
`,n.jsx(t.li,{children:`上报关联的维度.`}),`
`]}),`
`,n.jsx(t.h2,{id:`apis`,children:`APIs`}),`
`,n.jsx(t.p,{children:`采集性能数据时先抹平 Navigation Timing spec 差异
优先使用 PerformanceTimeline API
(在复杂场景, 亦可考虑优先使用 PerformanceObserver):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`重定向耗时 = redirectEnd - redirectStart.`}),`
`,n.jsx(t.li,{children:`DNS 查询耗时 = domainLookupEnd - domainLookupStart.`}),`
`,n.jsx(t.li,{children:`TCP 链接耗时 = connectEnd - connectStart.`}),`
`,n.jsx(t.li,{children:`HTTP 请求耗时 = responseEnd - responseStart.`}),`
`,n.jsx(t.li,{children:`解析 DOM 树耗时 = domComplete - domInteractive.`}),`
`,n.jsx(t.li,{children:`白屏时间 = responseStart - navigationStart.`}),`
`,n.jsx(t.li,{children:`DOMReady 时间 = domContentLoadedEventEnd - navigationStart.`}),`
`,n.jsx(t.li,{children:`onload 时间 = loadEventEnd - navigationStart.`}),`
`]}),`
`,n.jsx(t.h2,{id:`statistics`,children:`Statistics`}),`
`,n.jsx(t.p,{children:`First Meaningful Paint: 首次有效渲染时长,
它的一个核心的想法是渲染并不一定代表着用户看到了主要内容,
Load 也不一定代表用户看到主要内容.
假设当一个网页的 DOM 结构发生剧烈的变化的时候,
就是这个网页主要内容出现的时候,
那么在这样的一个时间点上,
就是用户看到主要内容的一个时间点.`}),`
`,n.jsx(t.p,{children:`它的优点是相对校准的估算出内容渲染时间, 贴近用户感知.
但缺点是无原生 API 支持, 算法推导时 DOM 节点含权重.`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`First Paint (FP): 0 ~ 1 ~ 2.5s.`}),`
`,n.jsx(t.li,{children:`First Meaningful Paint (FMP)`}),`
`,n.jsx(t.li,{children:`First Contentful Paint (FCP): 0 ~ 2 ~ 4s.`}),`
`,n.jsx(t.li,{children:`Largest Contentful Paint (LCP): 0 ~ 2.5 ~ 4s.`}),`
`,n.jsx(t.li,{children:`Interaction to Next Paint (INP): 0 ~ 0.2 ~ 0.5s.`}),`
`,n.jsx(t.li,{children:`Cumulative Layout Shift (CLS): 0 ~ 0.1 ~ 0.25.`}),`
`,n.jsx(t.li,{children:`Time to Interactive (TTI): 0 ~ 3.8 ~ 7.3s.`}),`
`]}),`
`,n.jsx(t.h2,{id:`reporting`,children:`Reporting`}),`
`,n.jsx(t.p,{children:`不同的页面操作/页面打开方式/浏览器环境都会对我们页面加载的性能会有影响,
需要上报这些维度的数据, 以便深入性能分析:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`当前页面是否可见.`}),`
`,n.jsx(t.li,{children:`页面加载方式: 直接打开/刷新打开/前进后退打开.`}),`
`,n.jsx(t.li,{children:`是否启用 HTTP2.`}),`
`,n.jsx(t.li,{children:`是否启用 Service Worker.`}),`
`]}),`
`,n.jsx(t.p,{children:`解决上报对性能的影响问题有以下方案:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`延迟合并上报: 延迟到 `,n.jsx(t.code,{children:`onload`}),` 事件后, 并合并多个上报请求.`]}),`
`,n.jsxs(t.li,{children:[`使用 `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/API/Beacon_API`,children:`Beacon API`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Sent reliably (even if page unload).`}),`
`,n.jsx(t.li,{children:`Sent asynchronously.`}),`
`,n.jsx(t.li,{children:`Not impact loading of next page.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`使用 `,n.jsx(t.code,{children:`post`}),` 上报.`]}),`
`,n.jsxs(t.li,{children:[`Prefer `,n.jsx(t.code,{children:`visibilitychange`}),`/`,n.jsx(t.code,{children:`pagehide`}),` event.
`,n.jsx(t.code,{children:`unload`}),`/`,n.jsx(t.code,{children:`beforeunload`}),` event not precise for mobile users:
e.g. switch to another app not trigger `,n.jsx(t.code,{children:`unload`}),` event.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">addEventListener</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;DOMContentLoaded&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;DOM 挂载时间: &#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Date</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">now</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">timerStart</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 性能日志上报...</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">window</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">addEventListener</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;load&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;所有资源加载完成时间: &#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Date</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">now</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">timerStart</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 性能日志上报...</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">addEventListener</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;visibilitychange&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">visibilityState </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;hidden&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">obj </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">user</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">blob </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Blob</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">([</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">JSON</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">stringify</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">obj</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;application/json&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    })</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    navigator</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sendBeacon</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/log&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">blob</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`image-beacon`,children:`Image Beacon`}),`
`,n.jsxs(t.p,{children:[`使用 `,n.jsx(t.code,{children:`GIF`}),` 图片进行前端监控上报:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`跨域友好: `,n.jsx(t.code,{children:`img`}),` 天然支持跨域.`]}),`
`,n.jsxs(t.li,{children:[`节省网络资源:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`图片请求不占用 AJAX 请求限额.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`GIF`}),` 简单安全, 体积小, 对网页内容几乎无影响,
相较 `,n.jsx(t.code,{children:`BMP`}),`/`,n.jsx(t.code,{children:`PNG`}),`, 可以节约 `,n.jsx(t.code,{children:`41%`}),`/`,n.jsx(t.code,{children:`35%`}),` 网络资源.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`不会阻塞页面加载, 不影响用户体验:
只需 `,n.jsx(t.code,{children:`new Image()`}),` 对象,
通过 `,n.jsx(t.code,{children:`onerror`}),` 和 `,n.jsx(t.code,{children:`onload`}),` 事件来检测发送状态,
一般情况下无需 `,n.jsx(t.code,{children:`append`}),` 到 `,n.jsx(t.code,{children:`DOM`}),` 中.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:'<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">thisPage </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">window</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">location</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">href</span></span>\n<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">referringPage </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">referrer </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">? </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">referrer </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;none&#x27;</span></span>\n<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">beacon </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Image</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>\n<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">beacon</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">src </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">`http://www.example.com/logger/beacon.gif?page=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">${</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">encodeURI</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">thisPage</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&amp;ref=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">${</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">encodeURI</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">referringPage</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">`</span></span>'}})})}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Performance monitoring data collection and report `,n.jsx(t.a,{href:`https://zhuanlan.zhihu.com/p/420330110`,children:`case`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Performance monitoring real world `,n.jsx(t.a,{href:`https://juejin.cn/post/7078512301665419295`,children:`case`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Dangerous performance cheating `,n.jsx(t.a,{href:`https://performance.shopify.com/blogs/blog/don-t-get-scammed-by-fake-performance-experts-and-apps`,children:`hacks`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};