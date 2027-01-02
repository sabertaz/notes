import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/ford-fulkerson-algorithm-6TNH_qm4.png`,i={title:`Graph`,tags:[`CS`,`Algorithm`,`Graph`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`## Representation [#representation]

- 邻接链表法
- 邻接矩阵法

### Sparse Matrix [#sparse-matrix]

\`\`\`cpp
unordered_map< int, unordered_map<int, int> > // => (row, (col, val))
\`\`\`

## Topological Sort [#topological-sort]

目标集合: 拓扑排序后集合, 先入顶点高序, 后入顶点低序.

### Kahn [#kahn]

不断将图中入度为 0 的点移入目标集合.

### Depth-First [#depth-first]

当深度遍历至较深处, 并开始回溯时, 将此时访问的顶点加入目标集合(v.f 降序)

## Single-Source Shortest Paths [#single-source-shortest-paths]

\`\`\`cpp
void Relax(int u, int v, int w) {
    if v.d > u.d + w[u][v] {
        v.pi = u;
        v.d = v.pi.d + w[v.pi][v];
    }
}
\`\`\`

### DAG [#dag]

先将图进行拓扑排序(深度优先遍历), 再按照拓扑排序顺序, 依次对每个结点(拓扑排序)的邻接边进行 relax

> a -> b -> c --> d, 且 a--b, a--c, b--d, c--d:
> relax(a, b), relax(a, c), relax(b, d), relax(c, d)

### Bellman-Ford [#bellman-ford]

对每条边进行 n 次(结点总数) relax

### Dijkstra [#dijkstra]

贪心算法: 每次选取不属于 S 集合(white) 且 v.d 最小(gray)的结点, 对其所有邻接边进行 relax, 并将其加入 S 集合(black)

- white: 不属于 S 集合
- gray: 不属于 S 集合 且 v.d 最小
- black: 属于 S 集合

## All-Pairs Shortest Paths [#all-pairs-shortest-paths]

动态规划: l^m(i, j) = min(l^m-1(i, j), min(1 \`<=\` k \`<=\` n)\`{l^m-1(i, k)+w(k, j)}\`)

> m: 中间结点个数

### Floyd-Warshall [#floyd-warshall]

d^k(i, j) = w(i, j), k = 0
| min(d^k-1(i, j), d^k-1(i, k) + d^k-1(k, j)), k >= 1

pi^(i, j) = pi^k-1(i, j) or pi^k-1(k, j)

> k: 中间结点个数

\`\`\`cpp
Matrix floyd_warshall(Matrix W) {
    int n = W.rows;
    Matrix D^0 = W;

    for (int k = 1;k < n+1; k++) {
        D^k = new Matrix(n);

        for (int i = 1; i < n+1; i++) {
            for (int j = 1; j < n+1; J++) {
                d^k[i][j] = min(d^k-1[i][j], d^k-1[i][k]+d^k-1[k][j]);
            }
        }
    }

    return D^n;
}
\`\`\`

## Maximum Flow Problem [#maximum-flow-problem]

Max flow Problem:

![Ford Fulkerson Algorithm](<`,r.src??r,`> "Ford Fulkerson Algorithm")

### Model [#model]

最大流模型必须满足以下条件:

- 无双向边
- 唯一的源点 s 和 唯一的汇点 t

对于不符合该模型的问题可进行简单转化:

- 双向边: 添加额外结点, 切割双向边的其中一条, 使得双向边变成 3 条单向边

> a --> b, b --> a: a --> c, c --> b, b --> a

- 多源点/汇点: 添加一个总源点/汇点

### Residual Network [#residual-network]

- 若原图 u --> v 总容量 > 0, 则残存网络中 边 u --> v:剩余容量, 边 v --> u: 已用容量
- 增广路径: 残差网络中一条可行通路

### Theorem [#theorem]

MaxFlow-MinCut theorem:

- 切割的净流量: 流出-流入
- 切割的容量: 流出总容量(无需减流入总容量)
- 最小切割: 容量最小的切割

最大流最小割定理: 以下三个命题等价

- f 是 G 的一个最大流
- 残存网络 Gf 不含增广路径
- |f| = c(S, T)(切割的容量): |f| \`<=\` c(S, T)(流网络中任意流 f \`<=\` 任意切割容量 c(S, T))

### Ford-Fulkerson [#ford-fulkerson]

不断寻找增广路径

## Minimal Spanning Tree [#minimal-spanning-tree]

### Kruskal [#kruskal]

- Kruskal (tFind/tUnion)

## Connected Component [#connected-component]

### Strongly Connected Component [#strongly-connected-component]

- Tarjan Algorithm(v.index(DFS 时此点被访问的顺序) == v.lowLink(从 v 出发经有向边可达到的所有结点中最小的 index))

### Union Find [#union-find]

Quickly figure out connection of map.
`]}):null}var o=e=>[{content:`Representation`,id:`representation`},{content:`邻接链表法`},{content:`邻接矩阵法`},{content:`Sparse Matrix`,id:`sparse-matrix`},{content:`Topological Sort`,id:`topological-sort`},{content:`目标集合: 拓扑排序后集合, 先入顶点高序, 后入顶点低序.`},{content:`Kahn`,id:`kahn`},{content:`不断将图中入度为 0 的点移入目标集合.`},{content:`Depth-First`,id:`depth-first`},{content:`当深度遍历至较深处, 并开始回溯时, 将此时访问的顶点加入目标集合(v.f 降序)`},{content:`Single-Source Shortest Paths`,id:`single-source-shortest-paths`},{content:`DAG`,id:`dag`},{content:`先将图进行拓扑排序(深度优先遍历), 再按照拓扑排序顺序, 依次对每个结点(拓扑排序)的邻接边进行 relax`},{content:`> a -> b -> c --> d, 且 a--b, a--c, b--d, c--d:
> relax(a, b), relax(a, c), relax(b, d), relax(c, d)`},{content:`Bellman-Ford`,id:`bellman-ford`},{content:`对每条边进行 n 次(结点总数) relax`},{content:`Dijkstra`,id:`dijkstra`},{content:`贪心算法: 每次选取不属于 S 集合(white) 且 v.d 最小(gray)的结点, 对其所有邻接边进行 relax, 并将其加入 S 集合(black)`},{content:`white: 不属于 S 集合`},{content:`gray: 不属于 S 集合 且 v.d 最小`},{content:`black: 属于 S 集合`},{content:`All-Pairs Shortest Paths`,id:`all-pairs-shortest-paths`},{content:"动态规划: l^m(i, j) = min(l^m-1(i, j), min(1 `<=` k `<=` n)`{l^m-1(i, k)+w(k, j)}`)"},{content:`> m: 中间结点个数`},{content:`Floyd-Warshall`,id:`floyd-warshall`},{content:`d^k(i, j) = w(i, j), k = 0
| min(d^k-1(i, j), d^k-1(i, k) + d^k-1(k, j)), k >= 1`},{content:`pi^(i, j) = pi^k-1(i, j) or pi^k-1(k, j)`},{content:`> k: 中间结点个数`},{content:`Maximum Flow Problem`,id:`maximum-flow-problem`},{content:`Max flow Problem:`},{content:`Model`,id:`model`},{content:`最大流模型必须满足以下条件:`},{content:`无双向边`},{content:`唯一的源点 s 和 唯一的汇点 t`},{content:`对于不符合该模型的问题可进行简单转化:`},{content:`双向边: 添加额外结点, 切割双向边的其中一条, 使得双向边变成 3 条单向边`},{content:`> a --> b, b --> a: a --> c, c --> b, b --> a`},{content:`多源点/汇点: 添加一个总源点/汇点`},{content:`Residual Network`,id:`residual-network`},{content:`若原图 u --> v 总容量 > 0, 则残存网络中 边 u --> v:剩余容量, 边 v --> u: 已用容量`},{content:`增广路径: 残差网络中一条可行通路`},{content:`Theorem`,id:`theorem`},{content:`MaxFlow-MinCut theorem:`},{content:`切割的净流量: 流出-流入`},{content:`切割的容量: 流出总容量(无需减流入总容量)`},{content:`最小切割: 容量最小的切割`},{content:`最大流最小割定理: 以下三个命题等价`},{content:`f 是 G 的一个最大流`},{content:`残存网络 Gf 不含增广路径`},{content:"|f| = c(S, T)(切割的容量): |f| `<=` c(S, T)(流网络中任意流 f `<=` 任意切割容量 c(S, T))"},{content:`Ford-Fulkerson`,id:`ford-fulkerson`},{content:`不断寻找增广路径`},{content:`Minimal Spanning Tree`,id:`minimal-spanning-tree`},{content:`Kruskal`,id:`kruskal`},{content:`Kruskal (tFind/tUnion)`},{content:`Connected Component`,id:`connected-component`},{content:`Strongly Connected Component`,id:`strongly-connected-component`},{content:`Tarjan Algorithm(v.index(DFS 时此点被访问的顺序) == v.lowLink(从 v 出发经有向边可达到的所有结点中最小的 index))`},{content:`Union Find`,id:`union-find`},{content:`Quickly figure out connection of map.`}],s=e=>[{depth:2,url:`#representation`,title:n.jsx(n.Fragment,{children:`Representation`})},{depth:3,url:`#sparse-matrix`,title:n.jsx(n.Fragment,{children:`Sparse Matrix`})},{depth:2,url:`#topological-sort`,title:n.jsx(n.Fragment,{children:`Topological Sort`})},{depth:3,url:`#kahn`,title:n.jsx(n.Fragment,{children:`Kahn`})},{depth:3,url:`#depth-first`,title:n.jsx(n.Fragment,{children:`Depth-First`})},{depth:2,url:`#single-source-shortest-paths`,title:n.jsx(n.Fragment,{children:`Single-Source Shortest Paths`})},{depth:3,url:`#dag`,title:n.jsx(n.Fragment,{children:`DAG`})},{depth:3,url:`#bellman-ford`,title:n.jsx(n.Fragment,{children:`Bellman-Ford`})},{depth:3,url:`#dijkstra`,title:n.jsx(n.Fragment,{children:`Dijkstra`})},{depth:2,url:`#all-pairs-shortest-paths`,title:n.jsx(n.Fragment,{children:`All-Pairs Shortest Paths`})},{depth:3,url:`#floyd-warshall`,title:n.jsx(n.Fragment,{children:`Floyd-Warshall`})},{depth:2,url:`#maximum-flow-problem`,title:n.jsx(n.Fragment,{children:`Maximum Flow Problem`})},{depth:3,url:`#model`,title:n.jsx(n.Fragment,{children:`Model`})},{depth:3,url:`#residual-network`,title:n.jsx(n.Fragment,{children:`Residual Network`})},{depth:3,url:`#theorem`,title:n.jsx(n.Fragment,{children:`Theorem`})},{depth:3,url:`#ford-fulkerson`,title:n.jsx(n.Fragment,{children:`Ford-Fulkerson`})},{depth:2,url:`#minimal-spanning-tree`,title:n.jsx(n.Fragment,{children:`Minimal Spanning Tree`})},{depth:3,url:`#kruskal`,title:n.jsx(n.Fragment,{children:`Kruskal`})},{depth:2,url:`#connected-component`,title:n.jsx(n.Fragment,{children:`Connected Component`})},{depth:3,url:`#strongly-connected-component`,title:n.jsx(n.Fragment,{children:`Strongly Connected Component`})},{depth:3,url:`#union-find`,title:n.jsx(n.Fragment,{children:`Union Find`})}];function c(e){let t={blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`representation`,children:`Representation`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`邻接链表法`}),`
`,n.jsx(t.li,{children:`邻接矩阵法`}),`
`]}),`
`,n.jsx(t.h3,{id:`sparse-matrix`,children:`Sparse Matrix`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unordered_map</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unordered_map</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; &gt; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// =&gt; (row, (col, val))</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`topological-sort`,children:`Topological Sort`}),`
`,n.jsx(t.p,{children:`目标集合: 拓扑排序后集合, 先入顶点高序, 后入顶点低序.`}),`
`,n.jsx(t.h3,{id:`kahn`,children:`Kahn`}),`
`,n.jsx(t.p,{children:`不断将图中入度为 0 的点移入目标集合.`}),`
`,n.jsx(t.h3,{id:`depth-first`,children:`Depth-First`}),`
`,n.jsx(t.p,{children:`当深度遍历至较深处, 并开始回溯时, 将此时访问的顶点加入目标集合(v.f 降序)`}),`
`,n.jsx(t.h2,{id:`single-source-shortest-paths`,children:`Single-Source Shortest Paths`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Relax</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">u</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">w</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">d </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">u</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">d </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">w</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">u</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">][</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        v</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">pi </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">u</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        v</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">d </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">pi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">d </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">w</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">pi</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">][</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`dag`,children:`DAG`}),`
`,n.jsx(t.p,{children:`先将图进行拓扑排序(深度优先遍历), 再按照拓扑排序顺序, 依次对每个结点(拓扑排序)的邻接边进行 relax`}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`a -> b -> c --> d, 且 a--b, a--c, b--d, c--d:
relax(a, b), relax(a, c), relax(b, d), relax(c, d)`}),`
`]}),`
`,n.jsx(t.h3,{id:`bellman-ford`,children:`Bellman-Ford`}),`
`,n.jsx(t.p,{children:`对每条边进行 n 次(结点总数) relax`}),`
`,n.jsx(t.h3,{id:`dijkstra`,children:`Dijkstra`}),`
`,n.jsx(t.p,{children:`贪心算法: 每次选取不属于 S 集合(white) 且 v.d 最小(gray)的结点, 对其所有邻接边进行 relax, 并将其加入 S 集合(black)`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`white: 不属于 S 集合`}),`
`,n.jsx(t.li,{children:`gray: 不属于 S 集合 且 v.d 最小`}),`
`,n.jsx(t.li,{children:`black: 属于 S 集合`}),`
`]}),`
`,n.jsx(t.h2,{id:`all-pairs-shortest-paths`,children:`All-Pairs Shortest Paths`}),`
`,n.jsxs(t.p,{children:[`动态规划: l^m(i, j) = min(l^m-1(i, j), min(1 `,n.jsx(t.code,{children:`<=`}),` k `,n.jsx(t.code,{children:`<=`}),` n)`,n.jsx(t.code,{children:`{l^m-1(i, k)+w(k, j)}`}),`)`]}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`m: 中间结点个数`}),`
`]}),`
`,n.jsx(t.h3,{id:`floyd-warshall`,children:`Floyd-Warshall`}),`
`,n.jsx(t.p,{children:`d^k(i, j) = w(i, j), k = 0
| min(d^k-1(i, j), d^k-1(i, k) + d^k-1(k, j)), k >= 1`}),`
`,n.jsx(t.p,{children:`pi^(i, j) = pi^k-1(i, j) or pi^k-1(k, j)`}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`k: 中间结点个数`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Matrix </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">floyd_warshall</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Matrix W</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">W</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">rows</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    Matrix D</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">^</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">W</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">k </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">k </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">k</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        D</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">^</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">k </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Matrix</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">j </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">j </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">J</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">                d</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">^</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">k</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">][</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">j</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">min</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">d</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">^</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">k</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">][</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">j</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">d</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">^</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">k</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">][</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">k</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">d</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">^</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">k</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">k</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">][</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">j</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">D</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">^</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`maximum-flow-problem`,children:`Maximum Flow Problem`}),`
`,n.jsx(t.p,{children:`Max flow Problem:`}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Ford Fulkerson Algorithm`,src:r,title:`Ford Fulkerson Algorithm`})}),`
`,n.jsx(t.h3,{id:`model`,children:`Model`}),`
`,n.jsx(t.p,{children:`最大流模型必须满足以下条件:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`无双向边`}),`
`,n.jsx(t.li,{children:`唯一的源点 s 和 唯一的汇点 t`}),`
`]}),`
`,n.jsx(t.p,{children:`对于不符合该模型的问题可进行简单转化:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`双向边: 添加额外结点, 切割双向边的其中一条, 使得双向边变成 3 条单向边`}),`
`]}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`a --> b, b --> a: a --> c, c --> b, b --> a`}),`
`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`多源点/汇点: 添加一个总源点/汇点`}),`
`]}),`
`,n.jsx(t.h3,{id:`residual-network`,children:`Residual Network`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`若原图 u --> v 总容量 > 0, 则残存网络中 边 u --> v`,`:剩余容量`,`, 边 v --> u: 已用容量`]}),`
`,n.jsx(t.li,{children:`增广路径: 残差网络中一条可行通路`}),`
`]}),`
`,n.jsx(t.h3,{id:`theorem`,children:`Theorem`}),`
`,n.jsx(t.p,{children:`MaxFlow-MinCut theorem:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`切割的净流量: 流出-流入`}),`
`,n.jsx(t.li,{children:`切割的容量: 流出总容量(无需减流入总容量)`}),`
`,n.jsx(t.li,{children:`最小切割: 容量最小的切割`}),`
`]}),`
`,n.jsx(t.p,{children:`最大流最小割定理: 以下三个命题等价`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`f 是 G 的一个最大流`}),`
`,n.jsx(t.li,{children:`残存网络 Gf 不含增广路径`}),`
`,n.jsxs(t.li,{children:[`|f| = c(S, T)(切割的容量): |f| `,n.jsx(t.code,{children:`<=`}),` c(S, T)(流网络中任意流 f `,n.jsx(t.code,{children:`<=`}),` 任意切割容量 c(S, T))`]}),`
`]}),`
`,n.jsx(t.h3,{id:`ford-fulkerson`,children:`Ford-Fulkerson`}),`
`,n.jsx(t.p,{children:`不断寻找增广路径`}),`
`,n.jsx(t.h2,{id:`minimal-spanning-tree`,children:`Minimal Spanning Tree`}),`
`,n.jsx(t.h3,{id:`kruskal`,children:`Kruskal`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Kruskal (tFind/tUnion)`}),`
`]}),`
`,n.jsx(t.h2,{id:`connected-component`,children:`Connected Component`}),`
`,n.jsx(t.h3,{id:`strongly-connected-component`,children:`Strongly Connected Component`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Tarjan Algorithm(v.index(DFS 时此点被访问的顺序) == v.lowLink(从 v 出发经有向边可达到的所有结点中最小的 index))`}),`
`]}),`
`,n.jsx(t.h3,{id:`union-find`,children:`Union Find`}),`
`,n.jsx(t.p,{children:`Quickly figure out connection of map.`})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}var u=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,u as lastModified,o as structuredData,s as toc};