import express from 'express';
import { editController, forgotPasswordController, loginController, logoutController, registerController, resendOTPController, resetPasswordController, verifyOTPController,  } from '../controllers/authController.js';


const router = express.Router();


router.post('/register', registerController);

router.post('/login', loginController);

router.get('/logout', logoutController);

router.post('/edit/:id', editController);



// Password reset routes


router.post('/forgot-password', forgotPasswordController);
// POST http://localhost:8080/api/v1/auth/forgot-password
// Body: {
//   "email": "user@example.com"
// }



router.post('/verify-otp', verifyOTPController);
// POST http://localhost:8080/api/v1/auth/verify-otp
// Body: {
//   "email": "user@example.com",
//   "otp": "846123"
// }



router.post('/resend-otp', resendOTPController);
// POST http://localhost:8080/api/v1/auth/resend-otp
// Body: {
//   "email": "user@example.com"
// }



router.post('/reset-password', resetPasswordController);
// POST http://localhost:8080/api/v1/auth/reset-password
// Body: {
//   "email": "user@example.com",
//   "otp": "846123",
//   "newPassword": "newPassword123"
// }






export default router;