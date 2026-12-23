try{var m=localStorage.getItem("keifu-mode");if(m!=="light"&&m!=="dark")m="system";document.documentElement.setAttribute("data-mode",m);}catch(e){document.documentElement.setAttribute("data-mode","system");}

"use strict";
/* ============ 短い会議：見本 VTT（keifu-mcp examples/sample-meeting.vtt と同じ架空データ） ============ */
var VTT = [
"WEBVTT","",
"1","00:00:01.000 --> 00:00:05.000","<v Aoki>Let us start with the delivery schedule for the spring parts order.</v>","",
"2","00:00:06.000 --> 00:00:11.000","<v Bennet>The pistons arrive on the twelfth, the crankshafts a week later.</v>","",
"3","00:00:12.000 --> 00:00:18.000","<v Carla>Then the assembly bench is free from the fifteenth onward.</v>","",
"4","00:00:19.000 --> 00:00:24.000","<v Aoki>Good. Let us check the warehouse count before we commit.</v>","",
"5","00:05:24.000 --> 00:05:30.000","Sorry, the call dropped on my side for a while.","",
"6","00:05:31.000 --> 00:05:37.000","<v Bennet>No problem. The count came back while you were away: all present.</v>",""
].join("\n");

function parseTime(s){
  var main = s.split(".")[0];
  var parts = main.split(":");
  var v = 0;
  for (var i=0;i<parts.length;i++) v = v*60 + parseInt(parts[i],10);
  return v;
}
function parseVTT(text){
  var blocks = text.replace(/\r/g,"").split(/\n\n+/), out = [];
  blocks.forEach(function(b){
    var lines = b.split("\n").filter(function(x){return x.trim()!=="";});
    var ti = -1;
    for (var i=0;i<lines.length;i++) if (lines[i].indexOf("-->")>=0){ ti=i; break; }
    if (ti<0) return;
    var parts = lines[ti].split("-->");
    var start = parseTime(parts[0].trim()), end = parseTime(parts[1].trim().split(" ")[0]);
    var body = lines.slice(ti+1).join(" ");
    var speaker = null;
    var m = body.match(/<v\s+([^>]+)>([\s\S]*?)<\/v>/);
    if (m){ speaker = m[1]; body = m[2]; }
    out.push({start:start, end:end, speaker:speaker, text:body.trim()});
  });
  return out;
}

/* ============ 長い会議：架空の実形データ（プロジェクト定例、4人） ============
   [話者, 前の発話からの間（秒）, 発話の長さ（秒）, 本文]
   発話の長さは極端にばらつかせてある：相づち2〜5字、通常の応答、
   報告と説明の長文2件。間は 40秒／3分／12分 の3種。[不明] は話者 null で2件。 */
