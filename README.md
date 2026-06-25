# h26s_01_frontend_practice

Vue 3 フロントエンド練習プロジェクト。

## 開発環境のセットアップ

[mise](https://mise.jdx.dev/) で Node.js バージョンを管理しています。

```sh
mise install
npm install
```

## Tasks

### dev

開発サーバーを起動する。

```sh
npm run dev
```

### build

プロダクションビルドを行う。

```sh
npm run build
```

### lint

ESLint でコードをチェックする。

```sh
npm run lint
```

### format

Prettier でコードを整形する。

```sh
npm run format
```

### gen

OpenAPI spec から TypeScript 型を生成する。

```sh
npm run gen
```

## 練習の進め方

`npm run dev` で開発サーバーを起動してから、以下の順に実装する。

### ステップ 1: `src/components/GroupCard.vue`

`defineProps` を使って `group` を受け取れるようにする。
実装後、グループ一覧ページにカードが表示される。

### ステップ 2: `src/components/UserCard.vue`

`defineProps` を使って `user` を受け取れるようにする。
実装後、グループ詳細ページにメンバーが表示される。

### ステップ 3: `src/pages/GroupListPage.vue`

`v-for` を使って `groups` を繰り返し、`GroupCard` に `group` を渡す。

### ステップ 4: `src/pages/GroupDetailPage.vue`

`v-for` を使って `members` を繰り返し、`UserCard` に `user` を渡す。

## ディレクトリ構成

```
src/
├── api/
│   ├── client.ts      # openapi-fetch クライアント
│   └── schema.d.ts    # openapi-typescript が生成した型（触らない）
├── components/        # 再利用可能なコンポーネント
├── pages/             # ルートに対応するページコンポーネント
│   ├── GroupListPage.vue
│   └── GroupDetailPage.vue
└── router/
    └── index.ts       # Vue Router の設定

docs/
└── openapi.yaml       # OpenAPI spec

public/
└── api/
    ├── groups.json    # グループ一覧モックデータ
    └── users.json     # ユーザー一覧モックデータ
```
