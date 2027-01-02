import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Directives`,tags:[`Web`,`Vue`,`Directive`]};function i(e){return t()?`## Control Flow [#control-flow]

\`\`\`html
<template>
  <p v-if="isShow">Show</p>
  <p v-if="isEnabled">Enabled</p>
  <p v-else>Disabled</p>
  <p v-if="inventory > 10">In Stock</p>
  <p v-else-if="inventory <= 10 && inventory > 0">Almost Sold Out</p>
  <p v-else>Out of Stock</p>
  <ul>
    <!-- list -->
    <li v-for="item in items" :key="item.id">{{ item.message }}</li>
    <li v-for="(item, index) in items">{{ item.message }} {{ index }}</li>
    <!-- destructured list -->
    <li v-for="{ message } in items">{{ message }}</li>
    <li v-for="({ message }, index) in items">{{ message }} {{ index }}</li>
    <!-- nested list -->
    <li v-for="item in items">
      <span v-for="childItem in item.children"> {{ item.message }} {{ childItem }} </span>
    </li>
    <!-- iterator list -->
    <li v-for="item of items">{{ item.message }}</li>
    <!-- object list -->
    <li v-for="(value, key, index) in myObject">{{ index }}. {{ key }}: {{ value }}</li>
    <!-- range list -->
    <li v-for="n in 10">{{ n }}</li>
  </ul>
</template>
\`\`\`

:::tip[Show and If Directive]

Prefer \`v-show\` if you need to toggle something very often (\`display: none\`),
and prefer \`v-if\` if the condition is unlikely to change at runtime (lifecycle called).

:::

:::tip[For and If Directive]

- 不要把 \`v-if\` 和 \`v-for\` 同时用在同一个元素上,
  会带来性能方面的浪费,
  且有语法歧义:
  Vue 2.x 中 \`v-for\` 优先级高于 \`v-if\`,
  Vue 3.x 中 \`v-if\` 优先级高于 \`v-for\`.
- 外层嵌套 template (页面渲染不生成 DOM 节点),
  在这一层进行 \`v-if\` 判断,
  然后在内部进行 \`v-for\` 循环.

\`\`\`ts
// Vue 2.x: compiler/codegen/index.js
export function genElement(el: ASTElement, state: CodegenState): string {
  if (el.parent)
    el.pre = el.pre || el.parent.pre

  if (el.staticRoot && !el.staticProcessed) {
    return genStatic(el, state)
  } else if (el.once && !el.onceProcessed) {
    return genOnce(el, state)
  } else if (el.for && !el.forProcessed) {
    return genFor(el, state)
  } else if (el.if && !el.ifProcessed) {
    return genIf(el, state)
  } else if (el.tag === 'template' && !el.slotTarget && !state.pre) {
    return genChildren(el, state) || 'void 0'
  } else if (el.tag === 'slot') {
    return genSlot(el, state)
  } else {
    // component or element
  }
}
\`\`\`

\`\`\`html
<template v-if="isShow"><p v-for="item in items"></p></template>
\`\`\`

:::

## Attributes [#attributes]

\`\`\`html
<template>
  <a :href="url">Dynamic Link</a>
  <img :src="link" :alt="description" />
  <button :disabled="item.length === 0">Save Item</button>
</template>
\`\`\`

## Class and Style [#class-and-style]

- Static class.
- Array binding.
- Object binding.

\`\`\`html
<script setup lang="ts">
  const isActive = ref(true)
  const hasError = ref(false)
  const activeClass = ref('active')
  const errorClass = ref('text-danger')
  const classObject = reactive({
    active: true,
    'text-danger': false,
  })
  const classObject = computed(() => ({
    active: isActive.value && !error.value,
    'text-danger': hasError.value,
  }))

  const activeColor = ref('red')
  const fontSize = ref(30)
  const styleObject = reactive({
    color: 'red',
    fontSize: '13px',
  })
<\/script>

<template>
  <div class="static"></div>
  <div :class="{ active: isActive, 'text-danger': hasError }"></div>
  <div :class="[isActive ? activeClass : '', errorClass]"></div>
  <div :class="[{ active: isActive }, errorClass]"></div>
  <div :class="classObject"></div>
  <div :style="{ color: activeColor, fontSize: fontSize + 'px' }"></div>
  <div :style="[baseStyles, overridingStyles]"></div>
  <div :style="styleObject"></div>
  <div :style="{ display: ['-webkit-box', '-ms-flexbox', 'flex'] }"></div>
</template>
\`\`\`

## Event [#event]

### Handlers and Modifiers [#handlers-and-modifiers]

\`\`\`html
<div id="handler">
  <button @click="warn('Warn message.', $event)">Submit</button>
  <button @click="one($event), two($event)">Submit</button>

  <!-- 阻止单击事件继续传播 -->
  <a @click.stop="doThis"></a>

  <!-- 提交事件不再重载页面 -->
  <form @submit.prevent="onSubmit"></form>

  <!-- 修饰符可以串联 -->
  <a @click.stop.prevent="doThat"></a>

  <!-- 只有修饰符 -->
  <form @submit.prevent></form>

  <!-- 添加事件监听器时使用事件捕获模式 -->
  <!-- 即内部元素触发的事件先在此处理, 然后才交由内部元素进行处理 -->
  <div @click.capture="doThis">...</div>

  <!-- 只当在 event.target 是当前元素自身时触发处理函数 -->
  <!-- 即事件不是从内部元素触发的 -->
  <div @click.self="doThat">...</div>

  <!-- 点击事件将只会触发一次 -->
  <a @click.once="doThis"></a>

  <!-- 滚动事件的默认行为 (即滚动行为) 将会立即触发   -->
  <!-- 而不会等待 \`onScroll\` 完成                   -->
  <!-- 这其中包含 \`event.preventDefault()\` 的情况   -->
  <div @scroll.passive="onScroll">...</div>

  <input @keyup.enter="submit" />
  <input @keyup.tab="submit" />
  <input @keyup.delete="submit" />
  <input @keyup.esc="submit" />
  <input @keyup.space="submit" />
  <input @keyup.up="submit" />
  <input @keyup.down="submit" />
  <input @keyup.left="submit" />
  <input @keyup.right="submit" />
  <input @keyup.page-down="onPageDown" />
  <input @keyup.ctrl.enter="clear" />
  <input @keyup.alt.space="clear" />
  <input @keyup.shift.up="clear" />
  <input @keyup.meta.right="clear" />

  <!-- Ctrl + Click -->
  <div @click.ctrl="doSomething">Do something</div>
  <!-- 即使 Alt 或 Shift 被一同按下时也会触发 -->
  <button @click.ctrl="onClick">A</button>
  <!-- 有且只有 Ctrl 被按下的时候才触发 -->
  <button @click.ctrl.exact="onCtrlClick">A</button>
  <!-- 没有任何系统修饰符被按下的时候才触发 -->
  <button @click.exact="onClick">A</button>
  <button @click.left="onClick">Left click</button>
  <button @click.right="onClick">Right click</button>
  <button @click.middle="onClick">Middle click</button>
</div>
\`\`\`

\`\`\`ts
Vue.createApp({
  methods: {
    warn(message, event) {
      if (event)
        event.preventDefault()
      alert(message)
    },
    one(event) {
      if (event)
        event.preventDefault()
      console.log('one')
    },
    two(event) {
      if (event)
        event.preventDefault()
      console.log('two')
    },
  },
}).mount('#inline-handler')
\`\`\`

### Custom [#custom]

Form events:

\`\`\`ts
app.component('CustomForm', {
  emits: {
    // 没有验证
    click: null,

    // 验证 submit 事件
    submit: ({ email, password }) => {
      if (email && password) {
        return true
      } else {
        console.warn('Invalid submit event payload!')
        return false
      }
    },
  },
  methods: {
    customEvent() {
      this.$emit('custom-event')
    },
    submitForm(email, password) {
      this.$emit('submit', { email, password })
    },
  },
})
\`\`\`

\`\`\`html
<custom-form @click="handleClick" @submit="handleSubmit" @custom-event="handleEvent"></custom-form>
\`\`\`

Drag and Drop events:

\`\`\`html
<!-- Drag.vue -->
<template>
  <div draggable="true" @dragstart.self="onDrag">
    <slot />
  </div>
</template>

<script>
  export default {
    props: {
      transferData: {
        type: Object,
        required: true,
      },
    },
    methods: {
      onDrag(e) {
        e.dataTransfer.effectAllowed = 'move'
        e.dataTransfer.dropEffect = 'move'
        e.dataTransfer.setData('payload', JSON.stringify(this.transferData))
      },
    },
  }
<\/script>
\`\`\`

\`\`\`html
<!-- Drop.vue -->
<template>
  <div @dragenter.prevent @dragover.prevent @drop.stop="onDrop">
    <slot />
  </div>
</template>

<script>
  export default {
    methods: {
      onDrop(e) {
        const transferData = JSON.parse(e.dataTransfer.getData('payload'))
        this.$emit('drop', transferData)
      },
    },
  }
<\/script>
\`\`\`

## Model [#model]

本质为语法糖 (\`v-model = v-bind + v-on\`):

\`\`\`html
<input v-model="searchText" />
<input :value="searchText" @input="searchText = $event.target.value" />
\`\`\`

- \`checkbox\`/\`radio\`:
  \`checked\` property and \`@change\` event.
- Multiple \`checkbox\`:
  value array.
- \`select\`:
  \`value\` property and \`@change\` event.
- \`text\`/\`textarea\`:
  \`value\` property and \`@input\` event.
- Child component:
  - Default: \`value\` property and \`@input\` event.
  - Use \`options.model\` on Child component to change default \`v-bind\` and \`v-on\`.

\`\`\`html
<input v-model="message" placeholder="edit me" />
<textarea v-model="message" placeholder="add multiple lines"></textarea>

<input type="radio" id="one" value="One" v-model="picked" />
<input type="radio" id="two" value="Two" v-model="picked" />

<input type="checkbox" id="checkbox" v-model="checked" />
<label for="checkbox">{{ checked }}</label>

<input type="checkbox" id="jack" value="Jack" v-model="checkedNames" />
<input type="checkbox" id="john" value="John" v-model="checkedNames" />
<input type="checkbox" id="mike" value="Mike" v-model="checkedNames" />

<select v-model="selected">
  <option disabled value="">Please select one</option>
  <option>A</option>
  <option>B</option>
  <option>C</option>
</select>

<select v-model="selected" multiple>
  <option>A</option>
  <option>B</option>
  <option>C</option>
</select>

<!-- Debounce -->
<input v-model.lazy="msg" />
<!-- 自动将用户的输入值转为数值类型 -->
<input v-model.number="age" type="number" />
<!-- 自动过滤用户输入的首尾空白字符 -->
<input v-model.trim="msg" />
\`\`\`

Component \`v-model\` directive:

\`\`\`html
<CustomInput v-model="searchText" />
<CustomInput :modelValue="searchText" @update:modelValue="newValue => searchText = newValue" />
\`\`\`

\`\`\`html
<!-- CustomInput.vue -->
<script setup>
  defineProps(['modelValue'])
  defineEmits(['update:modelValue'])
<\/script>

<template>
  <input :value="modelValue" @input="$emit('update:modelValue', $event.target.value)" />
</template>
\`\`\`

\`\`\`html
<!-- CustomInput.vue -->
<script setup>
  import { computed } from 'vue'

  const props = defineProps(['modelValue'])
  const emit = defineEmits(['update:modelValue'])

  const value = computed({
    get() {
      return props.modelValue
    },
    set(value) {
      emit('update:modelValue', value)
    },
  })
<\/script>

<template>
  <input v-model="value" />
</template>
\`\`\`

Custom component \`v-model\` name:

\`\`\`html
<!-- MyComponent.vue -->
<script setup>
  defineProps(['title'])
  defineEmits(['update:title'])
<\/script>

<template>
  <input type="text" :value="title" @input="$emit('update:title', $event.target.value)" />
</template>
\`\`\`

Custom component \`v-model\` modifier:

\`\`\`html
<script setup>
  const props = defineProps({
    modelValue: String,
    modelModifiers: { default: () => ({}) },
  })

  const emit = defineEmits(['update:modelValue'])

  function emitValue(e) {
    let value = e.target.value
    if (props.modelModifiers.capitalize) {
      value = value.charAt(0).toUpperCase() + value.slice(1)
    }
    emit('update:modelValue', value)
  }
<\/script>

<template>
  <input type="text" :value="modelValue" @input="emitValue" />
</template>
\`\`\`

## Customization [#customization]

Custom [build-in directives](https://github.com/vuejs/core/tree/main/packages/runtime-dom/src/directives):

\`\`\`html
<script setup lang="ts">
  import { ref, vModelText } from 'vue'

  vModelText.updated = (el, { value, modifiers: { capitalize } }) => {
    if (capitalize && Object.hasOwn(value, 0)) {
      el.value = value[0].toUpperCase() + value.slice(1)
    }
  }

  const value = ref('')
<\/script>

<template>
  <input v-model.capitalize="value" type="text" />
</template>
\`\`\`

Custom [new directives](https://github.com/vuejs/core/blob/main/packages/runtime-core/src/directives.ts):

\`\`\`ts
const vDirective = {
  // 在绑定元素的 attribute 前
  // 或事件监听器应用前调用
  created(el, binding, vnode, prevVnode) {},
  // 在元素被插入到 DOM 前调用
  beforeMount(el, binding, vnode, prevVnode) {},
  // 在绑定元素的父组件
  // 及其他自己的所有子节点都挂载完成后调用
  mounted(el, binding, vnode, prevVnode) {},
  // 绑定元素的父组件更新前调用
  beforeUpdate(el, binding, vnode, prevVnode) {},
  // 在绑定元素的父组件
  // 及其他自己的所有子节点都更新后调用
  updated(el, binding, vnode, prevVnode) {},
  // 绑定元素的父组件卸载前调用
  beforeUnmount(el, binding, vnode, prevVnode) {},
  // 绑定元素的父组件卸载后调用
  unmounted(el, binding, vnode, prevVnode) {},
}
\`\`\`
`:null}var a=e=>[{content:`Control Flow`,id:`control-flow`},{content:"Prefer `v-show` if you need to toggle something very often (`display: none`),\nand prefer `v-if` if the condition is unlikely to change at runtime (lifecycle called)."},{content:"不要把 `v-if` 和 `v-for` 同时用在同一个元素上,\n会带来性能方面的浪费,\n且有语法歧义:\nVue 2.x 中 `v-for` 优先级高于 `v-if`,\nVue 3.x 中 `v-if` 优先级高于 `v-for`."},{content:"外层嵌套 template (页面渲染不生成 DOM 节点),\n在这一层进行 `v-if` 判断,\n然后在内部进行 `v-for` 循环."},{content:`Attributes`,id:`attributes`},{content:`Class and Style`,id:`class-and-style`},{content:`Static class.`},{content:`Array binding.`},{content:`Object binding.`},{content:`Event`,id:`event`},{content:`Handlers and Modifiers`,id:`handlers-and-modifiers`},{content:`Custom`,id:`custom`},{content:`Form events:`},{content:`Drag and Drop events:`},{content:`Model`,id:`model`},{content:"本质为语法糖 (`v-model = v-bind + v-on`):"},{content:"`checkbox`/`radio`:\n`checked` property and `@change` event."},{content:"Multiple `checkbox`:\nvalue array."},{content:"`select`:\n`value` property and `@change` event."},{content:"`text`/`textarea`:\n`value` property and `@input` event."},{content:`Child component:`},{content:"Default: `value` property and `@input` event."},{content:"Use `options.model` on Child component to change default `v-bind` and `v-on`."},{content:"Component `v-model` directive:"},{content:"Custom component `v-model` name:"},{content:"Custom component `v-model` modifier:"},{content:`Customization`,id:`customization`},{content:`Custom build-in directives:`},{content:`Custom new directives:`}],o=e=>[{depth:2,url:`#control-flow`,title:n.jsx(n.Fragment,{children:`Control Flow`})},{depth:2,url:`#attributes`,title:n.jsx(n.Fragment,{children:`Attributes`})},{depth:2,url:`#class-and-style`,title:n.jsx(n.Fragment,{children:`Class and Style`})},{depth:2,url:`#event`,title:n.jsx(n.Fragment,{children:`Event`})},{depth:3,url:`#handlers-and-modifiers`,title:n.jsx(n.Fragment,{children:`Handlers and Modifiers`})},{depth:3,url:`#custom`,title:n.jsx(n.Fragment,{children:`Custom`})},{depth:2,url:`#model`,title:n.jsx(n.Fragment,{children:`Model`})},{depth:2,url:`#customization`,title:n.jsx(n.Fragment,{children:`Customization`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`control-flow`,children:`Control Flow`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-if</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;isShow&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Show</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-if</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;isEnabled&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Enabled</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-else</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Disabled</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-if</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;inventory &gt; 10&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">In Stock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-else-if</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;inventory &lt;= 10 &amp;&amp; inventory &gt; 0&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Almost Sold Out</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-else</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Out of Stock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ul</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    &lt;!-- list --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;item in items&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:key</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;item.id&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{{ item.message }}</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;(item, index) in items&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{{ item.message }} {{ index }}</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    &lt;!-- destructured list --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;{ message } in items&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{{ message }}</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;({ message }, index) in items&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{{ message }} {{ index }}</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    &lt;!-- nested list --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;item in items&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;childItem in item.children&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> {{ item.message }} {{ childItem }} </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    &lt;!-- iterator list --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;item of items&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{{ item.message }}</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    &lt;!-- object list --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;(value, key, index) in myObject&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{{ index }}. {{ key }}: {{ value }}</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    &lt;!-- range list --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;n in 10&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{{ n }}</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ul</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Show and If Directive`}),n.jsx(i,{children:n.jsxs(t.p,{children:[`Prefer `,n.jsx(t.code,{children:`v-show`}),` if you need to toggle something very often (`,n.jsx(t.code,{children:`display: none`}),`),
and prefer `,n.jsx(t.code,{children:`v-if`}),` if the condition is unlikely to change at runtime (lifecycle called).`]})})]}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`For and If Directive`}),n.jsxs(i,{children:[n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`不要把 `,n.jsx(t.code,{children:`v-if`}),` 和 `,n.jsx(t.code,{children:`v-for`}),` 同时用在同一个元素上,
会带来性能方面的浪费,
且有语法歧义:
Vue 2.x 中 `,n.jsx(t.code,{children:`v-for`}),` 优先级高于 `,n.jsx(t.code,{children:`v-if`}),`,
Vue 3.x 中 `,n.jsx(t.code,{children:`v-if`}),` 优先级高于 `,n.jsx(t.code,{children:`v-for`}),`.`]}),`
`,n.jsxs(t.li,{children:[`外层嵌套 template (页面渲染不生成 DOM 节点),
在这一层进行 `,n.jsx(t.code,{children:`v-if`}),` 判断,
然后在内部进行 `,n.jsx(t.code,{children:`v-for`}),` 循环.`]}),`
`]}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Vue 2.x: compiler/codegen/index.js</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">genElement</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ASTElement</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">state</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">CodegenState</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">string </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">parent</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">pre </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">pre </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|| </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">parent</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">pre</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">staticRoot </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; !</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">staticProcessed</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">genStatic</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">state</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">once </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; !</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">onceProcessed</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">genOnce</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">state</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">for </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; !</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">forProcessed</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">genFor</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">state</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">if </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; !</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">ifProcessed</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">genIf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">state</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">tag </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;template&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; !</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">slotTarget </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; !</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">state</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">pre</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">genChildren</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">state</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|| </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;void 0&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">tag </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;slot&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">genSlot</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">state</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // component or element</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-if</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;isShow&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;item in items&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})})]})]}),`
`,n.jsx(t.h2,{id:`attributes`,children:`Attributes`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;url&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Dynamic Link</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;link&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:alt</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;description&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:disabled</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;item.length === 0&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Save Item</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`class-and-style`,children:`Class and Style`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Static class.`}),`
`,n.jsx(t.li,{children:`Array binding.`}),`
`,n.jsx(t.li,{children:`Object binding.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setup lang</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;ts&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">isActive </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ref</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">hasError </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ref</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">activeClass </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ref</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;active&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">errorClass </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ref</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;text-danger&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">classObject </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">reactive</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    active</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;text-danger&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">classObject </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">computed</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    active</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">isActive</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">value </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; !</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">error</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;text-danger&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">hasError</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }))</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">activeColor </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ref</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;red&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fontSize </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ref</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">styleObject </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">reactive</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;red&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    fontSize</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;13px&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;static&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;{ active: isActive, &#x27;text-danger&#x27;: hasError }&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;[isActive ? activeClass : &#x27;&#x27;, errorClass]&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;[{ active: isActive }, errorClass]&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;classObject&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;{ color: activeColor, fontSize: fontSize + &#x27;px&#x27; }&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;[baseStyles, overridingStyles]&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;styleObject&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;{ display: [&#x27;-webkit-box&#x27;, &#x27;-ms-flexbox&#x27;, &#x27;flex&#x27;] }&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`event`,children:`Event`}),`
`,n.jsx(t.h3,{id:`handlers-and-modifiers`,children:`Handlers and Modifiers`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;handler&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@click</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;warn(&#x27;Warn message.&#x27;, $event)&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Submit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@click</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;one($event), two($event)&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Submit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- 阻止单击事件继续传播 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@click.stop</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;doThis&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- 提交事件不再重载页面 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">form </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@submit.prevent</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;onSubmit&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">form</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- 修饰符可以串联 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@click.stop.prevent</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;doThat&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- 只有修饰符 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">form </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@submit.prevent</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">form</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- 添加事件监听器时使用事件捕获模式 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- 即内部元素触发的事件先在此处理, 然后才交由内部元素进行处理 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@click.capture</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;doThis&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- 只当在 event.target 是当前元素自身时触发处理函数 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- 即事件不是从内部元素触发的 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@click.self</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;doThat&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- 点击事件将只会触发一次 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@click.once</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;doThis&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- 滚动事件的默认行为 (即滚动行为) 将会立即触发   --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- 而不会等待 \`onScroll\` 完成                   --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- 这其中包含 \`event.preventDefault()\` 的情况   --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@scroll.passive</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;onScroll&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@keyup.enter</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;submit&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@keyup.tab</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;submit&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@keyup.delete</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;submit&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@keyup.esc</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;submit&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@keyup.space</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;submit&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@keyup.up</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;submit&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@keyup.down</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;submit&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@keyup.left</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;submit&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@keyup.right</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;submit&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@keyup.page-down</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;onPageDown&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@keyup.ctrl.enter</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;clear&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@keyup.alt.space</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;clear&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@keyup.shift.up</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;clear&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@keyup.meta.right</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;clear&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- Ctrl + Click --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@click.ctrl</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;doSomething&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Do something</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- 即使 Alt 或 Shift 被一同按下时也会触发 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@click.ctrl</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;onClick&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- 有且只有 Ctrl 被按下的时候才触发 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@click.ctrl.exact</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;onCtrlClick&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- 没有任何系统修饰符被按下的时候才触发 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@click.exact</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;onClick&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@click.left</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;onClick&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Left click</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@click.right</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;onClick&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Right click</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@click.middle</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;onClick&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Middle click</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Vue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createApp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  methods</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    warn</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">message</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        event</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">preventDefault</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      alert</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">message</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    one</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        event</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">preventDefault</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;one&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    two</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        event</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">preventDefault</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;two&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mount</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;#inline-handler&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`custom`,children:`Custom`}),`
`,n.jsx(t.p,{children:`Form events:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">app</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">component</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;CustomForm&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  emits</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 没有验证</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    click</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 验证 submit 事件</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    submit</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">email</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">password </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">email </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">password</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">warn</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Invalid submit event payload!&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  methods</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    customEvent</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">$emit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;custom-event&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    submitForm</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">email</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">password</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">$emit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;submit&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">email</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">password </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">custom-form </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@click</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;handleClick&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@submit</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;handleSubmit&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@custom-event</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;handleEvent&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">custom-form</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Drag and Drop events:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- Drag.vue --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">draggable</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;true&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@dragstart.self</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;onDrag&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">slot </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">default </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    props</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      transferData</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Object</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        required</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    methods</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      onDrag</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        e</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dataTransfer</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">effectAllowed </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;move&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        e</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dataTransfer</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dropEffect </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;move&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        e</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dataTransfer</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setData</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;payload&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">JSON</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">stringify</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">transferData</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- Drop.vue --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@dragenter.prevent @dragover.prevent @drop.stop</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;onDrop&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">slot </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">default </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    methods</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      onDrop</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">transferData </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">JSON</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">parse</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dataTransfer</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getData</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;payload&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">$emit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;drop&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">transferData</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`model`,children:`Model`}),`
`,n.jsxs(t.p,{children:[`本质为语法糖 (`,n.jsx(t.code,{children:`v-model = v-bind + v-on`}),`):`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;searchText&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;searchText&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@input</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;searchText = $event.target.value&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`checkbox`}),`/`,n.jsx(t.code,{children:`radio`}),`:
`,n.jsx(t.code,{children:`checked`}),` property and `,n.jsx(t.code,{children:`@change`}),` event.`]}),`
`,n.jsxs(t.li,{children:[`Multiple `,n.jsx(t.code,{children:`checkbox`}),`:
value array.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`select`}),`:
`,n.jsx(t.code,{children:`value`}),` property and `,n.jsx(t.code,{children:`@change`}),` event.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`text`}),`/`,n.jsx(t.code,{children:`textarea`}),`:
`,n.jsx(t.code,{children:`value`}),` property and `,n.jsx(t.code,{children:`@input`}),` event.`]}),`
`,n.jsxs(t.li,{children:[`Child component:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Default: `,n.jsx(t.code,{children:`value`}),` property and `,n.jsx(t.code,{children:`@input`}),` event.`]}),`
`,n.jsxs(t.li,{children:[`Use `,n.jsx(t.code,{children:`options.model`}),` on Child component to change default `,n.jsx(t.code,{children:`v-bind`}),` and `,n.jsx(t.code,{children:`v-on`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;message&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">placeholder</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;edit me&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">textarea </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;message&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">placeholder</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;add multiple lines&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">textarea</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;radio&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;one&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;One&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;picked&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;radio&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;two&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Two&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;picked&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;checkbox&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;checkbox&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;checked&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">label </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;checkbox&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{{ checked }}</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">label</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;checkbox&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;jack&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Jack&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;checkedNames&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;checkbox&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;john&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;John&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;checkedNames&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;checkbox&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;mike&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Mike&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;checkedNames&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">select </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;selected&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">option </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">disabled value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Please select one</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">option</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">option</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">option</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">option</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">B</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">option</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">option</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">C</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">option</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">select</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">select </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;selected&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">multiple</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">option</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">option</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">option</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">B</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">option</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">option</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">C</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">option</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">select</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- Debounce --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model.lazy</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;msg&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- 自动将用户的输入值转为数值类型 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model.number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;age&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;number&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- 自动过滤用户输入的首尾空白字符 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model.trim</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;msg&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Component `,n.jsx(t.code,{children:`v-model`}),` directive:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">CustomInput </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;searchText&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">CustomInput </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:modelValue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;searchText&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@update:modelValue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;newValue =&gt; searchText = newValue&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- CustomInput.vue --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setup</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  defineProps</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">([</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;modelValue&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  defineEmits</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">([</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;update:modelValue&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;modelValue&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@input</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;$emit(&#x27;update:modelValue&#x27;, $event.target.value)&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- CustomInput.vue --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setup</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  import </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">computed </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;vue&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">props </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">defineProps</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">([</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;modelValue&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">emit </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">defineEmits</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">([</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;update:modelValue&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">computed</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    get</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">props</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">modelValue</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    set</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      emit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;update:modelValue&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;value&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Custom component `,n.jsx(t.code,{children:`v-model`}),` name:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- MyComponent.vue --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setup</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  defineProps</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">([</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;title&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  defineEmits</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">([</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;update:title&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;text&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;title&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@input</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;$emit(&#x27;update:title&#x27;, $event.target.value)&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Custom component `,n.jsx(t.code,{children:`v-model`}),` modifier:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setup</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">props </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">defineProps</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    modelValue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    modelModifiers</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">default</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({}) }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">emit </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">defineEmits</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">([</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;update:modelValue&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">emitValue</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">target</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">value</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">props</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">modelModifiers</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">capitalize</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      value </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">charAt</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">toUpperCase</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">slice</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    emit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;update:modelValue&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;text&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;modelValue&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@input</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;emitValue&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`customization`,children:`Customization`}),`
`,n.jsxs(t.p,{children:[`Custom `,n.jsx(t.a,{href:`https://github.com/vuejs/core/tree/main/packages/runtime-dom/src/directives`,children:`build-in directives`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setup lang</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;ts&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  import </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ref</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vModelText </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;vue&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  vModelText</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">updated </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">modifiers</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">capitalize </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} }) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">capitalize </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Object</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">hasOwn</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">value </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">toUpperCase</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">slice</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ref</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">v-model.capitalize</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;value&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;text&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">template</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Custom `,n.jsx(t.a,{href:`https://github.com/vuejs/core/blob/main/packages/runtime-core/src/directives.ts`,children:`new directives`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vDirective </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 在绑定元素的 attribute 前</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 或事件监听器应用前调用</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  created</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">binding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vnode</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prevVnode</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 在元素被插入到 DOM 前调用</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  beforeMount</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">binding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vnode</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prevVnode</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 在绑定元素的父组件</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 及其他自己的所有子节点都挂载完成后调用</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  mounted</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">binding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vnode</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prevVnode</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 绑定元素的父组件更新前调用</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  beforeUpdate</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">binding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vnode</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prevVnode</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 在绑定元素的父组件</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 及其他自己的所有子节点都更新后调用</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  updated</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">binding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vnode</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prevVnode</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 绑定元素的父组件卸载前调用</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  beforeUnmount</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">binding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vnode</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prevVnode</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 绑定元素的父组件卸载后调用</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  unmounted</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">el</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">binding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vnode</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prevVnode</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};