var LONG_TURNS = [
["佐藤",0,8,"では、定例を始めます。今日は配送ドック改修の進捗確認と、来週の立入検査に向けた宿題の整理が中心です。"],
["高橋",2,2,"はい。"],
["伊藤",1,3,"お願いします。"],
["渡辺",2,22,"現況を報告します。ドック側の基礎工事は先週金曜に完了し、検査も一回で通りました。シャッターの部材は月曜に入荷済みで、取付は水曜から金曜の三日間を見ています。一方で、搬入路の舗装は雨の影響で二日遅れており、養生期間を考えると当初の計画より三日ほど後ろ倒しになります。警備室の移設については、配線工事の業者が来週しか空いておらず、こちらも調整中です。資材置き場の仮設フェンスは設置済みで、通行証の発行も昨日までに全員分そろっています。全体としては、月末の引き渡し目標に対して予備日が二日残っている計算で、致命的な遅れではありませんが、これ以上の天候悪化があると厳しくなります。"],
["佐藤",3,6,"ありがとう。搬入口のシャッター工事は予定どおりですか。"],
["渡辺",2,5,"はい、来週火曜に完了予定です。"],
["高橋",40,14,"すみません、少し遅れました。フォークリフトの点検記録を確認したのですが、先月分のサイン漏れが二件ありました。"],
["伊藤",1,2,"了解です。"],
["渡辺",1,3,"助かります。"],
["佐藤",2,5,"サイン漏れは誰の分ですか。"],
["高橋",1,8,"夜勤の担当者分です。本人に今日中に確認してもらいます。"],
["佐藤",180,7,"休憩を挟みました。再開します。次は立入検査の立会い範囲です。伊藤さん、お願いします。"],
["伊藤",2,26,"検査の立会い範囲について説明します。今回の立入検査では、まず搬入口まわりの安全設備、具体的にはインターホン、非常停止ボタン、誘導灯の三点が重点的に見られます。次に、シャッターの開閉動作と障害物センサーの反応が実際に動かして確認されます。書類側では、点検記録の原本と、工事中の写真記録、それと警備室移設に伴う配線図の最新版が必要です。写真記録については、先月分の一部に日付の入っていないものが混ざっているので、検査までに撮り直すか、撮影日時を証明できる形で補足資料を付ける必要があります。当日は私と渡辺さんで対応し、佐藤さんには全体の進行をお願いしたいと考えています。質疑はその場で答えられる範囲で答え、持ち帰りになった項目は翌営業日までに回答する段取りです。"],
["渡辺",2,3,"なるほど。"],
["佐藤",1,4,"質問はありますか。"],
[null,2,6,"その件は先週の資料の三ページ目に載っています。"],
["高橋",1,2,"はい。"],
["佐藤",1,3,"では次に進みます。"],
["渡辺",1,2,"一点だけ。"],
["佐藤",1,2,"どうぞ。"],
["渡辺",1,6,"警備室の鍵の受け渡しは当日で良いですか。"],
["伊藤",1,4,"当日で大丈夫です。"],
["佐藤",720,7,"お待たせしました。先方の担当者が到着したので、最後の確認に入ります。"],
["高橋",2,12,"先方からは、引き渡し日の候補を二つ出してほしいと依頼がありました。"],
["渡辺",2,18,"候補日は、予備日を残すなら二十六日と二十八日が現実的だと思います。二十六日は舗装の養生明け直後なので、余裕を見るなら二十八日が無難です。"],
["佐藤",2,5,"では両方出しましょう。"],
[null,3,6,"二十八日だと警備の手配が間に合うか微妙です。"],
["伊藤",1,6,"警備会社には今日中に確認します。"],
["高橋",2,3,"お願いします。"],
["佐藤",2,9,"他に懸念はありますか。なければ次回日程を決めます。"],
["渡辺",1,6,"次回は検査の前日が良いと思います。"],
["伊藤",1,3,"賛成です。"],
["高橋",1,3,"私も大丈夫です。"],
["佐藤",2,6,"では前日の午前十時からで確定します。"],
["渡辺",2,5,"資料は前々日までに共有します。"],
["佐藤",1,4,"ありがとうございます。"],
["伊藤",2,7,"写真の撮り直しは私が担当します。"],
["高橋",1,5,"点検記録のサインも今日中に揃えます。"],
["渡辺",2,3,"了解です。"],
["佐藤",2,6,"では、本日は以上です。お疲れさまでした。"]
];
function buildLong(){
  var out = [], t = 0;
  LONG_TURNS.forEach(function(r){
    t += r[1];
    var start = t; t += r[2];
    out.push({start:start, end:t, speaker:r[0], text:r[3]});
  });
  return out;
}

function buildTurns(turns){
  var out = [], t = 0;
  turns.forEach(function(r){
    t += r[1];
    var start = t; t += r[2];
    out.push({start:start, end:t, speaker:r[0], text:r[3]});
  });
  return out;
}

var TURNS_STANDUP = [
["田中",0,4,"おはようございます。朝の確認を始めます。15分で終わらせましょう。"],
["佐々木",1,6,"おはようございます。昨日は注文画面の文言を直して、確認に出しました。"],
["佐々木",1,5,"今日は一覧画面の並び順を直します。午前中に終わる見込みです。"],
["鈴木",1,7,"おはようございます。昨日は問い合わせが3件あり、2件は返信済みです。残り1件は今日の午前中に返します。"],
["高木",1,4,"おはようございます。昨日は新しいパソコンの設定をしていました。"],
["高木",25,8,"すみません、画面の共有が遅れました。今日は設定の続きと、明日の打合せ資料を作ります。"],
["田中",1,5,"困っていることはありますか。"],
["鈴木",1,6,"返信文の確認をどなたかにお願いしたいです。5分ほどで済みます。"],
["佐々木",1,3,"私が見ます。終わったら声をかけます。"],
["田中",1,4,"ありがとうございます。では、今日もよろしくお願いします。"]
];

