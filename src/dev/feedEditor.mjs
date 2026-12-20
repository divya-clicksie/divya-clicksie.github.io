import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const lineupFile = new URL('../data/homeLineup.json', import.meta.url);

/** @type {import('astro').AstroIntegration} */
export const feedEditor = {
  name: 'local-feed-editor',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command === 'dev') {
        injectRoute({ pattern: '/feed-editor/', entrypoint: fileURLToPath(new URL('./FeedEditor.astro', import.meta.url)) });
      }
    },
    'astro:server:setup': ({ server }) => {
      // The only write is a complete, validated selection from this checkout's library.
      server.middlewares.use('/feed-editor/save', async (req, res) => {
        const fail = (status, message) => {
          res.statusCode = status;
          res.end(message);
        };
        const host = req.headers.host || '';
        if (req.method !== 'POST' || !/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host)
          || req.headers.origin !== 'http://' + host || req.headers['content-type'] !== 'application/json'
          || !['::1', '127.0.0.1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress)) {
          return fail(403, 'Open the editor on localhost to save.');
        }
        try {
          let body = '';
          for await (const chunk of req) {
            body += chunk;
            if (body.length > 4096) return fail(413, 'Selection too large.');
          }
          const { selection, previous } = JSON.parse(body);
          const { homePosts } = await server.ssrLoadModule('/src/data/homePosts.ts');
          const allowed = new Set(homePosts.map(post => post.art));
          const saved = JSON.parse(await readFile(lineupFile, 'utf8'));
          if (!Array.isArray(selection) || selection.length !== saved.length
            || new Set(selection).size !== selection.length || !selection.every(id => allowed.has(id))) {
            return fail(400, 'Choose unique posts from this library.');
          }
          if (JSON.stringify(saved) !== JSON.stringify(previous)) {
            return fail(409, 'The homepage changed in another window. Reload before saving.');
          }
          await writeFile(lineupFile, JSON.stringify(selection, null, 2) + '\n');
          res.end('Saved to the local homepage.');
        } catch (error) {
          fail(error instanceof SyntaxError ? 400 : 500, 'Could not save the selection.');
        }
      });
    },
  },
};
