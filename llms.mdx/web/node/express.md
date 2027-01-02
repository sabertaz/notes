# Express.js (/web/node/express)

## Middleware Function [#middleware-function]

### Principle [#principle]

`next()/next(err)` OR res.end()/res.send()

### Template [#template]

```ts
function middleware(req, res, next) {
  next()
  // OR res.send();
}
```

```ts
function middleware(err, req, res, next) {
  next(err)
  // OR res.send();
}
```

### Use [#use]

```ts
app.use(middlewareFunction)
```

### Useful Middleware [#useful-middleware]

- basicAuth
- bodyParser
- compiler
- cookieParser
- csrf: 跨域请求(依赖 session bodyparser)
- directory
- errorHandle
- favicon
- limit: 限制请求个数,防止 Dos 攻击
- logger
- methodOverride
- profiler: 置于所有中间件之前,记录响应时间和内存使用
- query
- responseTime
- router
- session
- static
- staticCache
- vhost

## Http [#http]

### Res [#res]

#### Response Local [#response-local]

res.locals 中的所有属性都会传递到模板的上下文中

在 app.js 中, use 页面控制器之前, 加入:

```ts
app.use((req, res, next) => {
  res.locals.user = req.user
  next()
})
```

所有的页面模板中便可以使用 `{{user}}`.

### Req [#req]

- `req.body.{{inputName}}`: 处理表单
- `req.params.routeName`: `/users/:id` -> `req.params.id`
- `req.query`: `queryString.parse()` 处理后的查询字符串对象