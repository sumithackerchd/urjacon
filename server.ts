import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { connectDB } from './server/database/db';
import apiRouter from './server/routes/api';
import { syncPendingLeads } from './server/controllers/leadController';

// Load environment variables from .env file
dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // 1. Establish resilient Database connectivity (MongoDB Atlas or JSON local ledger)
  await connectDB();

  // 2. Request body parser middlewares
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // CORS Middleware for production and dev
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
      return;
    }
    next();
  });

  // 3. Register modular API Routes (Auth, Lead Submission, Updates, Reports)
  app.use('/api', apiRouter);

  // 4. Vite Server Integration Middleware
  if (process.env.NODE_ENV !== 'production') {
    console.log('🚀 Running in DEVELOPMENT mode. Mounting hot-rebuild Vite middleware...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log('📦 Running in PRODUCTION mode. Serving static assets from dist/ folder...');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // 5. Google Sheets Synchronization Automatic Retry Loop (every 2 minutes)
  setInterval(async () => {
    try {
      await syncPendingLeads();
    } catch (err) {
      console.error('Error running background Google Sheets sync:', err);
    }
  }, 120000);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`📡 Full-stack Solar Portal listening on: http://localhost:${PORT}`);
    console.log(`🔒 Secure endpoints active: /api/auth/*, /api/leads/*\n`);
  });
}

// Global unhandled error recovery to avoid server crashes
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception thrown:', error);
});

startServer();
