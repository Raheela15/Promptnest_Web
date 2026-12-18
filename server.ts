import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { generatePromptFromImage, getHealthPayload } from './server/geminiPrompt';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req, res) => {
    res.json(getHealthPayload());
  });

  const handlePromptGeneration = async (req: express.Request, res: express.Response) => {
    const result = await generatePromptFromImage(req.body ?? {});
    res.status(result.status).json(result.body);
  };

  app.post('/api/generate-prompt', handlePromptGeneration);
  app.post('/api/analyze-image', handlePromptGeneration);

  // 404 handler for unmatched API routes
  app.all('/api/*', (_req, res) => {
    res.status(404).json({ error: 'API route not found' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: {
          server: httpServer,
        },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    // Explicit SPA HTML handler using Vite's index.html transform
    app.use('*', async (req, res, next) => {
      const url = req.originalUrl;
      if (url.startsWith('/api')) {
        return next();
      }
      try {
        const indexPath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(indexPath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  // Prevent unexpected process terminations from unhandled rejections
  process.on('unhandledRejection', (reason) => {
    console.error('Unhandled rejection:', reason);
  });
  process.on('uncaughtException', (err) => {
    console.error('Uncaught exception:', err);
  });

  const onListening = () => {
    console.log(`\n  ⚡ Development Server Ready`);
    console.log(`  ➜  Local:   http://localhost:${PORT}/`);
    console.log(`  ➜  Network: http://127.0.0.1:${PORT}/\n`);
  };

  const onError = (err: NodeJS.ErrnoException) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`\n❌ Port ${PORT} is already in use by another process.`);
      console.error(`   To resolve on Windows:`);
      console.error(`   1. Open CMD or PowerShell and run: netstat -ano | findstr :${PORT}`);
      console.error(`   2. Stop the conflicting process:   taskkill /F /PID <PID_NUMBER>`);
      console.error(`   Or launch on another port:         set PORT=3001 && npm run dev\n`);
      process.exit(1);
    } else if (err.code === 'EAFNOSUPPORT' || err.code === 'EINVAL') {
      // Fallback to explicit IPv4 0.0.0.0 if IPv6 is disabled on system
      httpServer.listen(PORT, '0.0.0.0', onListening);
    } else {
      console.error('Server error:', err);
    }
  };

  httpServer.on('error', onError);

  // In production or cloud containers (Linux), bind 0.0.0.0.
  // On Windows, omit host so Node binds dual-stack (::) accepting both ::1 (localhost) and 127.0.0.1.
  const listenHost = process.env.HOST || (process.platform === 'win32' ? undefined : '0.0.0.0');

  if (listenHost) {
    httpServer.listen(PORT, listenHost, onListening);
  } else {
    httpServer.listen(PORT, onListening);
  }
}

startServer().catch((err) => {
  console.error('Fatal error starting server:', err);
  process.exit(1);
});
