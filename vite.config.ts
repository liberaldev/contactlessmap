import react from '@vitejs/plugin-react'
import inertia from '@inertiajs/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import RubyPlugin from 'vite-plugin-ruby'

export default defineConfig(({ command }) => ({
  plugins: [
    tailwindcss(),
    RubyPlugin(),
    inertia({ ssr: "entrypoints/inertia.tsx" }),
    react(),
  ],
  // 운영 이미지에는 node_modules가 없으므로 SSR 번들에 의존성을 모두 포함한다.
  // 개발 서버의 SSR은 CommonJS 패키지(react 등)를 변환하지 못하므로 빌드에만 적용한다.
  ssr: command === 'build' ? { noExternal: true } : {},
}))
