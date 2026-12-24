import { defineConfig } from 'vitepress'

// keifu-balloon Pages, built with VitePress (migration branch).
// Language scheme: filename pairs, no locale routing —
// index.md -> index.html (JA), index.en.md -> index.en.html (EN),
// index.it.md -> index.it.html (IT),
// so every URL stays exactly as it was before the migration.
export default defineConfig({
  base: '/keifu-balloon/',
  lang: 'ja',
  title: 'keifu-balloon',
  description:
    'A prototype expression layer that plays a meeting transcript back as speech balloons — the keifu family\u2019s playback seat.',
  // Markdown under public/ is verbatim cargo (it preserves the .md
  // URLs), never a page source.
  srcExclude: ['public/**/*.md'],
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
  themeConfig: {
    logo: '/assets/icon.svg',
    search: { provider: 'local' },
    nav: [
      { text: 'Home', link: 'https://taisukey.github.io/' },
      { text: '再生デモ', link: '/' },
      { text: 'Playground', link: 'https://taisukey.github.io/keifu-balloon/playground.html', target: '_self' },
      { text: 'Embed', link: '/EMBED.html' },
      { text: 'studiotico.com', link: 'https://studiotico.com' }
    ],
    sidebar: [
      {
        text: 'keifu-balloon',
        items: [
          { text: '吹き出し再生（日本語）', link: '/' },
          { text: 'Balloon playback (English)', link: '/index.en.html' },
          { text: 'Riproduzione a fumetti (Italiano)', link: '/index.it.html' },
          { text: '見本：朝のスタンドアップ', link: '/sample-standup' },
          { text: 'Sample: morning standup', link: '/sample-standup.en.html' },
          { text: '見本：家族のビデオ通話', link: '/sample-family' },
          { text: 'Sample: family video call', link: '/sample-family.en.html' },
          { text: 'Playground', link: 'https://taisukey.github.io/keifu-balloon/playground.html', target: '_self' },
          { text: 'Playground (English)', link: 'https://taisukey.github.io/keifu-balloon/playground.en.html', target: '_self' }
        ]
      },
      {
        text: '音声から',
        items: [
          { text: '音声からの再生', link: '/whisper-proto/balloon' },
          { text: 'Playback from audio (English)', link: '/whisper-proto/balloon.en.html' },
          { text: 'whisper-proto の記録', link: '/whisper-proto/' }
        ]
      },
      {
        text: 'Docs',
        items: [
          { text: 'Embed — 埋め込み版の案内', link: '/EMBED.html' },
          { text: 'Security', link: '/SECURITY.html' },
          { text: '日本語 README', link: '/README.ja.html' },
          { text: 'README (English)', link: '/README.html' }
        ]
      }
    ]
  }
})
