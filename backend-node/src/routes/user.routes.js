import express from 'express';
import { updateBuyerProfile } from '../controllers/user.controller.js';

const router = express.Router();

// Endpoint: PATCH /api/users/buyer/update
router.patch('/buyer/update', updateBuyerProfile);

export default router;