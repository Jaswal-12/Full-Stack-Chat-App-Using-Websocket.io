import express from 'express';
import { sendMessage,getMessages } from '../controllers/messageController.js';
import { isLogin } from '../middleware/isLogin.js'; // Exact case-sensitive match


const router = express.Router();

// Route configuration
router.post('/send/:id', isLogin, sendMessage);
router.get('/:id'.isLogin,getMessages);

export default router;  