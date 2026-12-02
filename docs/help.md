# 帮助中心

## 接入与账户

| 我要做什么 | 去哪里 |
|---|---|
| 创建 API Key | 打开 [API 密钥](https://zhangyuapi.com/keys)，点击“新建”并保存密钥。 |
| 选择 API 地址 | OpenAI 兼容 SDK 使用 `https://api.zhangyuapi.com/v1`。Anthropic 和 Gemini 客户端使用 `https://api.zhangyuapi.com`。详见[地址与密钥](/guide/base-url)。 |
| 查找模型 ID | 在[模型广场](https://zhangyuapi.com/pricing)浏览模型，用[模型列表](/api/models)确认当前密钥的权限。调用时请完整复制模型 ID。 |
| 查看余额或扣费 | [钱包](https://zhangyuapi.com/wallet)显示余额和充值记录，[使用日志](https://zhangyuapi.com/usage-logs/common)显示每次请求的用量、费用和错误。 |
| 处理密钥泄露 | 立即在 [API 密钥](https://zhangyuapi.com/keys) 中禁用泄露的密钥，创建新密钥并更新应用配置。检查使用日志中是否有异常调用。 |

## 常见状态码

| 状态码 | 处理方法 |
|---|---|
| `400` | 检查必填参数、字段类型和模型支持的取值。 |
| `401` | 检查密钥是否有效，以及请求头的鉴权格式。 |
| `402` | 查看钱包余额和密钥的剩余额度。 |
| `403` | 确认账号、密钥及所属分组有权调用该模型。 |
| `404` | 核对接口路径和模型 ID。查询任务时，使用提交时的密钥和对应的查询接口。 |
| `429` | 降低并发。如果响应包含 `Retry-After`，按指示等待后再试。 |
| `408`、`504`、`524` | 请求超时。生成任务已返回 ID 时，先查询原任务，避免重复提交和计费。 |
| `500`、`502`、`503` | 查看使用日志并保存请求 ID。提交结果不明时，先核实再重试。 |

## 联系支持

在[控制台](https://zhangyuapi.com/dashboard)联系在线客服，并提供请求时间、接口路径、模型 ID、状态码、请求 ID 和脱敏后的错误信息。请勿发送完整密钥或密码。

平台不向中国大陆地区用户提供服务。服务范围与数据处理规则详见[用户协议](/legal/user-agreement)和[隐私政策](/legal/privacy-policy)。