var TURNS_UNDECIDED = [
["高野",0,6,"では、来月の全体会議の日程を決めたいと思います。候補は三つあります。"],
["田村",2,5,"私は第一週が良いと思います。月末は締めで忙しいので。"],
["岡田",2,5,"第二週だと出張と重なります。第三週はどうでしょう。"],
["高野",45,4,"……うーん、第三週は会場が取れるかどうか。"],
["田村",2,6,"会場は先に押さえてから決める手もありますが。"],
["岡田",120,5,"すみません、考えていました。そもそも、全体会議の目的から確認しませんか。"],
["高野",3,6,"目的は上期の振り返りと下期の方針共有です。それは変わりません。"],
["田村",2,4,"では日程は、やはり第一週か第三週かですね。"],
["岡田",75,6,"……どちらでも私は大丈夫です。皆さんの都合で決めてください。"],
["高野",2,5,"それだと決まらないので、今日は候補を二つに絞って持ち帰りましょう。"],
["田村",1,3,"分かりました。"],
["岡田",1,4,"来週の同じ時間に、続きをやります。"]
];

var TURNS_SUPPORT = [
["佐藤",0,5,"お電話ありがとうございます。サポート担当の佐藤です。"],
["村上",1,6,"あの、昨日届いた炊飯器なんですが、電源が入らなくて。"],
["佐藤",1,5,"ご不便をおかけし申し訳ございません。型番をお伺いできますか。"],
["村上",2,4,"ええと、底に書いてありますね。RC-10です。"],
["佐藤",1,6,"ありがとうございます。在庫と保証の状況を確認しますので、少々お待ちください。"],
["佐藤",35,7,"お待たせしました。保証期間内ですので、無償で交換できます。明日、集荷に伺います。"],
["村上",1,4,"助かります。箱は取ってあります。"],
["佐藤",1,6,"では元の箱に入れておいてください。伝票はドライバーが持参します。"],
["村上",1,3,"分かりました。ありがとうございます。"],
["佐藤",1,5,"新しいものは明後日に届きます。ほかにご不明な点はありますか。"],
["村上",1,3,"いえ、大丈夫です。ありがとうございました。"]
];

var TURNS_INTERVIEW = [
["中村",0,5,"本日はお越しいただきありがとうございます。まず自己紹介をお願いします。"],
["林",1,8,"林と申します。前職では小売店の在庫管理を5年担当しました。数字を扱う仕事が好きで、毎月の棚卸しを担当していました。"],
["小林",1,5,"当社に応募した理由を教えてください。"],
["林",20,7,"御社の、現場の声を聞いて道具を作る姿勢に惹かれました。自分の経験が活きると感じたからです。"],
["中村",1,5,"長所と短所を一つずつ挙げるとしたら。"],
["林",1,7,"長所は段取りを考えることです。短所は、考えすぎて初動が遅くなることがあります。"],
["小林",1,4,"その短所には、どう対処していますか。"],
["林",1,6,"まず小さく始めて、途中で直すようにしています。最近は意識して早く手を動かします。"],
["中村",1,4,"ありがとうございます。何か質問はありますか。"],
["林",1,5,"配属先のチームの人数と、一日の流れを教えていただけますか。"]
];

var TURNS_FAMILY = [
["ハル",0,5,"もしもし、見える？ 週末、うちに来るって聞いたよ。"],
["ミキ",1,5,"見えてますよ。土曜の11時ごろに着く予定です。お昼は一緒に食べましょう。"],
["ソラ",1,3,"おばあちゃん、庭のトマト、赤くなった？"],
["ハル",1,6,"なったよ。あんたの分を取っておくからね。電車の乗り換えは大丈夫？"],
["ミキ",65,6,"ごめんなさい、お湯が沸いたので少し外してました。乗り換えは1回だけです。"],
["ソラ",1,4,"ぼく、すごろく持っていく。おばあちゃんとやる。"],
["ハル",1,5,"いいねえ。じゃあ、おやつはプリンにしようか。"],
["ミキ",1,5,"帰りは日曜の4時の電車にします。駅まで送らなくて大丈夫ですよ。"],
["ハル",1,4,"分かった。気をつけて来るんだよ。"],
["ソラ",1,2,"はーい、ばいばい。"],
["ミキ",1,3,"では土曜に。ばいばい。"]
];

