import userSettingsModel from "../models/userSettingsModel.js";
import userModel from "../models/userModel.js";


//get user setting
export const getUserSettingsController = async (req, res) => {
    try {
        const { userId } = req.params;

        const userSettings = await userSettingsModel.findOne({ userId });

        if (!userSettings) {
            const newSettings = await userSettingsModel.create({ userId });
            return res.status(200).send({
                success: true,
                data: newSettings
            });
        }

        return res.status(200).send({
            success: true,
            data: userSettings
        })
    } catch (error) {
        console.log(error, 'error getting user setting')
        return res.status(500).send({
            success: false,
            message: "error getting user setting",
            error: error.message
        })
    }
}

//notification setting
export const updateNotificationSettingsController = async (req, res) => {
    try {
        const { userId, notifications } = req.body;

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: "UserId is required"
            })
        }


        let userSettings = await userSettingsModel.findOne({ userId });
        if (!userSettings) {
            userSettings = await userSettingsModel.create({ userId })
        }

        userSettings.notifications = {
            ...userSettings.notifications,
            ...notifications
        };

        await userSettings.save();

        return res.status(200).send({
            success: true,
            message: "Notification updated successfully",
            data: userSettings
        })
    } catch (error) {
        console.log(error, 'error updating notification setting')
        return res.status(500).send({
            success: false,
            message: "error updating notification setting",
            error: error.message
        })
    }
}


// ============ DISCOVERY PREFERENCES ============
export const updateDiscoveryPreferencesController = async (req, res) => {
    try {
        const { userId, discoveryPreferences } = req.body;


        if (!userId) {
            return res.status(400).send({
                success: false,
                message: "UserId is required"
            })
        }

        const userSettings = await userSettingsModel.findOne({ userId });

        if (!userSettings) {
            userSettings = await userSettingsModel.create({ userId })
        }

        if (discoveryPreferences.location) {
            userSettings.discoveryPreferences.location = {
                ...userSettings.discoveryPreferences.location,
                ...discoveryPreferences.location
            };
        }

        if (discoveryPreferences.goGlobal !== undefined) {
            userSettings.discoveryPreferences.goGlobal = discoveryPreferences.goGlobal;
        }

        if (discoveryPreferences.showMe) {
            userSettings.discoveryPreferences.showMe = discoveryPreferences.showMe;
        }

        if (discoveryPreferences.distanceUnit) {
            userSettings.discoveryPreferences.distanceUnit = discoveryPreferences.distanceUnit;
        }

        if (discoveryPreferences.maxDistance) {
            userSettings.discoveryPreferences.maxDistance = discoveryPreferences.maxDistance;
        }

        if (discoveryPreferences.ageRange) {
            userSettings.discoveryPreferences.ageRange = {
                ...userSettings.discoveryPreferences.ageRange,
                ...discoveryPreferences.ageRange

            };
        }

        await userSettings.save();

        return res.status(200).send({
            success: true,
            message: "Discovery Preferences updated successfully",
            data: userSettings
        })


    } catch (error) {
        console.log(error, 'error updating Discovery Preferences')
        return res.status(500).send({
            success: false,
            message: "error updating Discovery Preferences",
            error: error.message
        })
    }
}

// ============ PRIVACY SETTINGS ============

export const updatePrivacySettingsController = async (req, res) => {
    try {
        const { userId, privacy } = req.body;

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: "UserId is required"
            })
        }

        const userSettings = await userSettingsModel.findOne({ userId });

        if (!userSettings) {
            userSettings = await userSettings.create({ userId })
        }

        userSettings.privacy = {
            ...userSettings.privacy,
            ...privacy
        }

        await userSettings.save();

        return res.status(200).send({
            success: true,
            message: "Privacy setting update successfully",
            data: userSettings
        })
    } catch (error) {
        console.log(error, 'error updating Privacy Settings')
        return res.status(500).send({
            success: false,
            message: "error updating Privacy Settings",
            error: error.message
        })
    }
}


// ============ SECURITY SETTINGS ============

export const updateSecuritySettingsController = async (req, res) => {
    try {
        const { userId, security } = req.body;

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: "UserId is required"
            })
        }

        const userSettings = await userSettingsModel.findOne({ userId });

        if (!userSettings) {
            userSettings = await userSettings.create({ userId })
        }

        userSettings.security = {
            ...userSettings.security,
            ...security
        }

        await userSettings.save();

        return res.status(200).send({
            message: "Privacy setting update successfully",
            success: true,
            data: userSettings
        })

    } catch (error) {
        console.log(error, 'error updating Security Settings')
        return res.status(500).send({
            success: false,
            message: "error updating Security Settings",
            error: error.message
        })
    }
}

// ============ BLOCK USER ============

