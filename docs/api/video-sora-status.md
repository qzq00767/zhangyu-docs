# <span class="api-method get">GET</span> 获取视频任务状态

使用[创建视频](/api/video-sora)返回的 `id` 查询进度。请求头使用提交任务时的 API Key。

<div class="api-endpoint">
  <span class="api-method get">GET</span>
  <code>https://api.zhangyuapi.com/v1/videos/{task_id}</code>
</div>

## 请求示例

将 `YOUR_TASK_ID` 替换为实际的任务 ID。Windows PowerShell 中请使用 `curl.exe`。

```bash
curl --fail-with-body "https://api.zhangyuapi.com/v1/videos/YOUR_TASK_ID" -H "Authorization: Bearer YOUR_API_KEY"
```

## 响应与任务状态

以下是一个已完成任务的响应示例。`created_at` 和 `completed_at` 为 Unix 秒级时间戳。

```json
{
  "id": "task_example123",
  "object": "video",
  "model": "MiniMax H3自部署30s",
  "status": "completed",
  "progress": 100,
  "created_at": 1796169600,
  "completed_at": 1796169660
}
```

| `status` | 含义 | 客户端操作 |
|---|---|---|
| `queued` | 已排队 | 稍后查询同一任务。 |
| `in_progress` | 正在处理 | 继续查询。进度可能暂时保持不变。 |
| `completed` | 处理完成 | 停止查询，调用[获取视频内容](/api/video-sora-content)下载文件。 |
| `failed` | 处理失败 | 停止查询，并记录任务 ID；响应包含 `error` 时可查看错误详情。 |
| `unknown` | 暂时无法确定状态 | 稍后查询同一任务。 |

HTTP `200` 表示查询成功，视频是否可以下载以 `status` 为准。收到 HTTP `404` 时，请核对任务 ID、API Key 及提交时使用的接口。