var TURNS_DINNER = [
["サチコ",0,4,"今夜の夕飯、何がいい？ 冷蔵庫に鶏肉とキャベツがあるよ。"],
["ユイ",1,3,"カレーがいい！ 昨日の残りじゃないやつ。"],
["ケンジ",1,4,"カレーは先週も食べたぞ。鍋はどうだ。"],
["サチコ",1,4,"鍋の材料は白菜がないなあ。買いに行く？"],
["ユイ",1,3,"寒いから鍋がいい。カレーは明日。"],
["ケンジ",40,5,"冷蔵庫を見てきた。白菜は奥に半分あった。あと豆腐もある。"],
["サチコ",1,4,"じゃあ今夜は鍋で決まり。締めはうどんね。"],
["ユイ",1,2,"やった！"],
["ケンジ",1,4,"味は味噌と醤油、どっちにする。"],
["サチコ",1,3,"今日は味噌で。ユイ、テーブルを拭いておいて。"],
["ユイ",1,2,"はーい。"]
];

var TURNS_HOSPITAL = [
["受付",0,4,"おはようございます。予約のお名前をお願いします。"],
["大田",1,4,"大田です。10時の予約です。保険証を忘れてしまって。"],
["受付",1,5,"大丈夫です。本日は自費でお預かりし、次回お持ちいただければ精算します。"],
["大田",1,3,"助かります。今日は膝の診察です。"],
["受付",1,6,"少々お待ちください。予約の空きと診察の順番を確認します。"],
["受付",30,6,"お待たせしました。10時20分ごろのご案内になります。問診票の記入をお願いします。"],
["大田",1,3,"分かりました。ペンはありますか。"],
["受付",1,3,"こちらをお使いください。書き終わったら受付にお戻しください。"],
["大田",1,2,"ありがとうございます。"],
["受付",1,4,"椅子にかけてお待ちください。お名前をお呼びします。"]
];

var TURNS_MOVING = [
["石川",0,5,"お電話ありがとうございます。引越の石川運送です。"],
["森",1,5,"来月の15日に、2LDKから一軒家へ引っ越したいのですが。"],
["石川",1,5,"ありがとうございます。お荷物の量をお伺いします。大型の家具はありますか。"],
["森",1,6,"冷蔵庫と洗濯機、ベッドが2つ、本棚が3つです。段ボールは40箱くらいかと。"],
["石川",1,6,"承知しました。2トン車1台と作業員3名で足りる見込みです。トラックの空きを確認します。"],
["石川",25,7,"お待たせしました。15日は午前便が空いています。お見積もりは税込みで12万8千円です。"],
["森",1,4,"思ったより高いですね。平日だと安くなりますか。"],
["石川",1,6,"13日の木曜日でしたら、税込み10万5千円になります。午後便ならさらに5千円お安くできます。"],
["森",1,4,"午後便でお願いしたいです。段ボールはいただけますか。"],
["石川",1,5,"20箱まで無料でお届けします。追加は1箱110円です。"],
["森",1,3,"では13日の午後便で予約します。"],
["石川",1,5,"ありがとうございます。明日、確認のお電話をいたします。"]
];

var TURNS_FOLKTALE = [
["語り手",0,7,"むかしむかし、山のふもとの村に、炭焼きのおじいさんとおばあさんが住んでいました。"],
["爺",1,5,"ばあさん、今日は山で不思議なことがあったぞ。"],
["婆",1,3,"まあ、何があったのさ。"],
["爺",1,7,"罠にかかった子狐を助けてやったら、振り返って三度頭を下げたんだ。"],
["語り手",1,6,"その夜のことでした。戸をとんとんと叩く音がしました。"],
["婆",30,4,"……こんな夜更けに、誰じゃろう。"],
["爺",1,4,"開けてみよう。寒かろうて。"],
["語り手",1,7,"戸の外には、小さな女の子が立っていました。雪まみれで、震えていました。"],
["婆",1,5,"まあまあ、早く入りなさい。囲炉裏にあたりなさい。"],
["爺",1,5,"名前はなんと言うんだい。"],
["語り手",1,8,"女の子は『こん』とだけ言って、にっこり笑いました。それから、三人の暮らしが始まりました。"],
["語り手",2,5,"つづきはまた明日。おやすみなさい。"]
];

