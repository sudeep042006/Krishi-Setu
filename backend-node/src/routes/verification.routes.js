import express from 'express';
import { verifyFarmerIdentity } from '../controllers/verification.controller.js';

const router = express.Router();

// Endpoint: POST /api/verify/farmer
router.post('/farmer', verifyFarmerIdentity);

export default router;