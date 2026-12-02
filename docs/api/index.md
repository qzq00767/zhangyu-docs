# API 参考

先用[模型列表](/api/models)查询当前 API Key 可用的模型，再按用途选择接口。

## 对话与文本 {#聊天-chat}

| 用途 | 接口 |
|---|---|
| OpenAI 对话 | [Chat Completions](/api/chat) · [Responses](/api/responses) |
| Claude 对话 | [Messages](/api/claude-messages) |
| Gemini 对话 | [文本生成](/api/gemini) · [图片、音频等多模态输入](/api/gemini-media) |
| 文本补全 | [Completions](/api/completions) |

## 图像 {#图像-images}

| 用途 | 接口 |
|---|---|
| 直接返回图片 | [生成](/api/images) · [编辑](/api/images-edit) |
| 提交异步任务 | [生成](/api/images-async#提交任务) · [编辑](/api/images-edit#异步图片编辑) · [查询结果](/api/images-async#查询任务) · [重试保存](/api/images-async#仅重试图片保存) |
| 使用 Gemini 图像模型 | [Gemini 格式](/api/images-gemini) · [Chat Completions 格式](/api/images-gemini-chat) |

## 视频 {#视频-videos}

选定提交接口后，使用同一行的查询入口获取结果。

| 用途 | 提交 | 获取结果 |
|---|---|---|
| 文生视频、上传首帧、视频超分、去字幕或去水印 | [生成与处理](/api/video-sora) · [模型参数](/api/video-sora#分辨率取值) | [查询进度](/api/video-sora-status) · [下载视频](/api/video-sora-content) |
| 提交 JSON 并获取有效期为 12 小时的视频链接 | [异步视频任务](/api/videos-async#提交任务) | [查询链接](/api/videos-async#查询任务) · [重试保存](/api/videos-async#仅重试视频保存) |
| 模型使用 `/v1/video/generations` | [创建生成任务](/api/video) | [查询任务](/api/video-status) |

## 模型列表 {#模型-models}

[OpenAI 格式](/api/models) · [Gemini 格式](/api/models-gemini)
