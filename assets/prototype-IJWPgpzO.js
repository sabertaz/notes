import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Prototype`,description:`原型实现与设计稿还原规范`};function i(e){return t()?`进行原型实现或设计稿还原时，需要遵守以下准则：

## 设计稿处理 [#设计稿处理]

1. **Figma 设计稿获取**：当存在 Figma 链接时，使用 Figma MCP 工具获取设计信息。保证实现代码尽可能符合设计稿：
   - Figma Dev Mode MCP 服务器提供一个可提供图像和 SVG 资产的资产端点。
   - IMPORTANT：如果 Figma Dev Mode MCP 服务器为图像或 SVG 返回一个 localhost 源，请直接使用该图像或 SVG 源。
   - IMPORTANT：不要导入或添加新的图标包，所有资产都应在 Figma 负载中，或者 Lucide 图标库（已安装）。
   - IMPORTANT：如果提供了 localhost 源，则不要使用或创建占位符。
2. **设计与开发平衡**：在保持设计一致性的前提下，优先考虑代码的可维护性和性能。

## 样式实现规范 [#样式实现规范]

### 基础样式规则 [#基础样式规则]

3. **样式系统**：所有样式必须使用 Tailwind CSS，**禁止**在 \`<style>\` 或 \`<style scoped>\` 中设置样式。
4. **尺寸处理策略**：
   - **禁止使用固定宽度或长度**，优先使用相对宽度或长度（如 \`w-3/4\`、\`h-screen\`）
   - 当必须使用固定尺寸时，选择 Tailwind CSS 预设的 \`rem\` 值，保持一致性与响应性
   - 避免使用 \`w-[123px]\` 等任意值，优先使用预设值如 \`w-32\`、\`w-64\`

### 视觉样式规范 [#视觉样式规范]

5. **颜色与视觉效果**：颜色、背景、边框、渐变、阴影、字体颜色等样式应尽可能符合设计稿，使用项目中预定义的 CSS 变量。

## 布局实现规范 [#布局实现规范]

### 布局系统 [#布局系统]

6. **布局实现方式**：
   - **必须**使用 \`flex\` 或 \`grid\` 布局，实现响应式布局
   - **严禁**使用绝对布局（\`absolute\`、\`fixed\`）定位元素，除非确实需要层叠效果

### 间距处理 [#间距处理]

7. **元素间距**：
   - **优先使用**：\`gap-\`、\`space-x-\`、\`space-y-\` 类
   - **尽量避免**：\`mt-\`、\`mb-\`、\`ml-\`、\`mr-\` 类
   - **推荐模式**：父容器设置 \`gap\`，子元素不设置外边距

## 组件化开发 [#组件化开发]

### 组件抽象原则 [#组件抽象原则]

8. **模块化思维**：
   - 识别重复的 UI 模式，将其抽象为独立的 Vue 组件
   - 页面组件应尽可能少包含原生 HTML 元素，多使用组件化元素
   - 单个组件职责单一，功能内聚

### 组件库优先级 [#组件库优先级]

9. **组件选择策略**：
   - **第一优先级**：使用 Shadcn Vue 组件库
   - **第二优先级**：使用项目现有的自定义组件
   - **最后选择**：实现新的自定义组件

### 组件设计原则 [#组件设计原则]

10. **组件动态性**：
    - 组件的具体内容（标题、图片、图标、文本等）应作为 \`props\` 传入
    - 避免在组件内硬编码具体内容
    - 提供合理的默认值和类型定义

## 图标与资源 [#图标与资源]

11. **图标使用**：优先使用 \`lucide-vue-next\` 图标库，保持图标风格统一性。

## 响应式设计 [#响应式设计]

### 断点系统 [#断点系统]

12. **响应式实现**：
    - 使用 Tailwind CSS 响应式前缀：\`tablet:\`、\`desktop:\`、\`screen:\`
    - 三种设备适配：
      - **平板电脑**：768px-1536px (\`tablet:\`)
      - **桌面显示器**：1536px-2304px (\`desktop:\`)
      - **超大屏幕**：2304px及以上 (\`screen:\`)
    - 实现样例：\`mt-2 tablet:mt-4 desktop:mt-6 screen:mt-8\`

### 响应式最佳实践 [#响应式最佳实践]

13. **移动优先**：从最小屏幕开始设计，逐步增强到大屏幕。

## 国际化处理 [#国际化处理]

14. **多语言支持**：
    - 文本内容从 \`dictionary.json\` 字典获取
    - 更新字典后运行 \`npm run i18n\` 生成类型
    - 使用方式：\`import I18N from '@/utils/i18n.base';\` + \`{{ I18N.xxx }}\`

15. **时间格式处理**：
    - 时间国际化或格式化使用 \`@internationalized/date\` 库，**禁止随意使用**自定义的时间格式化函数
    - 标准用法：\`new DateFormatter(I18N.locale, options).format(date)\`
    - 支持的格式选项：\`year\`、\`month\`、\`day\`、\`hour\`、\`minute\`、\`second\` 等
    - 示例：

## 数据可视化 [#数据可视化]

### 图表组件规范 [#图表组件规范]

16. **可视化图表**：
    - **优先使用** vue-echarts 库
    - **避免直接使用**原生 echarts（除特殊情况）
    - 图表组件放置在 \`components/echarts\` 目录
    - 必须提供 \`props\`：标题、tooltip、坐标轴名称、数据
    - 支持三种响应式尺寸：\`tablet\`、\`desktop\`、\`screen\`

### 图表最佳实践 [#图表最佳实践]

17. **图表性能优化**：
    - 大数据量时考虑数据采样
    - 使用 \`vue-echarts\` 的懒加载特性
    - 合理设置图表的 \`resize\` 行为

## 性能优化 [#性能优化]

18. **组件性能**：
    - 使用 \`defineAsyncComponent\` 进行组件懒加载
    - 大列表使用虚拟滚动
    - 图片使用懒加载和适当的格式（WebP）

19. **渲染优化**：
    - 合理使用 \`v-memo\` 和 \`v-once\`
    - 避免在模板中进行复杂计算
    - 使用 \`computed\` 缓存计算结果

## 开发环境 [#开发环境]

20. **本地开发**：本地开发服务器运行在 \`http://localhost:5173/\`，无需手动启动。

## 文档获取与参考 [#文档获取与参考]

### 第三方依赖文档 [#第三方依赖文档]

21. **Context7 CLI 工具使用**：
    - 当需要查阅第三方依赖的官方文档时，使用 Context7 CLI 工具获取最新、准确的文档信息
    - **优先获取文档的依赖**：
      - **Shadcn Vue**：组件库使用方法、API 参考、最佳实践
      - **Vue-ECharts**：图表配置、事件处理、响应式设计
      - **Pinia**：状态管理模式、store 设计、数据持久化
      - **Vue Router**：路由配置、导航守卫、动态路由
      - **Tailwind CSS**：样式类参考、响应式设计、自定义配置
      - **Lucide**：图标使用方法、图标列表、自定义图标

### 文档查阅策略 [#文档查阅策略]

22. **文档优先级**：
    - **第一优先级**：使用 Context7 CLI 工具获取官方文档
    - **第二优先级**：参考项目内现有的实现示例
    - **第三优先级**：基于经验进行合理推断

### 文档应用原则 [#文档应用原则]

23. **文档实践应用**：
    - 在使用新的 API 或组件前，先通过 Context7 CLI 工具查阅相关文档
    - 确保 API 使用方式与官方文档一致，避免过时或错误的用法
    - 参考文档中的最佳实践和性能优化建议
    - 遵循文档中的命名约定和代码风格

## 代码质量 [#代码质量]

### 注释规范 [#注释规范]

24. **注释策略**：
    - **必须**：为每个类、函数添加 JSDoc 格式的块级注释
    - **适度**：仅在代码关键部分与逻辑复杂部分添加行级注释
    - **避免**：过度注释显而易见的代码

### 代码结构 [#代码结构]

25. **文件组织**：
    - 组件文件使用 PascalCase 命名
    - 工具函数使用 camelCase 命名
    - 常量使用 UPPER_SNAKE_CASE 命名

## 错误处理与边界情况 [#错误处理与边界情况]

26. **错误处理**：
    - API 调用必须包含错误处理
    - 组件 props 提供类型检查和默认值
    - 使用 \`try-catch\` 处理可能的运行时错误

27. **边界情况**：
    - 考虑空数据状态的 UI 展示
    - 处理加载状态和错误状态
    - 提供合理的 loading 和 error 组件

## 代码检查清单 [#代码检查清单]

在提交代码前，请确认：

- [ ] 所有样式都使用 Tailwind CSS
- [ ] 没有使用固定宽高（除非必要）
- [ ] 布局使用 flex/grid，避免绝对定位
- [ ] 重复的 UI 已抽象为组件
- [ ] 组件内容通过 props 传入
- [ ] 添加了必要的 JSDoc 注释
- [ ] 考虑了响应式设计
- [ ] 处理了错误和边界情况
- [ ] 进行了基本的性能优化
- [ ] 使用 Context7 CLI 工具查阅了相关第三方依赖文档
- [ ] API 使用方式与官方文档一致
- [ ] 遵循了文档中的最佳实践和命名约定
`:null}var a=e=>[{content:`进行原型实现或设计稿还原时，需要遵守以下准则：`},{content:`设计稿处理`,id:`设计稿处理`},{content:`**Figma 设计稿获取**：当存在 Figma 链接时，使用 Figma MCP 工具获取设计信息。保证实现代码尽可能符合设计稿：`},{content:`Figma Dev Mode MCP 服务器提供一个可提供图像和 SVG 资产的资产端点。`},{content:`IMPORTANT：如果 Figma Dev Mode MCP 服务器为图像或 SVG 返回一个 localhost 源，请直接使用该图像或 SVG 源。`},{content:`IMPORTANT：不要导入或添加新的图标包，所有资产都应在 Figma 负载中，或者 Lucide 图标库（已安装）。`},{content:`IMPORTANT：如果提供了 localhost 源，则不要使用或创建占位符。`},{content:`**设计与开发平衡**：在保持设计一致性的前提下，优先考虑代码的可维护性和性能。`},{content:`样式实现规范`,id:`样式实现规范`},{content:`基础样式规则`,id:`基础样式规则`},{content:"**样式系统**：所有样式必须使用 Tailwind CSS，**禁止**在 `<style>` 或 `<style scoped>` 中设置样式。"},{content:`**尺寸处理策略**：`},{content:"**禁止使用固定宽度或长度**，优先使用相对宽度或长度（如 `w-3/4`、`h-screen`）"},{content:"当必须使用固定尺寸时，选择 Tailwind CSS 预设的 `rem` 值，保持一致性与响应性"},{content:"避免使用 `w-[123px]` 等任意值，优先使用预设值如 `w-32`、`w-64`"},{content:`视觉样式规范`,id:`视觉样式规范`},{content:`**颜色与视觉效果**：颜色、背景、边框、渐变、阴影、字体颜色等样式应尽可能符合设计稿，使用项目中预定义的 CSS 变量。`},{content:`布局实现规范`,id:`布局实现规范`},{content:`布局系统`,id:`布局系统`},{content:`**布局实现方式**：`},{content:"**必须**使用 `flex` 或 `grid` 布局，实现响应式布局"},{content:"**严禁**使用绝对布局（`absolute`、`fixed`）定位元素，除非确实需要层叠效果"},{content:`间距处理`,id:`间距处理`},{content:`**元素间距**：`},{content:"**优先使用**：`gap-`、`space-x-`、`space-y-` 类"},{content:"**尽量避免**：`mt-`、`mb-`、`ml-`、`mr-` 类"},{content:"**推荐模式**：父容器设置 `gap`，子元素不设置外边距"},{content:`组件化开发`,id:`组件化开发`},{content:`组件抽象原则`,id:`组件抽象原则`},{content:`**模块化思维**：`},{content:`识别重复的 UI 模式，将其抽象为独立的 Vue 组件`},{content:`页面组件应尽可能少包含原生 HTML 元素，多使用组件化元素`},{content:`单个组件职责单一，功能内聚`},{content:`组件库优先级`,id:`组件库优先级`},{content:`**组件选择策略**：`},{content:`**第一优先级**：使用 Shadcn Vue 组件库`},{content:`**第二优先级**：使用项目现有的自定义组件`},{content:`**最后选择**：实现新的自定义组件`},{content:`组件设计原则`,id:`组件设计原则`},{content:`**组件动态性**：`},{content:"组件的具体内容（标题、图片、图标、文本等）应作为 `props` 传入"},{content:`避免在组件内硬编码具体内容`},{content:`提供合理的默认值和类型定义`},{content:`图标与资源`,id:`图标与资源`},{content:"**图标使用**：优先使用 `lucide-vue-next` 图标库，保持图标风格统一性。"},{content:`响应式设计`,id:`响应式设计`},{content:`断点系统`,id:`断点系统`},{content:`**响应式实现**：`},{content:"使用 Tailwind CSS 响应式前缀：`tablet:`、`desktop:`、`screen:`"},{content:`三种设备适配：`},{content:"**平板电脑**：768px-1536px (`tablet:`)"},{content:"**桌面显示器**：1536px-2304px (`desktop:`)"},{content:"**超大屏幕**：2304px及以上 (`screen:`)"},{content:"实现样例：`mt-2 tablet:mt-4 desktop:mt-6 screen:mt-8`"},{content:`响应式最佳实践`,id:`响应式最佳实践`},{content:`**移动优先**：从最小屏幕开始设计，逐步增强到大屏幕。`},{content:`国际化处理`,id:`国际化处理`},{content:`**多语言支持**：`},{content:"文本内容从 `dictionary.json` 字典获取"},{content:"更新字典后运行 `npm run i18n` 生成类型"},{content:"使用方式：`import I18N from '@/utils/i18n.base';` + `{{ I18N.xxx }}`"},{content:`**时间格式处理**：`},{content:"时间国际化或格式化使用 `@internationalized/date` 库，**禁止随意使用**自定义的时间格式化函数"},{content:"标准用法：`new DateFormatter(I18N.locale, options).format(date)`"},{content:"支持的格式选项：`year`、`month`、`day`、`hour`、`minute`、`second` 等"},{content:`示例：`},{content:`数据可视化`,id:`数据可视化`},{content:`图表组件规范`,id:`图表组件规范`},{content:`**可视化图表**：`},{content:`**优先使用** vue-echarts 库`},{content:`**避免直接使用**原生 echarts（除特殊情况）`},{content:"图表组件放置在 `components/echarts` 目录"},{content:"必须提供 `props`：标题、tooltip、坐标轴名称、数据"},{content:"支持三种响应式尺寸：`tablet`、`desktop`、`screen`"},{content:`图表最佳实践`,id:`图表最佳实践`},{content:`**图表性能优化**：`},{content:`大数据量时考虑数据采样`},{content:"使用 `vue-echarts` 的懒加载特性"},{content:"合理设置图表的 `resize` 行为"},{content:`性能优化`,id:`性能优化`},{content:`**组件性能**：`},{content:"使用 `defineAsyncComponent` 进行组件懒加载"},{content:`大列表使用虚拟滚动`},{content:`图片使用懒加载和适当的格式（WebP）`},{content:`**渲染优化**：`},{content:"合理使用 `v-memo` 和 `v-once`"},{content:`避免在模板中进行复杂计算`},{content:"使用 `computed` 缓存计算结果"},{content:`开发环境`,id:`开发环境`},{content:"**本地开发**：本地开发服务器运行在 `http://localhost:5173/`，无需手动启动。"},{content:`文档获取与参考`,id:`文档获取与参考`},{content:`第三方依赖文档`,id:`第三方依赖文档`},{content:`**Context7 CLI 工具使用**：`},{content:`当需要查阅第三方依赖的官方文档时，使用 Context7 CLI 工具获取最新、准确的文档信息`},{content:`**优先获取文档的依赖**：`},{content:`**Shadcn Vue**：组件库使用方法、API 参考、最佳实践`},{content:`**Vue-ECharts**：图表配置、事件处理、响应式设计`},{content:`**Pinia**：状态管理模式、store 设计、数据持久化`},{content:`**Vue Router**：路由配置、导航守卫、动态路由`},{content:`**Tailwind CSS**：样式类参考、响应式设计、自定义配置`},{content:`**Lucide**：图标使用方法、图标列表、自定义图标`},{content:`文档查阅策略`,id:`文档查阅策略`},{content:`**文档优先级**：`},{content:`**第一优先级**：使用 Context7 CLI 工具获取官方文档`},{content:`**第二优先级**：参考项目内现有的实现示例`},{content:`**第三优先级**：基于经验进行合理推断`},{content:`文档应用原则`,id:`文档应用原则`},{content:`**文档实践应用**：`},{content:`在使用新的 API 或组件前，先通过 Context7 CLI 工具查阅相关文档`},{content:`确保 API 使用方式与官方文档一致，避免过时或错误的用法`},{content:`参考文档中的最佳实践和性能优化建议`},{content:`遵循文档中的命名约定和代码风格`},{content:`代码质量`,id:`代码质量`},{content:`注释规范`,id:`注释规范`},{content:`**注释策略**：`},{content:`**必须**：为每个类、函数添加 JSDoc 格式的块级注释`},{content:`**适度**：仅在代码关键部分与逻辑复杂部分添加行级注释`},{content:`**避免**：过度注释显而易见的代码`},{content:`代码结构`,id:`代码结构`},{content:`**文件组织**：`},{content:`组件文件使用 PascalCase 命名`},{content:`工具函数使用 camelCase 命名`},{content:`常量使用 UPPER_SNAKE_CASE 命名`},{content:`错误处理与边界情况`,id:`错误处理与边界情况`},{content:`**错误处理**：`},{content:`API 调用必须包含错误处理`},{content:`组件 props 提供类型检查和默认值`},{content:"使用 `try-catch` 处理可能的运行时错误"},{content:`**边界情况**：`},{content:`考虑空数据状态的 UI 展示`},{content:`处理加载状态和错误状态`},{content:`提供合理的 loading 和 error 组件`},{content:`代码检查清单`,id:`代码检查清单`},{content:`在提交代码前，请确认：`},{content:`所有样式都使用 Tailwind CSS`},{content:`没有使用固定宽高（除非必要）`},{content:`布局使用 flex/grid，避免绝对定位`},{content:`重复的 UI 已抽象为组件`},{content:`组件内容通过 props 传入`},{content:`添加了必要的 JSDoc 注释`},{content:`考虑了响应式设计`},{content:`处理了错误和边界情况`},{content:`进行了基本的性能优化`},{content:`使用 Context7 CLI 工具查阅了相关第三方依赖文档`},{content:`API 使用方式与官方文档一致`},{content:`遵循了文档中的最佳实践和命名约定`}],o=e=>[{depth:2,url:`#设计稿处理`,title:n.jsx(n.Fragment,{children:`设计稿处理`})},{depth:2,url:`#样式实现规范`,title:n.jsx(n.Fragment,{children:`样式实现规范`})},{depth:3,url:`#基础样式规则`,title:n.jsx(n.Fragment,{children:`基础样式规则`})},{depth:3,url:`#视觉样式规范`,title:n.jsx(n.Fragment,{children:`视觉样式规范`})},{depth:2,url:`#布局实现规范`,title:n.jsx(n.Fragment,{children:`布局实现规范`})},{depth:3,url:`#布局系统`,title:n.jsx(n.Fragment,{children:`布局系统`})},{depth:3,url:`#间距处理`,title:n.jsx(n.Fragment,{children:`间距处理`})},{depth:2,url:`#组件化开发`,title:n.jsx(n.Fragment,{children:`组件化开发`})},{depth:3,url:`#组件抽象原则`,title:n.jsx(n.Fragment,{children:`组件抽象原则`})},{depth:3,url:`#组件库优先级`,title:n.jsx(n.Fragment,{children:`组件库优先级`})},{depth:3,url:`#组件设计原则`,title:n.jsx(n.Fragment,{children:`组件设计原则`})},{depth:2,url:`#图标与资源`,title:n.jsx(n.Fragment,{children:`图标与资源`})},{depth:2,url:`#响应式设计`,title:n.jsx(n.Fragment,{children:`响应式设计`})},{depth:3,url:`#断点系统`,title:n.jsx(n.Fragment,{children:`断点系统`})},{depth:3,url:`#响应式最佳实践`,title:n.jsx(n.Fragment,{children:`响应式最佳实践`})},{depth:2,url:`#国际化处理`,title:n.jsx(n.Fragment,{children:`国际化处理`})},{depth:2,url:`#数据可视化`,title:n.jsx(n.Fragment,{children:`数据可视化`})},{depth:3,url:`#图表组件规范`,title:n.jsx(n.Fragment,{children:`图表组件规范`})},{depth:3,url:`#图表最佳实践`,title:n.jsx(n.Fragment,{children:`图表最佳实践`})},{depth:2,url:`#性能优化`,title:n.jsx(n.Fragment,{children:`性能优化`})},{depth:2,url:`#开发环境`,title:n.jsx(n.Fragment,{children:`开发环境`})},{depth:2,url:`#文档获取与参考`,title:n.jsx(n.Fragment,{children:`文档获取与参考`})},{depth:3,url:`#第三方依赖文档`,title:n.jsx(n.Fragment,{children:`第三方依赖文档`})},{depth:3,url:`#文档查阅策略`,title:n.jsx(n.Fragment,{children:`文档查阅策略`})},{depth:3,url:`#文档应用原则`,title:n.jsx(n.Fragment,{children:`文档应用原则`})},{depth:2,url:`#代码质量`,title:n.jsx(n.Fragment,{children:`代码质量`})},{depth:3,url:`#注释规范`,title:n.jsx(n.Fragment,{children:`注释规范`})},{depth:3,url:`#代码结构`,title:n.jsx(n.Fragment,{children:`代码结构`})},{depth:2,url:`#错误处理与边界情况`,title:n.jsx(n.Fragment,{children:`错误处理与边界情况`})},{depth:2,url:`#代码检查清单`,title:n.jsx(n.Fragment,{children:`代码检查清单`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,input:`input`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`进行原型实现或设计稿还原时，需要遵守以下准则：`}),`
`,n.jsx(t.h2,{id:`设计稿处理`,children:`设计稿处理`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Figma 设计稿获取`}),`：当存在 Figma 链接时，使用 Figma MCP 工具获取设计信息。保证实现代码尽可能符合设计稿：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Figma Dev Mode MCP 服务器提供一个可提供图像和 SVG 资产的资产端点。`}),`
`,n.jsx(t.li,{children:`IMPORTANT：如果 Figma Dev Mode MCP 服务器为图像或 SVG 返回一个 localhost 源，请直接使用该图像或 SVG 源。`}),`
`,n.jsx(t.li,{children:`IMPORTANT：不要导入或添加新的图标包，所有资产都应在 Figma 负载中，或者 Lucide 图标库（已安装）。`}),`
`,n.jsx(t.li,{children:`IMPORTANT：如果提供了 localhost 源，则不要使用或创建占位符。`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`设计与开发平衡`}),`：在保持设计一致性的前提下，优先考虑代码的可维护性和性能。`]}),`
`]}),`
`,n.jsx(t.h2,{id:`样式实现规范`,children:`样式实现规范`}),`
`,n.jsx(t.h3,{id:`基础样式规则`,children:`基础样式规则`}),`
`,n.jsxs(t.ol,{start:`3`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`样式系统`}),`：所有样式必须使用 Tailwind CSS，`,n.jsx(t.strong,{children:`禁止`}),`在 `,n.jsx(t.code,{children:`<style>`}),` 或 `,n.jsx(t.code,{children:`<style scoped>`}),` 中设置样式。`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`尺寸处理策略`}),`：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`禁止使用固定宽度或长度`}),`，优先使用相对宽度或长度（如 `,n.jsx(t.code,{children:`w-3/4`}),`、`,n.jsx(t.code,{children:`h-screen`}),`）`]}),`
`,n.jsxs(t.li,{children:[`当必须使用固定尺寸时，选择 Tailwind CSS 预设的 `,n.jsx(t.code,{children:`rem`}),` 值，保持一致性与响应性`]}),`
`,n.jsxs(t.li,{children:[`避免使用 `,n.jsx(t.code,{children:`w-[123px]`}),` 等任意值，优先使用预设值如 `,n.jsx(t.code,{children:`w-32`}),`、`,n.jsx(t.code,{children:`w-64`})]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`视觉样式规范`,children:`视觉样式规范`}),`
`,n.jsxs(t.ol,{start:`5`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`颜色与视觉效果`}),`：颜色、背景、边框、渐变、阴影、字体颜色等样式应尽可能符合设计稿，使用项目中预定义的 CSS 变量。`]}),`
`]}),`
`,n.jsx(t.h2,{id:`布局实现规范`,children:`布局实现规范`}),`
`,n.jsx(t.h3,{id:`布局系统`,children:`布局系统`}),`
`,n.jsxs(t.ol,{start:`6`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`布局实现方式`}),`：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`必须`}),`使用 `,n.jsx(t.code,{children:`flex`}),` 或 `,n.jsx(t.code,{children:`grid`}),` 布局，实现响应式布局`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`严禁`}),`使用绝对布局（`,n.jsx(t.code,{children:`absolute`}),`、`,n.jsx(t.code,{children:`fixed`}),`）定位元素，除非确实需要层叠效果`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`间距处理`,children:`间距处理`}),`
`,n.jsxs(t.ol,{start:`7`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`元素间距`}),`：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`优先使用`}),`：`,n.jsx(t.code,{children:`gap-`}),`、`,n.jsx(t.code,{children:`space-x-`}),`、`,n.jsx(t.code,{children:`space-y-`}),` 类`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`尽量避免`}),`：`,n.jsx(t.code,{children:`mt-`}),`、`,n.jsx(t.code,{children:`mb-`}),`、`,n.jsx(t.code,{children:`ml-`}),`、`,n.jsx(t.code,{children:`mr-`}),` 类`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`推荐模式`}),`：父容器设置 `,n.jsx(t.code,{children:`gap`}),`，子元素不设置外边距`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`组件化开发`,children:`组件化开发`}),`
`,n.jsx(t.h3,{id:`组件抽象原则`,children:`组件抽象原则`}),`
`,n.jsxs(t.ol,{start:`8`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`模块化思维`}),`：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`识别重复的 UI 模式，将其抽象为独立的 Vue 组件`}),`
`,n.jsx(t.li,{children:`页面组件应尽可能少包含原生 HTML 元素，多使用组件化元素`}),`
`,n.jsx(t.li,{children:`单个组件职责单一，功能内聚`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`组件库优先级`,children:`组件库优先级`}),`
`,n.jsxs(t.ol,{start:`9`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`组件选择策略`}),`：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`第一优先级`}),`：使用 Shadcn Vue 组件库`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`第二优先级`}),`：使用项目现有的自定义组件`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`最后选择`}),`：实现新的自定义组件`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`组件设计原则`,children:`组件设计原则`}),`
`,n.jsxs(t.ol,{start:`10`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`组件动态性`}),`：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`组件的具体内容（标题、图片、图标、文本等）应作为 `,n.jsx(t.code,{children:`props`}),` 传入`]}),`
`,n.jsx(t.li,{children:`避免在组件内硬编码具体内容`}),`
`,n.jsx(t.li,{children:`提供合理的默认值和类型定义`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`图标与资源`,children:`图标与资源`}),`
`,n.jsxs(t.ol,{start:`11`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`图标使用`}),`：优先使用 `,n.jsx(t.code,{children:`lucide-vue-next`}),` 图标库，保持图标风格统一性。`]}),`
`]}),`
`,n.jsx(t.h2,{id:`响应式设计`,children:`响应式设计`}),`
`,n.jsx(t.h3,{id:`断点系统`,children:`断点系统`}),`
`,n.jsxs(t.ol,{start:`12`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`响应式实现`}),`：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`使用 Tailwind CSS 响应式前缀：`,n.jsx(t.code,{children:`tablet:`}),`、`,n.jsx(t.code,{children:`desktop:`}),`、`,n.jsx(t.code,{children:`screen:`})]}),`
`,n.jsxs(t.li,{children:[`三种设备适配：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`平板电脑`}),`：768px-1536px (`,n.jsx(t.code,{children:`tablet:`}),`)`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`桌面显示器`}),`：1536px-2304px (`,n.jsx(t.code,{children:`desktop:`}),`)`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`超大屏幕`}),`：2304px及以上 (`,n.jsx(t.code,{children:`screen:`}),`)`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`实现样例：`,n.jsx(t.code,{children:`mt-2 tablet:mt-4 desktop:mt-6 screen:mt-8`})]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`响应式最佳实践`,children:`响应式最佳实践`}),`
`,n.jsxs(t.ol,{start:`13`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`移动优先`}),`：从最小屏幕开始设计，逐步增强到大屏幕。`]}),`
`]}),`
`,n.jsx(t.h2,{id:`国际化处理`,children:`国际化处理`}),`
`,n.jsxs(t.ol,{start:`14`,children:[`
`,n.jsxs(t.li,{children:[`
`,n.jsxs(t.p,{children:[n.jsx(t.strong,{children:`多语言支持`}),`：`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`文本内容从 `,n.jsx(t.code,{children:`dictionary.json`}),` 字典获取`]}),`
`,n.jsxs(t.li,{children:[`更新字典后运行 `,n.jsx(t.code,{children:`npm run i18n`}),` 生成类型`]}),`
`,n.jsxs(t.li,{children:[`使用方式：`,n.jsx(t.code,{children:`import I18N from '@/utils/i18n.base';`}),` + `,n.jsx(t.code,{children:`{{ I18N.xxx }}`})]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsxs(t.p,{children:[n.jsx(t.strong,{children:`时间格式处理`}),`：`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`时间国际化或格式化使用 `,n.jsx(t.code,{children:`@internationalized/date`}),` 库，`,n.jsx(t.strong,{children:`禁止随意使用`}),`自定义的时间格式化函数`]}),`
`,n.jsxs(t.li,{children:[`标准用法：`,n.jsx(t.code,{children:`new DateFormatter(I18N.locale, options).format(date)`})]}),`
`,n.jsxs(t.li,{children:[`支持的格式选项：`,n.jsx(t.code,{children:`year`}),`、`,n.jsx(t.code,{children:`month`}),`、`,n.jsx(t.code,{children:`day`}),`、`,n.jsx(t.code,{children:`hour`}),`、`,n.jsx(t.code,{children:`minute`}),`、`,n.jsx(t.code,{children:`second`}),` 等`]}),`
`,n.jsx(t.li,{children:`示例：`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`数据可视化`,children:`数据可视化`}),`
`,n.jsx(t.h3,{id:`图表组件规范`,children:`图表组件规范`}),`
`,n.jsxs(t.ol,{start:`16`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`可视化图表`}),`：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`优先使用`}),` vue-echarts 库`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`避免直接使用`}),`原生 echarts（除特殊情况）`]}),`
`,n.jsxs(t.li,{children:[`图表组件放置在 `,n.jsx(t.code,{children:`components/echarts`}),` 目录`]}),`
`,n.jsxs(t.li,{children:[`必须提供 `,n.jsx(t.code,{children:`props`}),`：标题、tooltip、坐标轴名称、数据`]}),`
`,n.jsxs(t.li,{children:[`支持三种响应式尺寸：`,n.jsx(t.code,{children:`tablet`}),`、`,n.jsx(t.code,{children:`desktop`}),`、`,n.jsx(t.code,{children:`screen`})]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`图表最佳实践`,children:`图表最佳实践`}),`
`,n.jsxs(t.ol,{start:`17`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`图表性能优化`}),`：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`大数据量时考虑数据采样`}),`
`,n.jsxs(t.li,{children:[`使用 `,n.jsx(t.code,{children:`vue-echarts`}),` 的懒加载特性`]}),`
`,n.jsxs(t.li,{children:[`合理设置图表的 `,n.jsx(t.code,{children:`resize`}),` 行为`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`性能优化`,children:`性能优化`}),`
`,n.jsxs(t.ol,{start:`18`,children:[`
`,n.jsxs(t.li,{children:[`
`,n.jsxs(t.p,{children:[n.jsx(t.strong,{children:`组件性能`}),`：`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`使用 `,n.jsx(t.code,{children:`defineAsyncComponent`}),` 进行组件懒加载`]}),`
`,n.jsx(t.li,{children:`大列表使用虚拟滚动`}),`
`,n.jsx(t.li,{children:`图片使用懒加载和适当的格式（WebP）`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsxs(t.p,{children:[n.jsx(t.strong,{children:`渲染优化`}),`：`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`合理使用 `,n.jsx(t.code,{children:`v-memo`}),` 和 `,n.jsx(t.code,{children:`v-once`})]}),`
`,n.jsx(t.li,{children:`避免在模板中进行复杂计算`}),`
`,n.jsxs(t.li,{children:[`使用 `,n.jsx(t.code,{children:`computed`}),` 缓存计算结果`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`开发环境`,children:`开发环境`}),`
`,n.jsxs(t.ol,{start:`20`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`本地开发`}),`：本地开发服务器运行在 `,n.jsx(t.code,{children:`http://localhost:5173/`}),`，无需手动启动。`]}),`
`]}),`
`,n.jsx(t.h2,{id:`文档获取与参考`,children:`文档获取与参考`}),`
`,n.jsx(t.h3,{id:`第三方依赖文档`,children:`第三方依赖文档`}),`
`,n.jsxs(t.ol,{start:`21`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Context7 CLI 工具使用`}),`：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`当需要查阅第三方依赖的官方文档时，使用 Context7 CLI 工具获取最新、准确的文档信息`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`优先获取文档的依赖`}),`：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Shadcn Vue`}),`：组件库使用方法、API 参考、最佳实践`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Vue-ECharts`}),`：图表配置、事件处理、响应式设计`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Pinia`}),`：状态管理模式、store 设计、数据持久化`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Vue Router`}),`：路由配置、导航守卫、动态路由`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Tailwind CSS`}),`：样式类参考、响应式设计、自定义配置`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Lucide`}),`：图标使用方法、图标列表、自定义图标`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`文档查阅策略`,children:`文档查阅策略`}),`
`,n.jsxs(t.ol,{start:`22`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`文档优先级`}),`：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`第一优先级`}),`：使用 Context7 CLI 工具获取官方文档`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`第二优先级`}),`：参考项目内现有的实现示例`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`第三优先级`}),`：基于经验进行合理推断`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`文档应用原则`,children:`文档应用原则`}),`
`,n.jsxs(t.ol,{start:`23`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`文档实践应用`}),`：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`在使用新的 API 或组件前，先通过 Context7 CLI 工具查阅相关文档`}),`
`,n.jsx(t.li,{children:`确保 API 使用方式与官方文档一致，避免过时或错误的用法`}),`
`,n.jsx(t.li,{children:`参考文档中的最佳实践和性能优化建议`}),`
`,n.jsx(t.li,{children:`遵循文档中的命名约定和代码风格`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`代码质量`,children:`代码质量`}),`
`,n.jsx(t.h3,{id:`注释规范`,children:`注释规范`}),`
`,n.jsxs(t.ol,{start:`24`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`注释策略`}),`：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`必须`}),`：为每个类、函数添加 JSDoc 格式的块级注释`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`适度`}),`：仅在代码关键部分与逻辑复杂部分添加行级注释`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`避免`}),`：过度注释显而易见的代码`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`代码结构`,children:`代码结构`}),`
`,n.jsxs(t.ol,{start:`25`,children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`文件组织`}),`：`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`组件文件使用 PascalCase 命名`}),`
`,n.jsx(t.li,{children:`工具函数使用 camelCase 命名`}),`
`,n.jsx(t.li,{children:`常量使用 UPPER_SNAKE_CASE 命名`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`错误处理与边界情况`,children:`错误处理与边界情况`}),`
`,n.jsxs(t.ol,{start:`26`,children:[`
`,n.jsxs(t.li,{children:[`
`,n.jsxs(t.p,{children:[n.jsx(t.strong,{children:`错误处理`}),`：`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`API 调用必须包含错误处理`}),`
`,n.jsx(t.li,{children:`组件 props 提供类型检查和默认值`}),`
`,n.jsxs(t.li,{children:[`使用 `,n.jsx(t.code,{children:`try-catch`}),` 处理可能的运行时错误`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsxs(t.p,{children:[n.jsx(t.strong,{children:`边界情况`}),`：`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`考虑空数据状态的 UI 展示`}),`
`,n.jsx(t.li,{children:`处理加载状态和错误状态`}),`
`,n.jsx(t.li,{children:`提供合理的 loading 和 error 组件`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`代码检查清单`,children:`代码检查清单`}),`
`,n.jsx(t.p,{children:`在提交代码前，请确认：`}),`
`,n.jsxs(t.ul,{className:`contains-task-list`,children:[`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`所有样式都使用 Tailwind CSS`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`没有使用固定宽高（除非必要）`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`布局使用 flex/grid，避免绝对定位`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`重复的 UI 已抽象为组件`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`组件内容通过 props 传入`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`添加了必要的 JSDoc 注释`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`考虑了响应式设计`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`处理了错误和边界情况`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`进行了基本的性能优化`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`使用 Context7 CLI 工具查阅了相关第三方依赖文档`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`API 使用方式与官方文档一致`]}),`
`,n.jsxs(t.li,{className:`task-list-item`,children:[n.jsx(t.input,{type:`checkbox`,disabled:!0}),` `,`遵循了文档中的最佳实践和命名约定`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};