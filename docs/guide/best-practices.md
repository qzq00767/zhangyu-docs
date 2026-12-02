---
aside: false
pageClass: setup-guide
---

# 生产环境配置

将以下三项设为服务端环境变量。在[密钥管理](https://zhangyuapi.com/keys)创建应用专用密钥，从[模型广场](https://zhangyuapi.com/pricing)复制模型 ID，分别替换下方占位符。

```dotenv:no-line-numbers
ZHANGYU_BASE_URL=https://api.zhangyuapi.com/v1
ZHANGYU_API_KEY=YOUR_API_KEY
ZHANGYU_MODEL_ID=YOUR_MODEL_ID
```

在服务端初始化客户端时读取这些值。把密钥保存在服务端，避免写入前端代码和日志。

[Python 接入](/sdk/python) · [Node.js 接入](/sdk/nodejs) · [配置桌面应用](/guide/apps/)

::: details 超时、重试与用量

- **超时**　客户端可从连接 15 秒、普通对话 120 秒、流式对话 300 秒起步，按实际耗时调整。
- **限流**　收到 `429` 时降低并发，按响应中的 `Retry-After` 等待后重试。
- **生成任务**　已取得任务 ID 时继续查询原任务。异步图像或视频提交超时，使用原幂等键和相同请求体重试，避免重复计费。
- **额度与排错**　在[密钥管理](https://zhangyuapi.com/keys)设置应用额度。到[使用日志](https://zhangyuapi.com/usage-logs/common)核对费用或查看失败请求，排查时保留请求 ID。
:::
