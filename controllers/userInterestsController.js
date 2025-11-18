
import UserInterests from "../models/userInterestsModel.js";


export const saveUserInterests = async (req, res) => {
    try {

        const { userId, selectedInterests, customInterests } = req.body;

        //validation
        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User ID is required"
            });
        }

        if (!selectedInterests || selectedInterests.length === 0) {
            return res.status(400).json({
                success: false,
                message: "At least one interest must be selected"
            });
        }

        //check if interesta already exits
        let userInterests = await UserInterests.findOne({ userId });

        if (userInterests) {
            //update existing interrest
            userInterests.selectedInterests = selectedInterests;
            userInterests.customInterests = customInterests || [];
            await userInterests.save();
        } else {
            //create new interests
            userInterests = await UserInterests.create({
                userId,
                selectedInterests,
                customInterests: customInterests || []
            });
        }

        return res.status(200).json({
            success: true,
            message: "Interest saved successfully",
            data: userInterests
        });


    } catch (error) {
        console.log('Error saving user interests', error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
}



// Get user Interests

export const getUserInterests = async (req, res) => {

    try {
        const { userId } = req.params;

        const userInterests = await UserInterests.findOne({ userId });

        if (!userInterests) {
            return res.status(404).json({
                success: false,
                message: 'User interests not found'
            });
        }

        return res.status(200).json({
            success: true,
            data: userInterests
        });

    } catch (error) {
        console.error('Error getting user interests:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
}

// get all Available Interests

export const getAllInterests = async (req, res) => {
    try {
        const interest = [
            'astrology', 'poetry', 'nature', 'coffee', 'coding', 'music',
            'reading', 'yoga', 'sports', 'pets', 'board-games', 'fashion',
            'fitness', 'dancing', 'movies', 'stand-up-comedy', 'acting',
            'science', 'rock-climbing'
        ];


        return res.status(200).json({
            success: true,
            data: interest
        });
    } catch (error) {
        console.log("Error getting all interest", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
};