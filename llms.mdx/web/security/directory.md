# Directory Traversal (/web/security/directory)

## Attack [#attack]

```bash
GET /../../../passwd.key HTTP/1.1
```

## Protection [#protection]

- 检查请求路径是否安全, 否则不返回响应.
- Use mature hosting service.
- Use indirect file reference.
- Sanitize file reference.