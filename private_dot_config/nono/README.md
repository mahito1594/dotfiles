# nono

[nono](https://github.com/nolabs-ai/nono) の profile です。

## JSON Schema の出力

インストールしている nono の設定ファイルの JSON Schema は次のコマンドで生成します。

```sh
nono profile schema --output $XDG_CONFIG_HOME/nono/nono-profile.schema.json
```

## API key の登録

profile のうち credential proxy を使うもの (`network.custom_credentials`) は、API key を macOS の Keychain から読みます。
sandbox の中のプロセスには phantom token だけが渡り、本物の key は nono の proxy が通信時に差し込みます。
`credential_key` にアカウント名だけを書いた route は、Keychain の service `nono` からそのアカウントの key を読みます
(nono の [Credential Injection](https://github.com/nolabs-ai/nono/blob/main/docs/cli/features/credential-injection.mdx) を参照)。

| アカウント | 使う profile と route | key の発行元 |
|---|---|---|
| `anthropic_api_key` | `pi-local` の `anthropic` | [Anthropic Console](https://console.anthropic.com/settings/keys) |
| `zdr_router_api_key` | `pi-local` の `zdr_router` | [HelloCloud のコンソール](https://router.hello.ai/console/) |

route 名は sandbox に渡す `*_BASE_URL` 環境変数の元になります。nono は route 名を大文字にして `_BASE_URL` を付けるので、
`zdr_router` は `ZDR_ROUTER_BASE_URL` になります。これは `pi-hellocloud` が読む名前と一致します。
ハイフンを含む route 名 (`zdr-router` など) は `ZDR-ROUTER_BASE_URL` になり環境変数として使えないため、避けてください。

### 登録する

sandbox の外のターミナルで、次を実行してください。

```sh
security add-generic-password -s nono -a anthropic_api_key -w
security add-generic-password -s nono -a zdr_router_api_key -w
```

`-w` を最後に置くと、key を入力するプロンプトが出ます。
`-w <key>` のように key を引数で渡すと、シェルの履歴やプロセス一覧に key が残るので避けてください。

### 確かめる

key が登録されているかは、次のコマンドで確かめられます。`-w` を付けないので、key は表示されません。

```sh
security find-generic-password -s nono -a anthropic_api_key
security find-generic-password -s nono -a zdr_router_api_key
```

nono が key を読めているかは、sandbox の中の環境変数で確かめられます。

```sh
nono run --profile pi-local -- env | grep -E '^(ANTHROPIC|ZDR_ROUTER)_'
```

Anthropic の本物の key は `sk-ant-`、HelloCloud の本物の key は `hello_` で始まります。
`ANTHROPIC_API_KEY` と `ZDR_ROUTER_API_KEY` がどちらの prefix でもない phantom token になっていれば、nono は key を読めています。
key が無いと、nono は `Credential not found for route 'anthropic'` や `Credential not found for route 'zdr_router'` と警告します。

### 更新・削除する

key を作り直したときは、`-U` を付けて上書きします。

```sh
security add-generic-password -U -s nono -a anthropic_api_key -w
security add-generic-password -U -s nono -a zdr_router_api_key -w
```

使わなくなった key は、次のコマンドで削除します。

```sh
security delete-generic-password -s nono -a anthropic_api_key
security delete-generic-password -s nono -a zdr_router_api_key
```

## 注意

ホストのシェルで、route の `env_var` と同じ名前の環境変数 (例: `ANTHROPIC_API_KEY`, `ZDR_ROUTER_API_KEY`) に本物の key を設定しないでください。
Keychain に key が無いとき、nono はその環境変数を本物の key のまま sandbox に渡します (nono 0.83.0 で確認)。
