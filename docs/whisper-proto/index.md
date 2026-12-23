# whisper-balloon-proto — 音声 → 文字起こし → 吹き出し（小試作）

合成音声の短い会議を1本作り、ローカル Whisper で起こし、keifu-mcp の
from_transcript で keifu JSON に変換し、keifu-balloon の再生ページで
吹き出しとして流すまでを、全部ローカルで通した試作です。
実在の録音・実在の声は使っていません（台本も音声も合成）。

## パイプ（席の切り分け）

```
台本 (script.json)
  → 【起こす道具・合成】M1 の say（日本語音声3種）で発話ごとに音声化し、
    0.8秒の間隔と1か所の6秒の無音を挟んで1本に連結 (audio/meeting.wav, 80.6秒)
  → 【起こす道具・認識】faster-whisper (small, VM の CPU) で文字起こし
    (work/whisper_raw.vtt — 話者名なし)
  → 話者付け（下記の代替手順）→ audio/meeting.vtt（<v 話者> 付き）
  → 【読む層】keifu-mcp の from_transcript (keifu-transcript.mjs を再利用)
    → work/meeting.keifu.json
  → 【描く層】balloon.html（phase5-proto の複製＋第3データ「音声起こし」）
```

- 起こす道具：音声認識そのもの。重い処理はここに閉じる。
- 読む層（keifu-mcp / from_transcript）：形になった文字を読むだけ。読み取り専用。
- 描く層（keifu-balloon）：keifu JSON を吹き出し再生にする表現層。

## 話者分離についての正直な注記（重要）

**Whisper は話者分離（ダイアリゼーション）をしません。** 名前は出しません。
この試作では、話者名は「話者分離の代替」として、音声生成時の台本タイムライン
（work/timeline.json）と Whisper の**単語単位タイムスタンプ**を時刻照合して
付けています。実在の会議で同じことをするには、別席の話者分離
（pyannote 等）か、Zoom/Meet/Teams が出す話者付き書き起こしが要ります。

試行錯誤の記録：最初はセグメント単位で照合したら、Whisper のセグメントが
0.8秒の発話間隔を無視して隣の短い発話を呑み込み、14発話中4件が
「隣のキューに吸収」された。単語単位の照合に変えて14件すべてが独立した
キューになった。本文自体はどちらの方式でもほぼ同じ（全体一致率 0.93）。

どのターンにも属さなかった単語は [不明] キューとして残す設計です
（今回は孤児単語 0件でした）。

## 実測（2026-12-22）

- 音声：80.6秒（発話 65.8秒＋間）。3話者・14発話、うち長文1件（約25秒）
- 音声合成：M1 Mac mini の `say`
  （田中=Kyoko／鈴木=Reed (Japanese (Japan))／佐藤=Flo (Japanese (Japan))）
- 文字起こし：faster-whisper 1.2.1、モデル **small**、VM の CPU（int8）
  - モデル読み込み 6.4秒、認識 23.6秒（実時間の約0.29倍）
  - 導入メモ：同梱 venv の PyAV が faster-whisper の av.open 引数と合わず、
    音声デコードは ffmpeg で自前に切り替えてある（transcribe.py 参照）
- 精度：台本との文字一致率 **0.932**（句読点・空白を除いて比較）。
  発話ごとでは 0.85〜1.00
  - 誤認識の実例：在庫→**財庫**、ピストン→**ビストン**、先方→**先鋒**、
    書類→**処理**、一日→**ついたち**
  - 漢数字は算用数字で出る（三百二十個→320個、午前十時→午前10時）。
    内容は合っているが表記は変わる。一致率では差として数えている
- 間：台本の6秒の無音は、変換後も gap_before **6.01秒**として残り、
  keifu の辺に「+6s」の札が付き、吹き出し側でも「間に 6秒の沈黙」の印が
  実物の長さで表示されることを確認した
  - 注意：単語境界の揺れで、計画0.8秒の間が2.04秒と測られた箇所が1件ある
    （u2→u3 の辺に +2s の札）。実時間の間は認識側の境界精度に引っ張られる

## 使い方

```sh
python3 -m venv venv && ./venv/bin/pip install faster-whisper
# 音声生成は M1 側で work/gen_on_m1.sh を流し、turn_*.wav を work/ へ戻す
./venv/bin/python transcribe.py small   # → work/whisper_segments.json, whisper_raw.vtt
python3 build_vtt.py                    # → audio/meeting.vtt（話者付き）
node work/convert.mjs                   # → work/meeting.keifu.json
python3 shots.py                        # balloon.html の検証スクリーンショット
```

balloon.html をブラウザで開き、データ切替で「音声起こし」を選ぶと
このパイプを通した実データが再生されます。

## 実在の録音で使う時にまだ要るもの

- 話者分離（この試作の代替手順は合成データ専用）
- 長時間音声の分割と再開（この試作は約81秒のみ）
- 認識誤りの検品の型（今回は台本と突き合わせて目視。実務では正解がない）

## 英語版（2026-12-23 追加）

同じパイプを英語でもう1周回した版です。ファイルは言語サフィックス `.en` で並置してあります。

- 台本：script.en.json（架空の見本会議。3話者・14発話、長文1件、6秒の無音1か所。日本語版と同じ構成）
- 音声合成：M1 の `say`（Harper=Samantha (English (US))／Novak=Reed (English (US))／Reyes=Flo (English (US))、レートは日本語版と同じ 190／180／200）。連結は build_audio_en.py（audio/meeting.en.wav、66.2秒）
- 文字起こし：faster-whisper 1.2.1（small、VM の CPU・int8）。モデル読み込み 9.0秒、認識 22.8秒（transcribe_en.py、language="en"）
- 話者付け：build_vtt_en.py（単語単位の時刻照合、日本語版と同じ代替手順）→ audio/meeting.en.vtt。孤児単語 0件、取りこぼし 0件
- 変換：work/convert_en.mjs → work/meeting.en.keifu.json（話者 Harper／Novak／Reyes、発話14件、警告なし）
- 間：台本の6秒の無音は gap_before 6.36秒として残り、変換後の辺に「+6.4s」の札が付いた
- 精度：台本との文字一致率 0.779（accuracy_en.py、句読点・空白・大小文字を除いて比較）。長文ターン（ターン5）が 0.59 と低い主因は数字の表記変換（three hundred and twenty → 320 など）で、日本語版で漢数字が算用数字になったのと同じ現象。内容の取り違えはほぼ無い
- 再生ページ：balloon.en.html（英語 UI、初期データは「From audio」）。英語の各ページ（index.en.html 等）の "From audio" リンクはこちらを指す。イタリア語ページのリンクは日本語版のまま（今回の対象外）
