<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { page } = useData()

// Filename-pair language scheme (no locale routing, URLs unchanged).
// keifu-balloon's app pages (the entrances and samples) carry their own
// inline language lines, exactly as the static pages did, so this table
// only covers document pages with a faced pair — currently none: the
// Japanese README's counterpart (README.md) has no page face, and
// EMBED / SECURITY are single-language documents.
const PAIRS: Record<string, { cur: 'en' | 'ja'; href: string }> = {}

const pair = computed(() => {
  const p = PAIRS[page.value.relativePath]
  return p ? { current: p.cur, href: withBase(p.href) } : null
})
</script>

<template>
  <p class="pair-link" v-if="pair">
    <template v-if="pair.current === 'en'"><b>English</b> · <a :href="pair.href">日本語</a></template>
    <template v-else><a :href="pair.href">English</a> · <b>日本語</b></template>
  </p>
</template>
