# Object Injection (/web/security/object)

## Attack [#attack]

- `__proto__.XX`
- `constructor`
- `hasOwnProperty`
- Insecure object comparison:

```ts
const token = req.cookie.token

// Vulnerability:
// SESSIONS[constructor] => `true`
if (token && SESSIONS[token])
  next()
```

## Protection [#protection]

- `crypto.timingSafeEqual`
- `object.hasOwnProperty(token)`