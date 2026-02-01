import express from 'express';
const router = express.Router();
import { signup,login } from '../controller/user_controller.js';

router.post("/signup", signup); 
router.post("/login", login); //login route to be added later

export default router;