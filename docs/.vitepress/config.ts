import { defineConfig } from 'vitepress'
import { readdirSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// keifu-balloon Pages, built with VitePress.
// Language scheme: filename pairs, no locale routing —
// index.md -> index.html (JA), index.en.md -> index.en.html (EN),
// index.it.md -> index.it.html (IT),
// so every URL stays exactly as it was before the migration.

const srcDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')

// --- language pair map ---------------------------------------------------
// A page's language is derived from the actual set of source files,
// never from the filename alone: the bare stem is Japanese when it has
// an ".en" sibling, English otherwise. (The whisper-proto record, EMBED
// and SKIN were Japanese-only until 2026-12-25; their English pairs now
// exist, so no page needs the override below.)
// Italian stays hidden until it is complete (family decision,
// 2026-12-24): index.it.md is excluded from the build (srcExclude
// below) and from this scan, so no Italian page is served and the
// language map holds no Italian entry. The source file stays in the
// repo; removing the exclusion brings the page back. PairLink
// therefore only ever lists English / 日本語.
const EXCLUDED_DIRS = new Set(['public', '.vitepress', 'node_modules'])
const LANG_OVERRIDE: Record<string, 'ja'> = {}

function scanMarkdown(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (EXCLUDED_DIRS.has(name)) continue
    const full = join(dir, name)
    if (statSync(full).isDirectory()) scanMarkdown(full, out)
    else if (name.endsWith('.md') && name !== 'index.it.md')
      out.push(relative(srcDir, full).split('\\').join('/'))
  }
  return out
}

type LangMap = Record<string, { en?: string; ja?: string; it?: string }>
const langMap: LangMap = {}
const bareFiles: string[] = []
for (const rel of scanMarkdown(srcDir)) {
  const suffixed = rel.match(/^(.*)\.(ja|en|it)\.md$/)
  if (suffixed) {
    ;(langMap[suffixed[1]] ??= {})[suffixed[2] as 'en' | 'ja' | 'it'] = rel
  } else {
    bareFiles.push(rel)
  }
}
for (const rel of bareFiles) {
  const stem = rel.replace(/\.md$/, '')
  const entry = (langMap[stem] ??= {})
  // A bare file next to a ".en" sibling is the Japanese page; a bare
  // file next to a ".ja" sibling only is the English page (README);
  // a bare file with no pair is English unless overridden above.
  if (entry.en && !entry.ja) entry.ja = rel
  else if (!entry.en && !entry.ja) {
    entry[LANG_OVERRIDE[stem] ?? 'en'] = rel
  } else if (!entry.en) {
    entry.en = rel
  }
}

