import { Router } from 'express';
import * as c from '../controllers/mahasiswa.controller';

const router = Router();

router.post('/', c.createMahasiswa);
router.get('/', c.getAllMahasiswa);
router.put('/:id', c.updateMahasiswa);
router.delete('/:id', c.deleteMahasiswa);
router.post('/:id/matakuliah', c.addMahasiswaToMataKuliah);

export default router;
