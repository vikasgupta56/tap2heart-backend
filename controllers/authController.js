import { hashPassword, comparePassword } from "../helpers/authHelper.js"
import userModel from "../models/userModel.js"
import JWT from "jsonwebtoken"
import { generateOTP, sendOTPEmail } from "../helpers/emailHelper.js"
import relationshipGoalModel from "../models/relationshipGoalModel.js"

export const registerController = async (req, res) => {
    try {
        const { firstName, lastName, username, dateOfBirth, age, gender, bio, email, password, phoneNumber, address, } = req.body
        //validation
        if (!firstName) {
            return res.send({ error: 'FirstName is Required' })
        }
        if (!lastName) {
            return res.send({ error: 'LastName is Required' })
        }
        if (!username) {
            return res.send({ error: 'username is Required' })
        }
        if (!email) {
            return res.send({ message: 'Email is Required' })
        }
        if (!password) {
            return res.send({ message: 'Password is Required' })
        }
        if (!phoneNumber) {
            return res.send({ message: 'Phone no is Required' })
        }
        if (!address) {
            return res.send({ message: 'Address is Required' })
        }
        if (!dateOfBirth) {
            return res.send({ message: 'DOB is Required' })
        }
        if (!age) {
            return res.send({ message: 'Age is Required' })
        }
        if (!gender) {
            return res.send({ message: 'Gender is Required' })
        }
        if (!bio) {
            return res.send({ message: 'Bio is Required' })
        }
        //check user
        const exisitingUser = await userModel.findOne({ email })
        //exisiting user
        if (exisitingUser) {
            return res.status(200).send({
                success: true,
                message: "Already Regiter please login",
            })
        }
        //register user
        const hashedPassword = await hashPassword(password);
        //save
        const user = await new userModel({
            firstName,
            lastName,
            email,
            phoneNumber,
            address,
            dateOfBirth,
            password: hashedPassword,
            bio,
            gender,
            username
        }).save();

        res.status(201).send({
            success: true,
            message: "User Register Successfully",
            user,
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "Error in Registration",
            error,
        })
    }
}

export const loginController = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(404).send({
                success: false,
                message: "Invalid email or Password"
            })
        }

        const user = await userModel.findOne({ email })
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "Email is not registered"
            })
        }

        const match = await comparePassword(password, user.password)
        if (!match) {
            return res.status(200).send({
                success: false,
                message: "Invalid Password"
            });
        }

        //token
        const token = await JWT.sign({ _id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });
        res.status(200).send({
            success: true,
            message: "Login Successfully",
            user: {
                firstName: user.firstName,
                email: user.email,
                phoneNumber: user.phoneNumber,
                address: user.address,
            },
            token
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "Error in login",
            error
        })
    }
}

export const logoutController = (req, res) => {
    return res.cookie("token", "", { expiresIn: new Date(Date.now()) }).json({
        message: "User Logged out Successfully",
        success: true
    })
}

export const editController = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;

        const editUser = await userModel.findByIdAndUpdate(id, data, { new: true }).select("-password")
        res.status(200).json({
            success: true,
            message: "User Updated Successfully",
            editUser
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "Error while Edit user"
        })
    }
}

// FORGOT PASSWORD - Send OTP


export const forgotPasswordController = async (req, res) => {
    try {
        const { email } = req.body;

        //validation

        if (!email) {
            return res.status(400).send({
                success: false,
                message: "Email is required"
            });
        }


        //check if user exists

        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "Email is not registered"
            });
        }


        //generate Otp
        const otp = generateOTP();

        //set OTP expiry time (10 minutes from now )
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

        //Save OTP to database
        user.resetPasswordOTP = otp;
        user.resetPasswordOTPExpires = otpExpiry
        await user.save();

        //Send OTP via email
        const emailResult = await sendOTPEmail(email, otp);

        if (!emailResult.success) {
            return res.status(500).send({
                success: false,
                message: "Failed to send OTP email"
            });
        }

        // Hide email partially
        const maskedEmail = email.replace(/(.{2})(.*)(@.*)/, (match, start, middle, end) => {
            return start + '*'.repeat(middle.length) + end;
        });

        res.status(200).send({
            success: true,
            message: `OTP sent to ${maskedEmail}`,
            email: maskedEmail
        });



    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "Error in sending OTP",
            error: error.message
        });
    }
}




// VERIFY OTP
export const verifyOTPController = async (req, res) => {
    try {
        const { email, otp } = req.body;

        // Validation
        if (!email || !otp) {
            return res.status(400).send({
                success: false,
                message: "Email and OTP are required"
            });
        }

        // Find user
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }

        // Check if OTP exists
        if (!user.resetPasswordOTP) {
            return res.status(400).send({
                success: false,
                message: "No OTP found. Please request a new one"
            });
        }

        // Check if OTP is expired
        if (user.resetPasswordOTPExpires < Date.now()) {
            return res.status(400).send({
                success: false,
                message: "OTP has expired. Please request a new one"
            });
        }

        // Verify OTP
        if (user.resetPasswordOTP !== otp) {
            return res.status(400).send({
                success: false,
                message: "Invalid OTP"
            });
        }

        // OTP is valid
        res.status(200).send({
            success: true,
            message: "OTP verified successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in verifying OTP",
            error: error.message
        });
    }
};

// RESEND OTP
export const resendOTPController = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).send({
                success: false,
                message: "Email is required"
            });
        }

        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }

        // Generate new OTP
        const otp = generateOTP();
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

        // Update OTP in database
        user.resetPasswordOTP = otp;
        user.resetPasswordOTPExpires = otpExpiry;
        await user.save();

        // Send new OTP
        const emailResult = await sendOTPEmail(email, otp);

        if (!emailResult.success) {
            return res.status(500).send({
                success: false,
                message: "Failed to send OTP"
            });
        }

        res.status(200).send({
            success: true,
            message: "New OTP sent successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in resending OTP",
            error: error.message
        });
    }
};

// RESET PASSWORD
export const resetPasswordController = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;

        // Validation
        if (!email || !otp || !newPassword) {
            return res.status(400).send({
                success: false,
                message: "Email, OTP and new password are required"
            });
        }

        // Find user
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }

        // Verify OTP again for security
        if (!user.resetPasswordOTP || user.resetPasswordOTP !== otp) {
            return res.status(400).send({
                success: false,
                message: "Invalid or expired OTP"
            });
        }

        // Check OTP expiry
        if (user.resetPasswordOTPExpires < Date.now()) {
            return res.status(400).send({
                success: false,
                message: "OTP has expired"
            });
        }

        // Hash new password
        const hashedPassword = await hashPassword(newPassword);

        // Update password and clear OTP fields
        user.password = hashedPassword;
        user.resetPasswordOTP = undefined;
        user.resetPasswordOTPExpires = undefined;
        await user.save();

        res.status(200).send({
            success: true,
            message: "Password reset successfully. Please login with your new password"
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in resetting password",
            error: error.message
        });
    }
};


