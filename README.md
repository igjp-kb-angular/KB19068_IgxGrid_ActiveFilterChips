# IgxGrid – 適用中の列フィルターをチップで一覧表示したい

IgxGrid の Excel スタイルフィルターで絞り込み中の列を、グリッド上部にチップで一覧表示するサンプルです。
フィルター条件が変わるたびに `filteringExpressionsTreeChange` イベントで `filteringOperands` から列名を取り出し、チップとして表示します。
チップの削除で `clearFilter(field)` を、「すべて解除」ボタンで `clearFilter()` を呼び、列フィルターを個別または一括で解除できます。

詳しい解説は、KB 記事「[IgxGrid – 適用中の列フィルターをチップで一覧表示したい](https://kb.jp.infragistics.com/?p=19068)」を参照してください。

## ポイント

- [src/app/products/product-results-grid.ts](src/app/products/product-results-grid.ts): IgxGrid の Excel スタイルフィルターを有効にし、`filteringExpressionsTreeChange` で適用中の列を取得して `igx-chip` で表示。チップの削除とボタンで `clearFilter()` を呼んでフィルターを解除

## 実行方法

Node.js と npm が必要です。サンプルのフォルダで、次のコマンドを実行します。

```powershell
npm ci
npm start
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
