import nodemailer from 'nodemailer';

// Create transporter
const createTransporter = async () => {
    // Check if using test mode
    if (process.env.EMAIL_TEST_MODE === 'true') {
        console.log('📧 Using TEST MODE (Ethereal Email)');
        
        // Generate test account automatically
        const testAccount = await nodemailer.createTestAccount();
        
        return nodemailer.createTransporter({
            host: 'smtp.ethereal.email',
            port: 587,
            secure: false,
            auth: {
                user: testAccount.user,
                pass: testAccount.pass
            }
        });
    }

    // Production mode - Gmail
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        throw new Error('EMAIL_USER and EMAIL_PASS are required in .env file');
    }

    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
};

let transporter = null;

// Initialize transporter
(async () => {
    try {
        transporter = await createTransporter();
        
        // Verify connection
        await transporter.verify();
        console.log('✅ Email server is ready to send emails');
        
    } catch (error) {
        console.error('❌ Email configuration error:', error.message);
        console.log('\n📋 Quick Fix:');
        console.log('1. Add EMAIL_TEST_MODE=true in .env for testing');
        console.log('2. OR setup Gmail App Password properly\n');
    }
})();

// Generate 6-digit OTP
export const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

// Send OTP Email
export const sendOTPEmail = async (email, otp) => {
    try {
        if (!transporter) {
            // Try to create transporter again
            transporter = await createTransporter();
        }

        const mailOptions = {
            from: `"Dating App" <${process.env.EMAIL_USER || 'noreply@test.com'}>`,
            to: email,
            subject: 'Password Reset OTP - Dating App',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                    <div style="text-align: center; margin-bottom: 30px;">
                        <h1 style="color: #ff69b4; margin: 0;">🔐 Password Reset</h1>
                    </div>
                    
                    <div style="background-color: #f9f9f9; border-radius: 10px; padding: 30px; margin-bottom: 20px;">
                        <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                            Hello,
                        </p>
                        <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                            You requested to reset your password. Use the OTP code below to verify your identity:
                        </p>
                        
                        <div style="background-color: #fff; border: 2px dashed #ff69b4; border-radius: 8px; padding: 20px; text-align: center; margin: 30px 0;">
                            <p style="color: #666; font-size: 14px; margin: 0 0 10px 0;">Your OTP Code</p>
                            <h1 style="color: #ff69b4; letter-spacing: 8px; margin: 0; font-size: 36px;">${otp}</h1>
                        </div>
                        
                        <div style="background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0; border-radius: 4px;">
                            <p style="margin: 0; color: #856404; font-size: 14px;">
                                ⏰ This OTP will expire in <strong>10 minutes</strong>
                            </p>
                        </div>
                        
                        <p style="font-size: 14px; color: #666; margin-top: 20px;">
                            If you didn't request this password reset, please ignore this email or contact support if you have concerns.
                        </p>
                    </div>
                    
                    <div style="text-align: center; padding: 20px; border-top: 1px solid #eee;">
                        <p style="color: #999; font-size: 12px; margin: 0;">
                            This is an automated email, please do not reply to this message.
                        </p>
                        <p style="color: #999; font-size: 12px; margin: 10px 0 0 0;">
                            © 2024 Dating App. All rights reserved.
                        </p>
                    </div>
                </div>
            `,
            text: `Your OTP for password reset is: ${otp}. This OTP will expire in 10 minutes.`
        };

        const info = await transporter.sendMail(mailOptions);
        
        // If test mode, show preview URL
        if (process.env.EMAIL_TEST_MODE === 'true') {
            console.log('✅ Test email sent!');
            console.log('📧 Preview URL:', nodemailer.getTestMessageUrl(info));
            console.log('🔑 OTP Code:', otp);
        } else {
            console.log('✅ Email sent to:', email);
        }
        
        return { 
            success: true, 
            messageId: info.messageId,
            previewUrl: nodemailer.getTestMessageUrl(info)
        };
        
    } catch (error) {
        console.error('❌ Email sending error:', error.message);
        return { success: false, error: error.message };
    }
};