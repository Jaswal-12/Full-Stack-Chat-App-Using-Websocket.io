import express from "express";
import { userRegister, userLogin, userLogout } from "../controllers/userController.js";

const router = express.Router();

// Register Route
router.post('/register', userRegister);

// Login Route
router.post('/login', userLogin);

// Logout Route
router.post('/logout', userLogout);

export default router;