/**
 * 应用名称：修改这里即可同步更新站点中所有引用该名称的页面。
 */
export const APP_NAME = '单词挑战屋'

/**
 * Lucid Markdown 的应用名称。
 */
export const LUCID_APP_NAME = 'Lucid Markdown'

/**
 * Markdown 中使用的占位符。
 */
export const APP_NAME_PLACEHOLDER = '{{APP_NAME}}'
export const LUCID_APP_NAME_PLACEHOLDER = '{{LUCID_APP_NAME}}'

/**
 * 占位符到实际应用名称的映射。
 * 新增应用时，在这里补充一行即可。
 */
export const APP_NAME_REPLACEMENTS: Record<string, string> = {
  [APP_NAME_PLACEHOLDER]: APP_NAME,
  [LUCID_APP_NAME_PLACEHOLDER]: LUCID_APP_NAME,
}
