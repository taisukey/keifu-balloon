# keifu-balloon

<p align="center"><img src="assets/icon.png" alt="keifu-balloon icon" width="88"></p>

<p align="center">
  <a href="https://github.com/taisukey/keifu-balloon/blob/main/LICENSE"><img src="https://img.shields.io/github/license/taisukey/keifu-balloon" alt="License: MIT" style="display:inline-block;height:20px;width:auto;vertical-align:middle"></a>
  <a href="https://github.com/taisukey/keifu-balloon/actions/workflows/codeql.yml"><img src="https://github.com/taisukey/keifu-balloon/actions/workflows/codeql.yml/badge.svg" alt="CodeQL" style="display:inline-block;height:20px;width:auto;vertical-align:middle"></a>
  <a href="https://deepwiki.com/taisukey/keifu-balloon"><img src="https://devin.ai/assets/askdeepwiki.png" alt="Ask DeepWiki" height="20" style="display:inline-block;height:20px;width:auto;vertical-align:middle"></a>
</p>

<p align="center">
  <a href="README.md">English</a> · <b>日本語</b>
</p>

会議の文字起こしを、吹き出しで流して見せる表現層の試作です。
keifu 一家の「流す」係にあたります。

[keifu-mcp](https://github.com/taisukey/keifu-mcp) の `from_transcript` が作る形
（会議＝根、発話＝ノード、話者＝グループ、間はデータとして保持）を受け取り、
発話を吹き出しとして順に表示します。長い沈黙は飛ばさず、間の印として立てます。
話者の分からない発話は、[不明] のまま残します。

<p align="center"><img src="assets/balloon-playback.gif" alt="会議の文字起こしが吹き出しとして1つずつ流れ、5分の沈黙が間の印として立つ様子" width="800"></p>

<p align="center"><i>見本の短い会議の再生です。ライブデモ: <a href="https://taisukey.github.io/keifu-balloon/">taisukey.github.io/keifu-balloon</a></i></p>

## 状態

- 試作（experimental）です。仕様は今後変わります
- 見本データはすべて架空の会議です
- `index.html` 1枚、依存ゼロ。ライブデモ（GitHub Pages、下記）でも、手元でファイルを開いても動きます

## 試す

**ライブデモ： https://taisukey.github.io/keifu-balloon/** を開き、再生ボタンを押してください。（手元で動かす場合は `index.html` をブラウザで開きます）

同じ再生の仕組みで、見本とプレイグラウンドもあります：

- 見本：[朝のスタンドアップ](https://taisukey.github.io/keifu-balloon/sample-standup.html)・
  [家族のビデオ通話](https://taisukey.github.io/keifu-balloon/sample-family.html)——
  架空の小さな文字起こし（毎朝の定例／週末の約束を決めるビデオ通話）。日英両方あります
- [プレイグラウンド](https://taisukey.github.io/keifu-balloon/playground.html)——
  見本を選ぶか、自分の WebVTT を貼ると、その場で吹き出し再生します。
  貼った文はブラウザの中だけで読み、どこにも送りません
- [埋め込み版](https://taisukey.github.io/keifu-balloon/embed.html)——
  Notion / Obsidian へ埋め込むための、飾りの無い再生ページ。
  自分の変換済みデータは URL ハッシュで渡せます（`EMBED.md` 参照）
- [URL ビルダー](https://taisukey.github.io/keifu-balloon/share.html)——
  自分の文字起こし（VTT／SRT／keifu JSON）から、スタイル・スキン・言語を選んで共有URLを作ります

- 見本は仕事・暮らし・物語の10ジャンルの小さな文庫で、1つのドロップダウンから選べます。どの会話にも「間」が残っています
- 吹き出しのスタイルは6種類、再生の途中でも切り替えられます：
  発話、思考、叫び、ささやき、ナレーション、電波
- スタイルは汎用の吹き出し部品（丸み＋しっぽ、雲形＋点々、破裂形、破線、
  小さな四角、角を落とした多角形）だけで組み立てています。
  特定の作品の見た目を真似たものではありません
- 表示時間は文字数で決まります（0.4秒＋1文字あたり0.018秒、
  下限0.5秒・上限3秒）。実時間の比例表示ではありません
- 舞台には直近の8発話を濃く表示し、古い発話は薄く残します
- 動きを減らす設定（prefers-reduced-motion）の環境では、自動再生しません

長い会議は架空のプロジェクト会議で、40発話・4話者、実時間で20分54秒ぶんです。
40秒・3分・12分の沈黙と、間隔1秒の速い応酬を含みます。再生は約49秒です。

## 音声からの試作（whisper-proto/）

音声から吹き出しまでを1本通した試作が `whisper-proto/` にあります。

- 合成音声の架空会議（約81秒）を faster-whisper（small、ローカル実行）で
  起こし、`from_transcript` で変換し、吹き出しで再生します
- 台本との文字一致率は 0.932 でした。台本の6秒の無音は、変換後も
  6.01秒の間として残りました
- 正直な限界：Whisper は話者分離をしません。見本の話者名は、音声生成時の
  台本と単語単位の時刻を照合して付けた仮当てです。実際の会議で使うには、
  話者分離の道具が別に要ります
- その再生ページも公開しています： https://taisukey.github.io/keifu-balloon/whisper-proto/balloon.html
- 詳しい記録は `whisper-proto/README.md` にあります

## 一家

- [keifu](https://github.com/taisukey/keifu) — 文法と2Dレンダラ（読む）
- [keifu-3d](https://github.com/taisukey/keifu-3d) — 3Dレンダラ（眺める）
- [keifu-tui](https://github.com/taisukey/keifu-tui) — ターミナルレンダラ（確かめる）
- [keifu-mcp](https://github.com/taisukey/keifu-mcp) — エージェントの口（問う）
- keifu-balloon — 吹き出しの表現層（流す）*（この repo）*
- [keifu-quicklook](https://github.com/taisukey/keifu-quicklook) — Finder の Quick Look（ひと目で見る）
- [ohgi](https://github.com/taisukey/ohgi) — 扇形の階層図
- [holon](https://github.com/taisukey/holon) — 階層の入れ子ズーム
- [chatmap](https://github.com/taisukey/chatmap) — チャットのスレッドを地図にするスキル
- 文法そのもの：[keifu 文法 1](https://taisukey.github.io/keifu/grammar.ja.html) — 言葉での仕様。JSON Schema と適合の案内もここから辿れます。

文法は1つ、読み手は複数。これは会議を流す読み手です。

## ライセンス

MIT

保守は [Studio Tico](https://studiotico.com/) が行っています。
