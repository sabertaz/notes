# Sass (/web/css/sass)

## Variable [#variable]

### Normal [#normal]

- start with `$`

```scss
$heading-color: green;

h1 {
  color: $heading-color;
}
```

### String [#string]

- `#{$var}`: combine with string

### Nesting [#nesting]

refer to parent-selector, only use it on:

- pseudo selectors and pseudo elements

```scss
.button {
  &:hover,
  &:focus {
    color: $color-button-hover;
  }

  &::after {
    color: $color-after;
  }
}
```

- relationship selectors

```scss
.button {
  .sidebar & {
    font-size: 0.9rem;
  }
}
```

### List [#list]

- `length($list)`.
- `nth($list, $n)`.
- `set-nth($list, $n, $value)`.
- `index($list, $value)`.
- `list-separator($list)`
- `append($list, $value, [$separator])`.

### Map [#map]

- `map-get($map, $key)`.
- `map-merge($map, $map)`.
- `map-remove($map, $keys)`.
- `map-keys($map)`.
- `map-values($map)`.
- `map-has-key($map, $key)`.

```scss
$colors: (
  color1: blue,
  color2: red,
  color3: green,
);

@each $key, $color in $colors {
  .#{$color}-text {
    color: $color;
  }
}
```

### Arguments list [#arguments-list]

```scss
@mixin dummy($a, $b, $c) {
  // …
}

// Yep
@include dummy(true, 42, 'kittens');

// Yep but nope
$params: (true, 42, 'kittens');
$value: dummy(nth($params, 1), nth($params, 2), nth($params, 3));

// Yep
$params: (true, 42, 'kittens');

@include dummy($params...);

// Yep
$params: (
  'c': 'kittens',
  'a': true,
  'b': 42,
);

@include dummy($params...);
```

### `!default` Flag [#default-flag]

only assign when variables hadn't been assigned

## Directive [#directive]

### Mixin and Include [#mixin-and-include]

```scss
@mixin box-shadow($x, $y, $blur, $c) {
  // stylelint-disable-next-line declaration-block-no-duplicate-properties
  box-shadow: $x, $y, $blur, $c;
  // stylelint-disable-next-line declaration-block-no-duplicate-properties
  box-shadow: $x, $y, $blur, $c;
  // stylelint-disable-next-line declaration-block-no-duplicate-properties
  box-shadow: $x, $y, $blur, $c;
  // stylelint-disable-next-line declaration-block-no-duplicate-properties
  box-shadow: $x, $y, $blur, $c;
}

div {
  @include box-shadow(0, 0, 4px, #fff);
}
```

### If Else [#if-else]

```scss
@mixin border-stroke($val) {
  /* stylelint-disable at-rule-empty-line-before */
  @if $val == light {
    border: 1px solid black;
  } @else if $val == medium {
    border: 3px solid black;
  } @else if $val == heavy {
    border: 6px solid black;
  } @else {
    border: none;
  }
  /* stylelint-enable at-rule-empty-line-before */
}
```

```scss
// Good
@if not index($list, $item) {
  // …
}

// Bad
@if index($list, $item) == null {
  // …
}
```

### For [#for]

```scss
@for $i from 1 through 12 {
  .col-#{$i} {
    width: 100% / 12 * $i;
  }
}
```

### While [#while]

```scss
$x: 1;

@while $x < 13 {
  .col-#{$x} {
    width: 100% / 12 * $x;
  }
  $x: $x + 1;
}
```

### Each [#each]

```scss
@each $color in blue, red, green {
  .#{$color}-text {
    color: $color;
  }
}
```

### Import [#import]

```scss
// import _variables.scss in main.scss
@import 'variables';
```

`~` to import scss from `node_modules`

```scss
@import '~bootstrap/scss/bootstrap';
```

### Extend [#extend]

`@extend` is basically about moving selectors around:

- can't extend complex selector
- can't extend cross media query
- avoid extending from nested selectors
- avoid chaining `@extend` directives

```scss
// This CSS won't print because %equal-heights is never extended.
%equal-heights {
  display: flex;
  flex-wrap: wrap;
}

// This CSS will print because %message-shared is extended.
%message-shared {
  padding: 10px;
  color: #333;
  border: 1px solid #ccc;
}

.message {
  @extend %message-shared;
}

.success {
  @extend %message-shared;

  border-color: green;
}

.error {
  @extend %message-shared;

  border-color: red;
}

.warning {
  @extend %message-shared;

  border-color: yellow;
}
```

```scss
.panel {
  height: 70px;
  background-color: red;
  border: 2px solid green;
}

.big-panel {
  @extend .panel;

  width: 150px;
  font-size: 2em;
}
```

:::caution[With Media Query]

```scss
%foo {
  content: 'foo';
}
```

```scss
// Wrong
@media print {
  .bar {
    // This doesn't work. Worse: it crashes.
    @extend %foo;
  }
}

// Right
@media print {
  .bar {
    @at-root (without: media) {
      @extend %foo;
    }
  }
}
```

```scss
// Right
%foo {
  content: 'foo';

  &-print {
    @media print {
      content: 'foo print';
    }
  }
}

@media print {
  .bar {
    @extend %foo-print;
  }
}
```

