 import express from 'express';
 import { register,login } from '../controllers/authController.js';
//    SETTING UP ROUTER
 const router = express.Router();

//    REGISTER/LOGIN ROUTES
router.post('/register',register);
router.post('/login',login);

export {router}