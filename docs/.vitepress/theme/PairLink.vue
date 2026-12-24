<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { page, theme } = useData()

// Language switcher for the filename-pair scheme (no locale routing,
// URLs unchanged). Which languages the current page exists in comes
// from theme.langMap, which config.ts builds from the actual source
// files — only languages whose file is really there are offered, so a
// page with no pair (the whisper-proto record, EMBED, SKIN, Security)
// shows its own language alone instead of a dead link.
// Italian is excluded on purpose (taisukey's decision, 2026-12-24):
// the map may know an Italian file, but the switcher lists at most
// English / 日本語. On the Italian entrance itself both are plain
// links and neither is marked current.
type LangMap = Record<string, { en?: string; ja?: string; it?: string }>
const LABELS = { en: 'English', ja: '日本語' } as const

const entries = computed(() => {
  const rel = page.value.relativePath
  const t = theme.value as { langMap?: LangMap }
  const map = t.langMap ?? {}
  for (const langs of Object.values(map)) {
    for (const lang of ['en', 'ja', 'it'] as const) {
      if (langs[lang] === rel) {
        return (['en', 'ja'] as const)
          .filter((l) => langs[l])
          .map((l) => ({
            lang: l,
            label: LABELS[l],
            current: l === lang,
            href: withBase(
              '/' + (langs[l] as string).replace(/\.md$/, '.html')
            )
          }))
      }
    }
  }
  return []
})
</script>

<template>
  <p v-if="entries.length" class="pair-link">
    <template v-for="(e, i) in entries" :key="e.lang">
      <span v-if="i"> · </span
      ><b v-if="e.current">{{ e.label }}</b
      ><a v-else :href="e.href">{{ e.label }}</a>
    </template>
  </p>
</template>
