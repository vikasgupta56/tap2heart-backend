import userModel from "../models/userModel.js";


export const updateUserProfileController = async (req, res) => {
    try {
        const { userId } = req.params;
        const {
            firstName,
            lastName,
            dateOfBirth,
            gender,
            pronouns,
            height,
            weight,
            jobTitle,
            company,
            school,
            livingIn,
            aboutMe,
            bio,
            socialMedia
        } = req.body;

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }

        //Update user fields
        if (firstName) user.firstName = firstName;
        if (lastName) user.lastName = lastName;
        if (dateOfBirth) user.dateOfBirth = dateOfBirth;
        if (gender) user.gender = gender;
        if (pronouns) user.pronouns = pronouns;

        //height
        if (height) {
            user.height = {
                value: height.value,
                unit: height.unit || 'cm',
                displayText: height.displayText
            };
        }

        //weight
        if (weight) {
            user.weight = {
                value: weight.value,
                unit: weight.unit || 'kg',
                displayText: weight.displayText

            };
        }

        if (jobTitle !== undefined) user.jobTitle = jobTitle;
        if (company !== undefined) user.company = company;
        if (school !== undefined) user.school = school;
        if (livingIn !== undefined) user.livingIn = livingIn;
        if (aboutMe !== undefined) user.aboutMe = aboutMe;
        if (bio !== undefined) user.bio = bio;

        if (socialMedia) {
            user.socialMedia = {
                facebook: socialMedia.facebook || user.socialMedia?.facebook,
                instagram: socialMedia.instagram || user.socialMedia?.instagram,
                twitter: socialMedia.twitter || user.socialMedia?.twitter,
                linkedin: socialMedia.linkedin || user.socialMedia?.linkedin,
                tiktok: socialMedia.tiktok || user.socialMedia?.tiktok
            };
        }


        user.calculateProfileCompletion();

        await user.save();

        //return user without password
        const userResponse = user.toObject();
        delete userResponse.password;

        return res.status(200).send({
            success: true,
            message: "Profile updated successfully",
            data: userResponse
        });

    } catch (error) {
        console.error('Error updating profile:', error);
        return res.status(500).send({
            success: false,
            message: 'Error updating profile',
            error: error.message
        });
    }
}


//get user profile

export const getUserProfileController = async (req, res) => {
    try {
        const { userId } = req.params;

        const user = await userModel.findById(userId).select('-password -resetPasswordOTP -resetPasswordOTPExpires');

        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }

        // Calculate and update profile completion
        user.calculateProfileCompletion();
        await user.save();

        return res.status(200).send({
            success: true,
            data: user
        });

    } catch (error) {
        console.error('Error getting profile:', error);
        return res.status(500).send({
            success: false,
            message: 'Error getting profile',
            error: error.message
        });
    }
};




// Update Basic Info (Name, Birthday, Gender, Pronouns)

export const updateBasicInfoController = async (req, res) => {
    try {
        const { userId } = req.params;
        const { firstName, lastName, dateOfBirth, gender, pronouns } = req.body;

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            })
        }

        if (firstName) user.firstName = firstName;
        if (lastName) user.lastName = lastName;
        if (dateOfBirth) user.dateOfBirth = dateOfBirth
        if (gender) user.gender = gender;
        if (pronouns) user.pronouns = pronouns;

        user.calculateProfileCompletion();
        await user.save();

        const userResponse = user.toObject();
        delete userResponse.password;

        return res.status(200).send({
            success: true,
            message: "Basic info updated successfully",
            data: userResponse
        });

    } catch (error) {
        console.error('Error updating basic info:', error);
        return res.status(500).send({
            success: false,
            message: 'Error updating basic info',
            error: error.message
        });
    }
}


// Update Physical Info (Height, Weight)

