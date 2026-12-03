import { defineConfig } from 'vite';

export default defineConfig({
  base: '/Dead-Internet-Museum/',
  assetsInclude: ["**/*.obj", "**/*.mtl", "**/*.glb", "**/*.gltf", "**/*.hdr", "**/*.exr"],
});
