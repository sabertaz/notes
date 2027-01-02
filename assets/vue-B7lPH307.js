import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Vue`,tags:[`Web`,`Vue`]};function i(e){return t()?`:::tip[Version Coverage]

These notes cover both Vue 2 (Options API) and Vue 3 (Composition API), including internal implementation details.

:::

## Basic Concepts [#basic-concepts]

- [Directives](./directives.md) - Control flow, binding, events, model directives
- [Components](./components.md) - Computed properties, slots, provide/inject
- [Composition API](./composition.md) - Setup, lifecycle, reactivity
- [Animation](./animation.md) - Transitions and animation system
- [Concurrent](./concurrent.md) - Async component, suspense
- [Keep Alive and Teleport](./keep-alive-teleport.md) - Component caching and DOM teleportation
- [Router](./router.md) - Router guide
- [Vuex](./vuex.md) - Vuex for state management
- [Toolchain](./toolchain.md) - Vite, CLI

## Advanced Internals [#advanced-internals]

- [Architecture](./architecture.md) - Constructor, prototype, global API
- [Options API](./options.md) - Options merging, normalization
- [Lifecycle](./lifecycle.md) - Component initialization, lifecycle, and rendering
- [Virtual DOM](./virtual-dom.md) - VNode structure and types
- [Template Compiler](./template-compiler.md) - Compilation workflow and performance
- [Legacy Reactivity](./legacy-reactivity.md) - Legacy reactivity system
- [Modern Reactivity](./modern-reactivity.md) - Modern reactivity system

## Quick Start [#quick-start]

### For Beginners [#for-beginners]

Start with:

1. [Directives](./directives.md) - Learn v-if, v-for, v-model, event handling
2. [Components](./components.md) - Understand computed, slots, props
3. [Composition API](./composition.md) - Explore setup, ref, reactive, computed

### For Advanced Users [#for-advanced-users]

Deep dive into:

1. [Architecture](./architecture.md) - How Vue is built
2. [Options API](./options.md) - Options merge strategies
3. [Lifecycle](./lifecycle.md) - From \`new Vue()\` to rendering
4. [Virtual DOM](./virtual-dom.md) - VNode types and rendering
5. [Template Compiler](./template-compiler.md) - Template to render function
6. [Legacy Reactivity](./legacy-reactivity.md) - Observer/Watcher/Dep system
7. [Modern Reactivity](./modern-reactivity.md) - Proxy/reactive/effect system
`:null}var a=e=>[{content:`These notes cover both Vue 2 (Options API) and Vue 3 (Composition API), including internal implementation details.`},{content:`Basic Concepts`,id:`basic-concepts`},{content:`Directives - Control flow, binding, events, model directives`},{content:`Components - Computed properties, slots, provide/inject`},{content:`Composition API - Setup, lifecycle, reactivity`},{content:`Animation - Transitions and animation system`},{content:`Concurrent - Async component, suspense`},{content:`Keep Alive and Teleport - Component caching and DOM teleportation`},{content:`Router - Router guide`},{content:`Vuex - Vuex for state management`},{content:`Toolchain - Vite, CLI`},{content:`Advanced Internals`,id:`advanced-internals`},{content:`Architecture - Constructor, prototype, global API`},{content:`Options API - Options merging, normalization`},{content:`Lifecycle - Component initialization, lifecycle, and rendering`},{content:`Virtual DOM - VNode structure and types`},{content:`Template Compiler - Compilation workflow and performance`},{content:`Legacy Reactivity - Legacy reactivity system`},{content:`Modern Reactivity - Modern reactivity system`},{content:`Quick Start`,id:`quick-start`},{content:`For Beginners`,id:`for-beginners`},{content:`Start with:`},{content:`Directives - Learn v-if, v-for, v-model, event handling`},{content:`Components - Understand computed, slots, props`},{content:`Composition API - Explore setup, ref, reactive, computed`},{content:`For Advanced Users`,id:`for-advanced-users`},{content:`Deep dive into:`},{content:`Architecture - How Vue is built`},{content:`Options API - Options merge strategies`},{content:"Lifecycle - From `new Vue()` to rendering"},{content:`Virtual DOM - VNode types and rendering`},{content:`Template Compiler - Template to render function`},{content:`Legacy Reactivity - Observer/Watcher/Dep system`},{content:`Modern Reactivity - Proxy/reactive/effect system`}],o=e=>[{depth:2,url:`#basic-concepts`,title:n.jsx(n.Fragment,{children:`Basic Concepts`})},{depth:2,url:`#advanced-internals`,title:n.jsx(n.Fragment,{children:`Advanced Internals`})},{depth:2,url:`#quick-start`,title:n.jsx(n.Fragment,{children:`Quick Start`})},{depth:3,url:`#for-beginners`,title:n.jsx(n.Fragment,{children:`For Beginners`})},{depth:3,url:`#for-advanced-users`,title:n.jsx(n.Fragment,{children:`For Advanced Users`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Version Coverage`}),n.jsx(i,{children:n.jsx(t.p,{children:`These notes cover both Vue 2 (Options API) and Vue 3 (Composition API), including internal implementation details.`})})]}),`
`,n.jsx(t.h2,{id:`basic-concepts`,children:`Basic Concepts`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/directives`,children:`Directives`}),` - Control flow, binding, events, model directives`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/components`,children:`Components`}),` - Computed properties, slots, provide/inject`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/composition`,children:`Composition API`}),` - Setup, lifecycle, reactivity`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/animation`,children:`Animation`}),` - Transitions and animation system`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/concurrent`,children:`Concurrent`}),` - Async component, suspense`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/keep-alive-teleport`,children:`Keep Alive and Teleport`}),` - Component caching and DOM teleportation`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/router`,children:`Router`}),` - Router guide`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/vuex`,children:`Vuex`}),` - Vuex for state management`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/toolchain`,children:`Toolchain`}),` - Vite, CLI`]}),`
`]}),`
`,n.jsx(t.h2,{id:`advanced-internals`,children:`Advanced Internals`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/architecture`,children:`Architecture`}),` - Constructor, prototype, global API`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/options`,children:`Options API`}),` - Options merging, normalization`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/lifecycle`,children:`Lifecycle`}),` - Component initialization, lifecycle, and rendering`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/virtual-dom`,children:`Virtual DOM`}),` - VNode structure and types`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/template-compiler`,children:`Template Compiler`}),` - Compilation workflow and performance`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/legacy-reactivity`,children:`Legacy Reactivity`}),` - Legacy reactivity system`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/modern-reactivity`,children:`Modern Reactivity`}),` - Modern reactivity system`]}),`
`]}),`
`,n.jsx(t.h2,{id:`quick-start`,children:`Quick Start`}),`
`,n.jsx(t.h3,{id:`for-beginners`,children:`For Beginners`}),`
`,n.jsx(t.p,{children:`Start with:`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/directives`,children:`Directives`}),` - Learn v-if, v-for, v-model, event handling`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/components`,children:`Components`}),` - Understand computed, slots, props`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/composition`,children:`Composition API`}),` - Explore setup, ref, reactive, computed`]}),`
`]}),`
`,n.jsx(t.h3,{id:`for-advanced-users`,children:`For Advanced Users`}),`
`,n.jsx(t.p,{children:`Deep dive into:`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/architecture`,children:`Architecture`}),` - How Vue is built`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/options`,children:`Options API`}),` - Options merge strategies`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/lifecycle`,children:`Lifecycle`}),` - From `,n.jsx(t.code,{children:`new Vue()`}),` to rendering`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/virtual-dom`,children:`Virtual DOM`}),` - VNode types and rendering`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/template-compiler`,children:`Template Compiler`}),` - Template to render function`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/legacy-reactivity`,children:`Legacy Reactivity`}),` - Observer/Watcher/Dep system`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/web/vue/modern-reactivity`,children:`Modern Reactivity`}),` - Proxy/reactive/effect system`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};