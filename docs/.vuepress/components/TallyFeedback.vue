<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

/**
 * Tally 反馈表单。
 *
 * Tally 官方 snippet 直接写在 Markdown 里不会执行（VuePress 会把内容编译成
 * 模板，内联 <script> 不会运行），所以这里改成组件：iframe 带 data-tally-src，
 * 挂载后再加载官方 embed.js 由它写入 src 并做 dynamicHeight 自适应。
 */
const props = withDefaults(
  defineProps<{
    formId: string
    title?: string
    heading?: string
    description?: string
    height?: number | string
    fallbackText?: string
    fallbackLinkText?: string
  }>(),
  {
    title: 'Feedback',
    heading: 'Share feedback',
    description: '',
    height: 416,
    fallbackText: 'Form not loading?',
    fallbackLinkText: 'Open it in a new tab',
  },
)

const frame = ref<HTMLIFrameElement | null>(null)

const src = computed(
  () =>
    `https://tally.so/embed/${props.formId}` +
    '?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1',
)

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void }
  }
}

const EMBED_SCRIPT = 'https://tally.so/widgets/embed.js'

function loadEmbeds() {
  window.Tally?.loadEmbeds()
}

onMounted(() => {
  if (window.Tally) {
    loadEmbeds()
    return
  }

  const existing = document.querySelector<HTMLScriptElement>(
    `script[src="${EMBED_SCRIPT}"]`,
  )
  if (existing) {
    existing.addEventListener('load', loadEmbeds)
    return
  }

  const script = document.createElement('script')
  script.src = EMBED_SCRIPT
  script.async = true
  script.onload = loadEmbeds
  // embed.js 被拦截时至少让表单能直接打开，不依赖动态高度。
  script.onerror = () => {
    if (frame.value && !frame.value.getAttribute('src')) {
      frame.value.src = src.value
    }
  }
  document.body.appendChild(script)
})
</script>

<template>
  <section class="tally-feedback">
    <h2 v-if="heading" class="tally-feedback__heading">{{ heading }}</h2>
    <p v-if="description" class="tally-feedback__description">
      {{ description }}
    </p>
    <iframe
      ref="frame"
      class="tally-feedback__frame"
      :data-tally-src="src"
      :title="title"
      loading="lazy"
      width="100%"
      :height="height"
      frameborder="0"
      marginheight="0"
      marginwidth="0"
    />
    <p class="tally-feedback__fallback">
      {{ fallbackText }}
      <a :href="src" target="_blank" rel="noopener noreferrer">
        {{ fallbackLinkText }}
      </a>
    </p>
  </section>
</template>

<style scoped>
.tally-feedback {
  max-width: 640px;
  margin: 0 auto;
  padding: 0 0 3rem;
}

.tally-feedback__heading {
  margin-top: 2.5rem;
  padding-bottom: 0.3rem;
  border-bottom: 1px solid var(--vp-c-divider, #eaecef);
  font-size: 1.5rem;
  font-weight: 600;
}

.tally-feedback__description {
  margin: 0.75rem 0 1rem;
  color: var(--vp-c-text-2, #4e6e8e);
  font-size: 0.95rem;
}

.tally-feedback__frame {
  display: block;
  border-radius: 8px;
  /* 表单是深色文字 + 透明底：固定白色底和浅色 UA 控件，
     避免系统深色外观或主题切换时出现深字叠深底。 */
  background: #fff;
  color-scheme: light;
}

.tally-feedback__fallback {
  margin-top: 0.5rem;
  color: var(--vp-c-text-2, #4e6e8e);
  font-size: 0.8rem;
}
</style>
