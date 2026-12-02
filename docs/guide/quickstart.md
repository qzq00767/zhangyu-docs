---
aside: false
pageClass: setup-guide
---

# 快速配置

在应用的模型设置中选择 **OpenAI 兼容（OpenAI Compatible）**，然后填写三项。

**1. API 地址（Base URL）**

```text:no-line-numbers
https://api.zhangyuapi.com/v1
```

**2. API 密钥（API Key）**　在[密钥管理](https://zhangyuapi.com/keys)点击“新建”，将生成的密钥粘贴到应用的 API Key 栏。

**3. 模型（Model）**　在[模型广场](https://zhangyuapi.com/pricing)复制一个对话模型的完整 ID，粘贴到模型栏。

保存后发送一条消息，收到回复即配置成功。

使用 [Claude Code](/guide/apps/claude-code) 或 [Gemini CLI](/guide/apps/gemini-cli)？按对应工具的说明填写地址。其他客户端见[应用配置](/guide/apps/)。

::: details 用代码测试

将下面的两个占位符替换为刚才的密钥和模型 ID。

```bash
curl "https://api.zhangyuapi.com/v1/chat/completions" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"YOUR_MODEL_ID","messages":[{"role":"user","content":"你好"}]}'
```

[Python 示例](/sdk/python) · [Node.js 示例](/sdk/nodejs) · [常见错误](/help)
:::

服务范围见[用户协议](/legal/user-agreement)。本平台不向中国大陆地区用户提供服务。