var TURNS_DETECTIVE = [
["白井",0,5,"先生、昨夜の倉庫の鍵は内側から掛かっていました。密室です。"],
["黒田",1,5,"窓はどうだった。雨戸と鍵の状態は。"],
["白井",1,5,"窓の鍵も掛かっていました。でも、換気口の網が外れかけていて。"],
["黒田",1,6,"換気口の大きさは。人一人が通れる幅ではないはずだ。"],
["白井",1,4,"30センチほどです。大人は無理ですね。"],
["黒田",60,5,"……いや、通すのは人ではない。紐だ。鍵は紐で外から掛けられる。"],
["白井",1,4,"紐ですか。どうやって。"],
["黒田",1,7,"鍵のつまみに紐を掛け、換気口から引く。最後に紐を引けば、証拠は外に残らない。"],
["白井",1,5,"では犯人は、倉庫の裏手に回れた人物ということですね。"],
["黒田",1,6,"そのとおり。裏手の足跡は、雨で消える前に写真に収めたか。"],
["白井",1,3,"はい、全部撮ってあります。"]
];

var DATASETS = {
  short: { label:"短い会議", cues: parseVTT(VTT),
           note:"短い会議：3人、6発話、5分の間1つ、発言者不明1行。" },
  long:  { label:"長い会議", cues: buildLong(),
           note:"長い会議：4人、40発話。相づちの短文から約330字の長文まで、長さの違う発話を混ぜてあります。間は40秒／3分／12分の3つ、発言者不明2行。" },
  standup: { label:"朝のスタンドアップ", cues: buildTurns(TURNS_STANDUP),
             note:"朝のスタンドアップ：4人、10発話。画面共有を待つ25秒の間が1つあります。" },
  undecided: { label:"決まらない会議", cues: buildTurns(TURNS_UNDECIDED),
               note:"決まらない会議：3人、12発話。45秒／2分／75秒の沈黙が3つあり、結論は持ち越しになります。" },
  support: { label:"電話の問い合わせ対応", cues: buildTurns(TURNS_SUPPORT),
             note:"電話の問い合わせ対応：2人、11発話。確認のため35秒お待ちいただく間が1つあります。" },
  interview: { label:"面接の自己紹介", cues: buildTurns(TURNS_INTERVIEW),
               note:"面接の自己紹介：3人、10発話。難しい質問に考える20秒の間が1つあります。" },
  family: { label:"家族のビデオ通話", cues: buildTurns(TURNS_FAMILY),
            note:"家族のビデオ通話：3人、11発話。お湯が沸いて席を外す1分5秒の間が1つあります。" },
  dinner: { label:"夕飯の献立会議", cues: buildTurns(TURNS_DINNER),
            note:"夕飯の献立会議：3人、11発話。冷蔵庫を確認しに行く40秒の間が1つあります。" },
  hospital: { label:"病院の受付", cues: buildTurns(TURNS_HOSPITAL),
              note:"病院の受付：2人、10発話。順番を確認する30秒の間が1つあります。" },
  moving: { label:"引っ越しの見積もり電話", cues: buildTurns(TURNS_MOVING),
            note:"引っ越しの見積もり電話：2人、12発話。見積もりは12万8千円と10万5千円。トラックの空きを確認する25秒の間が1つあります。" },
  folktale: { label:"昔話の語り", cues: buildTurns(TURNS_FOLKTALE),
              note:"昔話の語り：3人、12発話。戸を叩く音のあとに30秒の間が1つあります。" },
  detective: { label:"探偵と助手の推理", cues: buildTurns(TURNS_DETECTIVE),
               note:"探偵と助手の推理：2人、11発話。探偵が考え込む60秒の沈黙が1つあります。" }
};

