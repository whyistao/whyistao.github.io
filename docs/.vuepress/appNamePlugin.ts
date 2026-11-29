import { readFileSync } from 'node:fs'
import type { Plugin } from 'vuepress/core'

import { APP_NAME_REPLACEMENTS } from './app'

const APP_NAME_PLACEHOLDERS = Object.keys(APP_NAME_REPLACEMENTS)

const replaceAppNames = (content: string): string =>
  Object.entries(APP_NAME_REPLACEMENTS).reduce(
    (result, [placeholder, appName]) => result.replaceAll(placeholder, appName),
    content,
  )

/**
 * 在 VuePress 解析 Markdown 之前替换应用名称占位符。
 * 因此 frontmatter（title、description、heroText 等）和正文都能生效。
 */
export const appNamePlugin = (): Plugin => ({
  name: 'app-name',

  extendsPageOptions(pageOptions) {
    if (typeof pageOptions.content === 'string') {
      pageOptions.content = replaceAppNames(pageOptions.content)
      return
    }

    if (pageOptions.filePath) {
      const content = readFileSync(pageOptions.filePath, 'utf8')
      if (APP_NAME_PLACEHOLDERS.some((placeholder) => content.includes(placeholder))) {
        pageOptions.content = replaceAppNames(content)
      }
    }
  },
})
