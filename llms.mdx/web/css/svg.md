# SVG (/web/css/svg)

## Size [#size]

Shape will zoom to fill size of SVG `width` and `height`:

```html
<!-- viewBox = <min-x> <min-y> <width> <height> -->
<svg width="198px" height="188px" viewBox="0 0 99 94"></svg>
```

## Fill [#fill]

```html
<svg width="100px" height="100px" viewBox="0 0 100 100" version="1.1" xmlns="...">
  <title>My Awesome SVG</title>
  <circle class="circle" cx="50" cy="50" r="50" fill="#FFFF00" />
</svg>

<style>
  .circle {
    fill: currentcolor;
    fill-rule: nonzero;
    fill-opacity: 0.5;
  }
</style>
```

## Stroke [#stroke]

```css
circle {
  stroke: blue;
  stroke-opacity: 0.5;
  stroke-width: 2px;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 14px 4px 4px 4px; /* 实色长度 透明长度 实色长度 透明长度 ... */
  stroke-dashoffset: 0;
  vector-effect: non-scaling-stroke;
  paint-order: stroke;
}
```

[![Stroke Linecap](<data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACMCAMAAADMf1JSAAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAAK4UExURQAAANbW1tra2ujo6PDw8NTU1PHx8dPT0////+Li4vb29uTk5P7+/tXV1ePj4/Ly8tnZ2fX19efn54hmbHdaX/j4+Pz8/Pv7+/39/fr6+vf39/Pz8+Hh4dvb2/T09NfX1+Dg4Nzc3N7e3t/f3+3t7ezs7O/v7+7u7uvr6+rq6uXl5djY2Lu7u62trfn5+ebm5t3d3enp6TYAYZvZ2de5eTEAV+XFgJrY2Ni5evPRiTEAVvTSiefGgaPl5TQAXLm5ua709Lq6ure3t6+vrzMAXKTm5vbSitm6eq7z84nS9LKysubmpOakXIHG54DF5ujIgleb2tiaV6ysrNjYmjgAYmKv9nq62VwAM7W1tTEAADMAAK/29vSuYr6+vvT0rrOzs6urq7GxsQAxejYAAHm52MHBwampqQAAXKXo6Fyk5oEzAAA2ib29vWGu9DYANlyj5TMAMzEAMVaa2KGhoQAAM6amplYAMcXm5gAAVwICAg8PDysrK1wAALnY2Ik2AJycnAA0gQAAN/T00sDAwGEANjOBxQAAMTaJ0noxAMWAM1yl5+bmxeilXAAAYpeXl4rS9cLCwvawYp+fn5pWANKJNm5ubmtrayAgIE9PTx8fH01NTTF6udmbVwBXmmIAAFYAAMfoxwAAVrvau7l5MVcAANL09Io4AI2NjYqKNwAzgKRcAJza2mEAAMPDwzIyWbl6MXp6MdHz8wAAYdjYuQBirq5hAABcpeXlo6zy8vLPiDQAXcaBNIGBMwA0gl2m6HsxAKVcNDRcpZtXMdqcVzFXm9P205KSkpCQkDJ+oK9iONL10jhirzFWVtfXuVcxAFYAVjF5uTF6ulw0ADSFhV4AXrp6MdKKOIE0NJ9+MmI4AABcgTF5eQBcXDg4YgBcpIrSr6/1r5qaV6SkXNnZm66uYq6JNjaJrgBir7LnpF8AAAe4SURBVHja7ZmJXxVVFMdvtGEr0B7CE2x9D3uFbAqIK4iigYYKoiZQCIgmSwqYTy1WFYtdFHMr1MotadP2UitLW1zabK9/o3PuvfOYefOYmY9v5n0GP/P7zLw799xzfuc7c3nK45HA4SdcKVGmVIrrxLBAYu+LCDStAvrsxDU80MQa4SKtgaZWK0kxN+BEEmVuwDcsQN8BbzK1XhwCgHdrE9FZGttagDoA3qlNegNqbPuUBegz4IS7tElvQI1tLUAdAO/Rptt1lsa2z2sGvE1n6Q6o9xZrBkx5RJv0BtTYdigA3qFNegNqbLvAAvQZcOK92qQ3oMa2FqAOgDeYWlcUYOoT8+UReVBJL5V+/mq29xK65BUweFCBk8LUa0RFeaVfUkAPDzzpkrzCz4CpXwV/sdk7IF3SDHge3mbZC7eTdZtTf/1x0/zUAriiNudJdjCbcXN67CWkIViIwwBJwXlg8V8wXcumE0LDtIrGGNnv0OS37YKhV8BwuRKjx4fnbRqPQ2JBWfjC7WV8Cq/hC19IxxnPw6OgAQM8jskQpDXr0hMLjoYnLkuXukNMcI8WhvBBtNQ7ILOktXCJI7RPjP4bufJKXwlfv6ZMBMhSeBwHLqxBp/4GmTsk+gIINwmbFi7U8taJBaX/QCu2XWXthBzlgCxNiHNAtIAniK37G/gWl7n3Z/2aBq2A80K9a8yy9DHRU0OFE54GDPAamld62J0TPZUdeMXjfIByWgNDaH+Dp3Mo3C8vExoMIu+AQi04UbjXy0LzjlCr9tLDCImnJyCPYzIUQn5o/7r0MQVHKZDEvaAB7TCx/Qhr4pGhChjajvsBt0nofYIl7BZnbcAZLMoAhTgboJb8i49pr5Asuv29aIdNvv9hKjbBc3DAW43Uu9Hv+GYQNQQArzNSAOibgdGAPmsoAF5jalmAvgMuekBJxA9SBLAAdQB8UEn+AFQEmGAB+g54n5L8AagIkGIB+g54v5IGbPT+nmTAWRFAO6De35PoDmic1AAfUpI/ABUBJlqAPgNOe1hJ/gBUBLAAdQB8TEn+AFQEGAKAi682ta4EwMffWyKPyINK2vj+jpIPLi8XAEM8lTRuicLUa0RFG9fuKGm+vNx5fgFM+jjkoxmXlysFPAbvqebpq0nljKQD3xUtScqFK4pzjDSHsBkHpMdxQupChDgMkBSyESzeCqFrzXRCaNjtThN/ujADXfHk+QPtPDSPTHK6FTduijOjaAoOcbnFzumri/kUXp3T587EGc/DI7cOAzyOyRCkNZUz43IvOeOemekUi7tjxjHIwCai/GJxA5GkgMyS1sIljlAVN+5PLMtYu9K5oaRYBMhSeBwHLqxBp/11UkDmzm+WA4ryRQ0GA4TnBpvmFGp5RVzu2ovQKoPuVjHs0yUOyNKEOAdEC/Z8AJCtkWKxO3W94AYcyM8Q54oB7RLBvcRNTrYL59tzcQqv9ox9K905k5PZgVc8zgcopzUw2PfX2T3F3Zkr9eH5MBM1EEkCKCqiNquX2zOKKEjTvpUIiacnII9jMhRCvn0//RmkrBI4lr+hpM7eVEnzm4qShXxGLTQYDNDeBM94uX1DCVmOFXZ4/JUCax3OYFEGKMTZALXkVAmUHxeSPd3Bi/wCHE34LUmyOz/ZLmogBbzRAEFDpWV4UFqdLEAdAG8xtRaZH3DUMFPLAtQBcLiqRlZ019bo/VGppra7YqR6by2AFV1GfZ7rqtABMLKj2rhPnNUdkeqAI5TVYeyH4g6V9qqAFdXGAlZX+AYY2WX03xW6ItUARyqp1fi/fLQqAkxTAew2HrDbJ8Ba4wFrVQBnRSqpxvjvSWoUAbQDGvY9iW+A/thiNcBHldRjPGCPIsBiFUB//DOjBhihpIAtRvNtCVAEmKQCGNFq9H91rRG+AUZ0GgvYGaEG+GSYshydRv661elQaa8OGBbmMuzncItLtbkWwLAgV48Rv/L3uILCtAAGmFpXCmBa7GvyiDyopE/zd32YqdZEnjSJPB3kTWmxoxWmXiMq2pa/qzFTMQMs5Un+A0z7LOiTOWqA8iQ54Dl4h2X+tYfUz0k78M2q0Wk5cEVxzpHMIDYT3PA4RMi3QUIcBkgK2gYWvUF0LZNOCA1jldRS5ABpp73dMwA6JEqIjXdkrYrHISGn3DF7Tzmfwqtj9rOFOON5eORsxQCPYzIEaU19YUJOryNhRaHUXWLpGHDAxDbmLNUoGSCzpOVwiSO0T4j9A6uz8p9zvNlYLgJkKTyOAxfWoFPbVpm725IBssjBXtZTHRBukpCtDl4uICXk5F+EVll0t8oPwg5yQJYmxDkgWtRTAgBka6R8YH+4JQdkAwLOPuMd0CZTzIrCmLHxNuGE24UBXm3g7c4ZG88OvOJxPkA5rYHB1nZW6iyxtA047IZSvJRJBijUgTt1ernclrWT2oAHQuLpCcjjmAyFkG9rqy+MyemlrJ7u3BKH3TsFh5icclvbTi2Att24H7avG0k5vaMYeMsJrGdxBosyQCHOBqglpxqh/JCQLAHkltjo5zNuB/hJOD3IE7zKIEFbHVwsQB0Abza1hgLgtabWLAvQZ8Cq600tC9ACtABVVEVazA3YQloWmJlvaQux90WZly+lz0kCh51sqRplSlW1nLwl8H8aRFQzRD7VrAAAAABJRU5ErkJggg==>)](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linecap)

[![Stroke Linejoin](<data:image/png;base64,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>)](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linejoin)

[![Stroke Dasharray](</notes/assets/stroke-dasharray-BRUQzGB8.png>)](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-dasharray)

利用 `stroke-dasharray` 与 `stroke-dashoffset` 实现[动画线条](https://codepen.io/Chokcoco/pen/gOOKYmV):

```html
<a class="container">
  <svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
    <rect class="outline" height="100%" width="100%" />
    <div class="text">SVG Animations</div>
  </svg>
</a>

<style>
  .container .outline {
    stroke-dasharray: 25 25;
    stroke-dashoffset: -588;
  }

  .container:hover .outline {
    stroke-dasharray: 50 50;
    stroke-dashoffset: -275;
  }
</style>
```

## Marker [#marker]

[`<marker>`](https://developer.mozilla.org/docs/Web/SVG/Element/marker):

```css
polyline {
  marker-start: url('#marker-circle');
  marker-mid: url('#marker-circle');
  marker-end: url('#marker-arrow');
}
```

## Shape [#shape]

- Rectangles and squares: `<rect>`.
- Circles: `<circle>`.
- Ellipse: `<ellipse>`.
- Line: `<line>`.
- Polyline: `<polyline>`.
- Polygon: `<polygon>`.
- Path: `<path>`.

## Text [#text]

The text tag `<text>` is used to create **selectable** and **accessible** text:

```css
text {
  /* SVG text vertical alignment */
  dominant-baseline: auto;
  dominant-baseline: middle;
  dominant-baseline: central;
  dominant-baseline: alphabetic;
  dominant-baseline: hanging;
  dominant-baseline: ideographic;
  dominant-baseline: mathematical;

  /* SVG text horizontal alignment */
  text-anchor: start;
  text-anchor: middle;
  text-anchor: end;
}
```

## Title [#title]

The title `<title>` and description `<desc>` tags
are specifically for providing accessibility content.

## Group [#group]

The group tag `<g>` is used to group elements together
to add class names and apply animations, filters, patterns and effects
to a group of elements.

## Defs [#defs]

The defs tag `<defs>` is used to define elements for later reuse.
This is where you create
**marker**, **patterns**, **filters**, **masks**
to be reused later.
This is also used to create **icon systems**.

```html
<svg width="0" height="0" style="position: absolute">
  <defs>
    <marker id="marker-circle" markerWidth="8" markerHeight="8" refX="4" refY="4">
      <circle cx="4" cy="4" r="2.5" />
    </marker>
    <marker id="marker-arrow" markerWidth="12" markerHeight="12" refX="2" refY="6" orient="auto">
      <path d="M2,3 L2,10 L8,6 L2,3" />
    </marker>
  </defs>
  <defs>
    <filter id="blur">
      <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
    </filter>
  </defs>
</svg>
```

## Path [#path]

[SVG path text](https://codepen.io/Chokcoco/pen/NEpqMK):

```html
<div class="circle-word">
  <svg width="400px" height="300px" viewBox="0 0 400 200" version="1.1" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <path id="textCircle" d="M 20 100 A 80 80 0 0 0 180 100 A 80 80 0 0 0 20 100" fill="none" stroke="#333"></path>
    </defs>
    <text class="textCircle" fill="yellowgreen">
      <textPath xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#textCircle">
        这是一段随着 path 路径绘制的文字
      </textPath>
    </text>
  </svg>
</div>
```

## Clip Path [#clip-path]

```html
<svg class="svg">
  <clipPath id="circle" clipPathUnits="objectBoundingBox">
    <path
      d="M0.5,0 C0.776,0,1,0.224,1,0.5 C1,0.603,0.969,0.7,0.915,0.779 C0.897,0.767,0.876,0.76,0.853,0.76 C0.794,0.76,0.747,0.808,0.747,0.867 C0.747,0.888,0.753,0.908,0.764,0.925 C0.687,0.972,0.597,1,0.5,1 C0.224,1,0,0.776,0,0.5 C0,0.224,0.224,0,0.5,0"
    />
  </clipPath>
</svg>
```

```css
.item {
  clip-path: url('#circle');
}
```

## Mask [#mask]

Avatar with circle status indicator:

```html
<svg role="none">
  <mask id="circle">
    <circle fill="white" cx="100" cy="100" r="100"></circle>
    <circle fill="black" cx="86%" cy="86%" r="18"></circle>
  </mask>
  <g mask="url(#circle)">
    <image x="0" y="0" width="100%" height="100%" xlink:href="avatar.jpg"></image>
    <circle fill="none" cx="100" cy="100" r="100" stroke="rgb(0 0 0 / 10%)" stroke-width="2"></circle>
  </g>
</svg>
```

## Filter [#filter]

内投影滤镜:

```html
<svg width="300" height="300" viewBox="0 0 20 20" style="position: absolute; left: -999px">
  <filter id="inset-shadow">
    <!-- 投影偏移 -->
    <feOffset dx="0" dy="0" />
    <!-- 投影模糊 -->
    <feGaussianBlur stdDeviation="6" result="offset-blur" />
    <!-- 反转投影使其变成内投影 -->
    <feComposite operator="out" in="SourceGraphic" in2="offset-blur" result="inverse" />
    <!-- 内投影附加黑色 -->
    <feFlood flood-color="black" flood-opacity=".95" result="color" />
    <feComposite operator="in" in="color" in2="inverse" result="shadow" />
    <!-- 把内投影显示在图像上 -->
    <feComposite operator="over" in="shadow" in2="SourceGraphic" />
  </filter>
</svg>
```

毛玻璃滤镜:

```html
<svg width="0" height="0" style="position: absolute">
  <filter id="blur" color-interpolation-filters="sRGB">
    <feGaussianBlur stdDeviation="6" edgeMode="duplicate" />
    <feComponentTransfer>
      <feFuncA type="discrete" tableValues="0 1" />
    </feComponentTransfer>
  </filter>
</svg>
```

SVG
[glitch](https://github.com/chokcoco/iCSS/issues/78)
[filter](https://github.com/chokcoco/cnblogsArticle/issues/27):

```html
<svg>
  <defs>
    <filter id="fe1">
      <feTurbulence id="animation" type="fractalNoise" baseFrequency="0.00001 9.9999999" numOctaves="1" result="warp">
        <animate
          attributeName="baseFrequency"
          from="0.00001 9.9999"
          to="0.00001 0.001"
          dur="2s"
          repeatCount="indefinite"
        />
      </feTurbulence>
      <feOffset dx="-90" dy="-90" result="warpOffset"></feOffset>
      <feDisplacementMap
        xChannelSelector="R"
        yChannelSelector="G"
        scale="30"
        in="SourceGraphic"
        in2="warpOffset"
      ></feDisplacementMap>
    </filter>
    <filter id="fe2">
      <feTurbulence id="animation" type="fractalNoise" baseFrequency="9.9999999 0.00001" numOctaves="1" result="warp">
        <animate
          attributeName="baseFrequency"
          from="9.9999999 0.00001"
          to="0.009 0.00001"
          dur="2s"
          repeatCount="indefinite"
        />
      </feTurbulence>
      <feOffset dx="-90" dy="-90" result="warpOffset"></feOffset>
      <feDisplacementMap
        xChannelSelector="R"
        yChannelSelector="G"
        scale="30"
        in="SourceGraphic"
        in2="warpOffset"
      ></feDisplacementMap>
    </filter>
  </defs>
</svg>
```

## Animation [#animation]

### CSS [#css]

CSS animation on SVG properties:

```css
circle {
  animation: zoom-in-out 1s infinite alternate;
}

@keyframes zoom-in-out {
  from {
    r: 60px;
  }

  to {
    r: 75px;
  }
}
```

### SMIL [#smil]

[SMIL animation](https://css-tricks.com/guide-svg-animations-smil):

```html
<svg width="360" height="200" xmlns="http://www.w3.org/2000/svg">
  <text font-family="microsoft yahei" font-size="40" x="0" y="0" fill="#cd0000">
    马
    <animateMotion
      path="M10,80 q100,120 120,20 q140,-50 160,0"
      begin="0s"
      dur="3s"
      rotate="auto"
      repeatCount="indefinite"
    />
  </text>
  <path d="M10,80 q100,120 120,20 q140,-50 160,0" stroke="#cd0000" stroke-width="2" fill="none" />
</svg>
```

## APIs [#apis]

```ts
const svgElement = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
const svgRectElement = document.createElementNS(
  'http://www.w3.org/2000/svg',
  'rect'
)
```

## References [#references]

- SVG filter complete [guide](https://blog.logrocket.com/complete-guide-using-css-filters-svgs).