/* ============ 再生スケジュール（圧縮） ============
   表示時間は「文字数」で決める：0.4秒 ＋ 1文字あたり0.018秒、下限0.5秒・上限3.0秒。
   （旧版は実時間×SPEED だったが、長い会議では実時間と文字数がずれるため、
    読む時間に寄せた規則へ統一した。短い会議の全長は旧版とほぼ同じになる。）
   間：3秒以下は 0.3 秒の小休止、3秒超は「間の印」を出す（10秒超は 1.5 秒、それ以外は 0.7 秒見せる。飛ばさない）。 */
var GAP_LONG = 10, KEEP_FRESH = 8;
function charDur(text){ return Math.min(3.0, Math.max(0.5, 0.4 + text.length * 0.018)); }
function buildSteps(cues){
  var steps = [];
  cues.forEach(function(c, i){
    if (i>0){
      var g = c.start - cues[i-1].end;
      if (g > 3) steps.push({type:"gap", gapSec:g, dur: g>GAP_LONG ? 1.5 : 0.7});
      else steps.push({type:"gap", gapSec:g, dur:0.3});
    }
    steps.push({type:"cue", cue:c, dur:charDur(c.text)});
  });
  return steps;
}

var stage = document.getElementById("stage");
var clockEl = document.getElementById("clock");
var fillEl = document.getElementById("fill");
var trackEl = document.getElementById("track");
var dataNoteEl = document.getElementById("dataNote");
var tracknoteEl = document.getElementById("tracknote");

var cur = null; /* {key, cues, steps, total, speakers, totalPlay} */
function fmt(s){ var m=Math.floor(s/60), ss=Math.floor(s%60); return (m<10?"0":"")+m+":"+(ss<10?"0":"")+ss; }
function gapLabel(gapSec){
  if (gapSec >= 60){
    var m = Math.floor(gapSec/60), s = gapSec % 60;
    return m + "分" + (s ? s + "秒" : "") + "の沈黙";
  }
  return gapSec + "秒の沈黙";
}
function loadData(key){
  var d = DATASETS[key];
  var speakers = [];
  d.cues.forEach(function(c){ if (c.speaker && speakers.indexOf(c.speaker)<0) speakers.push(c.speaker); });
  var steps = buildSteps(d.cues);
  cur = { key:key, cues:d.cues, steps:steps, speakers:speakers,
          total: d.cues.length ? d.cues[d.cues.length-1].end : 0,
          totalPlay: steps.reduce(function(a,s){return a+s.dur;},0) };
  /* 進捗バー：全ての間（3秒超）を斜線区間として実時間軸へ置く */
  trackEl.querySelectorAll(".gapseg").forEach(function(e){ e.remove(); });
  d.cues.forEach(function(c, i){
    if (i===0) return;
    var g = c.start - d.cues[i-1].end;
    if (g > 3){
      var seg = document.createElement("div");
      seg.className = "gapseg";
      seg.style.left = (d.cues[i-1].end/cur.total*100)+"%";
      seg.style.width = (g/cur.total*100)+"%";
      trackEl.insertBefore(seg, fillEl);
    }
  });
  var gaps = [];
  d.cues.forEach(function(c, i){ if (i>0){ var g=c.start-d.cues[i-1].end; if (g>3) gaps.push(g); } });
  dataNoteEl.textContent = d.note;
  tracknoteEl.textContent = "バーは実時間軸です。斜線の区間が沈黙（" +
    (gaps.length ? gaps.map(gapLabel).join("、") : "なし") +
    "／全 " + fmt(cur.total) + "）。再生は圧縮していますが、間は飛ばさず印で見せます。再生の全長は約 " +
    Math.round(cur.totalPlay) + " 秒です。";
  var dsel = document.getElementById("dataSel");
  if (dsel && dsel.value !== key) dsel.value = key;
  reset();
}

function sideOf(c){
  if (!c.speaker) return "center";
  var idx = cur.speakers.indexOf(c.speaker);
  return idx % 2 === 1 ? "right" : "left";
}
/* shout（破裂形）／electronic（角落とし）の下地 SVG。実ストローク。
   形は吹き出しの実寸（px）から JS で生成する：トゲの谷の深さは大きさによらず
   12px 一定に保ち、CSS の余白（縦36px・横50px）が必ず上回る＝字は常に安全域の中。
   （viewBox を引き伸ばす方式だと、背の高い吹き出しで谷が深くなり字に掛かるため） */
