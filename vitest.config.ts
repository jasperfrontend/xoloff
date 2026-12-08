import vue from '@vitejs/plugin-vue';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

/**
 * Deliberately separate from vite.config.ts. The build config loads the
 * Laravel and Wayfinder plugins, which shell out to artisan and expect a
 * running application. Tests need neither.
 */
export default defineConfig({
    plugins: [vue()],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./resources/js', import.meta.url)),
        },
    },
    test: {
        environment: 'jsdom',
        // Node 25+ ships its own global localStorage, undefined unless given a
        // file, and it shadows jsdom's. Switched off so the tests see the
        // browser's version on any Node; harmless on 22, where it is off anyway.
        execArgv: ['--no-experimental-webstorage'],
        // Tests sit next to the code they cover, so the existing Prettier,
        // ESLint and vue-tsc globs over resources/ pick them up unchanged.
        include: ['resources/js/**/*.test.ts'],
    },
});