// --- per-language sidebars -----------------------------------------------
// The same sections and items as the old single sidebar, split by
// language: a page lists only pages of its own language. Playground is
// an outside static page in both languages, so it keeps its pair of
// external entries on both sides, exactly as before. Security is one
// bilingual document (English first, Japanese after), so it sits on the
// English side; the READMEs are a pair, one on each side.
// VitePress resolves the multi-sidebar object by '/'-segment count and,
// among keys of equal length, in config order (first prefix match wins),
// so keys are emitted longest-first within each segment group: suffixed
// keys ('/index.en', '/sample-standup.en') precede the bare stem keys
// they would also prefix-match.
// The sidebar is the family's book tree (the Rex-docs shape): a Portal
// link at the very top (the cover), then one chapter per tool in
// family order — keifu · ohgi · holon · keifu-3d · keifu-tui ·
// keifu-balloon · chatmap. The Portal link is rendered by the theme's
// sidebar-nav-before slot (see theme/index.ts), not by an item in
// this data: a linked item here would enter VitePress's flat prev/next
// list and surface as a new-tab "next" pager on every page the
// sidebar does not list. The keifu-balloon chapter is expanded and holds this
// site's own sections and their pages exactly as before, nested one
// level in; each sibling chapter is collapsed and lists only that
// tool's principal pages (its guide and headline samples, in the
// labels its own sidebar uses), at the version in this sidebar's
// language where one exists.
// Family links carry target: '_self' on the item itself: VPLink honours
// an item's own target over its external-link default, so moving
// between chapters stays in the same tab with no theme override.
const FAM = 'https://taisukey.github.io'
const famPage = (text: string, path: string) => ({
  text,
  link: FAM + path,
  target: '_self'
})
const famChapter = (
  text: string,
  path: string,
  items: ReturnType<typeof famPage>[]
) => ({
  text,
  link: FAM + path,
  target: '_self',
  collapsed: true,
  items
})
const sidebarJa = [
  famChapter('keifu', '/keifu/index.ja.html', [
    famPage('ガイド', '/keifu/guide.ja.html'),
    famPage('文法', '/keifu/grammar.ja.html'),
    famPage('変換', '/keifu/converters.ja.html'),
    famPage('性能', '/keifu/performance.html'),
    famPage('見本', '/keifu/samples.html')
  ]),
  famChapter('ohgi', '/ohgi/README.ja.html', [
    famPage('デモ（日本語）', '/ohgi/demo.html'),
    famPage('見本帳', '/ohgi/sample-showcase.html'),
    famPage('会議の見本', '/ohgi/sample-meeting.html'),
    famPage('計器の見本', '/ohgi/sample-gauge.html'),
    famPage('欠けの文法', '/ohgi/docs/missing.html')
  ]),
  famChapter('holon', '/holon/README.ja.html', [
    famPage('デモ', '/holon/demo.html'),
    famPage('写真デモ', '/holon/demo-photo.html'),
    famPage('会議の見本', '/holon/sample-meeting.html'),
    famPage('冷蔵庫の見本', '/holon/sample-fridge.html'),
    famPage('CSV形式', '/holon/docs/csv-format.ja.html'),
    famPage('実測の記録', '/holon/docs/measured.ja.html')
  ]),
  famChapter('keifu-3d', '/keifu-3d/', [
    famPage('ビューア', '/keifu-3d/proto3d2.html'),
    famPage('日本語 README', '/keifu-3d/README.ja.html'),
    famPage('SKILL', '/keifu-3d/skills/keifu-3d/SKILL.ja.html')
  ]),
  famChapter('keifu-tui', '/keifu-tui/README.ja.html', [
    famPage('キャンプ道具の見本', '/keifu-tui/sample-camp-gear.html'),
    famPage('会議台帳の見本', '/keifu-tui/sample-meeting.html'),
    famPage('欠けの個数', '/keifu-tui/docs/missing.ja.html'),
    famPage('設計仕様', '/keifu-tui/docs/architecture-spec.ja.html'),
    famPage('実測', '/keifu-tui/docs/measured.ja.html')
  ]),
  {
    text: 'keifu-balloon',
    collapsed: false,
    items: [
      { text: '吹き出し再生（日本語）', link: '/' },
      { text: '見本：朝のスタンドアップ', link: '/sample-standup' },
      { text: '見本：家族のビデオ通話', link: '/sample-family' },
      { text: 'プレイグラウンド', link: 'https://taisukey.github.io/keifu-balloon/playground.html', target: '_self' },
      {
        text: '音声から',
        items: [
          { text: '音声からの再生', link: '/whisper-proto/balloon' },
          { text: 'whisper-proto の記録', link: '/whisper-proto/' }
        ]
      },
      {
        text: 'ドキュメント',
        items: [
          { text: '埋め込み版の案内', link: '/EMBED.html' },
          { text: 'スキン仕様', link: '/SKIN.html' },
          { text: 'セキュリティ', link: '/SECURITY.ja.html' },
          { text: '日本語 README', link: '/README.ja.html' }
        ]
      }
    ]
  },
  famChapter('chatmap', '/chatmap/index-ja.html', [
    famPage('作例一覧', '/chatmap/examples/index-ja.html'),
    famPage('チャット地図（日本語）', '/chatmap/examples/chat-ja.html'),
    famPage('部品表（日本語）', '/chatmap/examples/bom-ja.html'),
    famPage('発話の横断検索', '/chatmap/sample-meeting-search.html'),
    famPage('引用ドロワー', '/chatmap/sample-quote-drawer.html')
  ])
]
const sidebarEn = [
  famChapter('keifu', '/keifu/', [
    famPage('Guide', '/keifu/guide.html'),
    famPage('Grammar', '/keifu/grammar.html'),
    famPage('Converters', '/keifu/converters.html'),
    famPage('Performance', '/keifu/performance.en.html'),
    famPage('Samples', '/keifu/samples.en.html')
  ]),
  famChapter('ohgi', '/ohgi/', [
    famPage('Demo', '/ohgi/demo.en.html'),
    famPage('Showcase', '/ohgi/sample-showcase.en.html'),
    famPage('Meeting sample', '/ohgi/sample-meeting.en.html'),
    famPage('Gauge sample', '/ohgi/sample-gauge.en.html'),
    famPage('Missing values', '/ohgi/docs/missing.en.html')
  ]),
  famChapter('holon', '/holon/', [
    famPage('Demo', '/holon/demo.en.html'),
    famPage('Photo demo', '/holon/demo-photo.en.html'),
    famPage('Meeting sample', '/holon/sample-meeting.en.html'),
    famPage('Fridge sample', '/holon/sample-fridge.en.html'),
    famPage('CSV format', '/holon/docs/csv-format.html'),
    famPage('Measured, not promised', '/holon/docs/measured.html')
  ]),
  famChapter('keifu-3d', '/keifu-3d/index.en.html', [
    famPage('Viewer', '/keifu-3d/proto3d2.en.html'),
    famPage('README', '/keifu-3d/README.html'),
    famPage('SKILL', '/keifu-3d/skills/keifu-3d/SKILL.html')
  ]),
  famChapter('keifu-tui', '/keifu-tui/', [
    famPage('Camp-gear sample', '/keifu-tui/sample-camp-gear.en.html'),
    famPage('Meeting-ledger sample', '/keifu-tui/sample-meeting.en.html'),
    famPage('Missing quantities', '/keifu-tui/docs/missing.html'),
    famPage('Architecture spec', '/keifu-tui/docs/architecture-spec.html'),
    famPage('Measured', '/keifu-tui/docs/measured.html')
  ]),
  {
    text: 'keifu-balloon',
    collapsed: false,
    items: [
      { text: 'Balloon playback (English)', link: '/index.en.html' },
      { text: 'Sample: morning standup', link: '/sample-standup.en.html' },
      { text: 'Sample: family video call', link: '/sample-family.en.html' },
      { text: 'Playground (English)', link: 'https://taisukey.github.io/keifu-balloon/playground.en.html', target: '_self' },
      {
        text: 'From audio',
        items: [
          { text: 'Playback from audio (English)', link: '/whisper-proto/balloon.en.html' },
          { text: 'The whisper-proto record', link: '/whisper-proto/index.en.html' }
        ]
      },
      {
        text: 'Docs',
        items: [
          { text: 'Embed — the embed player', link: '/EMBED.en.html' },
          { text: 'Skin specification', link: '/SKIN.en.html' },
          { text: 'Security', link: '/SECURITY.html' },
          { text: 'README (English)', link: '/README.html' }
        ]
      }
    ]
  },
  famChapter('chatmap', '/chatmap/', [
    famPage('Examples', '/chatmap/examples/'),
    famPage('Chat map (English)', '/chatmap/examples/chat-en.html'),
    famPage('Parts list (English)', '/chatmap/examples/bom-en.html'),
    famPage(
      'Cross-meeting search (English)',
      '/chatmap/sample-meeting-search.en.html'
    ),
    famPage('Quote drawer (English)', '/chatmap/sample-quote-drawer.en.html')
  ])
]