var BUBSVG = '<svg class="bubsvg" preserveAspectRatio="none" aria-hidden="true">'
  + '<polygon class="shape shape-burst" points=""/>'
  + '<polygon class="shape shape-elec" points=""/>'
  + '</svg>';
function burstPoints(w, h){
  var D = 12, step = 46, pts = [];
  function edge(x0,y0,x1,y1,nx,ny){
    var len = Math.hypot(x1-x0, y1-y0), n = Math.max(2, Math.round(len/step));
    for (var i=0;i<n;i++){
      var t = i/n; pts.push((x0+(x1-x0)*t).toFixed(1) + "," + (y0+(y1-y0)*t).toFixed(1));
      var tm = (i+0.5)/n; pts.push((x0+(x1-x0)*tm+nx*D).toFixed(1) + "," + (y0+(y1-y0)*tm+ny*D).toFixed(1));
    }
  }
  edge(0,0,w,0,0,1); edge(w,0,w,h,-1,0); edge(w,h,0,h,0,-1); edge(0,h,0,0,1,0);
  return pts.join(" ");
}
function elecPoints(w, h){
  var C = 16;
  return C+",0 "+w+",0 "+w+","+(h-C)+" "+(w-C)+","+h+" 0,"+h+" 0,"+C;
}
function shapeBubble(b){
  var svg = b.querySelector(".bubsvg");
  if (!svg) return;
  var w = b.offsetWidth, h = b.offsetHeight;
  if (!w || !h) return;
  svg.setAttribute("viewBox", "0 0 " + w + " " + h);
  svg.querySelector(".shape-burst").setAttribute("points", burstPoints(w, h));
  svg.querySelector(".shape-elec").setAttribute("points", elecPoints(w, h));
}
function shapeAll(){ stage.querySelectorAll(".bubble").forEach(shapeBubble); }
/* 舞台の管理：直近 KEEP_FRESH 件より前を薄くする（間の印も数える） */
function ageOld(){
  var kids = stage.children;
  for (var i=0;i<kids.length;i++){
    kids[i].classList.toggle("aged", i < kids.length - KEEP_FRESH);
  }
}
function addBubble(c){
  var row = document.createElement("div");
  row.className = "row " + sideOf(c);
  var b = document.createElement("div");
  b.className = "bubble" + (c.speaker ? "" : " unknown");
  b.insertAdjacentHTML("afterbegin", BUBSVG);
  var who = document.createElement("span");
  who.className = "who";
  who.textContent = c.speaker ? c.speaker : "[不明]";
  b.appendChild(who);
  b.appendChild(document.createTextNode(c.text));
  row.appendChild(b);
  stage.appendChild(row);
  shapeBubble(b);
  ageOld();
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ row.classList.add("show"); }); });
  return row;
}
function addGapMark(gapSec){
  var el = document.createElement("div");
  el.className = "gapmark";
  el.innerHTML = "間に <b>" + gapLabel(gapSec) + "</b>";
  stage.appendChild(el);
  ageOld();
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ el.classList.add("show"); }); });
  return el;
}

/* スタイル切替：stage の data-style を変えるだけ。全吹き出しへ即時に効く（再生中も可） */
function setStyle(name){
  stage.setAttribute("data-style", name);
  document.querySelectorAll("[data-style-btn]").forEach(function(b){
    b.setAttribute("aria-pressed", b.getAttribute("data-style-btn")===name ? "true" : "false");
  });
  shapeAll();
  stage.scrollTop = stage.scrollHeight;
}
window.addEventListener("resize", shapeAll);
document.getElementById("styleBar").addEventListener("click", function(e){
  var b = e.target.closest("[data-style-btn]");
  if (b) setStyle(b.getAttribute("data-style-btn"));
});
document.getElementById("dataSel").addEventListener("change", function(e){
  if (e.target.value !== cur.key) loadData(e.target.value);
});

