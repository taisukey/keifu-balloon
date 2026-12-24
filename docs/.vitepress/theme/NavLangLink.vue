<script setup lang="ts">
import { computed, inject, useAttrs } from 'vue'
import { useData, withBase } from 'vitepress'

// A top-nav link whose label and target follow the current page's
// language. themeConfig.nav is a single global list in VitePress (it
// has no per-route variant like the sidebar), so the two nav items
// that exist in both languages are rendered through VitePress's
// custom nav-item component instead of a plain { text, link } item:
// VPNavBarMenu and VPNavScreenMenu both render a `component` item
// with its `props`. The label/target pair is chosen reactively from
// useData().page via theme.langMap (built by config.ts from the real
// source files), so the nav follows the language on direct load and
// after SPA navigation alike — no DOM patching.
// Italian never surfaces here (taisukey's decision, 2026-12-24):
// the Italian entrance falls back to the Japanese pair, exactly like
// its sidebar.
const props = defineProps<{
  jaText: string
  enText: string
  jaLink: string
  enLink: string
  target?: string
}>()

const { page, theme } = useData()
const attrs = useAttrs()
const closeScreen = inject<(() => void) | null>('close-screen', null)

type LangMap = Record<string, { en?: string; ja?: string; it?: string }>

const lang = computed<'en' | 'ja'>(() => {
  const rel = page.value.relativePath
  const map = (theme.value as { langMap?: LangMap }).langMap ?? {}
  for (const langs of Object.values(map)) {
    if (langs.en === rel) return 'en'
    if (langs.ja === rel) return 'ja'
    if (langs.it === rel) return 'ja'
  }
  return 'ja'
})

const text = computed(() => (lang.value === 'en' ? props.enText : props.jaText))
const rawLink = computed(() =>
  lang.value === 'en' ? props.enLink : props.jaLink
)
const isExternal = computed(() => /^https?:\/\//.test(rawLink.value))
const href = computed(() =>
  isExternal.value ? rawLink.value : withBase(rawLink.value)
)
// The nav screen (mobile) renders the same component item with a
// `screen-menu` attribute; it gets the screen menu's face instead.
const inScreen = computed(() => 'screen-menu' in attrs)
const active = computed(() => {
  if (isExternal.value) return false
  const rel = rawLink.value.replace(/^\//, '').replace(/\.html$/, '.md')
  return (rel === '' ? 'index.md' : rel) === page.value.relativePath
})

function onClick() {
  if (inScreen.value && closeScreen) closeScreen()
}
</script>

<template>
  <a
    class="VPLink link"
    :class="{
      'vp-external-link-icon': isExternal,
      VPNavBarMenuLink: !inScreen,
      VPNavScreenMenuLink: inScreen,
      active: active && !inScreen
    }"
    :href="href"
    :target="target ?? (isExternal ? '_blank' : undefined)"
    :rel="isExternal ? 'noreferrer' : undefined"
    tabindex="0"
    @click="onClick"
    ><span>{{ text }}</span></a
  >
</template>

<style>
/* Same face as VPNavBarMenuLink / VPNavScreenMenuLink in the default
   theme (their scoped styles do not reach this component, so the
   rules are repeated here with the same values). */
.VPNavBarMenuLink {
  display: flex;
  align-items: center;
  padding: 0 12px;
  line-height: var(--vp-nav-height);
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  transition: color 0.25s;
}
.VPNavBarMenuLink.active {
  color: var(--vp-c-brand-1);
}
.VPNavBarMenuLink:hover {
  color: var(--vp-c-brand-1);
}
.VPNavScreenMenuLink {
  display: block;
  border-bottom: 1px solid var(--vp-c-divider);
  padding: 12px 0 11px;
  line-height: 24px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  transition:
    border-color 0.25s,
    color 0.25s;
}
.VPNavScreenMenuLink:hover {
  color: var(--vp-c-brand-1);
}
</style>
