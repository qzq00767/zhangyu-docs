# 视频生成与处理

<div class="api-endpoint">
  <span class="api-method post">POST</span>
  <code>https://api.zhangyuapi.com/v1/videos</code>
</div>

请求头使用 `Authorization: Bearer YOUR_API_KEY`，正文使用 `multipart/form-data`。用 curl 的 `-F` 提交时，客户端会自动设置内容类型。

## 生成视频 {#文生视频}

| 字段 | 怎么填 |
|---|---|
| `model` | 必填。从下表复制当前密钥可用的模型 ID，保留空格和大小写。 |
| `prompt` | 必填。描述要生成的画面，例如“海浪缓慢拍打沙滩”。 |
| `seconds` | 必填。输出时长，填整数秒数，例如 `6`。见[各模型时长](#分辨率取值)。 |
| `resolution` | 输出分辨率。从[模型参数表](#分辨率取值)选一个值，原样填写。 |
| `aspect_ratio` | 画面宽高比。例如横屏 `16:9`、竖屏 `9:16`、方形 `1:1`。 |

上传源视频做超分、去字幕或去水印时，请使用[视频处理参数](#video-processing)。

:::: details 查看示例：生成 6 秒横屏视频

将 `YOUR_API_KEY` 换成实际密钥。

::: code-group

```bash [Bash]
curl --fail-with-body "https://api.zhangyuapi.com/v1/videos" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F "model=MiniMax H3自部署30s" \
  -F "prompt=海浪缓慢拍打沙滩，镜头沿海岸线平稳移动" \
  -F "seconds=6" \
  -F "resolution=768p" \
  -F "aspect_ratio=16:9"
```

```powershell [PowerShell]
curl.exe --fail-with-body "https://api.zhangyuapi.com/v1/videos" `
  -H "Authorization: Bearer YOUR_API_KEY" `
  -F "model=MiniMax H3自部署30s" `
  -F "prompt=海浪缓慢拍打沙滩，镜头沿海岸线平稳移动" `
  -F "seconds=6" `
  -F "resolution=768p" `
  -F "aspect_ratio=16:9"
```

:::

::::

### 模型参数 {#分辨率取值}

| 模型 ID | 时长（秒） | `resolution` 可选值 |
|---|---|---|
| `MiniMax H3自部署30s` | 4–30 | `768p` |
| `MiniMax H3视频生成` | 4–15 | `768p`、`1080p` |
| `MiniMax-H3-DMC` | 1–15 | `768P` |
| `seedance-2-0-fast`、`seedance-2-0-mini` | 4–15 | `480p`、`720p` |
| `OAIREGBOX-grok-imagine-video` | 1–15 | `480p`、`720p` |
| `阿里云 Wan 3.0` | 2–30 | `480P`、`720P`、`1080P` |
| `wan3.0 720P 官转版` | 2–30 | `tier_720p` |
| `wan3.0 1080P 官转版` | 2–30 | `tier_1080p` |
| `火山2.0 Fast官转`、`火山2.0 Mini官转` | 4–15 | `tier_720p`、`tier_1080p`、`tier_2k` |
| `火山2.5官转` | 4–30 | `tier_720p`、`tier_1080p`、`tier_2k` |

表中所有模型均可选 `16:9`、`9:16`、`1:1`。除 `OAIREGBOX-grok-imagine-video` 外，均支持 `4:3` 和 `3:4`。MiniMax、Seedance 和火山系列还支持 `21:9`。

### 上传首帧或参考素材

在生成请求中追加模型支持的文件字段。把 `@` 后面的文件名换成本地路径；上传多个同类素材时，重复同一个 `-F` 字段。

| 用途 | curl 表单字段示例 |
|---|---|
| 指定首帧 | `-F "input_reference=@first.png;type=image/png"` |
| 指定尾帧（支持首尾帧的模型） | `-F "last_frame=@last.png;type=image/png"` |
| 普通参考图 | `-F "input_images=@reference.jpg;type=image/jpeg"` |
| 参考视频 | `-F "input_videos=@reference.mp4;type=video/mp4"` |
| 参考音频 | `-F "input_audios=@reference.mp3;type=audio/mpeg"` |

::: details 各模型能传多少参考素材？

数量同时受单类上限和合计上限约束。`0` 表示不支持该类型。首帧和尾帧计入图片数量。

| 模型 ID | 图片 | 视频 | 音频 | 合计上限 |
|---|---:|---:|---:|---:|
| `MiniMax H3自部署30s`、`MiniMax H3视频生成` | 9 | 0 | 3 | 12 |
| `MiniMax-H3-DMC` | 9 | 3 | 3 | 12 |
| `seedance-2-0-fast`、`火山2.0 Fast官转` | 9 | 3 | 3 | 15 |
| `seedance-2-0-mini`、`火山2.0 Mini官转` | 9 | 3 | 1 | 6 |
| `OAIREGBOX-grok-imagine-video` | 1 | 0 | 0 | 1 |
| `阿里云 Wan 3.0`、`wan3.0 720P 官转版`、`wan3.0 1080P 官转版` | 10 | 5 | 5 | 20 |
| `火山2.5官转` | 30 | 10 | 10 | 50 |
:::

如模型支持按像素设置尺寸，`size` 使用 `宽x高`（小写字母 `x`）。使用 Wan 官转版或火山官转版时，通过 `resolution` 和 `aspect_ratio` 设置画面。

## 视频超分、去字幕与去水印 {#video-processing}

用 `input_videos` 上传 **一个源视频**。以下任务都按源视频时长处理，省略 `seconds` 和 `prompt`。

| `model` | `resolution` 怎么填 |
|---|---|
| `DMC 视频超分` | 必填。选 `720p`、`1080p`、`2k` 或 `4k`。 |
| `AI去字幕`、`AI去水印` | 省略。输出沿用源视频分辨率。 |

:::: details 查看示例：将本地视频放大到 1080p

将 `input.mp4` 换成源文件的路径。

::: code-group

```bash [Bash]
curl --fail-with-body "https://api.zhangyuapi.com/v1/videos" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F "model=DMC 视频超分" \
  -F "input_videos=@input.mp4;type=video/mp4" \
  -F "resolution=1080p"
```

```powershell [PowerShell]
curl.exe --fail-with-body "https://api.zhangyuapi.com/v1/videos" `
  -H "Authorization: Bearer YOUR_API_KEY" `
  -F "model=DMC 视频超分" `
  -F "input_videos=@input.mp4;type=video/mp4" `
  -F "resolution=1080p"
```

:::

::::

## 查询和下载 {#提交结果}

1. 提交后保存响应中的 `id`，例如 `{"id":"task_example123","status":"queued"}`。
2. 使用同一枚 API Key [查询进度](/api/video-sora-status)。等待时继续查询原任务，重复提交会创建新任务。
3. 状态变为 `completed` 后，用同一 ID [下载视频](/api/video-sora-content)。

如需用 JSON 提交并获取有效期为 12 小时的视频链接，请用[异步视频任务](/api/videos-async)。使用 `/v1/video/generations` 的模型请按[对应协议](/api/video)提交和查询。
