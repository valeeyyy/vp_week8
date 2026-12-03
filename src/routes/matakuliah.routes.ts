import { Router } from 'express';
import * as c from '../controllers/matakuliah.controller';

const router = Router();

router.post('/', c.createMataKuliah);
router.get('/', c.getAllMataKuliah);
router.get('/:id/jadwal', c.getJadwalMataKuliah);
router.put('/:id', c.updateMataKuliah);
router.delete('/:id', c.deleteMataKuliah);

export default router;
