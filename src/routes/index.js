import { Router } from 'express';
const router = Router();

import produtosRoutes from './produtosRoutes.js';
//registrar as rotas do produtosRoutes
router.use('/produtos', produtosRoutes);


export default router;