:::

## Functions [#functions]

### Color [#color]

- `mix` is better than `lighten`/`darken`

```scss
@function tint($color, $percentage) {
  @return mix(white, $color, $percentage);
}

@function shade($color, $percentage) {
  @return mix(black, $color, $percentage);
}
```

### Math [#math]

- `round($number)`.
- `ceil($number)`.
- `floor($number)`.
- `abs($number)`.
- `max`.
- `min`.

```sass
$value: 13.37;
$length: $value * 1em;

.whatever {
  padding-top: round($length); // 13em
}
```

### Type and Unit [#type-and-unit]

- `unit($length)`.
- `unitless($length)`.
- `type-of($var)`.
- `is-type-of($var, $type)`.

## Error [#error]

- `type-of`
- `is-type-of`
- `unit`
- `unitless`
- `@warn`/`@error`

### Function [#function]

```scss
@function add-10($number) {
  @if type-of($number) != 'number' {
    @warn "`#{$number}` is not a number of `add-10`.";

    @return false;
  }

  @return $number + 10;
}
```

### Mixin [#mixin]

```scss
@mixin module($name) {
  // Initialize a validity checker boolean
  $everything-okay: true;

  // Check for argument validity
  @if type-of($name) != 'string' {
    @warn '"#{$name}" is not a string for "module".';
    $everything-okay: false;
  }

  // If everything's still okay, dump mixin content
  @if $everything-okay {
    @content;
  }
}
```

### Lists Check [#lists-check]

```scss
@if length($value) > 1 and type-of($value) != map {
  // It is a list of multiple values
}
```

## Project Structure [#project-structure]

- [Complete Guide for Sass Directory Structure](https://vanseodesign.com/css/sass-directory-structures)
- [Difference between Sass Directory Architectures](https://www.sitepoint.com/look-different-sass-architectures)

```cpp
sass/
|– abstracts/
|   |– _variables.scss   # Sass Variables
|   |– _functions.scss   # Sass Functions
|   |– _mixins.scss      # Sass Mixins
|   |– _helpers.scss     # Class & placeholders helpers
|   ...                  # Etc…
|
|– vendors/
|   |– _bootstrap.scss   # Bootstrap
|   |– _jquery-ui.scss   # jQuery UI
|   ...                  # Etc…
|
|– base/
|   |– _reset.scss       # Reset/normalize
|   |– _typography.scss  # Typography rules
|   ...                  # Etc…
|
|– components/
|   |– _buttons.scss     # Buttons
|   |– _carousel.scss    # Carousel
|   |– _cover.scss       # Cover
|   |– _dropdown.scss    # Dropdown
|   |– _navigation.scss  # Navigation
|   ...                  # Etc…
|
|– layout/
|   |– _grid.scss        # Grid system
|   |– _header.scss      # Header
|   |– _footer.scss      # Footer
|   |– _sidebar.scss     # Sidebar
|   |– _forms.scss       # Forms
|   ...                  # Etc…
|
|– pages/
|   |– _home.scss        # Home specific styles
|   |– _contact.scss     # Contact specific styles
|   ...                  # Etc…
|
|– themes/
|   |– _theme.scss       # Default theme
|   |– _admin.scss       # Admin theme
|   ...                  # Etc…
|
|– main.scss             # primary Sass file
```

in `main.scss` file:

1. `@charset 'utf-8';`
2. import `abstracts`
3. import `vendors`
4. import `base`
5. import `layout`
6. import `components`
7. import `themes` (or `pages` when it's not `partial` directory)

When working on a very large project with a lot of abstract utilities,
it might be interesting to group them by topic rather than type,
for instance typography (`_typography.scss`), theming (`_theming.scss`), etc.
Each file contains all the related helpers: variables, functions, mixins and placeholders.

## Best Practices [#best-practices]

### Performance [#performance]

Mixin better than extend.

### Children Selector [#children-selector]

```scss
// Good
%button {
  display: inline-block;
  // … button styles

  // Relationship: a %button that is a child of a %modal
  %modal > & {
    display: block;
  }
}

.button {
  @extend %button;
}

// Bad Style
.modal {
  @extend %modal;

  > .button {
    @extend %button;
  }
}
```

## Library [#library]

### Frameworks [#frameworks]

- [Compass](http://compass-style.org)
- [Bourbon](https://www.bourbon.io)

### Sprite Builder [#sprite-builder]

- [GruntIcon](https://github.com/filamentgroup/grunticon)
- [GrumpIcon](http://grumpicon.com)

### Grid System [#grid-system]

- [Susy](http://susy.oddbird.net)
- [Singularity](https://github.com/at-import/Singularity)
- [CSSWizardry Grids](https://github.com/csswizardry/csswizardry-grids)

### Media Query [#media-query]

- [Sass MQ](https://github.com/sass-mq/sass-mq)
- [Breakpoint Sass](http://breakpoint-sass.com)
- [Include Media](https://github.com/eduardoboucas/include-media)

## References [#references]

- Official documentation for [built-in functions](https://sass-lang.com/documentation/Sass/Script/Functions.html).