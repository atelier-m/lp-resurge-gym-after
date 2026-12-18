RESURGE — AFTER / ナビゲーション・予約CTA実装版

■ VS Codeで開く場合
ZIPを展開し、resurge-after フォルダ全体をVS Codeで開きます。
index.html をブラウザで開くと、画像・CSS・JavaScript込みのLPを確認できます。
VS CodeのLive Server拡張機能を使用しても確認できます。

■ ファイル構成
index.html                  HTML・セクション構成
css/style.css               共通・デスクトップ用スタイル
css/responsive.css          タブレット・スマートフォン用スタイル
js/navigation.js            固定ナビ、開閉メニュー、右下予約CTAの表示制御
images/                     WebP画像18点

■ 表示仕様
Heroが画面上端を通過したら固定ナビが表示されます。
Footerが画面内に入ったら固定ナビ・右下予約CTAが非表示になります。
デスクトップ・タブレットではヘッダーに予約ボタンを配置。
スマートフォン（767px以下）では予約ボタンを右下に固定し、ヘッダーとの重複をなくしています。
Heroと最終キャンペーンには、それぞれ既存の予約ボタンがあります。

■ GitHubで管理する場合
Beforeの既存リポジトリはそのまま維持し、新規リポジトリ lp-resurge-gym-after を作成する案です。
新規リポジトリのルートには resurge-after フォルダの中身を置きます。
GitHub Pagesをmainブランチのルートから公開すると、BeforeとAfterのURLを分けて管理できます。
現時点ではリポジトリ作成・公開は行っていません。

■ 備考
FAQはHTMLのdetails/summaryで開閉。
予約ボタンは対応ブラウザでデモ案内のpopoverを開く仕様です。
架空の施設の自主制作サイトであり、実際の予約・キャンペーンではありません。
