import cors from 'cors';

export function createCorsMiddleware() {
  const configured = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';
  const allowedOrigins = configured
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  // Allow 127.0.0.1 equivalent of localhost in local dev
  if (allowedOrigins.includes('http://localhost:5173') && !allowedOrigins.includes('http://127.0.0.1:5173')) {
    allowedOrigins.push('http://127.0.0.1:5173');
  }

  return cors({
    origin(origin, callback) {
      // Allow non-browser clients (curl, server-to-server, tests) without Origin header
      if (!origin) {
        return callback(null, true);
      }
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      const err = new Error('Origin not allowed by CORS policy');
      err.statusCode = 403;
      err.code = 'CORS_FORBIDDEN';
      return callback(err);
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept', 'Accept-Language'],
    credentials: false,
    maxAge: 600,
  });
}
