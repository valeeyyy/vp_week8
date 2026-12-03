import cors from 'cors';
import express, { NextFunction, Request, Response } from 'express';
import { Prisma } from '@prisma/client';
import mahasiswaRoutes from './routes/mahasiswa.routes';
import matakuliahRoutes from './routes/matakuliah.routes';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/mahasiswa', mahasiswaRoutes);
app.use('/matakuliah', matakuliahRoutes);

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2025') return res.status(404).json({ error: 'Data tidak ditemukan' });
    if (err.code === 'P2002') return res.status(409).json({ error: 'Data sudah ada (duplikat)' });
    if (err.code === 'P2003') return res.status(400).json({ error: 'Foreign key tidak valid' });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

export default app;
