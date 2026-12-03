import { Request, Response } from 'express';
import { prisma } from '../prisma';

export async function createMahasiswa(req: Request, res: Response) {
  const { nama, nim } = req.body;
  if (!nama || !nim) return res.status(400).json({ error: 'nama dan nim wajib diisi' });
  const mahasiswa = await prisma.mahasiswa.create({ data: { nama, nim } });
  res.status(201).json(mahasiswa);
}

export async function getAllMahasiswa(_req: Request, res: Response) {
  res.json(await prisma.mahasiswa.findMany({ orderBy: { id: 'asc' } }));
}

export async function updateMahasiswa(req: Request, res: Response) {
  const { nama, nim } = req.body;
  const mahasiswa = await prisma.mahasiswa.update({
    where: { id: Number(req.params.id) },
    data: { nama, nim },
  });
  res.json(mahasiswa);
}

export async function deleteMahasiswa(req: Request, res: Response) {
  await prisma.mahasiswa.delete({ where: { id: Number(req.params.id) } });
  res.json({ message: 'Mahasiswa berhasil dihapus' });
}

export async function addMahasiswaToMataKuliah(req: Request, res: Response) {
  const { matakuliahId, tanggalKelas, jamKelas } = req.body;
  if (!matakuliahId || !tanggalKelas || !jamKelas) {
    return res.status(400).json({ error: 'matakuliahId, tanggalKelas, dan jamKelas wajib diisi' });
  }
  const kelas = await prisma.kelas.create({
    data: {
      mahasiswaId: Number(req.params.id),
      matakuliahId: Number(matakuliahId),
      tanggalKelas: new Date(tanggalKelas),
      jamKelas,
    },
    include: { mahasiswa: true, matakuliah: true },
  });
  res.status(201).json(kelas);
}
