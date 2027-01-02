import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/clean-architecture-DpTPYIEd.png`,i=`/notes/assets/cascading-replication-CXCBmLN4.svg`,a={title:`Architecture`,tags:[`Programming`,`DevOps`,`Design Pattern`,`Architecture`]};function o(e){return t()?n.jsxs(n.Fragment,{children:[`![Clean Architecture](<`,r.src??r,`> "Clean Architecture")

## Domain Driven Design [#domain-driven-design]

### Interface Layer [#interface-layer]

主要负责与外部系统进行交互与通信:

- 做参数的基本处理, 比如入参校验, 回参 DTO 转换 (拆包, 组包)
- Dubbo Services
- RESTful API

### Application Layer [#application-layer]

Application Service 层只是很薄的一层,
它内部并不实现任何逻辑,
只是负责协调和转发 (流程编排),
委派业务动作给更下层的领域层.

### Domain Layer [#domain-layer]

Domain 层是领域模型系统的核心,
负责维护面向对象的领域模型,
几乎全部的业务逻辑都会在这一层实现.
内部主要包含 Entity, ValueObject, Domain Event, Repository.

- \`Controller\` will receive the user’s requests and reply with a structured response.
- \`Service\` will process the user’s request,
  including validations and third-party reporting,
  and will receive data using the repository layer as a source of truth.
- \`Repository\` will function as the application’s source of truth,
  will include the DB and external services queries.

### Infrastructure Layer [#infrastructure-layer]

主要为 Interface, Application 和 Domain 三层提供支撑:

- 封装基础资源服务, 通过依赖注入方式解耦.
- Third-party tools, Message Queue, File, Cache, Database, Search etc.
- 实现仓储接口 DB, 通常真正读写 DB.

## Scalability [#scalability]

- Prefer composites over mixins.
- Always clone objects between components.
- Use namespaced state store modules.
- Write robust tests.
- Interact with REST API via services/SDK.
- Wrap third-party libraries other using them directly:
  - Abstract: changing dependencies without changing interface.
  - Extendability: More obvious route to extending functionality.
- Stability:
  组件结构依赖图中各组件的稳定性指标 I 必须要按其依赖关系方向递减,
  让每个组件的 I 指标都必须大于其所依赖组件的 I 指标,
  \`I = FanOut / (FanOut + FanIn)\`,
  \`I = 0\` 表示不依赖任何模块 (最稳定),
  \`I = 1\` 表示不被任何模块依赖 (最不稳定).

## High Concurrency [#high-concurrency]

### Code Layer [#code-layer]

- Mutex Performance
- Database Caches
- Update Merge
- BloomFilter
- Asynchronous
- Multi-Thread

### DataBase Layer [#database-layer]

- Table structure design.
- Index design.
- Query optimization: 避免复杂的多表连接.
- Read and write separation: 主从复制, Write-Ahead Logging (WAL).
- Data sharding and data partition: split table.
- Hot data cache.

[![Cascading Replication](<`,i.src??i,`>)](https://openai.com/index/scaling-postgresql)

### Architecture Layer [#architecture-layer]

- Microservices
- Scale Friendly
- FailFast
- Data PreFetch
- Multi-Level Caches

## High Availability [#high-availability]

### Resource Isolation [#resource-isolation]

### Load Balance [#load-balance]

- Hardware Load Balance
- Software Load Balance
- Load Balance Algorithms:
  Random, RoundRobin, WeightRoundRobin, ConsistentHash
- Error Machines Auto Detection
- Error Services Auto Retirement
- Services Retry Automation
- Recovery Services Auto Detection

### Idempotence [#idempotence]

在编程中一个幂等操作的特点是其任意多次执行所产生的影响均与一次执行的影响相同.

- Mutex
- Key Index
- Token
- Data Version
- State Machine

### CAP [#cap]

A distributed system to simultaneously provide
more than two out of the following three guarantees:

- Consistency:
  Every read receives the most recent write or an error.
- Availability:
  Every request receives a (non-error) response,
  without the guarantee that it contains the most recent write.
- Partition tolerance:
  The system continues to operate
  despite an arbitrary number of messages
  being dropped (or delayed) by the network between nodes.

### 服务熔断 [#服务熔断]

当下游服务不可用或响应过慢时, 上游服务停止调用该服务,
直接快速失败并返回默认响应或执行降级逻辑, 从而保护系统整体可用性.

### 服务限流 [#服务限流]

#### 算法 [#算法]

一定程度上可以参考计算机网络拥塞控制算法:

- 计数器固定窗口限流:
  单位时间内达到阈值后开始限流, 单位时间后重新计数.
  窗口临界处流量过大, 导致服务不可用.
- 滑动窗口限流:
  在固定窗口限流基础上, 将窗口向右滑动.
- 漏斗限流:
  未满前可进入, 满则拒绝.
  可以平滑流量, 无法解决突发流量.
- 令牌桶限流:
  在漏斗限流基础上, 以恒定速率产生令牌.
  拥有令牌可进入, 无则拒绝.
  可以平滑流量, 可以容忍突发流量.

#### 策略 [#策略]

- 服务拒绝
- 延时处理
- 请求分级
- 监控预警
- 动态限流
- 动态扩容

#### 位置 [#位置]

- 接入层限流: 通过 Nginx/API Router 对 DNS/IP 限流.
- 应用限流: 每个服务拥有自己的集群限流服务.
- 基础服务限流: 对消息队列/数据库限流.

### 服务降级 [#服务降级]

服务器压力剧增时, 根据业务优先级对非核心服务或页面采用策略性处理,
如直接返回兜底数据 (fallback) 或拒绝请求, 从而释放资源保证核心功能稳定.

## References [#references]

- Frontend domain driven design [guide](https://dev.to/bespoyasov/clean-architecture-on-frontend-4311).
- Scalable React project structure [guide](https://github.com/developerway/example-react-project).
- Nest.js clean architecture [template](https://medium.com/@jonathan.pretre91/clean-architecture-with-nestjs-e089cef65045).
- Domain driven design layout in [Golang](https://github.com/lupguo/ddd-layout).
- Scaling PostgreSQL to [millions of QPS](https://openai.com/index/scaling-postgresql).
- Scaling a system [from 0 to 10 million users](https://blog.algomaster.io/p/scaling-a-system-from-0-to-10-million-users).
`]}):null}var s=e=>[{content:`Domain Driven Design`,id:`domain-driven-design`},{content:`Interface Layer`,id:`interface-layer`},{content:`主要负责与外部系统进行交互与通信:`},{content:`做参数的基本处理, 比如入参校验, 回参 DTO 转换 (拆包, 组包)`},{content:`Dubbo Services`},{content:`RESTful API`},{content:`Application Layer`,id:`application-layer`},{content:`Application Service 层只是很薄的一层,
它内部并不实现任何逻辑,
只是负责协调和转发 (流程编排),
委派业务动作给更下层的领域层.`},{content:`Domain Layer`,id:`domain-layer`},{content:`Domain 层是领域模型系统的核心,
负责维护面向对象的领域模型,
几乎全部的业务逻辑都会在这一层实现.
内部主要包含 Entity, ValueObject, Domain Event, Repository.`},{content:"`Controller` will receive the user’s requests and reply with a structured response."},{content:`\`Service\` will process the user’s request,
including validations and third-party reporting,
and will receive data using the repository layer as a source of truth.`},{content:"`Repository` will function as the application’s source of truth,\nwill include the DB and external services queries."},{content:`Infrastructure Layer`,id:`infrastructure-layer`},{content:`主要为 Interface, Application 和 Domain 三层提供支撑:`},{content:`封装基础资源服务, 通过依赖注入方式解耦.`},{content:`Third-party tools, Message Queue, File, Cache, Database, Search etc.`},{content:`实现仓储接口 DB, 通常真正读写 DB.`},{content:`Scalability`,id:`scalability`},{content:`Prefer composites over mixins.`},{content:`Always clone objects between components.`},{content:`Use namespaced state store modules.`},{content:`Write robust tests.`},{content:`Interact with REST API via services/SDK.`},{content:`Wrap third-party libraries other using them directly:`},{content:`Abstract: changing dependencies without changing interface.`},{content:`Extendability: More obvious route to extending functionality.`},{content:"Stability:\n组件结构依赖图中各组件的稳定性指标 I 必须要按其依赖关系方向递减,\n让每个组件的 I 指标都必须大于其所依赖组件的 I 指标,\n`I = FanOut / (FanOut + FanIn)`,\n`I = 0` 表示不依赖任何模块 (最稳定),\n`I = 1` 表示不被任何模块依赖 (最不稳定)."},{content:`High Concurrency`,id:`high-concurrency`},{content:`Code Layer`,id:`code-layer`},{content:`Mutex Performance`},{content:`Database Caches`},{content:`Update Merge`},{content:`BloomFilter`},{content:`Asynchronous`},{content:`Multi-Thread`},{content:`DataBase Layer`,id:`database-layer`},{content:`Table structure design.`},{content:`Index design.`},{content:`Query optimization: 避免复杂的多表连接.`},{content:`Read and write separation: 主从复制, Write-Ahead Logging (WAL).`},{content:`Data sharding and data partition: split table.`},{content:`Hot data cache.`},{content:`Architecture Layer`,id:`architecture-layer`},{content:`Microservices`},{content:`Scale Friendly`},{content:`FailFast`},{content:`Data PreFetch`},{content:`Multi-Level Caches`},{content:`High Availability`,id:`high-availability`},{content:`Resource Isolation`,id:`resource-isolation`},{content:`Load Balance`,id:`load-balance`},{content:`Hardware Load Balance`},{content:`Software Load Balance`},{content:`Load Balance Algorithms:
Random, RoundRobin, WeightRoundRobin, ConsistentHash`},{content:`Error Machines Auto Detection`},{content:`Error Services Auto Retirement`},{content:`Services Retry Automation`},{content:`Recovery Services Auto Detection`},{content:`Idempotence`,id:`idempotence`},{content:`在编程中一个幂等操作的特点是其任意多次执行所产生的影响均与一次执行的影响相同.`},{content:`Mutex`},{content:`Key Index`},{content:`Token`},{content:`Data Version`},{content:`State Machine`},{content:`CAP`,id:`cap`},{content:`A distributed system to simultaneously provide
more than two out of the following three guarantees:`},{content:`Consistency:
Every read receives the most recent write or an error.`},{content:`Availability:
Every request receives a (non-error) response,
without the guarantee that it contains the most recent write.`},{content:`Partition tolerance:
The system continues to operate
despite an arbitrary number of messages
being dropped (or delayed) by the network between nodes.`},{content:`服务熔断`,id:`服务熔断`},{content:`当下游服务不可用或响应过慢时, 上游服务停止调用该服务,
直接快速失败并返回默认响应或执行降级逻辑, 从而保护系统整体可用性.`},{content:`服务限流`,id:`服务限流`},{content:`算法`,id:`算法`},{content:`一定程度上可以参考计算机网络拥塞控制算法:`},{content:`计数器固定窗口限流:
单位时间内达到阈值后开始限流, 单位时间后重新计数.
窗口临界处流量过大, 导致服务不可用.`},{content:`滑动窗口限流:
在固定窗口限流基础上, 将窗口向右滑动.`},{content:`漏斗限流:
未满前可进入, 满则拒绝.
可以平滑流量, 无法解决突发流量.`},{content:`令牌桶限流:
在漏斗限流基础上, 以恒定速率产生令牌.
拥有令牌可进入, 无则拒绝.
可以平滑流量, 可以容忍突发流量.`},{content:`策略`,id:`策略`},{content:`服务拒绝`},{content:`延时处理`},{content:`请求分级`},{content:`监控预警`},{content:`动态限流`},{content:`动态扩容`},{content:`位置`,id:`位置`},{content:`接入层限流: 通过 Nginx/API Router 对 DNS/IP 限流.`},{content:`应用限流: 每个服务拥有自己的集群限流服务.`},{content:`基础服务限流: 对消息队列/数据库限流.`},{content:`服务降级`,id:`服务降级`},{content:`服务器压力剧增时, 根据业务优先级对非核心服务或页面采用策略性处理,
如直接返回兜底数据 (fallback) 或拒绝请求, 从而释放资源保证核心功能稳定.`},{content:`References`,id:`references`},{content:`Frontend domain driven design guide.`},{content:`Scalable React project structure guide.`},{content:`Nest.js clean architecture template.`},{content:`Domain driven design layout in Golang.`},{content:`Scaling PostgreSQL to millions of QPS.`},{content:`Scaling a system from 0 to 10 million users.`}],c=e=>[{depth:2,url:`#domain-driven-design`,title:n.jsx(n.Fragment,{children:`Domain Driven Design`})},{depth:3,url:`#interface-layer`,title:n.jsx(n.Fragment,{children:`Interface Layer`})},{depth:3,url:`#application-layer`,title:n.jsx(n.Fragment,{children:`Application Layer`})},{depth:3,url:`#domain-layer`,title:n.jsx(n.Fragment,{children:`Domain Layer`})},{depth:3,url:`#infrastructure-layer`,title:n.jsx(n.Fragment,{children:`Infrastructure Layer`})},{depth:2,url:`#scalability`,title:n.jsx(n.Fragment,{children:`Scalability`})},{depth:2,url:`#high-concurrency`,title:n.jsx(n.Fragment,{children:`High Concurrency`})},{depth:3,url:`#code-layer`,title:n.jsx(n.Fragment,{children:`Code Layer`})},{depth:3,url:`#database-layer`,title:n.jsx(n.Fragment,{children:`DataBase Layer`})},{depth:3,url:`#architecture-layer`,title:n.jsx(n.Fragment,{children:`Architecture Layer`})},{depth:2,url:`#high-availability`,title:n.jsx(n.Fragment,{children:`High Availability`})},{depth:3,url:`#resource-isolation`,title:n.jsx(n.Fragment,{children:`Resource Isolation`})},{depth:3,url:`#load-balance`,title:n.jsx(n.Fragment,{children:`Load Balance`})},{depth:3,url:`#idempotence`,title:n.jsx(n.Fragment,{children:`Idempotence`})},{depth:3,url:`#cap`,title:n.jsx(n.Fragment,{children:`CAP`})},{depth:3,url:`#服务熔断`,title:n.jsx(n.Fragment,{children:`服务熔断`})},{depth:3,url:`#服务限流`,title:n.jsx(n.Fragment,{children:`服务限流`})},{depth:4,url:`#算法`,title:n.jsx(n.Fragment,{children:`算法`})},{depth:4,url:`#策略`,title:n.jsx(n.Fragment,{children:`策略`})},{depth:4,url:`#位置`,title:n.jsx(n.Fragment,{children:`位置`})},{depth:3,url:`#服务降级`,title:n.jsx(n.Fragment,{children:`服务降级`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function l(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:n.jsx(t.img,{alt:`Clean Architecture`,src:r,title:`Clean Architecture`})}),`
`,n.jsx(t.h2,{id:`domain-driven-design`,children:`Domain Driven Design`}),`
`,n.jsx(t.h3,{id:`interface-layer`,children:`Interface Layer`}),`
`,n.jsx(t.p,{children:`主要负责与外部系统进行交互与通信:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`做参数的基本处理, 比如入参校验, 回参 DTO 转换 (拆包, 组包)`}),`
`,n.jsx(t.li,{children:`Dubbo Services`}),`
`,n.jsx(t.li,{children:`RESTful API`}),`
`]}),`
`,n.jsx(t.h3,{id:`application-layer`,children:`Application Layer`}),`
`,n.jsx(t.p,{children:`Application Service 层只是很薄的一层,
它内部并不实现任何逻辑,
只是负责协调和转发 (流程编排),
委派业务动作给更下层的领域层.`}),`
`,n.jsx(t.h3,{id:`domain-layer`,children:`Domain Layer`}),`
`,n.jsx(t.p,{children:`Domain 层是领域模型系统的核心,
负责维护面向对象的领域模型,
几乎全部的业务逻辑都会在这一层实现.
内部主要包含 Entity, ValueObject, Domain Event, Repository.`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Controller`}),` will receive the user’s requests and reply with a structured response.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Service`}),` will process the user’s request,
including validations and third-party reporting,
and will receive data using the repository layer as a source of truth.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Repository`}),` will function as the application’s source of truth,
will include the DB and external services queries.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`infrastructure-layer`,children:`Infrastructure Layer`}),`
`,n.jsx(t.p,{children:`主要为 Interface, Application 和 Domain 三层提供支撑:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`封装基础资源服务, 通过依赖注入方式解耦.`}),`
`,n.jsx(t.li,{children:`Third-party tools, Message Queue, File, Cache, Database, Search etc.`}),`
`,n.jsx(t.li,{children:`实现仓储接口 DB, 通常真正读写 DB.`}),`
`]}),`
`,n.jsx(t.h2,{id:`scalability`,children:`Scalability`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Prefer composites over mixins.`}),`
`,n.jsx(t.li,{children:`Always clone objects between components.`}),`
`,n.jsx(t.li,{children:`Use namespaced state store modules.`}),`
`,n.jsx(t.li,{children:`Write robust tests.`}),`
`,n.jsx(t.li,{children:`Interact with REST API via services/SDK.`}),`
`,n.jsxs(t.li,{children:[`Wrap third-party libraries other using them directly:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Abstract: changing dependencies without changing interface.`}),`
`,n.jsx(t.li,{children:`Extendability: More obvious route to extending functionality.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Stability:
组件结构依赖图中各组件的稳定性指标 I 必须要按其依赖关系方向递减,
让每个组件的 I 指标都必须大于其所依赖组件的 I 指标,
`,n.jsx(t.code,{children:`I = FanOut / (FanOut + FanIn)`}),`,
`,n.jsx(t.code,{children:`I = 0`}),` 表示不依赖任何模块 (最稳定),
`,n.jsx(t.code,{children:`I = 1`}),` 表示不被任何模块依赖 (最不稳定).`]}),`
`]}),`
`,n.jsx(t.h2,{id:`high-concurrency`,children:`High Concurrency`}),`
`,n.jsx(t.h3,{id:`code-layer`,children:`Code Layer`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Mutex Performance`}),`
`,n.jsx(t.li,{children:`Database Caches`}),`
`,n.jsx(t.li,{children:`Update Merge`}),`
`,n.jsx(t.li,{children:`BloomFilter`}),`
`,n.jsx(t.li,{children:`Asynchronous`}),`
`,n.jsx(t.li,{children:`Multi-Thread`}),`
`]}),`
`,n.jsx(t.h3,{id:`database-layer`,children:`DataBase Layer`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Table structure design.`}),`
`,n.jsx(t.li,{children:`Index design.`}),`
`,n.jsx(t.li,{children:`Query optimization: 避免复杂的多表连接.`}),`
`,n.jsx(t.li,{children:`Read and write separation: 主从复制, Write-Ahead Logging (WAL).`}),`
`,n.jsx(t.li,{children:`Data sharding and data partition: split table.`}),`
`,n.jsx(t.li,{children:`Hot data cache.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://openai.com/index/scaling-postgresql`,children:n.jsx(t.img,{alt:`Cascading Replication`,src:i})})}),`
`,n.jsx(t.h3,{id:`architecture-layer`,children:`Architecture Layer`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Microservices`}),`
`,n.jsx(t.li,{children:`Scale Friendly`}),`
`,n.jsx(t.li,{children:`FailFast`}),`
`,n.jsx(t.li,{children:`Data PreFetch`}),`
`,n.jsx(t.li,{children:`Multi-Level Caches`}),`
`]}),`
`,n.jsx(t.h2,{id:`high-availability`,children:`High Availability`}),`
`,n.jsx(t.h3,{id:`resource-isolation`,children:`Resource Isolation`}),`
`,n.jsx(t.h3,{id:`load-balance`,children:`Load Balance`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Hardware Load Balance`}),`
`,n.jsx(t.li,{children:`Software Load Balance`}),`
`,n.jsx(t.li,{children:`Load Balance Algorithms:
Random, RoundRobin, WeightRoundRobin, ConsistentHash`}),`
`,n.jsx(t.li,{children:`Error Machines Auto Detection`}),`
`,n.jsx(t.li,{children:`Error Services Auto Retirement`}),`
`,n.jsx(t.li,{children:`Services Retry Automation`}),`
`,n.jsx(t.li,{children:`Recovery Services Auto Detection`}),`
`]}),`
`,n.jsx(t.h3,{id:`idempotence`,children:`Idempotence`}),`
`,n.jsx(t.p,{children:`在编程中一个幂等操作的特点是其任意多次执行所产生的影响均与一次执行的影响相同.`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Mutex`}),`
`,n.jsx(t.li,{children:`Key Index`}),`
`,n.jsx(t.li,{children:`Token`}),`
`,n.jsx(t.li,{children:`Data Version`}),`
`,n.jsx(t.li,{children:`State Machine`}),`
`]}),`
`,n.jsx(t.h3,{id:`cap`,children:`CAP`}),`
`,n.jsx(t.p,{children:`A distributed system to simultaneously provide
more than two out of the following three guarantees:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Consistency:
Every read receives the most recent write or an error.`}),`
`,n.jsx(t.li,{children:`Availability:
Every request receives a (non-error) response,
without the guarantee that it contains the most recent write.`}),`
`,n.jsx(t.li,{children:`Partition tolerance:
The system continues to operate
despite an arbitrary number of messages
being dropped (or delayed) by the network between nodes.`}),`
`]}),`
`,n.jsx(t.h3,{id:`服务熔断`,children:`服务熔断`}),`
`,n.jsx(t.p,{children:`当下游服务不可用或响应过慢时, 上游服务停止调用该服务,
直接快速失败并返回默认响应或执行降级逻辑, 从而保护系统整体可用性.`}),`
`,n.jsx(t.h3,{id:`服务限流`,children:`服务限流`}),`
`,n.jsx(t.h4,{id:`算法`,children:`算法`}),`
`,n.jsx(t.p,{children:`一定程度上可以参考计算机网络拥塞控制算法:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`计数器固定窗口限流:
单位时间内达到阈值后开始限流, 单位时间后重新计数.
窗口临界处流量过大, 导致服务不可用.`}),`
`,n.jsx(t.li,{children:`滑动窗口限流:
在固定窗口限流基础上, 将窗口向右滑动.`}),`
`,n.jsx(t.li,{children:`漏斗限流:
未满前可进入, 满则拒绝.
可以平滑流量, 无法解决突发流量.`}),`
`,n.jsx(t.li,{children:`令牌桶限流:
在漏斗限流基础上, 以恒定速率产生令牌.
拥有令牌可进入, 无则拒绝.
可以平滑流量, 可以容忍突发流量.`}),`
`]}),`
`,n.jsx(t.h4,{id:`策略`,children:`策略`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`服务拒绝`}),`
`,n.jsx(t.li,{children:`延时处理`}),`
`,n.jsx(t.li,{children:`请求分级`}),`
`,n.jsx(t.li,{children:`监控预警`}),`
`,n.jsx(t.li,{children:`动态限流`}),`
`,n.jsx(t.li,{children:`动态扩容`}),`
`]}),`
`,n.jsx(t.h4,{id:`位置`,children:`位置`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`接入层限流: 通过 Nginx/API Router 对 DNS/IP 限流.`}),`
`,n.jsx(t.li,{children:`应用限流: 每个服务拥有自己的集群限流服务.`}),`
`,n.jsx(t.li,{children:`基础服务限流: 对消息队列/数据库限流.`}),`
`]}),`
`,n.jsx(t.h3,{id:`服务降级`,children:`服务降级`}),`
`,n.jsx(t.p,{children:`服务器压力剧增时, 根据业务优先级对非核心服务或页面采用策略性处理,
如直接返回兜底数据 (fallback) 或拒绝请求, 从而释放资源保证核心功能稳定.`}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Frontend domain driven design `,n.jsx(t.a,{href:`https://dev.to/bespoyasov/clean-architecture-on-frontend-4311`,children:`guide`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Scalable React project structure `,n.jsx(t.a,{href:`https://github.com/developerway/example-react-project`,children:`guide`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Nest.js clean architecture `,n.jsx(t.a,{href:`https://medium.com/@jonathan.pretre91/clean-architecture-with-nestjs-e089cef65045`,children:`template`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Domain driven design layout in `,n.jsx(t.a,{href:`https://github.com/lupguo/ddd-layout`,children:`Golang`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Scaling PostgreSQL to `,n.jsx(t.a,{href:`https://openai.com/index/scaling-postgresql`,children:`millions of QPS`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Scaling a system `,n.jsx(t.a,{href:`https://blog.algomaster.io/p/scaling-a-system-from-0-to-10-million-users`,children:`from 0 to 10 million users`}),`.`]}),`
`]})]})}function u(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(l,{...e})}):l(e)}var d=new Date(1798796683e3);export{o as _markdown,u as default,a as frontmatter,d as lastModified,s as structuredData,c as toc};