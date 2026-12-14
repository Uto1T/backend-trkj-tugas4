import express from 'express';
import cors from 'cors';

import profilRoutes from './routes/profilRoutes.js';
import dosenRoutes from './routes/dosenRoutes.js';
import beritaRoutes from './routes/beritaRoutes.js';
import karirRoutes from './routes/karirRoutes.js';
import pedomanRoutes from './routes/pedomanRoutes.js';
import yudisiumRoutes from './routes/yudisiumRoutes.js';
import pendaftaranRoutes from './routes/pendaftaranRoutes.js';
import { login } from './middleware/auth.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes API
app.use('/api/profil', profilRoutes);
app.use('/api/dosen', dosenRoutes);
app.use('/api/berita', beritaRoutes);
app.use('/api/karir', karirRoutes);
app.use('/api/pedoman', pedomanRoutes);
app.use('/api/yudisium', yudisiumRoutes);
app.use('/api/pendaftaran', pendaftaranRoutes);
app.post('/api/login', login);


/**
 * Endpoint utama untuk memeriksa status API.
 * @param {import('express').Request} _req
 * @param {import('express').Response} res
 */
const homeHandler = (_req, res) => {
    res.json({
        status: 'success',
        message: 'Backend TRKJ API berjalan',
        version: '1.0.0'
    });
};

app.get('/', homeHandler);
export default app;