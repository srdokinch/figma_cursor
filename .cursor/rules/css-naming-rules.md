---
description: CSS/SCSSのクラス命名規則（独自BEM＋接頭辞ルール）
globs: "**/*.{css,scss,sass,html,jsx,tsx}"
---

# CSS/SCSS クラス命名規則

## 1. 基本的な命名規則

【接頭辞】【block】【element】【modifier】を**ハイフン1つ（`-`）**で繋げて命名します。
※【element】【modifier】が無い場合は、そのまままるっと端折ります。

### 単語の結合（キャメルケース）
`block`、`element`、`modifier` の各要素内で、2つ以上の文言・名称がある場合は、**キャメルケース（例: fontSize, topInfo, accessMap）**で繋いで命名します。
ページを構成する要素をこの3つのどれかに当てはめてクラス名をつけます。

---

## 2. 【接頭辞】の種類と使い分け

コンポーネントのタイプや粒度に合わせて、必ず以下の4種類の接頭辞のいずれかから開始してください。

| 接頭辞 | 名称 | 概要・役割 |
| :--- | :--- | :--- |
| `l-` | Layout | 共通レイアウトに関するモジュール（ヘッダー、フッターなど） |
| `u-` | Utility | 最小粒度のスタイルモジュール（※命名規則が特殊、後述） |
| `c-` | Component | 共通汎用レイアウトに関するモジュール（ボタンなど） |
| `p-` | Project | 主にその画面でしか使用されない大きめのモジュール |

---

## 3. 【block・element・modifier】の定義

- **`Block`**: 大きな括り・ブロック
- **`Element`**: ブロック内の要素
- **`Modifier`**: Block・Elementの亜種パターン

---

## 4. 【u-(Utility)】の特殊ルール

最小粒度である【u-(Utility)】接頭辞から始まるものに関しては、通常のBEM形式ではなく、以下の構成で一般的に分かりやすいように命名します。ここでも2語以上の単語の繋ぎはキャメルケースを使用します。

【u-】-【プロパティ・値・属性】
- 例: `.u-fontSize-16`, `.u-textAlign-center`, `.u-border-none`, `.u-flex-between`

---

## 5. 命名例
### 【各パターンの命名例一覧】

```scss
// 【接頭辞 - block】
.l-header {
  margin: 0 auto;
  width: 1100px;
}

.c-btn {
  display: flex;
  align-items: center;
  a {
    padding: .75em 1em;
    font-weight: 700;
    font-family: g.$font-en;
    text-decoration: none;
    display: flex;
    align-items: center;
    border: g.$border-1px;
    border-radius: 2em;
  }
}

// 【接頭辞 - block - element】
.l-header-logo {
  display: flex;
  align-items: center;
}

// 【接頭辞 - block - modifier】
.c-btn-small {
  font-size: 12px;
  a {
    padding: .5em .75em;
    font-weight: 400;
  }
}

// 【接頭辞 - block - element - modifier】
.l-header-logo-img {
  margin-right: 1em;
  max-width: 240px;
}
.l-header-logo-text {
  font-size: 20px;
}

// 【u-(Utility)】接頭辞から始まるもの
.u-fontSize-16 {
  font-size: 16px;
}
.u-textAlign-center {
  text-align: center;
}
.u-border-none {
  border: none;
}
.u-flex-between {
  display: flex;
  justify-content: space-between;
}