export const updatePhysicalInfoController = async (req, res) => {
    try {

        const { userId } = req.params;
        const { height, weight } = req.body;

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }

        if (height) {
            user.height = {
                value: height.value,
                unit: height.unit || 'cm',
                displayText: height.displayText || `${height.value} ${height.unit || 'cm'}`
            }
        }

        if (weight) {
            user.weight = {
                value: weight.value,
                unit: weight.unit || 'kg',
                displayText: weight.displayText || `${weight.value} ${weight.unit || 'kg'}`
            };
        }

        user.calculateProfileCompletion();
        await user.save();

        const userResponse = user.toObject();
        delete userResponse.password;

        return res.status(200).send({
            success: true,
            message: "Physical info updated successfully",
            data: userResponse
        });

    } catch (error) {
        console.error('Error updating physical info:', error);
        return res.status(500).send({
            success: false,
            message: 'Error updating physical info',
            error: error.message
        });
    }
}



// Update Professional Info (Job, Company, School)
export const updateProfessionalInfoController = async (req, res) => {

    try {
        const { userId } = req.params;
        const { jobTitle, company, school } = req.body;

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }

        if (jobTitle !== undefined) user.jobTitle = jobTitle;
        if (company !== undefined) user.company = company;
        if (school !== undefined) user.school = school;

        user.calculateProfileCompletion();
        await user.save();

        const userResponse = user.toObject();
        delete userResponse.password;

        return res.status(200).send({
            success: true,
            message: "Professional info updated successfully",
            data: userResponse
        });
    } catch (error) {
        console.error('Error updating professional info:', error);
        return res.status(500).send({
            success: false,
            message: 'Error updating professional info',
            error: error.message
        });


    }
}


// Update Location
export const updateLocationController = async (req, res) => {
    try {
        const { userId } = req.params;
        const { livingIn } = req.body;

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            })
        }

        if (livingIn !== undefined) user.livingIn = livingIn;

        user.calculateProfileCompletion();
        await user.save();

        const userResponse = user.toObject();
        delete userResponse.password;

        return res.status(200).send({
            success: true,
            message: "Location updated successfully",
            data: userResponse
        });
    } catch (error) {
        console.error('Error updating location:', error);
        return res.status(500).send({
            success: false,
            message: 'Error updating location',
            error: error.message
        })
    }
}


export const updateAboutMeController = async (req, res) => {
  try {
    const { userId } = req.params;
    const { aboutMe, bio } = req.body;

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).send({
        success: false,
        message: 'User not found'
      });
    }

    if (aboutMe !== undefined) user.aboutMe = aboutMe;
    if (bio !== undefined) user.bio = bio;

    user.calculateProfileCompletion();
    await user.save();

    const userResponse = user.toObject();
    delete userResponse.password;

    return res.status(200).send({
      success: true,
      message: 'About me updated successfully',
      data: userResponse
    });

  } catch (error) {
    console.error('Error updating about me:', error);
    return res.status(500).send({
      success: false,
      message: 'Error updating about me',
      error: error.message
    });
  }
};

// Update Social Media
export const updateSocialMediaController = async (req, res) => {
  try {
    const { userId } = req.params;
    const { facebook, instagram, twitter, linkedin } = req.body;

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).send({
        success: false,
        message: 'User not found'
      });
    }

    if (!user.socialMedia) {
      user.socialMedia = {};
    }

    if (facebook !== undefined) user.socialMedia.facebook = facebook;
    if (instagram !== undefined) user.socialMedia.instagram = instagram;
    if (twitter !== undefined) user.socialMedia.twitter = twitter;
    if (linkedin !== undefined) user.socialMedia.linkedin = linkedin;

    user.calculateProfileCompletion();
    await user.save();

    const userResponse = user.toObject();
    delete userResponse.password;

    return res.status(200).send({
      success: true,
      message: 'Social media updated successfully',
      data: userResponse
    });

  } catch (error) {
    console.error('Error updating social media:', error);
    return res.status(500).send({
      success: false,
      message: 'Error updating social media',
      error: error.message
    });
  }
};