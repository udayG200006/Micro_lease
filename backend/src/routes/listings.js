import { Router } from 'express';
import { getListings } from '../controllers/listingsController.js';

const router = Router();

router.get('/', getListings);

export default router;
