# <span class="api-method get">GET</span> 获取视频内容

[查询视频任务状态](/api/video-sora-status)返回 `completed` 后，使用同一任务 ID 和 API Key 下载视频文件。

<div class="api-endpoint">
  <span class="api-method get">GET</span>
  <code>https://api.zhangyuapi.com/v1/videos/{task_id}/content</code>
</div>

## 下载示例

将 `YOUR_TASK_ID` 替换为[创建视频](/api/video-sora)返回的 `id`。Windows PowerShell 中请使用 `curl.exe`。

```bash
curl --fail --location "https://api.zhangyuapi.com/v1/videos/YOUR_TASK_ID/content" -H "Authorization: Bearer YOUR_API_KEY" --output video.mp4
```

成功时，响应体为视频文件的二进制内容。上例将文件保存为当前目录下的 `video.mp4`。如返回 HTTP `404`，请核对任务 ID，并使用提交任务时的 API Key 重新查询状态。
