---
aside: false
---

# 从 OpenAI 迁移

在现有项目中替换三项配置。

| 配置项 | 新值 |
|---|---|
| `base_url`（Python）或 `baseURL`（Node.js） | `https://api.zhangyuapi.com/v1` |
| API Key | 在[密钥管理](https://zhangyuapi.com/keys)创建的密钥 |
| `model` | [模型列表](/api/models)中当前密钥可用的模型 ID |

在测试环境发送一条对话，确认能收到回复。如果项目使用流式输出、工具调用或图片输入，再用目标模型验证这些功能。

[Python 示例](/sdk/python) · [Node.js 示例](/sdk/nodejs) · [生产环境配置](/guide/best-practices)

本平台不向中国大陆地区用户提供服务，详见[用户协议](/legal/user-agreement)。
