import { Router } from 'express';
import { createCustomisation, getCustomisations } from '../controllers/customisationController.js';

const router = Router();

router.get('/', getCustomisations);
router.post('/', createCustomisation);

export default router;
