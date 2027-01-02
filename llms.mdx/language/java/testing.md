# Testing (/language/java/testing)

## JUnit [#junit]

```java
import static org.JUnit.Assert.*
```

为每个类构置一个 main 方法进行单元测试

## Logging [#logging]

### 断言 [#断言]

assert 表达式: 字符串信息

### 代理 [#代理]

Logger.getGlobal().info(" ……" + targetVariableName);

### Stack Trace [#stack-trace]

- `Throwable.printStackTrace()`