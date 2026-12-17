# IgxGrid 列ヘッダーへのスタイリング適用

IgxGrid の列ヘッダーに、スタイルを適用するサンプルです。
`igx-column` の `headerClasses` に CSS のクラス名を指定し、そのクラスの下にある見出しの要素にスタイルを指定します。
このサンプルでは、「商品名」列の見出しを、赤色の下線付きにしています。

詳しい解説は、KB 記事「[IgxGrid 列ヘッダーへのスタイリング適用](https://kb.jp.infragistics.com/?p=519)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): 「商品名」列の `headerClasses` に `name-column-header` を指定しています。「登録日」列は、セルのテンプレート (`igxCell`) と `date` パイプで日付を整形しています。
- [src/app/home/home.scss](src/app/home/home.scss): `name-column-header` の下にある列の見出し (`igx-grid-th__title`) に、色と下線を指定しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
