# Xserver公開手順

このLPはNext.jsを静的HTMLとして書き出し、前回LPと同じくGitHub ActionsからXserverへFTPアップロードする形式です。

## 1. Xserver側

Xserverで公開先ディレクトリ専用のFTPアカウントを作成してください。

例:

- ドメイン直下で公開する場合: 対象ドメインの `public_html`
- サブディレクトリで公開する場合: `public_html/kizashi` など

メインFTPアカウントではなく、公開先だけにアクセスできる制限FTPアカウントを使う想定です。

## 2. GitHub Secrets

GitHubリポジトリの `Settings > Secrets and variables > Actions` に以下を登録します。

- `FTP_USERNAME`
- `FTP_PASSWORD`

FTPサーバーは `.github/workflows/deploy.yml` 内で `sv16557.xserver.jp` に固定しています。

## 3. 公開

`main` ブランチへpushすると自動デプロイされます。

手動で公開したい場合は、GitHub Actionsの `Deploy to Xserver` から `workflow_dispatch` を実行してください。

## 4. ローカル確認

```bash
npm run build
```

ビルド後、`out/` 配下にXserverへアップロードされる静的ファイルが生成されます。
