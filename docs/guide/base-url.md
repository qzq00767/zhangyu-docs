---
aside: false
---

# API 地址与密钥

按应用要求的**协议或字段名称**选择地址。

| 应用中的设置项 | 填写的地址 |
|---|---|
| OpenAI 兼容 · Base URL | `https://api.zhangyuapi.com/v1` |
| Anthropic 或 Gemini · Base URL | `https://api.zhangyuapi.com` |
| 对话接口完整地址 · Chat Completions URL | `https://api.zhangyuapi.com/v1/chat/completions` |

**API Key**　在[密钥管理](https://zhangyuapi.com/keys)点击“新建”，复制生成的密钥。客户端的 API Key 栏直接粘贴密钥即可。

::: details 如何验证地址和密钥？

用实际密钥替换 `YOUR_API_KEY` 后运行：

```bash
curl "https://api.zhangyuapi.com/v1/models" -H "Authorization: Bearer YOUR_API_KEY"
```

返回 `200` 时，`data[].id` 就是当前密钥可用的模型 ID。遇到 `401` 请检查密钥，遇到 `404` 请检查最终地址是否重复拼接了 `/v1`。
:::
