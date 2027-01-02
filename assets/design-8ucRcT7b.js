import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Design`,tags:[`Web`,`CSS`,`Design`]};function i(e){return t()?`## Key Points [#key-points]

- Design [tokens](https://blog.maximeheckel.com/posts/building-a-design-system-from-scratch).
- Content.
- Centering.
- Spacing.
- Color and contrast.
- Balance (position).
- Primary and secondary color.
- Custom text (font).
- Font family.
- Images and links.

## Principles [#principles]

### Cicada [#cicada]

[禅原则](https://www.sitepoint.com/the-cicada-principle-and-why-it-matters-to-web-designers):

当用户注意到一个有辨识度的特征 (比如木纹上的节疤) 在以固定的规律循环重复时,
那它试图营造的自然随机性就会立刻崩塌.
使用 CSS 实现形状时, 应尽可能地重现大自然的随机性.

### Fitts Law [#fitts-law]

费茨定律:

人机交互和人体工程学中人类活动的模型,
它预测了从任意位置快速移动到一个目标位置所需的时间,
由 2 个位置的距离（D）和目标大小（S）有关, 正比于 D, 反比于 S:

- 关联性强的 UI 放置在一起.
- 大拇指点击热区.
- 屏幕边界视为无限大 (容易到达).
- 关机滑动距离长.
- 利用透明边框或伪元素扩大可点击区域 (hit area).

### 米勒定律 [#米勒定律]

人的短时记忆能力广度为 7±2 个信息块:

- 手机号/银行卡号/超大数字分段放置, 信息分层 e.g. \`134 9999 9999\`, \`999, 999, 999\`.
- 文章布局时增大段落间 margin, 改变部分文字的粗细/字体/颜色.
- 导航/选项卡不超过 9 个 (超过 9 个可使用 dropdown/subMenu).

### 席克定律 [#席克定律]

用户所面临的选择数量越多,
做出选择所花费的时间就越长,
在人机交互的界面中选项越多,
意味着用户做出决策的时间越长:

- 减少选项并提供默认值.
- 分类分层.
- 分步分页 (大部分手机应用注册界面).

### 泰斯勒定律 [#泰斯勒定律]

泰斯勒定律又称复杂性守恒定律,
该定律认为每一个过程都有其固有的复杂性,
这个复杂性存在一个临界点,
超过了这个点就不能再简化了,
你只能将固有的复杂性从一个地方移动到另外一个地方:

- 智能手机: 按键的复杂度转为手机操作系统的复杂度.
- 智能推荐: 用户自己选择筛选条件的复杂度转为人工智能算法的复杂度.

## Design Systems [#design-systems]

- [OpenUI: W3C Community Group](https://open-ui.org)
- [Design Systems Database](https://designsystems.surf)
- [Component Gallery: Components Collection from Best Design Systems](https://github.com/inbn/component-gallery)
- [Global Design System](https://bradfrost.com/blog/post/a-global-design-system)
- [Logo System: Logo Design Library](https://logosystem.co)

## Design Tokens [#design-tokens]

[Design tokens](https://southleft.com/insights/design-systems/the-value-of-design-tokens)
are the atomic building blocks of a design system.
Think of them as named containers that store your website’s visual DNA:

- Colors.
- Fonts.
- Spacing.
- Sizing
- And more.

Importance of design tokens:

- Consistency:
  A token like “brand-blue” with the value “#006699” ensures
  that exact blue is used everywhere.
  This extends to spacing, typography, and more.
- Maintainability:
  Update the token, and changes ripple through your entire application
  to complete a design refresh.
- Scalability:
  Design tokens keep your growing projects organized.
  New components inherit your design rules, guaranteeing a unified look.
- Collaboration:
  Tokens become a shared language between designers and developers,
  a single source of truth for your website’s style.

### Workflow [#workflow]

Tiered structure: we define tokens at different levels of abstraction:

- Tier 1: Base value \`(--color-brand-blue-800)\`.
- Tier 2: Semantic meaning \`(--theme-color-content-default)\`.
- Tier 3: Component-specific use \`(--theme-color-button-content)\`.

\`\`\`html
<script>
  // my-button.js
  class MyButton extends HTMLElement {
    // ... your component setup

    connectedCallback() {
      this.shadowRoot.innerHTML = \`
       <style>
         button {
           background-color: var(--theme-color-button-content); /* Tier 3 token */
           padding: var(--spacing-base);
           color: var(--theme-color-content-default);
         }
       </style>
       <button><slot>Default Button</slot></button>
     \`
    }
    // ... rest of your component code
  }

  customElements.define('my-button', MyButton)
<\/script>

<style>
  /* Design tokens as CSS custom properties */
  :root {
    --color-brand-blue-800: #069; /* Tier 1 */
    --theme-color-content-default: var(--color-brand-blue-800); /* Tier 2 */
    --theme-color-button-content: var(--theme-color-content-default); /* Tier 3 */
  }
</style>
\`\`\`

Implementing design tokens in your workflow:

- Design Phase: Defining Visual DNA:
  - Define your design tokens in a shared document.
  - Use tools like Figma, Sketch, or Adobe XD to create a design system.
  - Craft the core visual attributes: color palettes, typography, spacing and sizing.
  - Define tokens hierarchical structure: this is where tokens become powerful.
- Exporting Phase: Generating Tokens:
  - Use tools like Token Studio, Style Dictionary, or Figma Tokens to generate tokens.
  - Export tokens in a format (\`JSON\`/\`YAML\`)
    that can be consumed by your development environment.
  - Define a naming convention for your tokens.
  - Take use of version control and continuous integration.
- Development Phase: Implementing Tokens:
  - Create a CSS file to store your tokens.
  - Use CSS custom properties to define your tokens.
  - Implement tokens in your components.
  - Component library integration:
    include the generated styles in your component library environment setup
    (e.g. Storybook).
- Maintenance Phase: Updating Tokens:
  - Regenerate tokens and update your CSS file:
    design systems aren’t static.
  - Test your components to ensure the changes are applied correctly.
  - Use version control to track changes.

### CSS [#css]

[Theming with modern CSS](https://piccalil.li/blog/how-were-approaching-theming-with-modern-css):

\`\`\`css
:root {
  /* Fluid type scale core tokens */
  --size-step-minus-2: clamp(0.6944rem, 0.6376rem + 0.284vi, 0.84rem);
  --size-step-minus-1: clamp(0.8333rem, 0.7488rem + 0.4228vi, 1.05rem);
  --size-step-0: clamp(1rem, 0.878rem + 0.6098vi, 1.3125rem);
  --size-step-1: clamp(1.2rem, 1.028rem + 0.8598vi, 1.6406rem);
  --size-step-2: clamp(1.44rem, 1.2016rem + 1.1918vi, 2.0508rem);
  --size-step-3: clamp(1.728rem, 1.402rem + 1.6302vi, 2.5635rem);
  --size-step-4: clamp(2.0736rem, 1.6323rem + 2.2063vi, 3.2043rem);
  --size-step-5: clamp(2.4883rem, 1.8963rem + 2.9602vi, 4.0054rem);
  --size-step-6: clamp(2.986rem, 2.1974rem + 3.943vi, 5.0068rem);
  --size-step-7: clamp(3.5832rem, 2.5392rem + 5.2201vi, 6.2585rem);

  /* Fluid space scale core tokens */
  --space-3xs: clamp(0.25rem, 0.2256rem + 0.122vi, 0.3125rem);
  --space-2xs: clamp(0.5rem, 0.4268rem + 0.3659vi, 0.6875rem);
  --space-xs: clamp(0.75rem, 0.6524rem + 0.4878vi, 1rem);
  --space-s: clamp(1rem, 0.878rem + 0.6098vi, 1.3125rem);
  --space-m: clamp(1.5rem, 1.3049rem + 0.9756vi, 2rem);
  --space-l: clamp(2rem, 1.7561rem + 1.2195vi, 2.625rem);
  --space-xl: clamp(3rem, 2.6341rem + 1.8293vi, 3.9375rem);
  --space-2xl: clamp(4rem, 3.5122rem + 2.439vi, 5.25rem);
  --space-3xl: clamp(6rem, 5.2683rem + 3.6585vi, 7.875rem);

  /* Colors core tokens */
  --color-light: #fff;
  --color-light-shade: #f3f5f7;
  --color-dark: #000;
  --color-mid: #ebebeb;
  --color-mid-shade: #dedede;
  --color-midnight: #4a4e69;
  --color-midnight-shade: #22223b;
  --color-eggshell: #f2e9e4;
  --color-blue: #3b71fe;
  --color-blue-glare: #eef6fd;
  --color-slate: #4f5563;

  /* Abstract into more specific, semantic variables */
  --leading: 1.5;
  --leading-short: 1.3;
  --leading-fine: 1.1;
  --leading-flat: 1;
  --leading-loose: 1.7;
  --kerning: normal;
  --kerning-tight: -0.04ch;
  --kerning-loose: 0.1ch;
  --text-size-base: var(--size-step-0);
  --text-size-meta: var(--size-step-minus-1);
  --text-size-heading-1: var(--size-step-5);
  --text-size-heading-2: var(--size-step-4);
  --text-size-heading-3: var(--size-step-3);
  --text-size-heading-4: var(--size-step-2);
  --text-size-prose: var(--text-size-base);
  --space-gutter: var(--space-m);
  --space-gutter-s: var(--space-s);
  --space-gutter-l: var(--space-l);
  --space-regions: var(--space-xl);
  --size-wrapper-max-width: 1135px;
  --color-global-bg: var(--color-light);
  --color-global-text: var(--color-dark);
  --color-surface-bg: var(--color-mid);
  --color-surface-bg-interact: var(--color-mid-shade);
  --color-surface-text: var(--color-dark);
  --color-surface-text-interact: var(--color-dark);
  --font-base:
    -apple-system, 'BlinkMacSystemFont', avenir next, avenir, segoe ui, helvetica neue, helvetica, cantarell, ubuntu,
    roboto, noto, arial, sans-serif;
  --font-display: var(--font-base);
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-bold: 700;
  --font-weight-black: 900;
  --focus-ring: 2px solid currentcolor;
  --focus-ring-offset: 2px;
}

body {
  font-family: var(--font-base);
  font-size: var(--text-size-base);
  line-height: var(--leading);
  color: var(--color-global-text);
  background: var(--color-global-bg);
}

.grid {
  display: grid;
  grid-template-columns: repeat(var(--grid-placement, auto-fill), minmax(var(--grid-min-item-size, 16rem), 1fr));
  gap: var(--space-gutter, var(--space-s-l));
}

.button {
  display: inline-flex;
  gap: var(--button-gap, var(--space-gutter));
  padding: var(--button-padding, 0.8em 1.5em);
  font-weight: var(--button-font-weight, var(--font-weight-medium));
  line-height: var(--button-leading, var(--leading-fine));
  color: var(--button-text, var(--color-surface-text));
  text-transform: var(--button-text-transform, uppercase);
  letter-spacing: var(--button-kerning, var(--kerning-loose));
  text-decoration: none;
  background: var(--button-bg, var(--color-surface-bg));
  border-radius: var(--button-radius, 0);
}

.button:hover {
  color: var(--button-interact-text, var(--color-surface-text-interact));
  background: var(--button-interact-bg, var(--color-surface-bg-interact));
}
\`\`\`

### Variants [#variants]

\`\`\`tsx
import type { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'filled' | 'outlined'

export type ButtonProps = {
  /**
   * the variant of the button to use
   * @default 'outlined'
   */
  variant?: ButtonVariant
} & ButtonHTMLAttributes<HTMLButtonElement>

const ButtonStyles: { [key in ButtonVariant]: React.CSSProperties } = {
  filled: {
    backgroundColor: 'blue', // Change this to your filled button color
    color: 'white',
  },
  outlined: {
    border: '2px solid blue', // Change this to your outlined button color
    backgroundColor: 'transparent',
    color: 'blue',
  },
}

export function Button({
  variant = 'outlined',
  children,
  style,
  ...rest
}: ButtonProps) {
  return (
    <button
      type="button"
      style={{
        ...ButtonStyles[variant],
        padding: '10px 20px',
        borderRadius: '5px',
        cursor: 'pointer',
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  )
}
\`\`\`

### Naming Convention [#naming-convention]

- Design tokens naming [best practices](https://www.smashingmagazine.com/2024/05/naming-best-practices).

## Components [#components]

- [UX Checklist](https://www.smashingmagazine.com/2022/09/ux-checklists-for-interface-designers)
- [Components Checklist](https://www.smashingmagazine.com/ebooks/checklist-cards-digital)
- [Accordion](https://www.smashingmagazine.com/2017/06/designing-perfect-accordion-checklist)
- [Responsive Configurator](https://www.smashingmagazine.com/2018/02/designing-a-perfect-responsive-configurator)
- [DateTime Picker](https://www.smashingmagazine.com/2017/07/designing-perfect-date-time-picker)
- [Feature Comparison Table](https://www.smashingmagazine.com/2017/08/designing-perfect-feature-comparison-table)
- [Slider](https://www.smashingmagazine.com/2017/07/designing-perfect-slider)
- [Birthday Picker](https://www.smashingmagazine.com/2021/05/frustrating-design-patterns-birthday-picker)
- [Mega Dropdown](https://www.smashingmagazine.com/2021/05/frustrating-design-patterns-mega-dropdown-hover-menus)
- [Frozen Filter](https://www.smashingmagazine.com/2021/07/frustrating-design-patterns-broken-frozen-filters)
- [Disabled Button](https://www.smashingmagazine.com/2021/08/frustrating-design-patterns-disabled-buttons)
- [Infinite Scroll](https://www.smashingmagazine.com/2022/03/designing-better-infinite-scroll)
- [Breadcrumbs](https://webdesignerdepot.com/breadcrumbs-are-dead-in-web-design)
- [Push Notification](https://www.smashingmagazine.com/2022/04/guide-push-notifications-developers)
- [Carousel](https://www.smashingmagazine.com/2022/04/designing-better-carousel-ux)
- [Navigation](https://www.smashingmagazine.com/2022/04/designing-better-navigation-ux-queries)
- [Language Selector](https://www.smashingmagazine.com/2022/05/designing-better-language-selector)
- [Data Visualization](https://www.smashingmagazine.com/2022/06/web-design-done-well-delightful-data-visualization-examples)
- [Pricing Page](https://smashingmagazine.com/2022/07/designing-better-pricing-page)
- [Authentication Page](https://www.smashingmagazine.com/2022/08/authentication-ux-design-guidelines)
- [Back Button](https://www.smashingmagazine.com/2022/08/back-button-ux-design)
- [Error Message](https://www.smashingmagazine.com/2022/08/error-messages-ux-design)
- [Inline Validation](https://www.smashingmagazine.com/2022/09/inline-validation-web-forms-ux)
- [Pronouns Selector](https://uxdesign.cc/asking-users-for-their-pronouns-a-guide-for-ux-designers-4f31736ae808)
- [Mobile Apps](https://www.smashingmagazine.com/2024/04/things-users-would-appreciate-mobile-apps)
- [Combobox vs Multi-select vs Listbox](https://www.smashingmagazine.com/2026/02/combobox-vs-multiselect-vs-listbox)

### Home [#home]

[UX research](https://baymard.com/blog/2021-current-state-of-ecommerce-homepage-ux)
point out that:

- Feature a Broad Range of Product Types (6% Don’t).
- Avoid Overly Aggressive and Distracting Ads (59% Don’t).
- Implement Carousels Carefully (75% Don’t).
- Assist the Selection of a Well-Defined Scope (62% Don’t).
- Invest in Bespoke Imagery and Design (19% Don’t).
- Make the Search Field Immediately Obvious (22% Don’t).
- Implement Country & Language Selection Carefully (35% Don’t).
- Ensure Visual Hit Areas Match the Actual Hit Areas (43% Don’t).

NNGroup article [homepage design principles](https://www.nngroup.com/articles/homepage-design-principles):

- Ensure Easy Access to the Homepage:
  - Ensure every page includes both implicit and explicit links to the homepage.
  - Use a simple and predictable URL for your site.
  - Signpost your homepage by making it visually distinct from other pages.
- Communicate Who You Are and What You Do:
  - Display the company name and logo prominently in the top left corner of the homepage.
  - Include a tagline that explicitly conveys what your site or company does.
  - Emphasize the unique value your site brings to your users,
    as well as how it differentiates from competitors.
  - Ensure that featured imagery accurately reflects your brand.
- Reveal Content Through Examples:
  - Place the most important content above the fold,
    and lead users down the page when there is more content to see.
  - Provide specific examples of your site's content.
- Prompt Actions and Navigation:
  - Include clear, descriptive link labels that resonate with your users.
  - Emphasize high-priority tasks with a clear visual hierarchy.
  - Locate primary navigation in a highly noticeable place.
- Keep Homepages Simple:
  - Opt for simple, standard homepage designs.
  - Minimize motion and animation.
  - Provide immediate access to content.
  - Avoid popup windows and splash screens unless legally required.

### Pricing [#pricing]

- Pricing page design [gallery](https://pricingpages.design).

### Form [#form]

- Form design [blog](https://adamsilver.io/articles/form-design-from-zero-to-hero-all-in-one-blog-post).
- Form design [book](https://www.smashingmagazine.com/printed-books/form-design-patterns).

### Button [#button]

[Principles](https://adamsilver.io/articles/where-to-put-buttons-in-forms):

- Align the primary button to the left edge of the inputs.
- Put the back button above the form.
- Put tangentially related actions above the form.
- Place extra buttons based on what they do.
- In some single field forms put the button next to the input (e.g. \`search\` button).
- Put buttons on multi-select forms above the form.

### Card [#card]

- 异形: 圆角, 抽屉.
- 颜色: 图片, 图标, 渐变.
- 倾斜: 两端对齐, 中间倾斜.
- 拟真: 票据, 银行卡, 信纸.
- 破界.
- 空间: z 轴堆叠.

## User Experience [#user-experience]

High conversion rate can happen [despite poor UX](https://www.linkedin.com/posts/fabian-lenz-digital-experience-leadership_conversion-rate-is-not-a-ux-metric-yes-activity-7394261839506739200-78G9):

- Strong brand power.
- Aggressive urgency tactics.
- Attractive prices.
- Brilliant marketing.
- Historical customer loyalty.
- No alternative.

### Friction [#friction]

消除不必要的摩擦，拥抱[好的摩擦](https://www.smashingmagazine.com/2018/01/friction-ux-design-tool):

- 重要操作: 多步认证, 双重认证.
- 等待动画:
  - Overlap latency: 使长进程感觉更短.
  - Extra loading: 使短进程更有安全感.
- 不必要的摩擦: 过多步骤, 多余确认, 不明导航, 视觉噪声.

## AI Interfaces [#ai-interfaces]

[Design patterns](https://www.smashingmagazine.com/2025/07/design-patterns-ai-interfaces 'Design Patterns for AI Interfaces')
for AI Interfaces:

- Input UX, expressing intent:
  - Conversational AI is a very slow way of helping users express their intent.
  - Instead of writing prompts manually,
    it’s a good idea to ask AI to write a prompt to feed itself.
- Output UX, displaying outcomes:
  AI output doesn’t have to be merely plain text or list.
  It must be helpful to drive people to insights, faster.
- Refinement UX, tweaking output:
  Allow users to refine the output of AI.
- AI Actions, tasks to complete:
  Allow users to initiate tasks that AI can perform on their behalf.
- AI Integration, where work happens:
  Integrate AI into the user’s workflow and daily used tools.

## References [#references]

- [Awards](https://www.awwwards.com):
  Best web design trends.
- [Pulse](https://www.makemepulse.com):
  Creative production company.
- [Off Menu](https://www.offmenu.design):
  Design team for fast-moving founders.
- [Web Almanac](https://almanac.httparchive.org):
  Annual state of the web report.
- [Selection](https://www.projectwallace.com/the-css-selection/2026):
  The state of real-world CSS usage.
`:null}var a=e=>[{content:`Key Points`,id:`key-points`},{content:`Design tokens.`},{content:`Content.`},{content:`Centering.`},{content:`Spacing.`},{content:`Color and contrast.`},{content:`Balance (position).`},{content:`Primary and secondary color.`},{content:`Custom text (font).`},{content:`Font family.`},{content:`Images and links.`},{content:`Principles`,id:`principles`},{content:`Cicada`,id:`cicada`},{content:`禅原则:`},{content:`当用户注意到一个有辨识度的特征 (比如木纹上的节疤) 在以固定的规律循环重复时,
那它试图营造的自然随机性就会立刻崩塌.
使用 CSS 实现形状时, 应尽可能地重现大自然的随机性.`},{content:`Fitts Law`,id:`fitts-law`},{content:`费茨定律:`},{content:`人机交互和人体工程学中人类活动的模型,
它预测了从任意位置快速移动到一个目标位置所需的时间,
由 2 个位置的距离（D）和目标大小（S）有关, 正比于 D, 反比于 S:`},{content:`关联性强的 UI 放置在一起.`},{content:`大拇指点击热区.`},{content:`屏幕边界视为无限大 (容易到达).`},{content:`关机滑动距离长.`},{content:`利用透明边框或伪元素扩大可点击区域 (hit area).`},{content:`米勒定律`,id:`米勒定律`},{content:`人的短时记忆能力广度为 7±2 个信息块:`},{content:"手机号/银行卡号/超大数字分段放置, 信息分层 e.g. `134 9999 9999`, `999, 999, 999`."},{content:`文章布局时增大段落间 margin, 改变部分文字的粗细/字体/颜色.`},{content:`导航/选项卡不超过 9 个 (超过 9 个可使用 dropdown/subMenu).`},{content:`席克定律`,id:`席克定律`},{content:`用户所面临的选择数量越多,
做出选择所花费的时间就越长,
在人机交互的界面中选项越多,
意味着用户做出决策的时间越长:`},{content:`减少选项并提供默认值.`},{content:`分类分层.`},{content:`分步分页 (大部分手机应用注册界面).`},{content:`泰斯勒定律`,id:`泰斯勒定律`},{content:`泰斯勒定律又称复杂性守恒定律,
该定律认为每一个过程都有其固有的复杂性,
这个复杂性存在一个临界点,
超过了这个点就不能再简化了,
你只能将固有的复杂性从一个地方移动到另外一个地方:`},{content:`智能手机: 按键的复杂度转为手机操作系统的复杂度.`},{content:`智能推荐: 用户自己选择筛选条件的复杂度转为人工智能算法的复杂度.`},{content:`Design Systems`,id:`design-systems`},{content:`OpenUI: W3C Community Group`},{content:`Design Systems Database`},{content:`Component Gallery: Components Collection from Best Design Systems`},{content:`Global Design System`},{content:`Logo System: Logo Design Library`},{content:`Design Tokens`,id:`design-tokens`},{content:`Design tokens
are the atomic building blocks of a design system.
Think of them as named containers that store your website’s visual DNA:`},{content:`Colors.`},{content:`Fonts.`},{content:`Spacing.`},{content:`Sizing`},{content:`And more.`},{content:`Importance of design tokens:`},{content:`Consistency:
A token like “brand-blue” with the value “#006699” ensures
that exact blue is used everywhere.
This extends to spacing, typography, and more.`},{content:`Maintainability:
Update the token, and changes ripple through your entire application
to complete a design refresh.`},{content:`Scalability:
Design tokens keep your growing projects organized.
New components inherit your design rules, guaranteeing a unified look.`},{content:`Collaboration:
Tokens become a shared language between designers and developers,
a single source of truth for your website’s style.`},{content:`Workflow`,id:`workflow`},{content:`Tiered structure: we define tokens at different levels of abstraction:`},{content:"Tier 1: Base value `(--color-brand-blue-800)`."},{content:"Tier 2: Semantic meaning `(--theme-color-content-default)`."},{content:"Tier 3: Component-specific use `(--theme-color-button-content)`."},{content:`Implementing design tokens in your workflow:`},{content:`Design Phase: Defining Visual DNA:`},{content:`Define your design tokens in a shared document.`},{content:`Use tools like Figma, Sketch, or Adobe XD to create a design system.`},{content:`Craft the core visual attributes: color palettes, typography, spacing and sizing.`},{content:`Define tokens hierarchical structure: this is where tokens become powerful.`},{content:`Exporting Phase: Generating Tokens:`},{content:`Use tools like Token Studio, Style Dictionary, or Figma Tokens to generate tokens.`},{content:"Export tokens in a format (`JSON`/`YAML`)\nthat can be consumed by your development environment."},{content:`Define a naming convention for your tokens.`},{content:`Take use of version control and continuous integration.`},{content:`Development Phase: Implementing Tokens:`},{content:`Create a CSS file to store your tokens.`},{content:`Use CSS custom properties to define your tokens.`},{content:`Implement tokens in your components.`},{content:`Component library integration:
include the generated styles in your component library environment setup
(e.g. Storybook).`},{content:`Maintenance Phase: Updating Tokens:`},{content:`Regenerate tokens and update your CSS file:
design systems aren’t static.`},{content:`Test your components to ensure the changes are applied correctly.`},{content:`Use version control to track changes.`},{content:`CSS`,id:`css`},{content:`Theming with modern CSS:`},{content:`Variants`,id:`variants`},{content:`Naming Convention`,id:`naming-convention`},{content:`Design tokens naming best practices.`},{content:`Components`,id:`components`},{content:`UX Checklist`},{content:`Components Checklist`},{content:`Accordion`},{content:`Responsive Configurator`},{content:`DateTime Picker`},{content:`Feature Comparison Table`},{content:`Slider`},{content:`Birthday Picker`},{content:`Mega Dropdown`},{content:`Frozen Filter`},{content:`Disabled Button`},{content:`Infinite Scroll`},{content:`Breadcrumbs`},{content:`Push Notification`},{content:`Carousel`},{content:`Navigation`},{content:`Language Selector`},{content:`Data Visualization`},{content:`Pricing Page`},{content:`Authentication Page`},{content:`Back Button`},{content:`Error Message`},{content:`Inline Validation`},{content:`Pronouns Selector`},{content:`Mobile Apps`},{content:`Combobox vs Multi-select vs Listbox`},{content:`Home`,id:`home`},{content:`UX research
point out that:`},{content:`Feature a Broad Range of Product Types (6% Don’t).`},{content:`Avoid Overly Aggressive and Distracting Ads (59% Don’t).`},{content:`Implement Carousels Carefully (75% Don’t).`},{content:`Assist the Selection of a Well-Defined Scope (62% Don’t).`},{content:`Invest in Bespoke Imagery and Design (19% Don’t).`},{content:`Make the Search Field Immediately Obvious (22% Don’t).`},{content:`Implement Country & Language Selection Carefully (35% Don’t).`},{content:`Ensure Visual Hit Areas Match the Actual Hit Areas (43% Don’t).`},{content:`NNGroup article homepage design principles:`},{content:`Ensure Easy Access to the Homepage:`},{content:`Ensure every page includes both implicit and explicit links to the homepage.`},{content:`Use a simple and predictable URL for your site.`},{content:`Signpost your homepage by making it visually distinct from other pages.`},{content:`Communicate Who You Are and What You Do:`},{content:`Display the company name and logo prominently in the top left corner of the homepage.`},{content:`Include a tagline that explicitly conveys what your site or company does.`},{content:`Emphasize the unique value your site brings to your users,
as well as how it differentiates from competitors.`},{content:`Ensure that featured imagery accurately reflects your brand.`},{content:`Reveal Content Through Examples:`},{content:`Place the most important content above the fold,
and lead users down the page when there is more content to see.`},{content:`Provide specific examples of your site's content.`},{content:`Prompt Actions and Navigation:`},{content:`Include clear, descriptive link labels that resonate with your users.`},{content:`Emphasize high-priority tasks with a clear visual hierarchy.`},{content:`Locate primary navigation in a highly noticeable place.`},{content:`Keep Homepages Simple:`},{content:`Opt for simple, standard homepage designs.`},{content:`Minimize motion and animation.`},{content:`Provide immediate access to content.`},{content:`Avoid popup windows and splash screens unless legally required.`},{content:`Pricing`,id:`pricing`},{content:`Pricing page design gallery.`},{content:`Form`,id:`form`},{content:`Form design blog.`},{content:`Form design book.`},{content:`Button`,id:`button`},{content:`Principles:`},{content:`Align the primary button to the left edge of the inputs.`},{content:`Put the back button above the form.`},{content:`Put tangentially related actions above the form.`},{content:`Place extra buttons based on what they do.`},{content:"In some single field forms put the button next to the input (e.g. `search` button)."},{content:`Put buttons on multi-select forms above the form.`},{content:`Card`,id:`card`},{content:`异形: 圆角, 抽屉.`},{content:`颜色: 图片, 图标, 渐变.`},{content:`倾斜: 两端对齐, 中间倾斜.`},{content:`拟真: 票据, 银行卡, 信纸.`},{content:`破界.`},{content:`空间: z 轴堆叠.`},{content:`User Experience`,id:`user-experience`},{content:`High conversion rate can happen despite poor UX:`},{content:`Strong brand power.`},{content:`Aggressive urgency tactics.`},{content:`Attractive prices.`},{content:`Brilliant marketing.`},{content:`Historical customer loyalty.`},{content:`No alternative.`},{content:`Friction`,id:`friction`},{content:`消除不必要的摩擦，拥抱好的摩擦:`},{content:`重要操作: 多步认证, 双重认证.`},{content:`等待动画:`},{content:`Overlap latency: 使长进程感觉更短.`},{content:`Extra loading: 使短进程更有安全感.`},{content:`不必要的摩擦: 过多步骤, 多余确认, 不明导航, 视觉噪声.`},{content:`AI Interfaces`,id:`ai-interfaces`},{content:`Design patterns
for AI Interfaces:`},{content:`Input UX, expressing intent:`},{content:`Conversational AI is a very slow way of helping users express their intent.`},{content:`Instead of writing prompts manually,
it’s a good idea to ask AI to write a prompt to feed itself.`},{content:`Output UX, displaying outcomes:
AI output doesn’t have to be merely plain text or list.
It must be helpful to drive people to insights, faster.`},{content:`Refinement UX, tweaking output:
Allow users to refine the output of AI.`},{content:`AI Actions, tasks to complete:
Allow users to initiate tasks that AI can perform on their behalf.`},{content:`AI Integration, where work happens:
Integrate AI into the user’s workflow and daily used tools.`},{content:`References`,id:`references`},{content:`Awards:
Best web design trends.`},{content:`Pulse:
Creative production company.`},{content:`Off Menu:
Design team for fast-moving founders.`},{content:`Web Almanac:
Annual state of the web report.`},{content:`Selection:
The state of real-world CSS usage.`}],o=e=>[{depth:2,url:`#key-points`,title:n.jsx(n.Fragment,{children:`Key Points`})},{depth:2,url:`#principles`,title:n.jsx(n.Fragment,{children:`Principles`})},{depth:3,url:`#cicada`,title:n.jsx(n.Fragment,{children:`Cicada`})},{depth:3,url:`#fitts-law`,title:n.jsx(n.Fragment,{children:`Fitts Law`})},{depth:3,url:`#米勒定律`,title:n.jsx(n.Fragment,{children:`米勒定律`})},{depth:3,url:`#席克定律`,title:n.jsx(n.Fragment,{children:`席克定律`})},{depth:3,url:`#泰斯勒定律`,title:n.jsx(n.Fragment,{children:`泰斯勒定律`})},{depth:2,url:`#design-systems`,title:n.jsx(n.Fragment,{children:`Design Systems`})},{depth:2,url:`#design-tokens`,title:n.jsx(n.Fragment,{children:`Design Tokens`})},{depth:3,url:`#workflow`,title:n.jsx(n.Fragment,{children:`Workflow`})},{depth:3,url:`#css`,title:n.jsx(n.Fragment,{children:`CSS`})},{depth:3,url:`#variants`,title:n.jsx(n.Fragment,{children:`Variants`})},{depth:3,url:`#naming-convention`,title:n.jsx(n.Fragment,{children:`Naming Convention`})},{depth:2,url:`#components`,title:n.jsx(n.Fragment,{children:`Components`})},{depth:3,url:`#home`,title:n.jsx(n.Fragment,{children:`Home`})},{depth:3,url:`#pricing`,title:n.jsx(n.Fragment,{children:`Pricing`})},{depth:3,url:`#form`,title:n.jsx(n.Fragment,{children:`Form`})},{depth:3,url:`#button`,title:n.jsx(n.Fragment,{children:`Button`})},{depth:3,url:`#card`,title:n.jsx(n.Fragment,{children:`Card`})},{depth:2,url:`#user-experience`,title:n.jsx(n.Fragment,{children:`User Experience`})},{depth:3,url:`#friction`,title:n.jsx(n.Fragment,{children:`Friction`})},{depth:2,url:`#ai-interfaces`,title:n.jsx(n.Fragment,{children:`AI Interfaces`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`key-points`,children:`Key Points`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Design `,n.jsx(t.a,{href:`https://blog.maximeheckel.com/posts/building-a-design-system-from-scratch`,children:`tokens`}),`.`]}),`
`,n.jsx(t.li,{children:`Content.`}),`
`,n.jsx(t.li,{children:`Centering.`}),`
`,n.jsx(t.li,{children:`Spacing.`}),`
`,n.jsx(t.li,{children:`Color and contrast.`}),`
`,n.jsx(t.li,{children:`Balance (position).`}),`
`,n.jsx(t.li,{children:`Primary and secondary color.`}),`
`,n.jsx(t.li,{children:`Custom text (font).`}),`
`,n.jsx(t.li,{children:`Font family.`}),`
`,n.jsx(t.li,{children:`Images and links.`}),`
`]}),`
`,n.jsx(t.h2,{id:`principles`,children:`Principles`}),`
`,n.jsx(t.h3,{id:`cicada`,children:`Cicada`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://www.sitepoint.com/the-cicada-principle-and-why-it-matters-to-web-designers`,children:`禅原则`}),`:`]}),`
`,n.jsx(t.p,{children:`当用户注意到一个有辨识度的特征 (比如木纹上的节疤) 在以固定的规律循环重复时,
那它试图营造的自然随机性就会立刻崩塌.
使用 CSS 实现形状时, 应尽可能地重现大自然的随机性.`}),`
`,n.jsx(t.h3,{id:`fitts-law`,children:`Fitts Law`}),`
`,n.jsx(t.p,{children:`费茨定律:`}),`
`,n.jsx(t.p,{children:`人机交互和人体工程学中人类活动的模型,
它预测了从任意位置快速移动到一个目标位置所需的时间,
由 2 个位置的距离（D）和目标大小（S）有关, 正比于 D, 反比于 S:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`关联性强的 UI 放置在一起.`}),`
`,n.jsx(t.li,{children:`大拇指点击热区.`}),`
`,n.jsx(t.li,{children:`屏幕边界视为无限大 (容易到达).`}),`
`,n.jsx(t.li,{children:`关机滑动距离长.`}),`
`,n.jsx(t.li,{children:`利用透明边框或伪元素扩大可点击区域 (hit area).`}),`
`]}),`
`,n.jsx(t.h3,{id:`米勒定律`,children:`米勒定律`}),`
`,n.jsx(t.p,{children:`人的短时记忆能力广度为 7±2 个信息块:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`手机号/银行卡号/超大数字分段放置, 信息分层 e.g. `,n.jsx(t.code,{children:`134 9999 9999`}),`, `,n.jsx(t.code,{children:`999, 999, 999`}),`.`]}),`
`,n.jsx(t.li,{children:`文章布局时增大段落间 margin, 改变部分文字的粗细/字体/颜色.`}),`
`,n.jsx(t.li,{children:`导航/选项卡不超过 9 个 (超过 9 个可使用 dropdown/subMenu).`}),`
`]}),`
`,n.jsx(t.h3,{id:`席克定律`,children:`席克定律`}),`
`,n.jsx(t.p,{children:`用户所面临的选择数量越多,
做出选择所花费的时间就越长,
在人机交互的界面中选项越多,
意味着用户做出决策的时间越长:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`减少选项并提供默认值.`}),`
`,n.jsx(t.li,{children:`分类分层.`}),`
`,n.jsx(t.li,{children:`分步分页 (大部分手机应用注册界面).`}),`
`]}),`
`,n.jsx(t.h3,{id:`泰斯勒定律`,children:`泰斯勒定律`}),`
`,n.jsx(t.p,{children:`泰斯勒定律又称复杂性守恒定律,
该定律认为每一个过程都有其固有的复杂性,
这个复杂性存在一个临界点,
超过了这个点就不能再简化了,
你只能将固有的复杂性从一个地方移动到另外一个地方:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`智能手机: 按键的复杂度转为手机操作系统的复杂度.`}),`
`,n.jsx(t.li,{children:`智能推荐: 用户自己选择筛选条件的复杂度转为人工智能算法的复杂度.`}),`
`]}),`
`,n.jsx(t.h2,{id:`design-systems`,children:`Design Systems`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://open-ui.org`,children:`OpenUI: W3C Community Group`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://designsystems.surf`,children:`Design Systems Database`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/inbn/component-gallery`,children:`Component Gallery: Components Collection from Best Design Systems`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://bradfrost.com/blog/post/a-global-design-system`,children:`Global Design System`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://logosystem.co`,children:`Logo System: Logo Design Library`})}),`
`]}),`
`,n.jsx(t.h2,{id:`design-tokens`,children:`Design Tokens`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://southleft.com/insights/design-systems/the-value-of-design-tokens`,children:`Design tokens`}),`
are the atomic building blocks of a design system.
Think of them as named containers that store your website’s visual DNA:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Colors.`}),`
`,n.jsx(t.li,{children:`Fonts.`}),`
`,n.jsx(t.li,{children:`Spacing.`}),`
`,n.jsx(t.li,{children:`Sizing`}),`
`,n.jsx(t.li,{children:`And more.`}),`
`]}),`
`,n.jsx(t.p,{children:`Importance of design tokens:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Consistency:
A token like “brand-blue” with the value “#006699” ensures
that exact blue is used everywhere.
This extends to spacing, typography, and more.`}),`
`,n.jsx(t.li,{children:`Maintainability:
Update the token, and changes ripple through your entire application
to complete a design refresh.`}),`
`,n.jsx(t.li,{children:`Scalability:
Design tokens keep your growing projects organized.
New components inherit your design rules, guaranteeing a unified look.`}),`
`,n.jsx(t.li,{children:`Collaboration:
Tokens become a shared language between designers and developers,
a single source of truth for your website’s style.`}),`
`]}),`
`,n.jsx(t.h3,{id:`workflow`,children:`Workflow`}),`
`,n.jsx(t.p,{children:`Tiered structure: we define tokens at different levels of abstraction:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Tier 1: Base value `,n.jsx(t.code,{children:`(--color-brand-blue-800)`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Tier 2: Semantic meaning `,n.jsx(t.code,{children:`(--theme-color-content-default)`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Tier 3: Component-specific use `,n.jsx(t.code,{children:`(--theme-color-button-content)`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // my-button.js</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">MyButton </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">HTMLElement </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // ... your component setup</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    connectedCallback</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">shadowRoot</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">innerHTML </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">       &lt;style&gt;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">         button {</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">           background-color: var(--theme-color-button-content); /* Tier 3 token */</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">           padding: var(--spacing-base);</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">           color: var(--theme-color-content-default);</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">         }</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">       &lt;/style&gt;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">       &lt;button&gt;&lt;slot&gt;Default Button&lt;/slot&gt;&lt;/button&gt;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">     \`</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // ... rest of your component code</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  customElements</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">define</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;my-button&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">MyButton</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">script</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* Design tokens as CSS custom properties */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  :root </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --color-brand-blue-800</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#069</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* Tier 1 */</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --theme-color-content-default</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--color-brand-blue-800</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* Tier 2 */</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --theme-color-button-content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--theme-color-content-default</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* Tier 3 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Implementing design tokens in your workflow:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Design Phase: Defining Visual DNA:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Define your design tokens in a shared document.`}),`
`,n.jsx(t.li,{children:`Use tools like Figma, Sketch, or Adobe XD to create a design system.`}),`
`,n.jsx(t.li,{children:`Craft the core visual attributes: color palettes, typography, spacing and sizing.`}),`
`,n.jsx(t.li,{children:`Define tokens hierarchical structure: this is where tokens become powerful.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Exporting Phase: Generating Tokens:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Use tools like Token Studio, Style Dictionary, or Figma Tokens to generate tokens.`}),`
`,n.jsxs(t.li,{children:[`Export tokens in a format (`,n.jsx(t.code,{children:`JSON`}),`/`,n.jsx(t.code,{children:`YAML`}),`)
that can be consumed by your development environment.`]}),`
`,n.jsx(t.li,{children:`Define a naming convention for your tokens.`}),`
`,n.jsx(t.li,{children:`Take use of version control and continuous integration.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Development Phase: Implementing Tokens:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Create a CSS file to store your tokens.`}),`
`,n.jsx(t.li,{children:`Use CSS custom properties to define your tokens.`}),`
`,n.jsx(t.li,{children:`Implement tokens in your components.`}),`
`,n.jsx(t.li,{children:`Component library integration:
include the generated styles in your component library environment setup
(e.g. Storybook).`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Maintenance Phase: Updating Tokens:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Regenerate tokens and update your CSS file:
design systems aren’t static.`}),`
`,n.jsx(t.li,{children:`Test your components to ensure the changes are applied correctly.`}),`
`,n.jsx(t.li,{children:`Use version control to track changes.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`css`,children:`CSS`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://piccalil.li/blog/how-were-approaching-theming-with-modern-css`,children:`Theming with modern CSS`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:root </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* Fluid type scale core tokens */</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --size-step-minus-2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.6944rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.6376rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.284vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.84rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --size-step-minus-1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.8333rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.7488rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.4228vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.05rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --size-step-0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.878rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.6098vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.3125rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --size-step-1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.2rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.028rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.8598vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.6406rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --size-step-2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.44rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.2016rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.1918vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2.0508rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --size-step-3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.728rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.402rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.6302vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2.5635rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --size-step-4</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2.0736rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.6323rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2.2063vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3.2043rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --size-step-5</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2.4883rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.8963rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2.9602vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4.0054rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --size-step-6</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2.986rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2.1974rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3.943vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5.0068rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --size-step-7</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3.5832rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2.5392rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5.2201vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6.2585rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* Fluid space scale core tokens */</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --space-3xs</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.25rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.2256rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.122vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.3125rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --space-2xs</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.5rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.4268rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.3659vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.6875rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --space-xs</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.75rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.6524rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.4878vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --space-s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.878rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.6098vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.3125rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --space-m</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.5rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.3049rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.9756vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --space-l</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.7561rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.2195vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2.625rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --space-xl</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2.6341rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.8293vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3.9375rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --space-2xl</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3.5122rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2.439vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5.25rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --space-3xl</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5.2683rem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3.6585vi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7.875rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* Colors core tokens */</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-light</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#fff</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-light-shade</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#f3f5f7</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-dark</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#000</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-mid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#ebebeb</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-mid-shade</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#dedede</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-midnight</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#4a4e69</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-midnight-shade</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#22223b</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-eggshell</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#f2e9e4</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-blue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#3b71fe</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-blue-glare</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#eef6fd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-slate</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#4f5563</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* Abstract into more specific, semantic variables */</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --leading</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.5</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --leading-short</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --leading-fine</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --leading-flat</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --leading-loose</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.7</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --kerning</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">normal</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --kerning-tight</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">-0.04ch</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --kerning-loose</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.1ch</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --text-size-base</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--size-step-0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --text-size-meta</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--size-step-minus-1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --text-size-heading-1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--size-step-5</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --text-size-heading-2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--size-step-4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --text-size-heading-3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--size-step-3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --text-size-heading-4</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--size-step-2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --text-size-prose</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--text-size-base</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --space-gutter</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--space-m</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --space-gutter-s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--space-s</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --space-gutter-l</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--space-l</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --space-regions</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--space-xl</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --size-wrapper-max-width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1135px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-global-bg</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--color-light</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-global-text</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--color-dark</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-surface-bg</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--color-mid</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-surface-bg-interact</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--color-mid-shade</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-surface-text</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--color-dark</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --color-surface-text-interact</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--color-dark</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --font-base</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    -apple-system</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;BlinkMacSystemFont&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">avenir next</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">avenir</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">segoe ui</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">helvetica neue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">helvetica</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">cantarell</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">ubuntu</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    roboto</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">noto</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">arial</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">sans-serif</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --font-display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--font-base</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --font-weight-regular</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">400</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --font-weight-medium</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">500</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --font-weight-bold</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">700</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --font-weight-black</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">900</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --focus-ring</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid currentcolor</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --focus-ring-offset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">body </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--font-base</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--text-size-base</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  line-height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--leading</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--color-global-text</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--color-global-bg</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.grid </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">grid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  grid-template-columns</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">repeat</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--grid-placement</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">auto-fill</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">minmax</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--grid-min-item-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">16rem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1fr</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  gap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--space-gutter</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--space-s-l</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.button </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">inline-flex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  gap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--button-gap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--space-gutter</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  padding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--button-padding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.8em 1.5em</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-weight</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--button-font-weight</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--font-weight-medium</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  line-height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--button-leading</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--leading-fine</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--button-text</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--color-surface-text</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  text-transform</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--button-text-transform</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">uppercase</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  letter-spacing</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--button-kerning</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--kerning-loose</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  text-decoration</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">none</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--button-bg</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--color-surface-bg</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-radius</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--button-radius</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.button</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:hover </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--button-interact-text</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--color-surface-text-interact</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--button-interact-bg</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--color-surface-bg-interact</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`variants`,children:`Variants`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">type </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ButtonHTMLAttributes </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;react&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">type </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ButtonVariant </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;filled&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;outlined&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">type </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ButtonProps </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">   * the variant of the button to use</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">   * </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@default</span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> &#x27;outlined&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">   */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  variant</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">?: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ButtonVariant</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ButtonHTMLAttributes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">HTMLButtonElement</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ButtonStyles</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ [</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">key </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ButtonVariant</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">React</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">CSSProperties </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  filled</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    backgroundColor</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;blue&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Change this to your filled button color</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;white&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  outlined</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;2px solid blue&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Change this to your outlined button color</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    backgroundColor</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;transparent&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;blue&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Button</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  variant </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;outlined&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  children</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  ...</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rest</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ButtonProps</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;button&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        ...</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ButtonStyles</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">variant</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        padding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;10px 20px&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        borderRadius</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;5px&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        cursor</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;pointer&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        ...</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      }}</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      {</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rest</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      {</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">children</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  )</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`naming-convention`,children:`Naming Convention`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Design tokens naming `,n.jsx(t.a,{href:`https://www.smashingmagazine.com/2024/05/naming-best-practices`,children:`best practices`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`components`,children:`Components`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2022/09/ux-checklists-for-interface-designers`,children:`UX Checklist`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/ebooks/checklist-cards-digital`,children:`Components Checklist`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2017/06/designing-perfect-accordion-checklist`,children:`Accordion`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2018/02/designing-a-perfect-responsive-configurator`,children:`Responsive Configurator`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2017/07/designing-perfect-date-time-picker`,children:`DateTime Picker`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2017/08/designing-perfect-feature-comparison-table`,children:`Feature Comparison Table`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2017/07/designing-perfect-slider`,children:`Slider`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2021/05/frustrating-design-patterns-birthday-picker`,children:`Birthday Picker`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2021/05/frustrating-design-patterns-mega-dropdown-hover-menus`,children:`Mega Dropdown`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2021/07/frustrating-design-patterns-broken-frozen-filters`,children:`Frozen Filter`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2021/08/frustrating-design-patterns-disabled-buttons`,children:`Disabled Button`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2022/03/designing-better-infinite-scroll`,children:`Infinite Scroll`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://webdesignerdepot.com/breadcrumbs-are-dead-in-web-design`,children:`Breadcrumbs`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2022/04/guide-push-notifications-developers`,children:`Push Notification`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2022/04/designing-better-carousel-ux`,children:`Carousel`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2022/04/designing-better-navigation-ux-queries`,children:`Navigation`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2022/05/designing-better-language-selector`,children:`Language Selector`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2022/06/web-design-done-well-delightful-data-visualization-examples`,children:`Data Visualization`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://smashingmagazine.com/2022/07/designing-better-pricing-page`,children:`Pricing Page`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2022/08/authentication-ux-design-guidelines`,children:`Authentication Page`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2022/08/back-button-ux-design`,children:`Back Button`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2022/08/error-messages-ux-design`,children:`Error Message`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2022/09/inline-validation-web-forms-ux`,children:`Inline Validation`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://uxdesign.cc/asking-users-for-their-pronouns-a-guide-for-ux-designers-4f31736ae808`,children:`Pronouns Selector`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2024/04/things-users-would-appreciate-mobile-apps`,children:`Mobile Apps`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.smashingmagazine.com/2026/02/combobox-vs-multiselect-vs-listbox`,children:`Combobox vs Multi-select vs Listbox`})}),`
`]}),`
`,n.jsx(t.h3,{id:`home`,children:`Home`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://baymard.com/blog/2021-current-state-of-ecommerce-homepage-ux`,children:`UX research`}),`
point out that:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Feature a Broad Range of Product Types (6% Don’t).`}),`
`,n.jsx(t.li,{children:`Avoid Overly Aggressive and Distracting Ads (59% Don’t).`}),`
`,n.jsx(t.li,{children:`Implement Carousels Carefully (75% Don’t).`}),`
`,n.jsx(t.li,{children:`Assist the Selection of a Well-Defined Scope (62% Don’t).`}),`
`,n.jsx(t.li,{children:`Invest in Bespoke Imagery and Design (19% Don’t).`}),`
`,n.jsx(t.li,{children:`Make the Search Field Immediately Obvious (22% Don’t).`}),`
`,n.jsx(t.li,{children:`Implement Country & Language Selection Carefully (35% Don’t).`}),`
`,n.jsx(t.li,{children:`Ensure Visual Hit Areas Match the Actual Hit Areas (43% Don’t).`}),`
`]}),`
`,n.jsxs(t.p,{children:[`NNGroup article `,n.jsx(t.a,{href:`https://www.nngroup.com/articles/homepage-design-principles`,children:`homepage design principles`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Ensure Easy Access to the Homepage:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Ensure every page includes both implicit and explicit links to the homepage.`}),`
`,n.jsx(t.li,{children:`Use a simple and predictable URL for your site.`}),`
`,n.jsx(t.li,{children:`Signpost your homepage by making it visually distinct from other pages.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Communicate Who You Are and What You Do:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Display the company name and logo prominently in the top left corner of the homepage.`}),`
`,n.jsx(t.li,{children:`Include a tagline that explicitly conveys what your site or company does.`}),`
`,n.jsx(t.li,{children:`Emphasize the unique value your site brings to your users,
as well as how it differentiates from competitors.`}),`
`,n.jsx(t.li,{children:`Ensure that featured imagery accurately reflects your brand.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Reveal Content Through Examples:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Place the most important content above the fold,
and lead users down the page when there is more content to see.`}),`
`,n.jsx(t.li,{children:`Provide specific examples of your site's content.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Prompt Actions and Navigation:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Include clear, descriptive link labels that resonate with your users.`}),`
`,n.jsx(t.li,{children:`Emphasize high-priority tasks with a clear visual hierarchy.`}),`
`,n.jsx(t.li,{children:`Locate primary navigation in a highly noticeable place.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Keep Homepages Simple:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Opt for simple, standard homepage designs.`}),`
`,n.jsx(t.li,{children:`Minimize motion and animation.`}),`
`,n.jsx(t.li,{children:`Provide immediate access to content.`}),`
`,n.jsx(t.li,{children:`Avoid popup windows and splash screens unless legally required.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`pricing`,children:`Pricing`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Pricing page design `,n.jsx(t.a,{href:`https://pricingpages.design`,children:`gallery`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`form`,children:`Form`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Form design `,n.jsx(t.a,{href:`https://adamsilver.io/articles/form-design-from-zero-to-hero-all-in-one-blog-post`,children:`blog`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Form design `,n.jsx(t.a,{href:`https://www.smashingmagazine.com/printed-books/form-design-patterns`,children:`book`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`button`,children:`Button`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://adamsilver.io/articles/where-to-put-buttons-in-forms`,children:`Principles`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Align the primary button to the left edge of the inputs.`}),`
`,n.jsx(t.li,{children:`Put the back button above the form.`}),`
`,n.jsx(t.li,{children:`Put tangentially related actions above the form.`}),`
`,n.jsx(t.li,{children:`Place extra buttons based on what they do.`}),`
`,n.jsxs(t.li,{children:[`In some single field forms put the button next to the input (e.g. `,n.jsx(t.code,{children:`search`}),` button).`]}),`
`,n.jsx(t.li,{children:`Put buttons on multi-select forms above the form.`}),`
`]}),`
`,n.jsx(t.h3,{id:`card`,children:`Card`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`异形: 圆角, 抽屉.`}),`
`,n.jsx(t.li,{children:`颜色: 图片, 图标, 渐变.`}),`
`,n.jsx(t.li,{children:`倾斜: 两端对齐, 中间倾斜.`}),`
`,n.jsx(t.li,{children:`拟真: 票据, 银行卡, 信纸.`}),`
`,n.jsx(t.li,{children:`破界.`}),`
`,n.jsx(t.li,{children:`空间: z 轴堆叠.`}),`
`]}),`
`,n.jsx(t.h2,{id:`user-experience`,children:`User Experience`}),`
`,n.jsxs(t.p,{children:[`High conversion rate can happen `,n.jsx(t.a,{href:`https://www.linkedin.com/posts/fabian-lenz-digital-experience-leadership_conversion-rate-is-not-a-ux-metric-yes-activity-7394261839506739200-78G9`,children:`despite poor UX`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Strong brand power.`}),`
`,n.jsx(t.li,{children:`Aggressive urgency tactics.`}),`
`,n.jsx(t.li,{children:`Attractive prices.`}),`
`,n.jsx(t.li,{children:`Brilliant marketing.`}),`
`,n.jsx(t.li,{children:`Historical customer loyalty.`}),`
`,n.jsx(t.li,{children:`No alternative.`}),`
`]}),`
`,n.jsx(t.h3,{id:`friction`,children:`Friction`}),`
`,n.jsxs(t.p,{children:[`消除不必要的摩擦，拥抱`,n.jsx(t.a,{href:`https://www.smashingmagazine.com/2018/01/friction-ux-design-tool`,children:`好的摩擦`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`重要操作: 多步认证, 双重认证.`}),`
`,n.jsxs(t.li,{children:[`等待动画:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Overlap latency: 使长进程感觉更短.`}),`
`,n.jsx(t.li,{children:`Extra loading: 使短进程更有安全感.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`不必要的摩擦: 过多步骤, 多余确认, 不明导航, 视觉噪声.`}),`
`]}),`
`,n.jsx(t.h2,{id:`ai-interfaces`,children:`AI Interfaces`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://www.smashingmagazine.com/2025/07/design-patterns-ai-interfaces`,title:`Design Patterns for AI Interfaces`,children:`Design patterns`}),`
for AI Interfaces:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Input UX, expressing intent:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Conversational AI is a very slow way of helping users express their intent.`}),`
`,n.jsx(t.li,{children:`Instead of writing prompts manually,
it’s a good idea to ask AI to write a prompt to feed itself.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`Output UX, displaying outcomes:
AI output doesn’t have to be merely plain text or list.
It must be helpful to drive people to insights, faster.`}),`
`,n.jsx(t.li,{children:`Refinement UX, tweaking output:
Allow users to refine the output of AI.`}),`
`,n.jsx(t.li,{children:`AI Actions, tasks to complete:
Allow users to initiate tasks that AI can perform on their behalf.`}),`
`,n.jsx(t.li,{children:`AI Integration, where work happens:
Integrate AI into the user’s workflow and daily used tools.`}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://www.awwwards.com`,children:`Awards`}),`:
Best web design trends.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://www.makemepulse.com`,children:`Pulse`}),`:
Creative production company.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://www.offmenu.design`,children:`Off Menu`}),`:
Design team for fast-moving founders.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://almanac.httparchive.org`,children:`Web Almanac`}),`:
Annual state of the web report.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://www.projectwallace.com/the-css-selection/2026`,children:`Selection`}),`:
The state of real-world CSS usage.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};