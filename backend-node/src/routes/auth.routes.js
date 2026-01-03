import express from 'express';
import { registerUser } from '../controllers/auth.controller.js';

const router = express.Router();

// Define the POST endpoint for onboarding [cite: 40, 92]
router.post('/register', registerUser);

export default router;