const sidebarByKey: Record<string, typeof sidebarEn> = {}
{
  const entries: [string, typeof sidebarEn][] = []
  for (const langs of Object.values(langMap)) {
    if (langs.en) entries.push(['/' + langs.en.replace(/\.md$/, ''), sidebarEn])
    if (langs.ja) entries.push(['/' + langs.ja.replace(/\.md$/, ''), sidebarJa])
    // The Italian entrance keeps the site's default (Japanese) sidebar;
    // the sidebar itself contains no Italian item.
    if (langs.it) entries.push(['/' + langs.it.replace(/\.md$/, ''), sidebarJa])
  }
  // The entrance's route is '/', which no stem key prefix-matches; the
  // bare '/' key is its catch-all and sorts last (fewest segments).
  entries.push(['/', sidebarJa])
  entries.sort((a, b) => {
    const seg = b[0].split('/').length - a[0].split('/').length
    return seg !== 0 ? seg : b[0].length - a[0].length
  })
  for (const [key, sidebar] of entries) sidebarByKey[key] = sidebar
}

export default defineConfig({

  // Replace the default theme's sidebar with a copy whose
  // visually-hidden aria label follows the page language
  // (see theme/VPSidebar.vue and theme/page-lang.ts).
  vite: {
    resolve: {
      alias: [
        {
          find: /^.*\/VPSidebar\.vue$/,
          replacement: fileURLToPath(
            new URL('./theme/VPSidebar.vue', import.meta.url)
          )
        }
      ]
    }
  },
  base: '/keifu-balloon/',
  lang: 'ja',
  title: 'keifu-balloon',
  description:
    'A prototype expression layer that plays a meeting transcript back as speech balloons — the keifu family\u2019s playback seat.',
  // Markdown under public/ is verbatim cargo (it preserves the .md
  // URLs), never a page source.
  srcExclude: ['public/**/*.md', 'index.it.md'],
  head: [
    ['link', { rel: 'icon', href: '/keifu-balloon/assets/icon.svg', type: 'image/svg+xml' }],
    // Cloudflare Web Analytics — the same beacon (same token) trialled
    // on the portal entrance, in this one place so every built page
    // carries it. The outside static pages (playground, embed) do not.
    [
      'script',
      {
        type: 'module',
        src: 'https://static.cloudflareinsights.com/beacon.min.js',
        'data-cf-beacon': '{"token": "19c172fd8ada47ccb23fe0aa09e2aa4d"}'
      }
    ]
  ],
  // Per-page <html lang>: the document element is rendered from the
  // site-wide lang ('ja' above, kept as the default), and VitePress
  // 1.6 offers no per-page override through page data, so the finished
  // HTML is corrected here, centrally, from the same langMap the
  // sidebar and switcher are built from. Pages the map does not know
  // (the 404 page) keep the site default. No Italian link is added
  // anywhere by this: it only restates the language of pages that
  // already exist.
  transformHtml(code, _id, ctx) {
    for (const langs of Object.values(langMap)) {
      for (const lang of ['en', 'ja', 'it'] as const) {
        if (langs[lang] === ctx.page) {
          return code.replace('<html lang="ja"', `<html lang="${lang}"`)
        }
      }
    }
    return code
  },
  // Body links into the family (anything under taisukey.github.io)
  // open in the same tab. VitePress's link plugin adds target="_blank"
  // to every external link that carries no target yet, and its client
  // router leaves any link that HAS a target attribute alone -- so
  // pre-setting target="_self" on family links before that rule
  // renders them gives same-tab navigation with no router hijack.
  // Links anywhere else keep the default new-tab behaviour.
  markdown: {
    config(md) {
      const renderLinkOpen = md.renderer.rules.link_open
      md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        const href = token.attrGet('href') ?? ''
        if (
          href === 'https://taisukey.github.io' ||
          href.startsWith('https://taisukey.github.io/')
        ) {
          token.attrSet('target', '_self')
        }
        return renderLinkOpen
          ? renderLinkOpen(tokens, idx, options, env, self)
          : self.renderToken(tokens, idx, options)
      }
    }
  },
  themeConfig: {
    logo: '/assets/icon.svg',
    search: { provider: 'local' },
    // Custom field: the language pair map built above, read by PairLink.
    langMap,
    // The nav is one global list, so the two items that exist in both
    // languages (the playback demo and the Playground) are custom
    // component items: NavLangLink picks the label and target of the
    // current page's language, reactively. 'Playback demo' is simply
    // the Japanese demo label translated. Embed gained an English pair
    // on 2026-12-25, so it is a component item too; the language-neutral
    // Home and studiotico.com links stay plain.
    // No Italian item exists here, as in the sidebar and the switcher.
    nav: [
      { text: 'Home', link: 'https://taisukey.github.io/', target: '_self' },
      {
        component: 'NavLangLink',
        props: {
          jaText: '再生デモ',
          enText: 'Playback demo',
          jaLink: '/',
          enLink: '/index.en.html'
        }
      },
      {
        component: 'NavLangLink',
        props: {
          jaText: 'Playground',
          enText: 'Playground',
          jaLink: 'https://taisukey.github.io/keifu-balloon/playground.html',
          enLink: 'https://taisukey.github.io/keifu-balloon/playground.en.html',
          target: '_self'
        }
      },
      {
        component: 'NavLangLink',
        props: {
          jaText: '埋め込み',
          enText: 'Embed',
          jaLink: '/EMBED.html',
          enLink: '/EMBED.en.html'
        }
      },
      { text: 'studiotico.com', link: 'https://studiotico.com' }
    ],
    sidebar: sidebarByKey
  }
})
