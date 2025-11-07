import express from 'express';
import { getAllMessages, sendMessage } from '../controller/messageController.js';
import { isAuthenticatedAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post("/send",sendMessage);
router.get("/getallmsg",isAuthenticatedAdmin,getAllMessages);

export default router;
