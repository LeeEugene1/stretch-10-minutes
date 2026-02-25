import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  appName: 'stretch-10-minutes',
  brand: {
    displayName: '10분 스트레칭', // 화면에 노출될 앱의 한글 이름으로 바꿔주세요.
    primaryColor: '#6b6b69', // 화면에 노출될 앱의 기본 색상으로 바꿔주세요.
    icon: "https://pub-abe08cee80574d77a405501d7c12503d.r2.dev/thumbnail.png", // 화면에 노출될 앱의 아이콘 이미지 주소로 바꿔주세요.
  },
  web: {
    host: 'localhost',
    port: 5173,
    commands: {
      dev: 'vite',
      build: 'vite build',
    },
  },
  permissions: [],
  outdir: 'dist',
});