var timer = null, stepIdx = 0, playing = false;
var playBtn = document.getElementById("playBtn");
function setBtn(){ playBtn.textContent = playing ? "❚❚ 止める" : (stepIdx>=cur.steps.length ? "↺ もう一度" : "▶ 再生"); }
function advance(){
  if (stepIdx >= cur.steps.length){ playing=false; setBtn(); return; }
  var s = cur.steps[stepIdx++];
  if (s.type === "cue"){ addBubble(s.cue); }
  else if (s.gapSec > 3){ addGapMark(s.gapSec); }
  /* 時計とバーは実時間軸で進める */
  var rt = (s.type==="cue") ? s.cue.end :
    (stepIdx<cur.steps.length && cur.steps[stepIdx].cue ? cur.steps[stepIdx].cue.start : parseFloat(clockEl.dataset.rt||"0"));
  clockEl.dataset.rt = rt;
  clockEl.textContent = fmt(rt) + " / " + fmt(cur.total);
  fillEl.style.width = (rt/cur.total*100) + "%";
  stage.scrollTop = stage.scrollHeight;
  timer = setTimeout(advance, s.dur*1000);
}
function play(){
  if (playing){ clearTimeout(timer); playing=false; setBtn(); return; }
  if (stepIdx >= cur.steps.length) reset();
  playing = true; setBtn(); advance();
}
function reset(){
  clearTimeout(timer); playing=false; stepIdx=0;
  stage.innerHTML=""; fillEl.style.width="0%";
  clockEl.dataset.rt = 0;
  clockEl.textContent = "00:00 / " + fmt(cur.total); setBtn();
}
playBtn.addEventListener("click", play);
document.getElementById("resetBtn").addEventListener("click", reset);

loadData("short");

/* 検証・スクリーンショット用の口（通常利用では使わない） */
window.__proto = {
  get cues(){ return cur.cues; },
  get steps(){ return cur.steps; },
  get totalPlay(){ return cur.totalPlay; },
  get dataKey(){ return cur.key; },
  setStyle: setStyle,
  setData: function(key){ loadData(key); },
  showUpTo: function(n){ reset(); var c=0;
    for (var i=0;i<cur.steps.length && c<n;i++){ var s=cur.steps[i];
      if (s.type==="cue"){ addBubble(s.cue); c++; }
      else if (s.gapSec>3 && c<n){ addGapMark(s.gapSec); } }
    stage.querySelectorAll(".row,.gapmark").forEach(function(e){e.classList.add("show");});
    var last = null; cur.cues.forEach(function(cc,i){ if (i<n) last = cc; });
    if (last){ clockEl.dataset.rt = last.end; clockEl.textContent = fmt(last.end) + " / " + fmt(cur.total);
      fillEl.style.width = (last.end/cur.total*100) + "%"; }
    stage.scrollTop = stage.scrollHeight;
  },
  showCue: function(idx){ reset(); addBubble(cur.cues[idx]);
    stage.querySelectorAll(".row").forEach(function(e){e.classList.add("show");}); },
  showGapAt: function(k){ reset(); var seen=0;
    for (var i=0;i<cur.steps.length;i++){ var s=cur.steps[i];
      if (s.type==="cue"){ addBubble(s.cue); }
      else if (s.gapSec>3){ seen++; addGapMark(s.gapSec); if (seen>=k) break; } }
    stage.querySelectorAll(".row,.gapmark").forEach(function(e){e.classList.add("show");});
    stage.scrollTop = stage.scrollHeight;
  },
  longestIdx: function(){ var bi=0; cur.cues.forEach(function(c,i){ if (c.text.length>cur.cues[bi].text.length) bi=i; }); return bi; },
  showEnd: function(){ this.showUpTo(cur.cues.length); }
};
/* prefers-reduced-motion の時は自動再生しない（元々しない）。動きは CSS で消える。 */

(function () {
  var KEY = "keifu-mode", ORDER = ["system", "light", "dark"];
  var btn = document.getElementById("modeBtn");
  if (!btn) return;
  function apply(m) {
    document.documentElement.setAttribute("data-mode", m);
    btn.textContent = "mode: " + m;
  }
  var cur = "system";
  try { cur = localStorage.getItem(KEY) || "system"; } catch (e) {}
  if (ORDER.indexOf(cur) < 0) cur = "system";
  apply(cur);
  btn.addEventListener("click", function () {
    cur = ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length];
    try { localStorage.setItem(KEY, cur); } catch (e) {}
    apply(cur);
  });
})();
