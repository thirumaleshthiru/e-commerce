import express from "express";
import { register, login, profile } from "../controllers/authController.js";
import checkAuth from "../middleware/checkAuth.js";

const router = express.Router();

 
router.post("/register", register);
router.post("/login", login);

 
router.get("/profile", checkAuth, profile);

export default router;
