import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.$executeRawUnsafe('TRUNCATE TABLE kelas, mahasiswa, matakuliah RESTART IDENTITY CASCADE');

  const mobile = await prisma.mataKuliah.create({
    data: { nama: 'Mobile Application Development', kode: 'INF204', namaDosen: 'Hendra Wijaya', imageUrl: 'https://picsum.photos/seed/mobile/400/200' },
  });
  const ai = await prisma.mataKuliah.create({
    data: { nama: 'Artificial Intelligence', kode: 'INF311', namaDosen: 'Yohana Kristanti', imageUrl: 'https://picsum.photos/seed/ai/400/200' },
  });

  const mahasiswaData = [
    { nama: 'Kevin Tanoto', nim: '0706012410017' },
    { nama: 'Nadia Putri', nim: '0706012410023' },
    { nama: 'Jonathan Lie', nim: '0706012410031' },
    { nama: 'Grace Halim', nim: '0706012410044' },
    { nama: 'Rafael Gunawan', nim: '0706012410052' },
  ];
  const created = [];
  for (const data of mahasiswaData) created.push(await prisma.mahasiswa.create({ data }));
  const [kevin, nadia, jonathan, grace, rafael] = created;

  await prisma.kelas.createMany({
    data: [
      { matakuliahId: mobile.id, mahasiswaId: kevin.id, tanggalKelas: new Date('2026-12-09'), jamKelas: '09:30' },
      { matakuliahId: mobile.id, mahasiswaId: nadia.id, tanggalKelas: new Date('2026-12-09'), jamKelas: '09:30' },
      { matakuliahId: ai.id, mahasiswaId: jonathan.id, tanggalKelas: new Date('2026-12-10'), jamKelas: '15:15' },
      { matakuliahId: ai.id, mahasiswaId: grace.id, tanggalKelas: new Date('2026-12-10'), jamKelas: '15:15' },
      { matakuliahId: mobile.id, mahasiswaId: rafael.id, tanggalKelas: new Date('2026-12-09'), jamKelas: '09:30' },
      { matakuliahId: mobile.id, mahasiswaId: rafael.id, tanggalKelas: new Date('2026-12-16'), jamKelas: '09:30' },
      { matakuliahId: ai.id, mahasiswaId: rafael.id, tanggalKelas: new Date('2026-12-17'), jamKelas: '15:15' },
    ],
  });
}

main()
  .then(() => console.log('Seed selesai'))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
