import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Accessibility`,tags:[`Web`,`HTML`,`a11y`]};function i(e){return t()?`## Semantics [#semantics]

- Semantical HTML section [guide](https://css-tricks.com/how-to-section-your-html).
- Semantic HTML [presentation](http://justineo.github.io/slideshows/semantic-html/#/).
- Semantic [search element](https://www.sarasoueidan.com/blog/in-quest-of-search).

:::tip[HTML First over ARIA]

\`\`\`html
<!--div role="banner"-->
<header></header>

<!--div role="navigation"-->
<nav></nav>

<!--div role="main"-->
<main></main>

<!--div role="region"-->
<section [accessible name]></section>

<!--div role="complementary"-->
<aside></aside>

<!--div role="contentinfo"-->
<footer></footer>

<!--div role="form"-->
<form></form>

<div role="search"></div>
\`\`\`

:::

## Structure [#structure]

- Semantics section [reference](http://www.html5jscss.com/html5-semantics-section.html).
- \`<header>\`: \`role="banner"\`
- \`<nav>\`: \`role="navigation"\`
- \`<main>\`: \`role="main"\`
- \`<aside>\`: \`role="complementary"\`
- \`<section>\`: \`role="region"\`
- \`<article>\`: \`role="article"\`
- \`<footer>\`: \`role="contentinfo"\`

\`\`\`html
<header>
  <nav>
    <ul>
      <li><a></a></li>
    </ul>
  </nav>
</header>

<main>
  <section></section>
</main>

<footer></footer>
\`\`\`

## Heading [#heading]

- 7 heading levels: \`<div role="heading" aria-level="7"></div>\`
- One \`<h1>\` per page

## Navigation [#navigation]

- Have a HTML sitemap.
- Support keyboard navigation (Key and Tab Index).
- Breadcrumbs a11y:
  - \`aria-label="breadcrumbs"\`
  - \`aria-label="page"\`

\`\`\`html
<nav aria-label="breadcrumbs">
  <ol>
    <li>
      <a href="https://example.com/"> Home </a>
    </li>
    <li>
      <a href="https://example.com/products"> Products </a>
    </li>
    <li>
      <a href="https://example.com/products/childrens-clothing"> Children's clothing </a>
    </li>
    <li>
      <a href="https://example.com/products/childrens-clothing/shoes" aria-current="page"> Shoes </a>
    </li>
  </ol>
</nav>
\`\`\`

## Section [#section]

\`\`\`html
<section aria-labelledby="sectionHeader1">
  <h2 id="sectionHeader1">A great section</h2>
</section>
<section aria-labelledby="sectionHeader2">
  <h2 id="sectionHeader2">An even better section</h2>
</section>
\`\`\`

## Article [#article]

The \`<article>\` element is used to represent a fully self-contained region of content

\`\`\`html
<article>
  <header>
    <h1>Why you should buy more cheeses than you currently do</h1>
  </header>
  <section>
    <header>
      <h2>Part 1: Variety is spicy</h2>
    </header>
    <!-- cheesy content -->
  </section>
  <section>
    <header>
      <h2>Part 2: Cows are great</h2>
    </header>
    <!-- more cheesy content -->
  </section>
</article>
\`\`\`

## Reference [#reference]

- \`<cite>\`
- \`<q>\`
- \`<blockquote>\`
- \`<code>\`

\`\`\`html
<p>
  Every time Kenny is killed, Stan will announce
  <q cite="http://en.wikipedia.org/wiki/Kenny_McCormick#Cultural_impact"> Oh my God, you/they killed Kenny! </q>.
</p>
\`\`\`

\`\`\`html
<blockquote cite="https://www.huxley.net/bnw/four.html">
  <p>Words can be like X-rays, if you use them properly – they'll go through anything. You read and you're pierced.</p>
</blockquote>

<cite>– Ados Huxley, Brave New World</cite>
\`\`\`

## Link [#link]

\`\`\`html
<article>
  <h2 id="article1-title">My article</h2>
  <p>Article brief description with truncation...</p>
  <a href="article1-url" aria-labelledby="article1-title">Read more</a>
</article>
\`\`\`

## Text [#text]

- \`<b>\`
- \`<strong>\`
- \`<mark>\`
- \`<ins>\`
- \`<del>\`
- \`<abbr>\`: 专有名词解释 \`<abbr title="HyperText Markup Language">HTML</abbr>\`

不要将 \`<b>\` 元素与 \`<strong>\`、\`<em>\` 或 \`<mark>\` 元素混淆:

- \`<strong>\` 元素表示某些重要性的文本
- \`<em>\` 强调文本
- \`<mark>\` 元素表示某些相关性的文本

### Color [#color]

- Devtool inspect elements A11Y for color contrast ratio.
- Color contrast: more than \`4.5:1\` ratio.
- Don't forget \`::selection\`.

### Spacing [#spacing]

- \`line-height\` of blocks of text should be **1.5**.
- space between paragraphs should be **1.5 times** the \`line-height\`
  (so a minimum of \`2.25 rem\`).
- Line height (line spacing) to at least **1.5 times** the font size.
- Spacing following paragraphs to at least **2 times** the font size.
- Letter spacing (tracking) to at least **0.12** times the font size.
- Word spacing to at least **0.16** times the font size.

## Button [#button]

Use \`<button>\` for clickable elements

## Image [#image]

- \`alt=""\`

## SVG [#svg]

- \`<title>\`
- \`<desc>\`

\`\`\`html
<svg width="100" height="75">
  <title>Dark rectangle</title>
  <desc>A grey rectangle with rounded corners and a dark green border</desc>
  <rect width="75" height="50" rx="20" ry="20" fill="#666" stroke="#229b23" stroke-fill="1" />
</svg>
\`\`\`

## Figure [#figure]

\`\`\`html
<figure aria-labelledby="image-alt">
  <img src="" alt="" />
  <br />
  <figcaption id="image-alt"></figcaption>
</figure>
\`\`\`

## Audio [#audio]

- \`src=""\`
- \`type=""\`

## Form [#form]

### Input [#input]

- \`label[for]\` input.
- \`aria-label\` and \`aria-describedby\` for input hint.
- \`aria-invalid\` for error input.
- \`aria-hidden\` for hidden input.

\`\`\`html
<form role="form">
  <label for="name">Name:</label>
  <input id="name" name="name" type="text" />
</form>
\`\`\`

\`\`\`html
<form role="form">
  <label for="name">Name:</label>
  <span class="prefix-input">
    <span class="prefix-icon" id="name-icon" aria-label="Input Prefix Icon">
      <icon />
    </span>
    <input id="name" name="name" type="text" aria-describedby="name-icon" />
  </span>
</form>
\`\`\`

\`\`\`html
<form role="form">
  <label for="email-address"> Your Email Address </label>
  <span id="email-error"> Error: Your email address must contain an @ symbol </span>
  <input id="email-address" name="email-address" type="email" aria-describedby="email-error" aria-invalid="true" />
</form>
\`\`\`

\`\`\`tsx
export default function Field() {
  return (
    <>
      <div className="user-code-field">
        <input
          id="userCode"
          aria-describedby={
            errors.userCode ? 'user-code-error' : 'user-code-help'
          }
        />
        <span id="user-code-help" className="user-code-help">
          Enter your 4 digit user code
        </span>
      </div>
      {errors.userCode && (
        <div id="user-code-error" role="alert" className="error">
          You must enter your 4 character user code
        </div>
      )}
    </>
  )
}
\`\`\`

### Group [#group]

With \`fieldset\` and \`legend\`:

\`\`\`html
<form role="form">
  <fieldset>
    <legend>Choose one of these three items:</legend>
    <input id="one" type="radio" name="items" value="one" />
    <label for="one">Choice One</label><br />
    <input id="two" type="radio" name="items" value="two" />
    <label for="two">Choice Two</label><br />
    <input id="three" type="radio" name="items" value="three" />
    <label for="three">Choice Three</label>
  </fieldset>
</form>
\`\`\`

## Time [#time]

\`\`\`html
<time datetime="2016-09-15">Thursday, September 15<sup>th</sup></time>
\`\`\`

## Address [#address]

\`\`\`html
<footer>
  <section class="contact" vocab="http://schema.org/" typeof="LocalBusiness">
    <h2>Contact us!</h2>
    <address property="email">
      <a href="mailto:us@example.com">us@example.com</a>
    </address>
    <address property="address" typeof="PostalAddress">
      <p property="streetAddress">123 Main St., Suite 404</p>
      <p>
        <span property="addressLocality">Your Town</span>, <span property="addressRegion">AK</span>,
        <span property="postalCode">12345</span>
      </p>
      <p property="addressCountry">United States of America</p>
    </address>
  </section>
</footer>
\`\`\`

## Keys and Tabindex [#keys-and-tabindex]

\`\`\`html
<a id="second" href="" accesskey="c"></a>
\`\`\`

\`\`\`ts
document.addEventListener('keyup', (event) => {
  switch (event.keyCode) {
    // escape
    case 27:
      // exit
      break
    // enter || space bar
    case 13 || 32:
      // submit or something
      break
    // left arrow
    case 37:
      // move back / previous
      break
    // right arrow
    case 39:
      // move forward
      break
    // up arrow
    case 38:
      // move up
      break
    // down arrow
    case 40:
      // move down
      break
    default:
      throw new Error('Unsupported key!')
  }
})
\`\`\`

\`\`\`ts
/**
 * Traps the tab key inside of the context, so the user can't accidentally get
 * stuck behind it.
 *
 * Note that this does not work for VoiceOver users who are navigating with
 * the VoiceOver commands, only for default tab actions. We would need to
 * implement something like the inert attribute for that (see https://github.com/WICG/inert)
 * @param  {object} e the Event object
 */
export function trapTabKey(e, context) {
  if (e.key !== 'Tab')
    return

  const focusableItems = getFocusable(context)
  const focusedItem = document.activeElement

  const focusedItemIndex = focusableItems.indexOf(focusedItem)

  if (e.shiftKey) {
    if (focusedItemIndex === 0) {
      focusableItems[focusableItems.length - 1].focus()
      e.preventDefault()
    }
  } else {
    if (focusedItemIndex === focusableItems.length - 1) {
      focusableItems[0].focus()
      e.preventDefault()
    }
  }
}
\`\`\`

## Self-Closing Tags [#self-closing-tags]

Self-closing tags (\`<tag />\`) **do not exist** in HTML.
If a trailing / (slash) character is present in the start tag of an HTML element,
HTML parsers ignore that slash character:

\`\`\`xml
<div>This text is inside the div.</div>
<div />This text is inside the div.

<input />This text is outside the input.
<input>This text is outside the input.</input>
\`\`\`

Further reading:

- Void elements in [HTML](https://developer.mozilla.org/en-US/docs/Glossary/Void_element).
- Self-closing tags in [JSX](https://jakearchibald.com/2023/against-self-closing-tags-in-html).
- Self-closing tags in [Svelte](https://github.com/sveltejs/svelte/issues/11052).

## ARIA [#aria]

[Web Accessibility Initiative - Accessible Rich Internet Applications](https://www.w3.org/WAI/intro/aria):

- \`aria-label\`.
- \`aria-labelledby="dropdownMenuButton"\`: dropdown/form>.
- \`aria-describedBy\`: input + small.

\`\`\`html
<label id="l1" for="f3">label text</label>
<input type="text" id="f3" aria-labelledby="l1 l2" />
<p>other content</p>
<span tabindex="-1" id="l2">more label text</span>

<div aria-describedby="test">text</div>
<div id="test" role="tooltip">tooltip text</div>

<div role="dialog" aria-label="login" aria-describedby="log1">
  <div id="log1" tabindex="-1">Provide user name and password to login.</div>
</div>
\`\`\`

- \`aria-disabled="true"\`: disable element.
- \`aria-hidden="true"\`.
- \`aria-controls="navbarSupportedContent"\`: navigation/select.
- \`aria-expanded="false"\`: dropdown.
- \`aria-haspopup="true"\`: dropdown/popup.
- \`aria-current="pages\`: breadcrumb.
- \`aria-valuenow\`/\`aria-valuemin\`/\`aria-valuemax\`: progress.
- [role](https://developer.mozilla.org/docs/Web/Accessibility/ARIA/Roles).
  - \`<header>\`: \`role="banner"\`.
  - \`<nav>\`: \`role="navigation"\`.
  - \`<main>\`: \`role="main"\`.
  - \`<section>\`: \`role="region"\`.
  - \`<article>\`: \`role="article"\`.
  - \`<aside>\`: \`role="complementary"\`.
  - \`<footer>\`: \`role="contentinfo"\`.
  - \`<form>\`: \`role="form"\`.
  - 7th heading level: \`<div role="heading" aria-level="7"></div>\`.
  - \`role="button"\`.
  - \`role="checkbox"\`.
  - \`role="gridcell"\`.
  - \`role="link"\`.
  - \`role="menuitem"\`.
  - \`role="menuitemcheckbox"\`.
  - \`role="menuitemradio"\`.
  - \`role="option"\`.
  - \`role="progressbar"\`.
  - \`role="radio"\`.
  - \`role="scrollbar"\`.
  - \`role="searchbox"\`.
  - \`role="separator (when focusable)"\`.
  - \`role="slider"\`.
  - \`role="spinbutton"\`.
  - \`role="switch"\`.
  - \`role="tab"\`.
  - \`role="tabpanel"\`.
  - \`role="textbox"\`.
  - \`role="tooltip"\`.
  - \`role="treeitem"\`.
  - \`role="presentation"\`: removes the semantics of an element.
    If set an interactive or focusable element to \`role="presentation"\`,
    assistive technology user will not know what it is or how to use it.
  - \`role="application"\`.

\`\`\`html
<button class="list-expander" aria-expanded="false" aria-controls="expandable-list-1">Expand List</button>
<ul id="expandable-list-1">
  <li><a href="http://example.com">Sample Link</a></li>
  <li><a href="http://example.com">Sample Link 2</a></li>
  <li><a href="http://example.com">Sample Link 3</a></li>
</ul>
\`\`\`

\`\`\`ts
const listExpander = document.querySelector('.list-expander')
const list = document.querySelector('#expandable-list-1')

listExpander.addEventListener('click', (e) => {
  if (list.getAttribute('aria-expanded') === 'true')
    list.setAttribute('aria-expanded', 'false')
  else
    list.setAttribute('aria-expanded', 'true')
})
\`\`\`

### Dialog [#dialog]

\`\`\`html
<div id="dialog_layer" class="dialogs">
  <div
    id="dialog1"
    role="dialog"
    aria-labelledby="dialog1_label"
    aria-describedby="dialog1_desc"
    aria-modal="true"
    class="hidden"
  >
    <h2 id="dialog1_label" class="dialog_label">Address Added</h2>
    <p id="dialog1_desc" class="dialog_desc">
      The address you provided has been added to your list of delivery addresses. It is ready for immediate use. If you
      wish to remove it, you can do so from
      <a href="#" onclick="openDialog('dialog2', this)"> your profile. </a>
    </p>
    <div class="dialog_form_actions">
      <button type="button" id="dialog1_close_btn" onclick="closeDialog(this)">OK</button>
    </div>
  </div>
  <div
    id="dialog2"
    role="dialog"
    aria-labelledby="dialog2_label"
    aria-describedby="dialog2_desc"
    aria-modal="true"
    class="hidden"
  >
    <h2 id="dialog2_label" class="dialog_label">End of the Road!</h2>
    <p id="dialog2_desc" class="dialog_desc">
      You activated a fake link or button that goes nowhere! The link or button is present for demonstration purposes
      only.
    </p>
    <div class="dialog_form_actions">
      <button type="button" id="dialog2_close_btn" onclick="closeDialog(this)">Close</button>
    </div>
  </div>
</div>
\`\`\`

## Best Practices [#best-practices]

A11y audit [list](https://web.dev/lighthouse-accessibility):

- Keyboard-only navigation.
- Voice control.
- Screen reader.
- High contrast mode.
- Dark mode.
- Browser zoom.
- Don't use \`aria-hidden\` on the \`<body>\` element.
- Complete meta header:
  - Add missing languages.
  - Make sure \`document\` has a \`title\` element.
  - Tool: \`react-helmet\`.
- Fix low text contrast:
  确保文本与其背景保持足够的对比.
- 不要将颜色作为传达信息的唯一手段 (色盲/弱).
- Add missing alternative text.
- Remove empty links and buttons.
- 注意表单:
  - Add missing labels.
  - 提供输入焦点的视觉提示.
- 避免组件识别障碍.
- Make sure \`IDs\` and \`Keys\` of elements are unique.
- Required [context role](https://web.dev/aria-required-parent).
- Required [aria attribute](https://web.dev/aria-required-attr).
- Valid [aria attribute](https://web.dev/aria-valid-attr-value).

## Checklist [#checklist]

- [W3C ARIA Usage Rule](https://www.w3.org/TR/aria-in-html)
- [WebAIM WCAG (Web Content Accessibility Guidelines) 2 Checklist](https://webaim.org/standards/wcag/checklist)
- [A11Y Project](https://github.com/a11yproject/a11yproject.com)
- [A11Y 101](https://dev.to/inhuofficial/101-digital-accessibility-tips-and-tricks-4728)

## Library [#library]

- [LightHouse](https://github.com/GoogleChrome/lighthouse)
- [AXE DevTools](https://github.com/dequelabs/axe-core)
- [ESLint JSX A11Y](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y)
- [React A11Y](https://github.com/reactjs/react-a11y)

## References [#references]

- \`WAI-ARIA\`: improve website’s accessibility with [\`WAI-ARIA\`](https://www.sitepoint.com/wai-aria).
- \`ARIA\`: W3C [official examples](https://github.com/w3c/aria-practices).
- \`WebAIM\`: Million [project](https://webaim.org/projects/million).
- A11y community: learn about [a11y](https://www.ta11y.org/learning).
- Cognitive a11y [resources](https://stephaniewalter.design/blog/neurodiversity-and-ux-essential-resources-for-cognitive-accessibility).
- A11y for [PDF](https://blog.pope.tech/2024/04/25/how-to-check-and-fix-pdf-accessibility-issues).
- A11y for [design system](https://cerovac.com/a11y/2024/04/make-sure-that-your-design-system-is-accessible).
- Assistive technology for [readers](https://veroniiiica.com/a-to-z-of-assistive-technology-for-reading).
`:null}var a=e=>[{content:`Semantics`,id:`semantics`},{content:`Semantical HTML section guide.`},{content:`Semantic HTML presentation.`},{content:`Semantic search element.`},{content:`Structure`,id:`structure`},{content:`Semantics section reference.`},{content:'`<header>`: `role="banner"`'},{content:'`<nav>`: `role="navigation"`'},{content:'`<main>`: `role="main"`'},{content:'`<aside>`: `role="complementary"`'},{content:'`<section>`: `role="region"`'},{content:'`<article>`: `role="article"`'},{content:'`<footer>`: `role="contentinfo"`'},{content:`Heading`,id:`heading`},{content:'7 heading levels: `<div role="heading" aria-level="7"></div>`'},{content:"One `<h1>` per page"},{content:`Navigation`,id:`navigation`},{content:`Have a HTML sitemap.`},{content:`Support keyboard navigation (Key and Tab Index).`},{content:`Breadcrumbs a11y:`},{content:'`aria-label="breadcrumbs"`'},{content:'`aria-label="page"`'},{content:`Section`,id:`section`},{content:`Article`,id:`article`},{content:"The `<article>` element is used to represent a fully self-contained region of content"},{content:`Reference`,id:`reference`},{content:"`<cite>`"},{content:"`<q>`"},{content:"`<blockquote>`"},{content:"`<code>`"},{content:`Link`,id:`link`},{content:`Text`,id:`text`},{content:"`<b>`"},{content:"`<strong>`"},{content:"`<mark>`"},{content:"`<ins>`"},{content:"`<del>`"},{content:'`<abbr>`: 专有名词解释 `<abbr title="HyperText Markup Language">HTML</abbr>`'},{content:"不要将 `<b>` 元素与 `<strong>`、`<em>` 或 `<mark>` 元素混淆:"},{content:"`<strong>` 元素表示某些重要性的文本"},{content:"`<em>` 强调文本"},{content:"`<mark>` 元素表示某些相关性的文本"},{content:`Color`,id:`color`},{content:`Devtool inspect elements A11Y for color contrast ratio.`},{content:"Color contrast: more than `4.5:1` ratio."},{content:"Don't forget `::selection`."},{content:`Spacing`,id:`spacing`},{content:"`line-height` of blocks of text should be **1.5**."},{content:"space between paragraphs should be **1.5 times** the `line-height`\n(so a minimum of `2.25 rem`)."},{content:`Line height (line spacing) to at least **1.5 times** the font size.`},{content:`Spacing following paragraphs to at least **2 times** the font size.`},{content:`Letter spacing (tracking) to at least **0.12** times the font size.`},{content:`Word spacing to at least **0.16** times the font size.`},{content:`Button`,id:`button`},{content:"Use `<button>` for clickable elements"},{content:`Image`,id:`image`},{content:'`alt=""`'},{content:`SVG`,id:`svg`},{content:"`<title>`"},{content:"`<desc>`"},{content:`Figure`,id:`figure`},{content:`Audio`,id:`audio`},{content:'`src=""`'},{content:'`type=""`'},{content:`Form`,id:`form`},{content:`Input`,id:`input`},{content:"`label[for]` input."},{content:"`aria-label` and `aria-describedby` for input hint."},{content:"`aria-invalid` for error input."},{content:"`aria-hidden` for hidden input."},{content:`Group`,id:`group`},{content:"With `fieldset` and `legend`:"},{content:`Time`,id:`time`},{content:`Address`,id:`address`},{content:`Keys and Tabindex`,id:`keys-and-tabindex`},{content:`Self-Closing Tags`,id:`self-closing-tags`},{content:`Self-closing tags (\`<tag />\`) **do not exist** in HTML.
If a trailing / (slash) character is present in the start tag of an HTML element,
HTML parsers ignore that slash character:`},{content:`Further reading:`},{content:`Void elements in HTML.`},{content:`Self-closing tags in JSX.`},{content:`Self-closing tags in Svelte.`},{content:`ARIA`,id:`aria`},{content:`Web Accessibility Initiative - Accessible Rich Internet Applications:`},{content:"`aria-label`."},{content:'`aria-labelledby="dropdownMenuButton"`: dropdown/form>.'},{content:"`aria-describedBy`: input + small."},{content:'`aria-disabled="true"`: disable element.'},{content:'`aria-hidden="true"`.'},{content:'`aria-controls="navbarSupportedContent"`: navigation/select.'},{content:'`aria-expanded="false"`: dropdown.'},{content:'`aria-haspopup="true"`: dropdown/popup.'},{content:'`aria-current="pages`: breadcrumb.'},{content:"`aria-valuenow`/`aria-valuemin`/`aria-valuemax`: progress."},{content:`role.`},{content:'`<header>`: `role="banner"`.'},{content:'`<nav>`: `role="navigation"`.'},{content:'`<main>`: `role="main"`.'},{content:'`<section>`: `role="region"`.'},{content:'`<article>`: `role="article"`.'},{content:'`<aside>`: `role="complementary"`.'},{content:'`<footer>`: `role="contentinfo"`.'},{content:'`<form>`: `role="form"`.'},{content:'7th heading level: `<div role="heading" aria-level="7"></div>`.'},{content:'`role="button"`.'},{content:'`role="checkbox"`.'},{content:'`role="gridcell"`.'},{content:'`role="link"`.'},{content:'`role="menuitem"`.'},{content:'`role="menuitemcheckbox"`.'},{content:'`role="menuitemradio"`.'},{content:'`role="option"`.'},{content:'`role="progressbar"`.'},{content:'`role="radio"`.'},{content:'`role="scrollbar"`.'},{content:'`role="searchbox"`.'},{content:'`role="separator (when focusable)"`.'},{content:'`role="slider"`.'},{content:'`role="spinbutton"`.'},{content:'`role="switch"`.'},{content:'`role="tab"`.'},{content:'`role="tabpanel"`.'},{content:'`role="textbox"`.'},{content:'`role="tooltip"`.'},{content:'`role="treeitem"`.'},{content:'`role="presentation"`: removes the semantics of an element.\nIf set an interactive or focusable element to `role="presentation"`,\nassistive technology user will not know what it is or how to use it.'},{content:'`role="application"`.'},{content:`Dialog`,id:`dialog`},{content:`Best Practices`,id:`best-practices`},{content:`A11y audit list:`},{content:`Keyboard-only navigation.`},{content:`Voice control.`},{content:`Screen reader.`},{content:`High contrast mode.`},{content:`Dark mode.`},{content:`Browser zoom.`},{content:"Don't use `aria-hidden` on the `<body>` element."},{content:`Complete meta header:`},{content:`Add missing languages.`},{content:"Make sure `document` has a `title` element."},{content:"Tool: `react-helmet`."},{content:`Fix low text contrast:
确保文本与其背景保持足够的对比.`},{content:`不要将颜色作为传达信息的唯一手段 (色盲/弱).`},{content:`Add missing alternative text.`},{content:`Remove empty links and buttons.`},{content:`注意表单:`},{content:`Add missing labels.`},{content:`提供输入焦点的视觉提示.`},{content:`避免组件识别障碍.`},{content:"Make sure `IDs` and `Keys` of elements are unique."},{content:`Required context role.`},{content:`Required aria attribute.`},{content:`Valid aria attribute.`},{content:`Checklist`,id:`checklist`},{content:`W3C ARIA Usage Rule`},{content:`WebAIM WCAG (Web Content Accessibility Guidelines) 2 Checklist`},{content:`A11Y Project`},{content:`A11Y 101`},{content:`Library`,id:`library`},{content:`LightHouse`},{content:`AXE DevTools`},{content:`ESLint JSX A11Y`},{content:`React A11Y`},{content:`References`,id:`references`},{content:"`WAI-ARIA`: improve website’s accessibility with `WAI-ARIA`."},{content:"`ARIA`: W3C official examples."},{content:"`WebAIM`: Million project."},{content:`A11y community: learn about a11y.`},{content:`Cognitive a11y resources.`},{content:`A11y for PDF.`},{content:`A11y for design system.`},{content:`Assistive technology for readers.`}],o=e=>[{depth:2,url:`#semantics`,title:n.jsx(n.Fragment,{children:`Semantics`})},{depth:2,url:`#structure`,title:n.jsx(n.Fragment,{children:`Structure`})},{depth:2,url:`#heading`,title:n.jsx(n.Fragment,{children:`Heading`})},{depth:2,url:`#navigation`,title:n.jsx(n.Fragment,{children:`Navigation`})},{depth:2,url:`#section`,title:n.jsx(n.Fragment,{children:`Section`})},{depth:2,url:`#article`,title:n.jsx(n.Fragment,{children:`Article`})},{depth:2,url:`#reference`,title:n.jsx(n.Fragment,{children:`Reference`})},{depth:2,url:`#link`,title:n.jsx(n.Fragment,{children:`Link`})},{depth:2,url:`#text`,title:n.jsx(n.Fragment,{children:`Text`})},{depth:3,url:`#color`,title:n.jsx(n.Fragment,{children:`Color`})},{depth:3,url:`#spacing`,title:n.jsx(n.Fragment,{children:`Spacing`})},{depth:2,url:`#button`,title:n.jsx(n.Fragment,{children:`Button`})},{depth:2,url:`#image`,title:n.jsx(n.Fragment,{children:`Image`})},{depth:2,url:`#svg`,title:n.jsx(n.Fragment,{children:`SVG`})},{depth:2,url:`#figure`,title:n.jsx(n.Fragment,{children:`Figure`})},{depth:2,url:`#audio`,title:n.jsx(n.Fragment,{children:`Audio`})},{depth:2,url:`#form`,title:n.jsx(n.Fragment,{children:`Form`})},{depth:3,url:`#input`,title:n.jsx(n.Fragment,{children:`Input`})},{depth:3,url:`#group`,title:n.jsx(n.Fragment,{children:`Group`})},{depth:2,url:`#time`,title:n.jsx(n.Fragment,{children:`Time`})},{depth:2,url:`#address`,title:n.jsx(n.Fragment,{children:`Address`})},{depth:2,url:`#keys-and-tabindex`,title:n.jsx(n.Fragment,{children:`Keys and Tabindex`})},{depth:2,url:`#self-closing-tags`,title:n.jsx(n.Fragment,{children:`Self-Closing Tags`})},{depth:2,url:`#aria`,title:n.jsx(n.Fragment,{children:`ARIA`})},{depth:3,url:`#dialog`,title:n.jsx(n.Fragment,{children:`Dialog`})},{depth:2,url:`#best-practices`,title:n.jsx(n.Fragment,{children:`Best Practices`})},{depth:2,url:`#checklist`,title:n.jsx(n.Fragment,{children:`Checklist`})},{depth:2,url:`#library`,title:n.jsx(n.Fragment,{children:`Library`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`semantics`,children:`Semantics`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Semantical HTML section `,n.jsx(t.a,{href:`https://css-tricks.com/how-to-section-your-html`,children:`guide`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Semantic HTML `,n.jsx(t.a,{href:`http://justineo.github.io/slideshows/semantic-html/#/`,children:`presentation`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Semantic `,n.jsx(t.a,{href:`https://www.sarasoueidan.com/blog/in-quest-of-search`,children:`search element`}),`.`]}),`
`]}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`HTML First over ARIA`}),n.jsx(i,{children:n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!--div role=&quot;banner&quot;--&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">header</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">header</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!--div role=&quot;navigation&quot;--&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">nav</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">nav</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!--div role=&quot;main&quot;--&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!--div role=&quot;region&quot;--&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">[accessible name]</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!--div role=&quot;complementary&quot;--&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">aside</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">aside</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!--div role=&quot;contentinfo&quot;--&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">footer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">footer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!--div role=&quot;form&quot;--&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">form</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">form</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">role</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;search&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})})})]}),`
`,n.jsx(t.h2,{id:`structure`,children:`Structure`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Semantics section `,n.jsx(t.a,{href:`http://www.html5jscss.com/html5-semantics-section.html`,children:`reference`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<header>`}),`: `,n.jsx(t.code,{children:`role="banner"`})]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<nav>`}),`: `,n.jsx(t.code,{children:`role="navigation"`})]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<main>`}),`: `,n.jsx(t.code,{children:`role="main"`})]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<aside>`}),`: `,n.jsx(t.code,{children:`role="complementary"`})]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<section>`}),`: `,n.jsx(t.code,{children:`role="region"`})]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<article>`}),`: `,n.jsx(t.code,{children:`role="article"`})]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<footer>`}),`: `,n.jsx(t.code,{children:`role="contentinfo"`})]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">header</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">nav</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ul</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ul</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">nav</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">header</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">footer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">footer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`heading`,children:`Heading`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`7 heading levels: `,n.jsx(t.code,{children:`<div role="heading" aria-level="7"></div>`})]}),`
`,n.jsxs(t.li,{children:[`One `,n.jsx(t.code,{children:`<h1>`}),` per page`]}),`
`]}),`
`,n.jsx(t.h2,{id:`navigation`,children:`Navigation`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Have a HTML sitemap.`}),`
`,n.jsx(t.li,{children:`Support keyboard navigation (Key and Tab Index).`}),`
`,n.jsxs(t.li,{children:[`Breadcrumbs a11y:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`aria-label="breadcrumbs"`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`aria-label="page"`})}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">nav </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aria-label</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;breadcrumbs&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ol</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;https://example.com/&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> Home </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;https://example.com/products&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> Products </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;https://example.com/products/childrens-clothing&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> Children&#x27;s clothing </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;https://example.com/products/childrens-clothing/shoes&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aria-current</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;page&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> Shoes </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ol</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">nav</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`section`,children:`Section`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aria-labelledby</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sectionHeader1&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2 </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sectionHeader1&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A great section</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aria-labelledby</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sectionHeader2&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2 </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sectionHeader2&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">An even better section</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`article`,children:`Article`}),`
`,n.jsxs(t.p,{children:[`The `,n.jsx(t.code,{children:`<article>`}),` element is used to represent a fully self-contained region of content`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">article</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">header</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Why you should buy more cheeses than you currently do</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">header</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">header</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Part 1: Variety is spicy</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">header</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    &lt;!-- cheesy content --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">header</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Part 2: Cows are great</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">header</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    &lt;!-- more cheesy content --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">article</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`reference`,children:`Reference`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`<cite>`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`<q>`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`<blockquote>`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`<code>`})}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  Every time Kenny is killed, Stan will announce</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">q </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cite</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;http://en.wikipedia.org/wiki/Kenny_McCormick#Cultural_impact&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> Oh my God, you/they killed Kenny! </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">q</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">blockquote </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cite</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;https://www.huxley.net/bnw/four.html&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Words can be like X-rays, if you use them properly – they&#x27;ll go through anything. You read and you&#x27;re pierced.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">blockquote</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">cite</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– Ados Huxley, Brave New World</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">cite</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`link`,children:`Link`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">article</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2 </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;article1-title&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">My article</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Article brief description with truncation...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;article1-url&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aria-labelledby</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;article1-title&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Read more</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">article</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`text`,children:`Text`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`<b>`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`<strong>`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`<mark>`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`<ins>`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`<del>`})}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<abbr>`}),`: 专有名词解释 `,n.jsx(t.code,{children:`<abbr title="HyperText Markup Language">HTML</abbr>`})]}),`
`]}),`
`,n.jsxs(t.p,{children:[`不要将 `,n.jsx(t.code,{children:`<b>`}),` 元素与 `,n.jsx(t.code,{children:`<strong>`}),`、`,n.jsx(t.code,{children:`<em>`}),` 或 `,n.jsx(t.code,{children:`<mark>`}),` 元素混淆:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<strong>`}),` 元素表示某些重要性的文本`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<em>`}),` 强调文本`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<mark>`}),` 元素表示某些相关性的文本`]}),`
`]}),`
`,n.jsx(t.h3,{id:`color`,children:`Color`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Devtool inspect elements A11Y for color contrast ratio.`}),`
`,n.jsxs(t.li,{children:[`Color contrast: more than `,n.jsx(t.code,{children:`4.5:1`}),` ratio.`]}),`
`,n.jsxs(t.li,{children:[`Don't forget `,n.jsx(t.code,{children:`::selection`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`spacing`,children:`Spacing`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`line-height`}),` of blocks of text should be `,n.jsx(t.strong,{children:`1.5`}),`.`]}),`
`,n.jsxs(t.li,{children:[`space between paragraphs should be `,n.jsx(t.strong,{children:`1.5 times`}),` the `,n.jsx(t.code,{children:`line-height`}),`
(so a minimum of `,n.jsx(t.code,{children:`2.25 rem`}),`).`]}),`
`,n.jsxs(t.li,{children:[`Line height (line spacing) to at least `,n.jsx(t.strong,{children:`1.5 times`}),` the font size.`]}),`
`,n.jsxs(t.li,{children:[`Spacing following paragraphs to at least `,n.jsx(t.strong,{children:`2 times`}),` the font size.`]}),`
`,n.jsxs(t.li,{children:[`Letter spacing (tracking) to at least `,n.jsx(t.strong,{children:`0.12`}),` times the font size.`]}),`
`,n.jsxs(t.li,{children:[`Word spacing to at least `,n.jsx(t.strong,{children:`0.16`}),` times the font size.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`button`,children:`Button`}),`
`,n.jsxs(t.p,{children:[`Use `,n.jsx(t.code,{children:`<button>`}),` for clickable elements`]}),`
`,n.jsx(t.h2,{id:`image`,children:`Image`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`alt=""`})}),`
`]}),`
`,n.jsx(t.h2,{id:`svg`,children:`SVG`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`<title>`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`<desc>`})}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">svg </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;100&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;75&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">title</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Dark rectangle</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">title</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">desc</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A grey rectangle with rounded corners and a dark green border</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">desc</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">rect </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;75&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;50&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rx</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;20&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ry</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;20&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fill</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;#666&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">stroke</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;#229b23&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">stroke-fill</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;1&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">svg</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`figure`,children:`Figure`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">figure </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aria-labelledby</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;image-alt&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">alt</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">br </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">figcaption </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;image-alt&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">figcaption</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">figure</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`audio`,children:`Audio`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`src=""`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`type=""`})}),`
`]}),`
`,n.jsx(t.h2,{id:`form`,children:`Form`}),`
`,n.jsx(t.h3,{id:`input`,children:`Input`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`label[for]`}),` input.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`aria-label`}),` and `,n.jsx(t.code,{children:`aria-describedby`}),` for input hint.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`aria-invalid`}),` for error input.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`aria-hidden`}),` for hidden input.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">form </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">role</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;form&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">label </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;name&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Name:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">label</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;name&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;name&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;text&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">form</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">form </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">role</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;form&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">label </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;name&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Name:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">label</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;prefix-input&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;prefix-icon&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;name-icon&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aria-label</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Input Prefix Icon&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">icon </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;name&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;name&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;text&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aria-describedby</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;name-icon&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">form</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">form </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">role</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;form&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">label </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;email-address&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> Your Email Address </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">label</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;email-error&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> Error: Your email address must contain an @ symbol </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;email-address&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;email-address&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;email&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aria-describedby</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;email-error&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aria-invalid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;true&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">form</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">default </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Field</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">className</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;user-code-field&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">          id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;userCode&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">          aria-describedby</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            errors</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">userCode </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">? </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;user-code-error&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;user-code-help&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        /&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;user-code-help&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">className</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;user-code-help&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">          Enter your 4 digit user code</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      {</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">errors</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">userCode </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;user-code-error&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">role</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;alert&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">className</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;error&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">          You must enter your 4 character user code</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      )}</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  )</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`group`,children:`Group`}),`
`,n.jsxs(t.p,{children:[`With `,n.jsx(t.code,{children:`fieldset`}),` and `,n.jsx(t.code,{children:`legend`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">form </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">role</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;form&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">fieldset</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">legend</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Choose one of these three items:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">legend</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;one&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;radio&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;items&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;one&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">label </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;one&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Choice One</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">label</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">br </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;two&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;radio&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;items&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;two&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">label </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;two&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Choice Two</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">label</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">br </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;three&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;radio&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;items&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;three&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">label </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;three&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Choice Three</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">label</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">fieldset</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">form</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`time`,children:`Time`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">time </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">datetime</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;2016-09-15&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Thursday, September 15</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">sup</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">th</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">sup</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">time</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`address`,children:`Address`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">footer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;contact&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">vocab</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;http://schema.org/&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">typeof</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;LocalBusiness&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Contact us!</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">address </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">property</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;email&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;mailto:us@example.com&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">us@example.com</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">address</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">address </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">property</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;address&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">typeof</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;PostalAddress&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">property</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;streetAddress&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">123 Main St., Suite 404</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">property</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;addressLocality&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Your Town</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">property</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;addressRegion&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">AK</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">property</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;postalCode&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">12345</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">property</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;addressCountry&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">United States of America</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">address</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">footer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`keys-and-tabindex`,children:`Keys and Tabindex`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;second&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">accesskey</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;c&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">addEventListener</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;keyup&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  switch </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">keyCode</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // escape</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    case </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">27</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">      // exit</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      break</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // enter || space bar</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    case </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">13 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">32</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">      // submit or something</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      break</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // left arrow</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    case </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">37</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">      // move back / previous</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      break</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // right arrow</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    case </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">39</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">      // move forward</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      break</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // up arrow</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    case </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">38</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">      // move up</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      break</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // down arrow</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    case </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">40</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">      // move down</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      break</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    default</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      throw </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Error</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Unsupported key!&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * Traps the tab key inside of the context, so the user can&#x27;t accidentally get</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * stuck behind it.</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> *</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * Note that this does not work for VoiceOver users who are navigating with</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * the VoiceOver commands, only for default tab actions. We would need to</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * implement something like the inert attribute for that (see https://github.com/WICG/inert)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@param</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  {</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">object</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> e</span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> the Event object</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">trapTabKey</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">context</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">key </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Tab&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">focusableItems </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getFocusable</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">context</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">focusedItem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">activeElement</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">focusedItemIndex </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">focusableItems</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">indexOf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">focusedItem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">shiftKey</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">focusedItemIndex </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      focusableItems</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">focusableItems</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">length </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">focus</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      e</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">preventDefault</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">focusedItemIndex </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">focusableItems</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">length </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      focusableItems</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">focus</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      e</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">preventDefault</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`self-closing-tags`,children:`Self-Closing Tags`}),`
`,n.jsxs(t.p,{children:[`Self-closing tags (`,n.jsx(t.code,{children:`<tag />`}),`) `,n.jsx(t.strong,{children:`do not exist`}),` in HTML.
If a trailing / (slash) character is present in the start tag of an HTML element,
HTML parsers ignore that slash character:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">This text is inside the div.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">This text is inside the div.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">This text is outside the input.</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">This text is outside the input.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Further reading:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Void elements in `,n.jsx(t.a,{href:`https://developer.mozilla.org/en-US/docs/Glossary/Void_element`,children:`HTML`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Self-closing tags in `,n.jsx(t.a,{href:`https://jakearchibald.com/2023/against-self-closing-tags-in-html`,children:`JSX`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Self-closing tags in `,n.jsx(t.a,{href:`https://github.com/sveltejs/svelte/issues/11052`,children:`Svelte`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`aria`,children:`ARIA`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://www.w3.org/WAI/intro/aria`,children:`Web Accessibility Initiative - Accessible Rich Internet Applications`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`aria-label`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`aria-labelledby="dropdownMenuButton"`}),`: dropdown/form>.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`aria-describedBy`}),`: input + small.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">label </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;l1&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">for</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;f3&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">label text</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">label</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;text&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;f3&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aria-labelledby</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;l1 l2&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">other content</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tabindex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;-1&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;l2&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">more label text</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aria-describedby</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;test&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">text</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;test&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">role</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;tooltip&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tooltip text</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">role</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aria-label</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;login&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aria-describedby</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;log1&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;log1&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tabindex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;-1&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Provide user name and password to login.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`aria-disabled="true"`}),`: disable element.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`aria-hidden="true"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`aria-controls="navbarSupportedContent"`}),`: navigation/select.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`aria-expanded="false"`}),`: dropdown.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`aria-haspopup="true"`}),`: dropdown/popup.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`aria-current="pages`}),`: breadcrumb.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`aria-valuenow`}),`/`,n.jsx(t.code,{children:`aria-valuemin`}),`/`,n.jsx(t.code,{children:`aria-valuemax`}),`: progress.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/Accessibility/ARIA/Roles`,children:`role`}),`.`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<header>`}),`: `,n.jsx(t.code,{children:`role="banner"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<nav>`}),`: `,n.jsx(t.code,{children:`role="navigation"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<main>`}),`: `,n.jsx(t.code,{children:`role="main"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<section>`}),`: `,n.jsx(t.code,{children:`role="region"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<article>`}),`: `,n.jsx(t.code,{children:`role="article"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<aside>`}),`: `,n.jsx(t.code,{children:`role="complementary"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<footer>`}),`: `,n.jsx(t.code,{children:`role="contentinfo"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<form>`}),`: `,n.jsx(t.code,{children:`role="form"`}),`.`]}),`
`,n.jsxs(t.li,{children:[`7th heading level: `,n.jsx(t.code,{children:`<div role="heading" aria-level="7"></div>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="button"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="checkbox"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="gridcell"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="link"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="menuitem"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="menuitemcheckbox"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="menuitemradio"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="option"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="progressbar"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="radio"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="scrollbar"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="searchbox"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="separator (when focusable)"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="slider"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="spinbutton"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="switch"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="tab"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="tabpanel"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="textbox"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="tooltip"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="treeitem"`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="presentation"`}),`: removes the semantics of an element.
If set an interactive or focusable element to `,n.jsx(t.code,{children:`role="presentation"`}),`,
assistive technology user will not know what it is or how to use it.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`role="application"`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;list-expander&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aria-expanded</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;false&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aria-controls</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;expandable-list-1&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Expand List</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ul </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;expandable-list-1&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;http://example.com&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Sample Link</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;http://example.com&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Sample Link 2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;http://example.com&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Sample Link 3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ul</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">listExpander </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">querySelector</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;.list-expander&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">list </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">querySelector</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;#expandable-list-1&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">listExpander</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">addEventListener</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;click&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">list</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getAttribute</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;aria-expanded&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;true&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    list</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setAttribute</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;aria-expanded&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;false&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  else</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    list</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setAttribute</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;aria-expanded&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;true&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`dialog`,children:`Dialog`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog_layer&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialogs&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog1&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    role</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    aria-labelledby</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog1_label&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    aria-describedby</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog1_desc&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    aria-modal</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;true&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;hidden&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2 </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog1_label&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog_label&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Address Added</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog1_desc&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog_desc&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      The address you provided has been added to your list of delivery addresses. It is ready for immediate use. If you</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      wish to remove it, you can do so from</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;#&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">onclick</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;openDialog(&#x27;dialog2&#x27;, this)&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> your profile. </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog_form_actions&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;button&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog1_close_btn&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">onclick</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;closeDialog(this)&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">OK</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog2&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    role</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    aria-labelledby</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog2_label&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    aria-describedby</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog2_desc&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    aria-modal</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;true&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;hidden&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2 </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog2_label&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog_label&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">End of the Road!</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog2_desc&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog_desc&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      You activated a fake link or button that goes nowhere! The link or button is present for demonstration purposes</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      only.</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog_form_actions&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;button&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dialog2_close_btn&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">onclick</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;closeDialog(this)&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Close</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`best-practices`,children:`Best Practices`}),`
`,n.jsxs(t.p,{children:[`A11y audit `,n.jsx(t.a,{href:`https://web.dev/lighthouse-accessibility`,children:`list`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Keyboard-only navigation.`}),`
`,n.jsx(t.li,{children:`Voice control.`}),`
`,n.jsx(t.li,{children:`Screen reader.`}),`
`,n.jsx(t.li,{children:`High contrast mode.`}),`
`,n.jsx(t.li,{children:`Dark mode.`}),`
`,n.jsx(t.li,{children:`Browser zoom.`}),`
`,n.jsxs(t.li,{children:[`Don't use `,n.jsx(t.code,{children:`aria-hidden`}),` on the `,n.jsx(t.code,{children:`<body>`}),` element.`]}),`
`,n.jsxs(t.li,{children:[`Complete meta header:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Add missing languages.`}),`
`,n.jsxs(t.li,{children:[`Make sure `,n.jsx(t.code,{children:`document`}),` has a `,n.jsx(t.code,{children:`title`}),` element.`]}),`
`,n.jsxs(t.li,{children:[`Tool: `,n.jsx(t.code,{children:`react-helmet`}),`.`]}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`Fix low text contrast:
确保文本与其背景保持足够的对比.`}),`
`,n.jsx(t.li,{children:`不要将颜色作为传达信息的唯一手段 (色盲/弱).`}),`
`,n.jsx(t.li,{children:`Add missing alternative text.`}),`
`,n.jsx(t.li,{children:`Remove empty links and buttons.`}),`
`,n.jsxs(t.li,{children:[`注意表单:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Add missing labels.`}),`
`,n.jsx(t.li,{children:`提供输入焦点的视觉提示.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`避免组件识别障碍.`}),`
`,n.jsxs(t.li,{children:[`Make sure `,n.jsx(t.code,{children:`IDs`}),` and `,n.jsx(t.code,{children:`Keys`}),` of elements are unique.`]}),`
`,n.jsxs(t.li,{children:[`Required `,n.jsx(t.a,{href:`https://web.dev/aria-required-parent`,children:`context role`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Required `,n.jsx(t.a,{href:`https://web.dev/aria-required-attr`,children:`aria attribute`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Valid `,n.jsx(t.a,{href:`https://web.dev/aria-valid-attr-value`,children:`aria attribute`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`checklist`,children:`Checklist`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.w3.org/TR/aria-in-html`,children:`W3C ARIA Usage Rule`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://webaim.org/standards/wcag/checklist`,children:`WebAIM WCAG (Web Content Accessibility Guidelines) 2 Checklist`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/a11yproject/a11yproject.com`,children:`A11Y Project`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://dev.to/inhuofficial/101-digital-accessibility-tips-and-tricks-4728`,children:`A11Y 101`})}),`
`]}),`
`,n.jsx(t.h2,{id:`library`,children:`Library`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/GoogleChrome/lighthouse`,children:`LightHouse`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/dequelabs/axe-core`,children:`AXE DevTools`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/jsx-eslint/eslint-plugin-jsx-a11y`,children:`ESLint JSX A11Y`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/reactjs/react-a11y`,children:`React A11Y`})}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`WAI-ARIA`}),`: improve website’s accessibility with `,n.jsx(t.a,{href:`https://www.sitepoint.com/wai-aria`,children:n.jsx(t.code,{children:`WAI-ARIA`})}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ARIA`}),`: W3C `,n.jsx(t.a,{href:`https://github.com/w3c/aria-practices`,children:`official examples`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`WebAIM`}),`: Million `,n.jsx(t.a,{href:`https://webaim.org/projects/million`,children:`project`}),`.`]}),`
`,n.jsxs(t.li,{children:[`A11y community: learn about `,n.jsx(t.a,{href:`https://www.ta11y.org/learning`,children:`a11y`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Cognitive a11y `,n.jsx(t.a,{href:`https://stephaniewalter.design/blog/neurodiversity-and-ux-essential-resources-for-cognitive-accessibility`,children:`resources`}),`.`]}),`
`,n.jsxs(t.li,{children:[`A11y for `,n.jsx(t.a,{href:`https://blog.pope.tech/2024/04/25/how-to-check-and-fix-pdf-accessibility-issues`,children:`PDF`}),`.`]}),`
`,n.jsxs(t.li,{children:[`A11y for `,n.jsx(t.a,{href:`https://cerovac.com/a11y/2024/04/make-sure-that-your-design-system-is-accessible`,children:`design system`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Assistive technology for `,n.jsx(t.a,{href:`https://veroniiiica.com/a-to-z-of-assistive-technology-for-reading`,children:`readers`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};