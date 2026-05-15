import { defineConfig } from 'astro/config';

// GitHub Pages用設定
// リポジトリ名を設定してください（例: /shino-site）
// ユーザーサイト (username.github.io) の場合は base: '/' のままでOK
export default defineConfig({
  site: 'https://your-username.github.io',
  base: '/shino-site',
  output: 'static',
});
