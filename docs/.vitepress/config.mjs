import { defineConfig } from 'vitepress'

const sidebar = {
  '/': [
    {
      text: '快速开始',
      collapsed: false,
      items: [
        { text: '快速配置', link: '/guide/quickstart' },
        { text: 'API 地址与密钥', link: '/guide/base-url' },
      ],
    },
    {
      text: 'AI 模型接口',
      link: '/api/',
      collapsed: false,
      items: [
        { text: '对话与文本', link: '/api/chat' },
        { text: '图像生成与编辑', link: '/api/images' },
        { text: '视频生成与处理', link: '/api/video-sora' },
        { text: '模型列表', link: '/api/models' },
      ],
    },
    {
      text: '开发者指南',
      collapsed: true,
      items: [
        { text: 'Python SDK', link: '/sdk/python' },
        { text: 'Node.js SDK', link: '/sdk/nodejs' },
        { text: '从 OpenAI 迁移', link: '/guide/migration' },
        { text: '生产环境配置', link: '/guide/best-practices' },
      ],
    },
    {
      text: '应用接入',
      collapsed: true,
      items: [
        { text: '配置总览', link: '/guide/apps/' },
        {
          text: '命令行工具',
          items: [
            { text: 'Claude Code', link: '/guide/apps/claude-code' },
            { text: 'Codex CLI', link: '/guide/apps/codex-cli' },
            { text: 'Gemini CLI', link: '/guide/apps/gemini-cli' },
          ],
        },
        {
          text: 'IDE 与编辑器',
          items: [
            { text: 'Cursor', link: '/guide/apps/cursor' },
            { text: 'Cline / Aider', link: '/guide/apps/cline' },
          ],
        },
        {
          text: '桌面与 Web 客户端',
          items: [
            { text: 'Cherry Studio', link: '/guide/apps/cherry-studio' },
            { text: 'Chatbox', link: '/guide/apps/chatbox' },
            { text: 'LobeChat', link: '/guide/apps/lobechat' },
            { text: 'NextChat', link: '/guide/apps/nextchat' },
          ],
        },
        {
          text: '工作流与插件',
          items: [
            { text: 'ComfyUI 插件', link: '/guide/apps/comfyui' },
            { text: 'Dify / n8n / Coze', link: '/guide/apps/dify' },
            { text: '翻译与 Zotero 插件', link: '/guide/apps/plugins' },
          ],
        },
      ],
    },
    {
      text: '账户与合规',
      collapsed: true,
      items: [
        { text: '费用、余额与使用量', link: '/api/account' },
        { text: 'Webhook 兼容性说明', link: '/guide/webhook' },
        { text: '常见问题', link: '/help' },
        { text: '用户协议', link: '/legal/user-agreement' },
        { text: '隐私政策', link: '/legal/privacy-policy' },
      ],
    },
  ],
}

export default defineConfig({
  title: '章鱼公益平台开发文档',
  description: '章鱼公益平台 API 接入、SDK 配置、应用集成与故障排查文档',
  lang: 'zh-CN',
  appearance: {
    initialValue: 'light',
  },
  transformHtml(html) {
    // Apply the saved theme and canvas color before blocking stylesheets load.
    const themeScript = html.match(/<script id="check-dark-mode">[\s\S]*?<\/script>/)?.[0]
    if (!themeScript) return html

    return html.replace(themeScript, '').replace(
      '<head>',
      `<head>
    ${themeScript}
    <style id="theme-background">html{background:#ffffff;color-scheme:light}html.dark{background:#11151b;color-scheme:dark}</style>`,
    )
  },
  head: [
    ['link', { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#ffffff' }],
  ],

  themeConfig: {
    logo: {
      src: '/logo-nav.png',
      alt: '章鱼公益平台',
    },
    logoLink: 'https://zhangyuapi.com',
    nav: [
      { text: '文档首页', link: '/' },
      { text: '快速配置', link: '/guide/quickstart' },
      { text: 'API 参考', link: '/api/' },
      { text: '应用配置', link: '/guide/apps/' },
      { text: '帮助', link: '/help' },
      {
        text: '平台',
        items: [
          { text: '控制台', link: 'https://zhangyuapi.com/dashboard' },
          { text: 'API 密钥', link: 'https://zhangyuapi.com/keys' },
          { text: '模型广场', link: 'https://zhangyuapi.com/pricing' },
          { text: '使用日志', link: 'https://zhangyuapi.com/usage-logs/common' },
        ],
      },
    ],

    sidebar,
    externalLinkIcon: true,

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档',
          },
          modal: {
            displayDetails: '显示详情',
            resetButtonTitle: '重置搜索',
            backButtonTitle: '关闭',
            noResultsText: '未找到结果',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },

    footer: {
      message: '本平台不向中国大陆地区用户提供服务 · <a href="/legal/user-agreement">用户协议</a> · <a href="/legal/privacy-policy">隐私政策</a>',
      copyright: '© 2026 章鱼公益平台',
    },

    lastUpdated: {
      text: '最后更新',
      formatOptions: {
        dateStyle: 'medium',
      },
    },
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一页',
      next: '下一页',
    },
    darkModeSwitchLabel: '切换主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',
  },

  markdown: {
    codeCopyButtonTitle: '复制',
    theme: {
      light: 'github-light',
      dark: 'github-dark',
    },
    lineNumbers: true,
  },

  lastUpdated: true,
})
