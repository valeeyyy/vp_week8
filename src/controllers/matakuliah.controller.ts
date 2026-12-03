import { Request, Response } from 'express';
import { prisma } from '../prisma';

export async function createMataKuliah(req: Request, res: Response) {
  const { nama, kode, namaDosen, imageUrl } = req.body;
  if (!nama || !kode || !namaDosen) return res.status(400).json({ error: 'nama, kode, dan namaDosen wajib diisi' });
  const matakuliah = await prisma.mataKuliah.create({ data: { nama, kode, namaDosen, imageUrl } });
  res.status(201).json(matakuliah);
}

export async function getAllMataKuliah(_req: Request, res: Response) {
  const list = await prisma.mataKuliah.findMany({
    orderBy: { id: 'asc' },
    include: { kelas: { include: { mahasiswa: true }, orderBy: { mahasiswaId: 'asc' } } },
  });
  const result = list.map(({ kelas, ...mk }) => ({
    ...mk,
    mahasiswa: [...new Map(kelas.map((k) => [k.mahasiswa.id, k.mahasiswa])).values()],
  }));
  res.json(result);
}

export async function getJadwalMataKuliah(req: Request, res: Response) {
  const id = Number(req.params.id);
  const matakuliah = await prisma.mataKuliah.findUnique({ where: { id } });
  if (!matakuliah) return res.status(404).json({ error: 'Mata kuliah tidak ditemukan' });
  const kelas = await prisma.kelas.findMany({
    where: { matakuliahId: id },
    select: { tanggalKelas: true, jamKelas: true },
    distinct: ['tanggalKelas', 'jamKelas'],
    orderBy: [{ tanggalKelas: 'asc' }, { jamKelas: 'asc' }],
  });
  res.json({
    matakuliahId: id,
    nama: matakuliah.nama,
    jadwal: kelas.map((k) => ({ tanggalKelas: k.tanggalKelas.toISOString().slice(0, 10), jamKelas: k.jamKelas })),
  });
}

export async function updateMataKuliah(req: Request, res: Response) {
  const { nama, kode, namaDosen, imageUrl } = req.body;
  const matakuliah = await prisma.mataKuliah.update({
    where: { id: Number(req.params.id) },
    data: { nama, kode, namaDosen, imageUrl },
  });
  res.json(matakuliah);
}

export async function deleteMataKuliah(req: Request, res: Response) {
  await prisma.mataKuliah.delete({ where: { id: Number(req.params.id) } });
  res.json({ message: 'Mata kuliah berhasil dihapus' });
}
