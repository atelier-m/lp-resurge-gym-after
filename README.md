# RESURGE

PRIVATE EXECUTIVE GYM
Design & Development by Atelier-Mer

![RESURGE](images/preview.webp)

## プロジェクト概要

経営者をターゲットとした、完全個室パーソナルジムの自主制作LPです。

以前制作したLPをもとに、デザイン・ページ構成・掲載内容・予約導線を見直し、リニューアルしました。

- 公開日：2026年12月20日
- 最終更新日：2026年12月25日
- 制作区分：自主制作
- 担当範囲：企画・構成・Webデザイン・コーディング

## 公開サイト

- [After｜リニューアル後](https://atelier-m.github.io/lp-resurge-gym-after/)
- [Before｜リニューアル前](https://atelier-m.github.io/lp-resurge-gym/)

## デザイン・設計

ブラック、シャンパンゴールド、アイボリーを基調に、トレーニングの力強さとプライベートジムの高級感を表現しました。

写真を大きく配置し、文字の強弱や余白、セクションごとの背景色によってページ全体にメリハリをつけています。

施設やサービスの特徴、料金、担当トレーナー、無料体験の流れなど、入会を検討する際に必要な情報を順に確認できる構成にしました。

予約ボタンは各デバイスでの操作性を考慮し、閲覧位置に応じて表示を切り替えています。

## 使用技術

- HTML5
- CSS3
- JavaScript（Vanilla JS）

## 制作環境

- Visual Studio Code
- Adobe Photoshop
- Git / GitHub
- GitHub Pages

## 主な実装内容

### レスポンシブ対応

- PC・タブレット・スマートフォンへの対応
- 画面幅に応じたレイアウト・文字サイズ・余白の調整
- picture要素による画像の切り替え
- CSS Grid / Flexboxによるレイアウト

### ナビゲーション・予約導線

- スクロール位置に応じた固定ナビゲーションの表示制御
- ハンバーガーメニューの開閉
- スマートフォン用固定予約ボタン
- 予約ボタンの重複を防ぐ表示制御
- Popover APIによる予約デモ案内

### アニメーション

- Heroの画像・テキストの表示演出
- スクロールに連動した表示アニメーション
- IntersectionObserverによる表示タイミングの制御
- clip-pathを使用した画像の表示演出
- HTMLImageElement.decode()を利用した画像の描画準備

### アクセシビリティ

- セマンティックHTML
- キーボード操作への対応
- メニュー開閉時のフォーカス制御
- inert属性による非表示要素の操作制限
- スキップリンク
- 画像の代替テキスト
- prefers-reduced-motionへの対応
- details / summaryによるFAQの開閉

### パフォーマンス・SEO

- WebP形式による画像の軽量化
- 画像の遅延読み込み
- fetchpriorityによる主要画像の読み込み優先度指定
- 画像サイズの指定によるレイアウトシフトの抑制
- defer属性によるJavaScriptの実行制御
- title・meta descriptionの設定
- canonicalの設定
- OGP・X（Twitter）カードの設定
- SVGファビコン

## Lighthouse

公開サイトでの測定結果です。

| 項目           | スコア |
| -------------- | -----: |
| Performance    |    100 |
| Accessibility  |     97 |
| Best Practices |    100 |
| SEO            |    100 |

※ 測定結果は実行環境や通信状況によって変動します。

## ディレクトリ構成

```text
lp-resurge-gym-after/
├── index.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animation.css
├── js/
│   ├── navigation.js
│   └── animation.js
├── images/
└── README.md
```

| ファイル       | 内容                              |
| -------------- | --------------------------------- |
| index.html     | ページ構成・掲載内容              |
| style.css      | 基本デザイン・共通スタイル        |
| responsive.css | レスポンシブ対応                  |
| animation.css  | アニメーションスタイル            |
| navigation.js  | ナビゲーション・予約ボタンの制御  |
| animation.js   | アニメーションの表示制御          |
| images/        | サイト内画像・OGP画像・ファビコン |

## ローカル環境での確認

プロジェクトフォルダをVisual Studio Codeで開き、
index.htmlをブラウザで表示すると確認できます。

Live Serverを使用した動作確認にも対応しています。

## 注意事項

本サイトは架空のパーソナルジムを想定した自主制作作品です。

掲載している施設、人物、プロフィール、料金、サービス、
キャンペーンは架空の設定です。

予約ボタンはデモ仕様であり、実際の予約受付や決済機能はありません。

## 制作

**Atelier-Mer（アトリエメール）**

企画・構成・Webデザイン・コーディング
