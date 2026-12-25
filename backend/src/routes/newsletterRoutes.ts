import { Router } from 'express';
import { subscribeEmail } from '../controllers/newsletterController.js';

const router = Router();

router.post('/', subscribeEmail);

export default router;