export const blockUserController = async (req, res) => {
    try {
        const { userId, blockUserId, reason } = req.body;

        if (!userId || !blockUserId) {
            return res.status(400).send({
                success: false,
                message: 'User ID and Block User ID are required'
            });
        }

        // Check if user trying to block themselves
        if (userId === blockUserId) {
            return res.status(400).send({
                success: false,
                message: 'You cannot block yourself'
            });
        }

        let userSettings = await userSettingsModel.findOne({ userId });

        if (!userSettings) {
            userSettings = await userSettingsModel.create({ userId });
        }

        // Check if already blocked
        const alreadyBlocked = userSettings.blockedUsers.some(
            blocked => blocked.userId.toString() === blockUserId
        );

        if (alreadyBlocked) {
            return res.status(400).send({
                success: false,
                message: 'User is already blocked'
            });
        }

        userSettings.blockedUsers.push({
            userId: blockUserId,
            blockedAt: new Date(),
            reason: reason || 'No reason provided'
        });

        await userSettings.save();

        return res.status(200).send({
            success: true,
            message: 'User blocked successfully',
            data: userSettings.blockedUsers
        });

    } catch (error) {
        console.error('Error blocking user:', error);
        return res.status(500).send({
            success: false,
            message: 'Error blocking user',
            error: error.message
        });
    }
};

// ============ UNBLOCK USER ============

export const unblockUserController = async (req, res) => {
    try {
        const { userId, unblockUserId } = req.body;

        if (!userId || !unblockUserId) {
            return res.status(400).send({
                success: false,
                message: "UserId and unblockUserId is required"
            })
        }


        const userSettings = await userSettingsModel.findOne({ userId });

        if (!userSettings) {
            return res.status(404).send({
                success: false,
                message: "Setting not found"
            });
        }

        userSettings.blockedUsers = userSettings.blockedUsers.filter(
            blocked => blocked.userId.toString() !== unblockUserId
        );

        await userSettings.save();

        return res.status(200).send({
            success: true,
            message: "User unblock successfully",
            data: userSettings.blockedUsers
        });


    } catch (error) {
        console.log(error, 'error unblocking user')
        return res.status(500).send({
            success: false,
            message: "error unblocking user",
            error: error.message
        })
    }
}


// ============ GET BLOCKED USERS ============

export const getBlockedUsersController = async (req, res) => {
    try {
        const { userId } = req.params;

        const userSettings = await userSettingsModel
            .findOne({ userId })
            .populate('blockedUsers.userId', 'firstName lastName username');

        if (!userSettings) {
            return res.status(200).send({
                success: true,
                data: []
            });
        }

        return res.status(200).send({
            success: true,
            data: userSettings.blockedUsers
        });

    } catch (error) {
        console.log(error, 'error get blocking user')
        return res.status(500).send({
            success: false,
            message: "error get blocking user",
            error: error.message
        })
    }
}


export const updateActiveStatusController = async (req, res) => {
    try {
        const { userId, showActiveStatus } = req.body;

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: "UserId is required"
            })
        }

        const userSettings = await userSettingsModel.findOne({ userId });

        if (!userSettings) {
            userSettings = await userSettingsModel.create({ userId });
        }

        userSettings.activeStatus.showActiveStatus = showActiveStatus;
        userSettings.activeStatus.lastActive = new Date();

        await userSettings.save();

        return res.status(200).send({
            success: true,
            message: "Active Status updated successfully",
            data: userSettings.activeStatus
        })
    } catch (error) {
        console.log(error, 'error update active status')
        return res.status(500).send({
            success: false,
            message: "error update active status",
            error: error.message
        })
    }
}


// ============ DEACTIVATE ACCOUNT ============

export const deactivateAccountController = async (req, res) => {
    try {
        const { userId } = req.body;


        if (!userId) {
            return res.status(400).send({
                success: false,
                message: "UserId is required"
            })
        }

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User Not Found"
            })
        }

        user.isActive = false;
        await user.save();

        return res.status(200).send({
            success: true,
            message: 'Account Deactivated successfully'
        });

    } catch (error) {
        console.log(error, 'error deactivate Account')
        return res.status(500).send({
            success: false,
            message: "error deactivate Account",
            error: error.message
        })
    }
}



//=====================DELETE ACCOUNT ======================

export const deleteAccountController = async (req, res) => {
  try {
    const { userId, password } = req.body;

    if (!userId || !password) {
      return res.status(400).send({
        success: false,
        message: 'User ID and password are required'
      });
    }

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).send({
        success: false,
        message: 'User not found'
      });
    }

    // Verify password before deletion
    const { comparePassword } = await import('../helpers/authHelper.js');
    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
      return res.status(400).send({
        success: false,
        message: 'Incorrect password'
      });
    }

    // Delete user and all related data
    await userModel.findByIdAndDelete(userId);
    await userSettingsModel.findOneAndDelete({ userId });

    return res.status(200).send({
      success: true,
      message: 'Account deleted permanently'
    });

  } catch (error) {
    console.error('Error deleting account:', error);
    return res.status(500).send({
      success: false,
      message: 'Error deleting account',
      error: error.message
    });
  }
};

