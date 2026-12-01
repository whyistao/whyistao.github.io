import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { viteBundler } from '@vuepress/bundler-vite'
import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'

import { APP_NAME, LUCID_APP_NAME } from './app'
import { appNamePlugin } from './appNamePlugin'

/**
 * 各应用图标：源文件与页面放在同一目录（docs/apps/<slug>），
 * 构建后可通过 /apps/<slug>/icon.png 访问。
 */
const appIcons = [
  { source: '../apps/word/icon.png', fileName: 'apps/word/icon.png' },
  {
    source: '../apps/lucid-markdown/icon.png',
    fileName: 'apps/lucid-markdown/icon.png',
  },
]

/**
 * 将应用图标复制到构建产物中。
 */
const appIconPlugin = {
  name: 'app-icon',
  apply: 'build' as const,
  generateBundle() {
    for (const icon of appIcons) {
      this.emitFile({
        type: 'asset' as const,
        fileName: icon.fileName,
        source: readFileSync(
          fileURLToPath(new URL(icon.source, import.meta.url)),
        ),
      })
    }
  },
}

export default defineUserConfig({
  lang: 'zh-CN',
  title: 'TaoDev',
  description: 'whyistao 的个人站点',

  bundler: viteBundler({
    viteOptions: {
      plugins: [appIconPlugin],
    },
  }),

  plugins: [appNamePlugin()],

  theme: defaultTheme({
    // 顶部导航栏
    navbar: [
      { text: '首页', link: '/' },
      { text: APP_NAME, link: '/apps/word/' },
      { text: LUCID_APP_NAME, link: '/apps/lucid-markdown/' },
    ],

    // 侧边栏
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          children: ['/guide/README.md', '/guide/markdown.md'],
        },
      ],
    },

    // 仓库信息
    repo: 'whyistao/whyistao.github.io',
    repoLabel: 'GitHub',

    // 页面元信息
    lastUpdated: true,
    contributors: false,
    editLink: false,

    // 固定浅色主题：Tally 反馈表单在暗色下对比度差，直接关闭切换
    colorMode: 'light',
    colorModeSwitch: false,

    // 返回首页按钮
    backToHome: '返回首页',
  }),
})
