import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [{
    name: 'offline-shell',
    apply: 'build',
    async writeBundle({ dir }, bundle) {
      const files = Object.keys(bundle).filter((file) => !file.endsWith('.map')).sort();
      const shell = ['/', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/icon-maskable.png',
        ...files.filter((file) => file.startsWith('assets/')).map((file) => '/' + file)];
      const source = await readFile('src/service-worker.js', 'utf8');
      const version = createHash('sha256').update(source);
      for (const file of [...files, ...shell.filter((path) => path !== '/' && !path.startsWith('/assets/')).map((path) => path.slice(1))]) {
        version.update(await readFile(join(dir, file)));
      }
      await writeFile(join(dir, 'sw.js'), source.replace('__VERSION__', version.digest('hex').slice(0, 16)).replace('__SHELL__', JSON.stringify(shell)));
    },
  }],
});
