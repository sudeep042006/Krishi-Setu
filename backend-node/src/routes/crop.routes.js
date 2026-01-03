import express from 'express';
import { listCrop } from '../controllers/crop.controller.js';

const router = express.Router();

// Endpoint: POST /api/crops/list
// Only verified farmers should be able to call this successfully
router.post('/list', listCrop);

export default router;