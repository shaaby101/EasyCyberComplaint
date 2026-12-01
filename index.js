import express from 'express';
import { createApp } from './backend/app.js';

const app = express();
app.use(createApp());

export default app;
