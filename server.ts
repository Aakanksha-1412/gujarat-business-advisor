import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { app } from './src/server/api.js';

const PORT = 3000;

// ----------------------------------------------------
// Vite Server Integration
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      // Watch only this app: the folder also holds large unrelated projects
      server: { middlewareMode: true, watch: { ignored: ['**/AryaStay*/**', '**/_old-work/**', '**/dist/**'] } },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Gujarat Business Advisor server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
