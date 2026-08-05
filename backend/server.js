'use strict';

require('dotenv').config();

const path = require('path');
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// GEMINI_API_KEY is read only from the environment; never hardcode it here.
// It is not used yet — Gemini integration is out of scope for this change.
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.warn('Warning: GEMINI_API_KEY is not set. Set it in your .env file before enabling AI analysis.');
}

const PORT = process.env.PORT || 3000;

const app = express();

// Secure HTTP headers
app.use(helmet());

// Strict request body size limit to prevent abuse
app.use(express.json({ limit: '10kb' }));

// Rate limiting for all API routes to prevent abuse/DoS
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again later.' },
});
app.use('/api', apiLimiter);

// Serve the frontend statically; disable directory listing and dotfile access
app.use(
  express.static(path.join(__dirname, 'public'), {
    dotfiles: 'ignore',
    index: 'index.html',
    redirect: false,
  })
);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// 404 handler for unmatched routes
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Centralized error handler — never leaks stack traces to the client
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err.stack || err);
  const status = err.status || 500;
  res.status(status).json({ error: 'An unexpected error occurred. Please try again later.' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
