# エディ太郎（Editaro）

チャットやメール用の下書き専用テキストエディタ

https://editaro.com

![editaro](https://editaro.com/dist/images/editaro-screenshot.png)

## Acknowledgements / 謝辞

このプロジェクトは [kkosuge/editaro](https://github.com/kkosuge/editaro) をforkしたものです。  
素晴らしいオリジナルアプリを作成してくださった [@kkosuge](https://github.com/kkosuge) 氏に深く感謝いたします。

---

## 主な機能

### ✨ Monaco Editor
Visual Studio Code で使われている Monaco Editor を内蔵しています。シンタックスハイライト、自動インデント、Vimモードなど、快適な入力環境を提供します。

### 📝 Copy as Plain Text
Markdown などのシンタックスハイライトが利用できますが、クリップボードにコピーする際テキストの色や太字の情報を削ぎ落とします。

### 🔒 Unreadable Unwritable
メッセージの下書きとしての機能にフォーカスするため、ファイルを開いたり保存する機能がありません。

### 🛡️ Crash Safe
入力されているテキストは常にアプリケーション内に保持しています。突然PCが再起動しても入力中の内容は消えません。

---

## 開発環境

### 必要条件

- Node.js >= 16.0.0
- Yarn 1.x

### セットアップ

```bash
# 依存関係のインストール
yarn install

# 開発モードで起動
yarn electron:serve
```

---

## ビルド・インストール

### macOS

```bash
# Universalバイナリ（Intel & Apple Silicon対応）
yarn electron:build:mac
```

### Windows

```bash
yarn electron:build:win
```

ビルドされたアプリケーションは `dist_electron/` ディレクトリに出力されます。

---

## テスト

```bash
# すべてのテストを実行
yarn test

# ユニットテストのみ
yarn test:unit

# 統合テストのみ
yarn test:integration

# E2Eテストのみ
yarn test:e2e
```

---

## このforkでの変更点

元の [kkosuge/editaro](https://github.com/kkosuge/editaro) から以下の変更を加えています：

### 🔧 セキュリティ・メンテナンス
- **Electron 13 → 28** へのメジャーアップグレード（セキュリティ脆弱性対応）
- 依存パッケージの脆弱性を修正（自動解決できないものは `resolutions` で強制アップグレード）
- Sassの非推奨警告を修正

### 🍎 Apple Silicon対応
- Apple Silicon（M1/M2/M3）ネイティブ対応
- Universalバイナリのビルド設定を追加

### 🧪 テストスイートの追加
- **ユニットテスト**（Jest）- 言語設定、フォントファミリー、ストアのテスト
- **統合テスト**（Jest）- IPC通信、永続化機能のテスト
- **E2Eテスト**（Playwright）- エディタ入力、言語切り替え、Preferencesダイアログのテスト

### 🛠️ ビルド・開発環境の改善
- ESLintの設定更新
- `nodeIntegration` と `contextIsolation` の適切な設定
- 開発時のVue DevTools自動インストールを無効化（Electron 13+互換性）

---

## ライセンス

元のプロジェクトと同様のライセンスに従います。

---

## 関連リンク

- **オリジナルリポジトリ**: https://github.com/kkosuge/editaro
- **公式サイト**: https://editaro.com
