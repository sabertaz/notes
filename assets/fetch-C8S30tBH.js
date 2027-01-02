import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Fetch`,tags:[`Web`,`JavaScript`,`ECMAScript`,`Network`,`Fetch`]};function i(e){return t()?`- GET: read resources.
- POST: create resources.
- PUT: fully update resources.
- PATCH: partially update resources.
- DELETE: delete resources.

\`\`\`ts
const response = await fetch('/api/names', {
  headers: {
    Accept: 'application/json',
  },
})

const response = await fetch('/api/names', {
  method: 'POST',
  body: JSON.stringify(object),
  headers: {
    'Content-Type': 'application/json',
  },
})
\`\`\`

## JSON [#json]

JSON (JavaScript Object Notation) methods:

\`\`\`ts
const obj = JSON.parse(json)
const json = JSON.stringify(obj)
\`\`\`

[\`JSON.stringify(value, filter, space)\`](https://exploringjs.com/impatient-js/ch_json.html#json-replacers-revivers):

- \`Symbol\`/\`function\`/\`NaN\`/\`Infinity\`/\`undefined\`: \`null\`/ignored.
- \`BitInt\`: throw \`TypeError\`.
- Circular reference object: throw \`TypeError\`.
- \`toJSON\` method:

\`\`\`ts
const obj = {
  name: 'zc',
  toJSON() {
    return 'return toJSON'
  },
}

// return toJSON
console.log(JSON.stringify(obj))

// "2022-03-06T08:24:56.138Z"
JSON.stringify(new Date())
\`\`\`

## Form Data [#form-data]

\`\`\`ts
const imageFormData = new FormData()
const imageInput = document.querySelector('input[type="file"][multiple]')
const imageFiles = imageInput.files

for (const file of imageFiles)
  imageFormData.append('image', file)

fetch('/img-upload', {
  method: 'POST',
  body: imageFormData,
})
\`\`\`

## Abort Controller [#abort-controller]

\`\`\`ts
const abortController = new AbortController()

fetch('wikipedia.zip', { signal: abortController.signal }).catch(() =>
  console.log('Aborted!')
)

// 10 毫秒后中断请求
setTimeout(() => abortController.abort(), 10)
\`\`\`

## APIs [#apis]

[\`Headers\` object](https://developer.mozilla.org/docs/Web/API/Headers):

\`\`\`ts
const myHeaders = new Headers()
myHeaders.append('Content-Type', 'text/xml')
myHeaders.get('Content-Type') // should return 'text/xml'
\`\`\`

[\`Request\` object](https://developer.mozilla.org/docs/Web/API/Request):

\`\`\`ts
const request = new Request('/api/names', {
  method: 'POST',
  body: JSON.stringify(object),
  headers: {
    'Content-Type': 'application/json',
  },
})

const response = await fetch(request)
\`\`\`

[\`Response\` object](https://developer.mozilla.org/docs/Web/API/Response):

\`\`\`ts
fetch('//foo.com').then(console.log)
// Response {
//   body: (...)
//   bodyUsed: false
//   headers: Headers {}
//   ok: true
//   redirected: false
//   status: 200
//   statusText: "OK"
//   type: "basic"
//   url: "https://foo.com/"
// }

fetch('//foo.com/redirect-me').then(console.log)
// Response {
//   body: (...)
//   bodyUsed: false
//   headers: Headers {}
//   ok: true
//   redirected: true
//   status: 200
//   statusText: "OK"
//   type: "basic"
//   url: "https://foo.com/redirected-url/"
// }

fetch('//foo.com/does-not-exist').then(console.log)
// Response {
//   body: (...)
//   bodyUsed: false
//   headers: Headers {}
//   ok: false
//   redirected: true
//   status: 404
//   statusText: "Not Found"
//   type: "basic"
//   url: "https://foo.com/does-not-exist/"
// }

fetch('//foo.com/throws-error').then(console.log)
// Response {
//   body: (...)
//   bodyUsed: false
//   headers: Headers {}
//   ok: false
//   redirected: true
//   status: 500
//   statusText: "Internal Server Error"
//   type: "basic"
//   url: "https://foo.com/throws-error/"
// }
\`\`\`

## Streaming [#streaming]

\`Request\`/\`Response\` \`body\` (\`ReadableStream\`) methods:

- \`text()\`.
- \`json()\`.
- \`formData()\`.
- \`arrayBuffer()\`.
- \`blob()\`.
- \`bodyUsed\`: 布尔值, 表示 \`ReadableStream\` 是否已摄受 (\`disturbed\`).

\`\`\`ts
fetch('https://fetch.spec.whatwg.org/')
  .then(response => response.body)
  .then((body) => {
    const reader = body.getReader()

    function processNextChunk({ value, done }) {
      if (done)
        return

      console.log(value)
      return reader.read().then(processNextChunk)
    }

    return reader.read().then(processNextChunk)
  })
// { value: Uint8Array{}, done: false }
// { value: Uint8Array{}, done: false }
// { value: Uint8Array{}, done: false }
// ...

fetch('https://fetch.spec.whatwg.org/')
  .then(response => response.body)
  .then(async (body) => {
    const reader = body.getReader()

    while (true) {
      const { value, done } = await reader.read()

      if (done)
        break

      console.log(value)
    }
  })
// { value: Uint8Array{}, done: false }
// { value: Uint8Array{}, done: false }
// { value: Uint8Array{}, done: false }
// ...
\`\`\`

\`\`\`ts
fetch('https://fetch.spec.whatwg.org/')
  .then(response => response.body)
  .then(async (body) => {
    const reader = body.getReader()
    const asyncIterable = {
      [Symbol.asyncIterator]() {
        return {
          next() {
            return reader.read()
          },
        }
      },
    }

    for await (const chunk of asyncIterable)
      console.log(chunk)
  })
// { value: Uint8Array{}, done: false }
// { value: Uint8Array{}, done: false }
// { value: Uint8Array{}, done: false }
// ...
\`\`\`

\`\`\`ts
async function* streamGenerator(stream) {
  const reader = stream.getReader()

  try {
    while (true) {
      const { value, done } = await reader.read()

      if (done)
        break

      yield value
    }
  } finally {
    reader.releaseLock()
  }
}

const decoder = new TextDecoder()

fetch('https://fetch.spec.whatwg.org/')
  .then(response => response.body)
  .then(async (body) => {
    for await (const chunk of streamGenerator(body))
      console.log(decoder.decode(chunk, { stream: true }))
  })
// <!doctype html><html lang="en"> ...
// whether a <a data-link-type="dfn" href="#concept-header" ...
// result to <var>rangeValue</var>. ...
// ...
\`\`\`

\`\`\`ts
fetch('https://fetch.spec.whatwg.org/')
  .then(response => response.body)
  .then((body) => {
    const reader = body.getReader()
    // 创建第二个流
    return new ReadableStream({
      async start(controller) {
        try {
          while (true) {
            const { value, done } = await reader.read()

            if (done)
              break

            // 将主体流的块推到第二个流
            controller.enqueue(value)
          }
        } finally {
          controller.close()
          reader.releaseLock()
        }
      },
    })
  })
  .then(secondaryStream => new Response(secondaryStream))
  .then(response => response.text())
  .then(console.log)
// <!doctype html><html lang="en"><head><meta charset="utf-8"> ...
\`\`\`

## Axios [#axios]

- \`client.request(config)\`.
- \`client.get(url[, config])\`.
- \`client.delete(url[, config])\`.
- \`client.head(url[, config])\`.
- \`client.options(url[, config])\`.
- \`client.post(url[, data[, config]])\`.
- \`client.put(url[, data[, config]])\`.
- \`client.patch(url[, data[, config]])\`.
- \`client.getUri([config])\`.

\`\`\`ts
const client = axios.create({
  baseURL: 'https://some-domain.com/api/',
  timeout: 1000,
  headers: { 'X-Custom-Header': 'foobar' },
})

// Add a request interceptor
client.interceptors.request.use(
  (config) => {
    // Do something before request is sent.
    return config
  },
  (error) => {
    // Do something with request error.
    return Promise.reject(error)
  }
)

client.interceptors.response.use(
  (response) => {
    // Any status code that lie within the range of 2xx trigger this function.
    // Do something with response data.
    return response
  },
  (error) => {
    // Any status codes that falls outside the range of 2xx trigger this function.
    // Do something with response error.
    return Promise.reject(error)
  }
)
\`\`\`

## AJAX [#ajax]

\`\`\`ts
const XHR = (function () {
  const standard = {
    createXHR() {
      return new XMLHttpRequest()
    },
  }
  const newActionXObject = {
    createXHR() {
      return new ActionXObject('Msxml12.XMLHTTP')
    },
  }
  const oldActionXObject = {
    createXHR() {
      return new ActionXObject('Microsoft.XMLHTTP')
    },
  }

  // 根据兼容性返回对应的工厂对象
  // 此立即函数运行一次即可完成兼容性检查, 防止重复检查
  if (standard.createXHR()) {
    return standard
  } else {
    try {
      newActionXObject.createXHR()
      return newActionXObject
    } catch (o) {
      oldActionXObject.createXHR()
      return oldActionXObject
    }
  }
})()

const request = XHR.createXHR()

// 3rd argument : async mode
request.open('GET', 'example.txt', true)

request.onreadystatechange = function () {
  // do something
  /*
  switch(request.readyState) {
    case 0: initialize
    case 1: loading
    case 2: loaded
    case 3: transaction
    case 4: complete
  }
  */
  if (request.readyState === 4) {
    const para = document.createElement('p')
    const txt = document.createTextNode(request.responseText)
    para.appendChild(txt)
    document.getElementById('new').appendChild(para)
  }
}

request.send(null)
\`\`\`

\`\`\`ts
ajax({
  url: './TestXHR.aspx', // 请求地址
  type: 'POST', // 请求方式
  data: { name: 'super', age: 20 }, // 请求参数
  dataType: 'json',
  success(response, xml) {
    // 此处放成功后执行的代码
  },
  fail(status) {
    // 此处放失败后执行的代码
  },
})

function ajax(options) {
  options = options || {}
  options.type = (options.type || 'GET').toUpperCase()
  options.dataType = options.dataType || 'json'
  const params = formatParams(options.data)
  let xhr

  // 创建 - 非IE6 - 第一步
  if (window.XMLHttpRequest) {
    xhr = new XMLHttpRequest()
  } else {
    // IE6及其以下版本浏览器
    xhr = new ActiveXObject('Microsoft.XMLHTTP')
  }

  // 接收 - 第三步
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) {
      const status = xhr.status
      if (status >= 200 && status < 300)
        options.success && options.success(xhr.responseText, xhr.responseXML)
      else
        options.fail && options.fail(status)
    }
  }

  // 连接 和 发送 - 第二步
  if (options.type === 'GET') {
    xhr.open('GET', \`\${options.url}?\${params}\`, true)
    xhr.send(null)
  } else if (options.type === 'POST') {
    xhr.open('POST', options.url, true)
    // 设置表单提交时的内容类型
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded')
    xhr.send(params)
  }
}

// 格式化参数
function formatParams(data) {
  const arr = []

  for (const name in data)
    arr.push(\`\${encodeURIComponent(name)}=\${encodeURIComponent(data[name])}\`)

  arr.push(\`v=\${Math.random()}\`.replace('.', ''))
  return arr.join('&')
}
\`\`\`

\`\`\`ts
function getJSON(url) {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest()

    request.open('GET', url)

    request.onload = function () {
      try {
        if (this.status === 200)
          resolve(JSON.parse(this.response))
        else
          reject(new Error(\`\${this.status} \${this.statusText}\`))
      } catch (e) {
        reject(e.message)
      }
    }

    request.onerror = function () {
      reject(new Error(\`\${this.status} \${this.statusText}\`))
    }

    request.send()
  })
}

getJSON('data/sample.json')
  .then((ninjas) => {
    assert(ninjas !== null, 'Get data')
  })
  .catch(e => handleError(\`Error: \${e}\`))
\`\`\`

### Data Format [#data-format]

| Format                           | Size (bytes) | Download (ms) | Parse (ms) |
| :------------------------------- | -----------: | ------------: | ---------: |
| Verbose XML                      |      582,960 |         999.4 |      343.1 |
| Verbose JSON-P                   |      487,913 |         598.2 |        0.0 |
| Simple XML                       |      437,960 |         475.1 |       83.1 |
| Verbose JSON                     |      487,895 |         527.7 |       26.7 |
| Simple JSON                      |      392,895 |         498.7 |       29.0 |
| Simple JSON-P                    |      392,913 |         454.0 |        3.1 |
| Array JSON                       |      292,895 |         305.4 |       18.6 |
| Array JSON-P                     |      292,912 |         316.0 |        3.4 |
| Custom Format (script insertion) |      222,912 |          66.3 |       11.7 |
| Custom Format (XHR)              |      222,892 |          63.1 |       14.5 |

### Cross Origin Request [#cross-origin-request]

\`\`\`html
<!-- HTML -->
<meta http-equiv="Access-Control-Allow-Origin" content="*" />
\`\`\`

\`\`\`ts
Response.Headers.Add('Access-Control-Allow-Origin', '*')
\`\`\`

\`\`\`ts
$.ajax({
  url: 'http://map.oicqzone.com/gpsApi.php?lat=22.502412986242&lng=113.93832783228',
  type: 'GET',
  dataType: 'JSONP', // 处理 AJAX 跨域问题.
  success(data) {
    $('body').append(\`Name: \${data}\`)
  },
})
\`\`\`

## RESTful [#restful]

- Client/Server architecture.
- Stateless.
- Cacheable.
- Layer system.
- Code via need.
- Isomorphic interface.
- Design [reference](https://github.com/aisuhua/restful-api-design-references).

## Server-Sent Events [#server-sent-events]

- Event source [API](https://developer.mozilla.org/docs/Web/API/EventSource).
- Server-sent events [API](https://developer.mozilla.org/docs/Web/API/Server-sent_events/Using_server-sent_events).

\`\`\`ts
const source = new EventSource('/path/to/stream-url')

source.onopen = function () {}

source.onerror = function () {}

source.addEventListener('foo', (event) => {
  processFoo(event.data)
})

source.addEventListener('ping', (event) => {
  processPing(JSON.parse(event.data).time)
})

source.onmessage = function (event) {
  log(event.id, event.data)
  if (event.id === 'CLOSE')
    source.close()
}
\`\`\`
`:null}var a=e=>[{content:`GET: read resources.`},{content:`POST: create resources.`},{content:`PUT: fully update resources.`},{content:`PATCH: partially update resources.`},{content:`DELETE: delete resources.`},{content:`JSON`,id:`json`},{content:`JSON (JavaScript Object Notation) methods:`},{content:"`JSON.stringify(value, filter, space)`:"},{content:"`Symbol`/`function`/`NaN`/`Infinity`/`undefined`: `null`/ignored."},{content:"`BitInt`: throw `TypeError`."},{content:"Circular reference object: throw `TypeError`."},{content:"`toJSON` method:"},{content:`Form Data`,id:`form-data`},{content:`Abort Controller`,id:`abort-controller`},{content:`APIs`,id:`apis`},{content:"`Headers` object:"},{content:"`Request` object:"},{content:"`Response` object:"},{content:`Streaming`,id:`streaming`},{content:"`Request`/`Response` `body` (`ReadableStream`) methods:"},{content:"`text()`."},{content:"`json()`."},{content:"`formData()`."},{content:"`arrayBuffer()`."},{content:"`blob()`."},{content:"`bodyUsed`: 布尔值, 表示 `ReadableStream` 是否已摄受 (`disturbed`)."},{content:`Axios`,id:`axios`},{content:"`client.request(config)`."},{content:"`client.get(url[, config])`."},{content:"`client.delete(url[, config])`."},{content:"`client.head(url[, config])`."},{content:"`client.options(url[, config])`."},{content:"`client.post(url[, data[, config]])`."},{content:"`client.put(url[, data[, config]])`."},{content:"`client.patch(url[, data[, config]])`."},{content:"`client.getUri([config])`."},{content:`AJAX`,id:`ajax`},{content:`Data Format`,id:`data-format`},{content:`| Format      | Size (bytes) | Download (ms) | Parse (ms) |
| ----------- | ------------ | ------------- | ---------- |
| Verbose XML | 582,960      | 999.4         | 343.1      |`,table:`table-0`},{content:`| Format         | Size (bytes) | Download (ms) | Parse (ms) |
| -------------- | ------------ | ------------- | ---------- |
| Verbose JSON-P | 487,913      | 598.2         | 0.0        |`,table:`table-0`},{content:`| Format     | Size (bytes) | Download (ms) | Parse (ms) |
| ---------- | ------------ | ------------- | ---------- |
| Simple XML | 437,960      | 475.1         | 83.1       |`,table:`table-0`},{content:`| Format       | Size (bytes) | Download (ms) | Parse (ms) |
| ------------ | ------------ | ------------- | ---------- |
| Verbose JSON | 487,895      | 527.7         | 26.7       |`,table:`table-0`},{content:`| Format      | Size (bytes) | Download (ms) | Parse (ms) |
| ----------- | ------------ | ------------- | ---------- |
| Simple JSON | 392,895      | 498.7         | 29.0       |`,table:`table-0`},{content:`| Format        | Size (bytes) | Download (ms) | Parse (ms) |
| ------------- | ------------ | ------------- | ---------- |
| Simple JSON-P | 392,913      | 454.0         | 3.1        |`,table:`table-0`},{content:`| Format     | Size (bytes) | Download (ms) | Parse (ms) |
| ---------- | ------------ | ------------- | ---------- |
| Array JSON | 292,895      | 305.4         | 18.6       |`,table:`table-0`},{content:`| Format       | Size (bytes) | Download (ms) | Parse (ms) |
| ------------ | ------------ | ------------- | ---------- |
| Array JSON-P | 292,912      | 316.0         | 3.4        |`,table:`table-0`},{content:`| Format                           | Size (bytes) | Download (ms) | Parse (ms) |
| -------------------------------- | ------------ | ------------- | ---------- |
| Custom Format (script insertion) | 222,912      | 66.3          | 11.7       |`,table:`table-0`},{content:`| Format              | Size (bytes) | Download (ms) | Parse (ms) |
| ------------------- | ------------ | ------------- | ---------- |
| Custom Format (XHR) | 222,892      | 63.1          | 14.5       |`,table:`table-0`},{content:`Cross Origin Request`,id:`cross-origin-request`},{content:`RESTful`,id:`restful`},{content:`Client/Server architecture.`},{content:`Stateless.`},{content:`Cacheable.`},{content:`Layer system.`},{content:`Code via need.`},{content:`Isomorphic interface.`},{content:`Design reference.`},{content:`Server-Sent Events`,id:`server-sent-events`},{content:`Event source API.`},{content:`Server-sent events API.`}],o=e=>[{depth:2,url:`#json`,title:n.jsx(n.Fragment,{children:`JSON`})},{depth:2,url:`#form-data`,title:n.jsx(n.Fragment,{children:`Form Data`})},{depth:2,url:`#abort-controller`,title:n.jsx(n.Fragment,{children:`Abort Controller`})},{depth:2,url:`#apis`,title:n.jsx(n.Fragment,{children:`APIs`})},{depth:2,url:`#streaming`,title:n.jsx(n.Fragment,{children:`Streaming`})},{depth:2,url:`#axios`,title:n.jsx(n.Fragment,{children:`Axios`})},{depth:2,url:`#ajax`,title:n.jsx(n.Fragment,{children:`AJAX`})},{depth:3,url:`#data-format`,title:n.jsx(n.Fragment,{children:`Data Format`})},{depth:3,url:`#cross-origin-request`,title:n.jsx(n.Fragment,{children:`Cross Origin Request`})},{depth:2,url:`#restful`,title:n.jsx(n.Fragment,{children:`RESTful`})},{depth:2,url:`#server-sent-events`,title:n.jsx(n.Fragment,{children:`Server-Sent Events`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`GET: read resources.`}),`
`,n.jsx(t.li,{children:`POST: create resources.`}),`
`,n.jsx(t.li,{children:`PUT: fully update resources.`}),`
`,n.jsx(t.li,{children:`PATCH: partially update resources.`}),`
`,n.jsx(t.li,{children:`DELETE: delete resources.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/api/names&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  headers</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    Accept</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;application/json&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/api/names&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  method</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;POST&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  body</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">JSON</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">stringify</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">object</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  headers</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;Content-Type&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;application/json&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`json`,children:`JSON`}),`
`,n.jsx(t.p,{children:`JSON (JavaScript Object Notation) methods:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">obj </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">JSON</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">parse</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">json</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">json </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">JSON</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">stringify</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">obj</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://exploringjs.com/impatient-js/ch_json.html#json-replacers-revivers`,children:n.jsx(t.code,{children:`JSON.stringify(value, filter, space)`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Symbol`}),`/`,n.jsx(t.code,{children:`function`}),`/`,n.jsx(t.code,{children:`NaN`}),`/`,n.jsx(t.code,{children:`Infinity`}),`/`,n.jsx(t.code,{children:`undefined`}),`: `,n.jsx(t.code,{children:`null`}),`/ignored.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`BitInt`}),`: throw `,n.jsx(t.code,{children:`TypeError`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Circular reference object: throw `,n.jsx(t.code,{children:`TypeError`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`toJSON`}),` method:`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">obj </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;zc&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  toJSON</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;return toJSON&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// return toJSON</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">JSON</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">stringify</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">obj</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// &quot;2022-03-06T08:24:56.138Z&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">JSON</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">stringify</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Date</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">())</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`form-data`,children:`Form Data`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">imageFormData </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">FormData</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">imageInput </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">querySelector</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;input[type=&quot;file&quot;][multiple]&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">imageFiles </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">imageInput</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">files</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">file </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">of </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">imageFiles</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  imageFormData</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">append</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;image&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">file</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/img-upload&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  method</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;POST&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  body</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">imageFormData</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`abort-controller`,children:`Abort Controller`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">abortController </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">AbortController</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;wikipedia.zip&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">signal</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">abortController</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">signal </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">catch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Aborted!&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 10 毫秒后中断请求</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setTimeout</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">abortController</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">abort</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`apis`,children:`APIs`}),`
`,n.jsxs(t.p,{children:[n.jsxs(t.a,{href:`https://developer.mozilla.org/docs/Web/API/Headers`,children:[n.jsx(t.code,{children:`Headers`}),` object`]}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">myHeaders </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Headers</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">myHeaders</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">append</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Content-Type&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;text/xml&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">myHeaders</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">get</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Content-Type&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// should return &#x27;text/xml&#x27;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsxs(t.a,{href:`https://developer.mozilla.org/docs/Web/API/Request`,children:[n.jsx(t.code,{children:`Request`}),` object`]}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">request </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Request</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/api/names&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  method</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;POST&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  body</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">JSON</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">stringify</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">object</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  headers</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;Content-Type&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;application/json&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">request</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsxs(t.a,{href:`https://developer.mozilla.org/docs/Web/API/Response`,children:[n.jsx(t.code,{children:`Response`}),` object`]}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;//foo.com&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Response {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   body: (...)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   bodyUsed: false</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   headers: Headers {}</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   ok: true</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   redirected: false</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   status: 200</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   statusText: &quot;OK&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   type: &quot;basic&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   url: &quot;https://foo.com/&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;//foo.com/redirect-me&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Response {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   body: (...)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   bodyUsed: false</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   headers: Headers {}</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   ok: true</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   redirected: true</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   status: 200</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   statusText: &quot;OK&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   type: &quot;basic&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   url: &quot;https://foo.com/redirected-url/&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;//foo.com/does-not-exist&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Response {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   body: (...)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   bodyUsed: false</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   headers: Headers {}</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   ok: false</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   redirected: true</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   status: 404</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   statusText: &quot;Not Found&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   type: &quot;basic&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   url: &quot;https://foo.com/does-not-exist/&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;//foo.com/throws-error&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Response {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   body: (...)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   bodyUsed: false</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   headers: Headers {}</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   ok: false</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   redirected: true</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   status: 500</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   statusText: &quot;Internal Server Error&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   type: &quot;basic&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//   url: &quot;https://foo.com/throws-error/&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// }</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`streaming`,children:`Streaming`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`Request`}),`/`,n.jsx(t.code,{children:`Response`}),` `,n.jsx(t.code,{children:`body`}),` (`,n.jsx(t.code,{children:`ReadableStream`}),`) methods:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`text()`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`json()`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`formData()`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`arrayBuffer()`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`blob()`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`bodyUsed`}),`: 布尔值, 表示 `,n.jsx(t.code,{children:`ReadableStream`}),` 是否已摄受 (`,n.jsx(t.code,{children:`disturbed`}),`).`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;https://fetch.spec.whatwg.org/&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">body</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">body</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reader </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">body</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getReader</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">processNextChunk</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">done </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">done</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        return</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reader</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">processNextChunk</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reader</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">processNextChunk</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// { value: Uint8Array{}, done: false }</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// { value: Uint8Array{}, done: false }</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// { value: Uint8Array{}, done: false }</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// ...</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;https://fetch.spec.whatwg.org/&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">body</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">async </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">body</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reader </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">body</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getReader</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      const </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">done </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reader</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">done</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        break</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// { value: Uint8Array{}, done: false }</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// { value: Uint8Array{}, done: false }</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// { value: Uint8Array{}, done: false }</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// ...</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;https://fetch.spec.whatwg.org/&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">body</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">async </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">body</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reader </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">body</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getReader</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">asyncIterable </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      [</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Symbol</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">asyncIterator</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">          next</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reader</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    for await </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">chunk </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">of </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">asyncIterable</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">chunk</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// { value: Uint8Array{}, done: false }</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// { value: Uint8Array{}, done: false }</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// { value: Uint8Array{}, done: false }</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// ...</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">async </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">streamGenerator</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stream</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reader </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stream</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getReader</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  try </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      const </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">done </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reader</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">done</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        break</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      yield </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">finally </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    reader</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">releaseLock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">decoder </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">TextDecoder</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;https://fetch.spec.whatwg.org/&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">body</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">async </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">body</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    for await </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">chunk </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">of </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">streamGenerator</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">body</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">decoder</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">decode</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">chunk</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">stream</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}))</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// &lt;!doctype html&gt;&lt;html lang=&quot;en&quot;&gt; ...</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// whether a &lt;a data-link-type=&quot;dfn&quot; href=&quot;#concept-header&quot; ...</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// result to &lt;var&gt;rangeValue&lt;/var&gt;. ...</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// ...</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fetch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;https://fetch.spec.whatwg.org/&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">body</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">body</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reader </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">body</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getReader</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 创建第二个流</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ReadableStream</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      async </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">start</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">controller</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        try </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">          while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            const </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">done </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reader</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">done</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">              break</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">            // 将主体流的块推到第二个流</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            controller</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">enqueue</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">finally </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">          controller</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">close</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">          reader</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">releaseLock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    })</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">secondaryStream </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Response</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">secondaryStream</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">text</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">())</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// &lt;!doctype html&gt;&lt;html lang=&quot;en&quot;&gt;&lt;head&gt;&lt;meta charset=&quot;utf-8&quot;&gt; ...</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`axios`,children:`Axios`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`client.request(config)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`client.get(url[, config])`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`client.delete(url[, config])`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`client.head(url[, config])`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`client.options(url[, config])`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`client.post(url[, data[, config]])`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`client.put(url[, data[, config]])`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`client.patch(url[, data[, config]])`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`client.getUri([config])`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">client </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">axios</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">create</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  baseURL</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;https://some-domain.com/api/&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  timeout</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1000</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  headers</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;X-Custom-Header&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;foobar&#x27; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Add a request interceptor</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">client</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">interceptors</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">request</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">use</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  (</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // Do something before request is sent.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  (</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">error</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // Do something with request error.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Promise</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">reject</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">error</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">client</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">interceptors</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">response</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">use</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  (</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // Any status code that lie within the range of 2xx trigger this function.</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // Do something with response data.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  (</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">error</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // Any status codes that falls outside the range of 2xx trigger this function.</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // Do something with response error.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Promise</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">reject</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">error</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`ajax`,children:`AJAX`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">XHR </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">standard </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    createXHR</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      return </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">XMLHttpRequest</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">newActionXObject </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    createXHR</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      return </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ActionXObject</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Msxml12.XMLHTTP&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">oldActionXObject </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    createXHR</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      return </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ActionXObject</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Microsoft.XMLHTTP&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 根据兼容性返回对应的工厂对象</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 此立即函数运行一次即可完成兼容性检查, 防止重复检查</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">standard</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createXHR</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">standard</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    try </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      newActionXObject</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createXHR</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">newActionXObject</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">catch </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">o</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      oldActionXObject</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createXHR</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">oldActionXObject</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">request </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">XHR</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createXHR</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 3rd argument : async mode</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">request</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">open</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;GET&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;example.txt&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">request</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">onreadystatechange </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // do something</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /*</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  switch(request.readyState) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    case 0: initialize</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    case 1: loading</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    case 2: loaded</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    case 3: transaction</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    case 4: complete</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  }</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">request</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">readyState </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">para </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createElement</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;p&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">txt </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createTextNode</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">request</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">responseText</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    para</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">appendChild</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">txt</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getElementById</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;new&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">appendChild</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">para</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">request</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">send</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ajax</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  url</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;./TestXHR.aspx&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 请求地址</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;POST&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 请求方式</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  data</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;super&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">age</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">20 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 请求参数</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  dataType</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;json&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  success</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">response</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xml</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 此处放成功后执行的代码</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  fail</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">status</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 此处放失败后执行的代码</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ajax</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">options</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  options </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">options </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{}</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  options</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">type </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">options</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">type </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|| </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;GET&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">toUpperCase</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  options</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dataType </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">options</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dataType </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|| </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;json&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">params </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">formatParams</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">options</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">data</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xhr</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 创建 - 非IE6 - 第一步</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">window</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">XMLHttpRequest</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    xhr </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">XMLHttpRequest</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // IE6及其以下版本浏览器</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    xhr </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ActiveXObject</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Microsoft.XMLHTTP&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 接收 - 第三步</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  xhr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">onreadystatechange </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xhr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">readyState </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">status </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xhr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">status</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">status </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">200 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">status </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">300</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        options</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">success </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">options</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">success</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xhr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">responseText</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xhr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">responseXML</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      else</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        options</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">fail </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">options</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fail</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">status</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 连接 和 发送 - 第二步</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">options</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">type </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;GET&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    xhr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">open</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;GET&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">options</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">url</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">?</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">params</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    xhr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">send</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">options</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">type </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;POST&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    xhr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">open</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;POST&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">options</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">url</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 设置表单提交时的内容类型</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    xhr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setRequestHeader</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Content-Type&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;application/x-www-form-urlencoded&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    xhr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">send</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">params</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 格式化参数</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">formatParams</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">data</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">arr </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">data</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    arr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">push</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">encodeURIComponent</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">encodeURIComponent</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">data</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  arr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">push</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`v=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Math</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">random</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">replace</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;.&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">arr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">join</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;&amp;&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getJSON</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Promise</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">resolve</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reject</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">request </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">XMLHttpRequest</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    request</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">open</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;GET&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    request</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">onload </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      try </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">status </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">200</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">          resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">JSON</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">parse</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">response</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        else</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">          reject</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Error</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">status</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> \${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">statusText</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">catch </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        reject</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">message</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    request</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">onerror </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      reject</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Error</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">status</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e"> \${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">statusText</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    request</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">send</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getJSON</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;data/sample.json&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ninjas</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    assert</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ninjas </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Get data&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">catch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">handleError</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`Error: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`data-format`,children:`Data Format`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`Format`}),n.jsx(t.th,{style:{textAlign:`right`},children:`Size (bytes)`}),n.jsx(t.th,{style:{textAlign:`right`},children:`Download (ms)`}),n.jsx(t.th,{style:{textAlign:`right`},children:`Parse (ms)`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Verbose XML`}),n.jsx(t.td,{style:{textAlign:`right`},children:`582,960`}),n.jsx(t.td,{style:{textAlign:`right`},children:`999.4`}),n.jsx(t.td,{style:{textAlign:`right`},children:`343.1`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Verbose JSON-P`}),n.jsx(t.td,{style:{textAlign:`right`},children:`487,913`}),n.jsx(t.td,{style:{textAlign:`right`},children:`598.2`}),n.jsx(t.td,{style:{textAlign:`right`},children:`0.0`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Simple XML`}),n.jsx(t.td,{style:{textAlign:`right`},children:`437,960`}),n.jsx(t.td,{style:{textAlign:`right`},children:`475.1`}),n.jsx(t.td,{style:{textAlign:`right`},children:`83.1`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Verbose JSON`}),n.jsx(t.td,{style:{textAlign:`right`},children:`487,895`}),n.jsx(t.td,{style:{textAlign:`right`},children:`527.7`}),n.jsx(t.td,{style:{textAlign:`right`},children:`26.7`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Simple JSON`}),n.jsx(t.td,{style:{textAlign:`right`},children:`392,895`}),n.jsx(t.td,{style:{textAlign:`right`},children:`498.7`}),n.jsx(t.td,{style:{textAlign:`right`},children:`29.0`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Simple JSON-P`}),n.jsx(t.td,{style:{textAlign:`right`},children:`392,913`}),n.jsx(t.td,{style:{textAlign:`right`},children:`454.0`}),n.jsx(t.td,{style:{textAlign:`right`},children:`3.1`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Array JSON`}),n.jsx(t.td,{style:{textAlign:`right`},children:`292,895`}),n.jsx(t.td,{style:{textAlign:`right`},children:`305.4`}),n.jsx(t.td,{style:{textAlign:`right`},children:`18.6`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Array JSON-P`}),n.jsx(t.td,{style:{textAlign:`right`},children:`292,912`}),n.jsx(t.td,{style:{textAlign:`right`},children:`316.0`}),n.jsx(t.td,{style:{textAlign:`right`},children:`3.4`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Custom Format (script insertion)`}),n.jsx(t.td,{style:{textAlign:`right`},children:`222,912`}),n.jsx(t.td,{style:{textAlign:`right`},children:`66.3`}),n.jsx(t.td,{style:{textAlign:`right`},children:`11.7`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Custom Format (XHR)`}),n.jsx(t.td,{style:{textAlign:`right`},children:`222,892`}),n.jsx(t.td,{style:{textAlign:`right`},children:`63.1`}),n.jsx(t.td,{style:{textAlign:`right`},children:`14.5`})]})]})]}),`
`,n.jsx(t.h3,{id:`cross-origin-request`,children:`Cross Origin Request`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- HTML --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">meta </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">http-equiv</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Access-Control-Allow-Origin&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;*&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Response</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Headers</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Add</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Access-Control-Allow-Origin&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;*&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ajax</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  url</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;http://map.oicqzone.com/gpsApi.php?lat=22.502412986242&amp;lng=113.93832783228&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;GET&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  dataType</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;JSONP&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 处理 AJAX 跨域问题.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  success</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">data</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    $</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;body&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">append</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`Name: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">data</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`restful`,children:`RESTful`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Client/Server architecture.`}),`
`,n.jsx(t.li,{children:`Stateless.`}),`
`,n.jsx(t.li,{children:`Cacheable.`}),`
`,n.jsx(t.li,{children:`Layer system.`}),`
`,n.jsx(t.li,{children:`Code via need.`}),`
`,n.jsx(t.li,{children:`Isomorphic interface.`}),`
`,n.jsxs(t.li,{children:[`Design `,n.jsx(t.a,{href:`https://github.com/aisuhua/restful-api-design-references`,children:`reference`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`server-sent-events`,children:`Server-Sent Events`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Event source `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/API/EventSource`,children:`API`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Server-sent events `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/API/Server-sent_events/Using_server-sent_events`,children:`API`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">source </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">EventSource</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/path/to/stream-url&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">source</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">onopen </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">source</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">onerror </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">source</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">addEventListener</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;foo&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  processFoo</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">data</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">source</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">addEventListener</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;ping&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  processPing</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">JSON</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">parse</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">data</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">time</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">source</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">onmessage </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">data</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">event</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">id </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;CLOSE&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    source</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">close</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};