# keifu-balloon embed — 埋め込み版プレイヤー

会議の文字起こしを吹き出しで再生するプレイヤーの、埋め込み専用版です。
ページの飾り（ヘッダー等）は無く、舞台と最小の操作だけを持ちます。
幅640pxの埋め込みでも、360pxの狭い枠でも動きます。明暗は端末の設定（prefers-color-scheme）に従います。
データは全て架空の見本です。実物の会議データは自宅（自分のマシン）から出さない前提で使ってください。

## Notion に埋め込む

1. 公開URLは https://taisukey.github.io/keifu-balloon/embed.html です
2. Notion のページで `/embed` ブロックを作り、そのURLを貼る
3. 高さは舞台が見える程度（500〜600px）に広げる

## Obsidian に埋め込む

ノートに次の1行を書くと、その場で再生できます（Obsidian は iframe をそのまま描きます）。

```html
<iframe src="https://taisukey.github.io/keifu-balloon/embed.html" width="100%" height="560" style="border:0"></iframe>
```

ローカルのファイルを指す場合は `file://` の完全パスでも動きますが、Vault を他の端末と同期するとパスが合わなくなるので、身内だけで使う前提です。

## URL を作る（共有URLビルダー）

`#data=` の base64url を手で作る必要はありません。`share.html`（URL ビルダー： <https://taisukey.github.io/keifu-balloon/share.html>）をブラウザで開くと、作る側が揃います。

- VTT／SRT の文字起こし、または keifu JSON を貼る（ファイルのドロップでも読めます）。読み取りの規則は keifu-mcp の `from_transcript` と同じで、話者の無い発話は [不明] として残ります
- スタイル／スキン／枠の言語を選ぶと、公開先の埋め込み版を指す共有URLと、手元の埋め込み版でのプレビューがその場で出ます
- コピーは3つ：URLそのもの、Notion 用（URLだけ。`/embed` ブロックへ貼る）、Obsidian 用（iframe の1行）
- URL が約8,000文字を超えると、ビルダーが「短い抜粋向き」と警告します。長い会議は貼り先で URL が切れる事があります
- `#` より後ろはサーバへ送られませんが、リンクを受け取った人は中身を全部見られます。共有は手渡しと同じです

## URL の付け方

- `?data=short|long|whisper` — 見本データを選ぶ（短い会議／長い会議／音声起こし）
- `?lang=ja|en` — 枠の言葉を日本語／英語に切り替える（既定は日本語。画面の言語ボタンでも切り替え可。発話の本文はデータなので訳しません）
- `?style=speech|thought|shout|whisper|narration|electronic` — 最初の吹き出しスタイル
- `?skin=paper|night|manuscript` — 組み込みスキン（紙と墨／夜の帳面／原稿用紙）を選ぶ。画面のスキンボタンでも切り替え可
- `#skin=<base64url JSON>` — 自前のスキンを渡す（形式は SKIN.md）。意味を持つ印（間の札・[不明] の破線）はスキンでは変えられません
- `#data=<base64url JSON>` — 自分の変換済みデータを渡す（下記）。読み取れない時は見本データに戻り、その旨を小さく注記します

## #data= の形式（5行）

1. keifu-mcp の `from_transcript` が返す keifu JSON（答え全体、または `data` の中身）を、そのまま使えます
2. 発話は `kind:"utterance"` のノードで、話者は `group`、時刻は `meta.start`／`meta.end`（`"00:00:01.000"` 形式）、本文は `meta.quote` です
3. 簡易形として、発話の配列 `[{"start":1,"end":5,"speaker":"A","text":"本文"}]`（秒数）でも構いません
4. 話者の無い発話は捨てずに `[不明]` として残ります。長い「間」は飛ばさず、印として見せます
5. JSON を UTF-8 → base64url に変換し、`#data=` の後ろに付けてください（データはURLの中だけにあり、どこにも送信されません）
