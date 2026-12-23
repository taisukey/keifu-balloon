# Security Policy

## Supported versions

Only the latest state of keifu-balloon receives security fixes. This is a
small prototype maintained by one person, so fixes land as new commits
rather than as backports.

## Reporting a vulnerability

Please report security issues privately through GitHub's private
vulnerability reporting: open the **Security** tab of this repository and
choose **Report a vulnerability**. That keeps the details between you and
the maintainer until a fix is out.

Please do not open a public issue for a security problem.

When you report, it helps to include:

- What you found and where (file, function, or input)
- A minimal example that shows the problem, if you have one
- What you expected to happen instead

## What to expect

- An acknowledgement within about a week. This project is maintained in
  spare time, so replies can be slow, but every report is read.
- If the report is valid, a fix and a note in the commit history. Credit
  is given unless you would rather stay anonymous.
- If it is not a security issue, an explanation of why, and the
  conversation can move to a public issue.

## Scope

keifu-balloon is a static single-file HTML page plus prototype scripts.
It runs entirely in the user's browser or on the user's machine, with no
server component, no accounts, and no telemetry. Reports about the code
in this repository are in scope.

---

# セキュリティポリシー

## サポート対象

セキュリティ修正は keifu-balloon の最新の状態にのみ入ります。
一人で保守している小さな試作のため、修正は旧版への移植ではなく
新しいコミットとして出します。

## 脆弱性の報告

セキュリティの問題は、GitHub の非公開報告（private vulnerability
reporting）で知らせてください。このリポジトリの **Security** タブから
**Report a vulnerability** を選ぶと、修正が出るまで内容は報告者と
保守者の間だけに留まります。

セキュリティの問題を公開 Issue に書かないでください。

報告の際は、次の情報があると助かります。

- 何を、どこで見つけたか（ファイル、関数、入力など）
- 問題を示す最小の例（あれば）
- 本来どうなるべきだったか

## 対応の目安

- 1週間ほどで受領の返事をします。余暇の保守のため返信は遅れることが
  ありますが、報告はすべて読みます。
- 妥当な報告であれば、修正し、コミット履歴に記します。匿名を希望しない
  限り、報告者として名前を載せます。
- セキュリティの問題でない場合は、その理由を説明し、話は公開 Issue へ
  移せます。

## 対象範囲

keifu-balloon は静的な HTML 1枚と試作用スクリプトの集まりです。
利用者のブラウザ、または利用者の機械の中だけで動き、サーバー、
アカウント、テレメトリのいずれも持ちません。対象はこのリポジトリの
コードです。
