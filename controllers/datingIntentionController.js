import { message } from "antd";
import datingIntentionModel from "../models/datingIntentionModel.js";
import userModel from "../models/userModel.js";


//Set dating intension

export const setDatingIntentionController = async (req, res) => {
    try {
        const { userId, intention, visibleOnProfile } = req.body;

        //Validation

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: "User ID is required"
            });
        }

        if (!intention) {
            return res.status(400).send({
                success: false,
                message: "Dating intension is required"
            });
        }

        //valid intensions
        const validIntentions = [
            'long-term-partner',
            'long-term-open-to-short',
            'short-term-open-to-long',
            'short-term-fun',
            'new-friends',
            'still-figuring-it-out'
        ];

        if (!validIntentions.includes(intention)) {
            return res.status(400).send({
                success: false,
                message: 'Invalid dating intention'
            })
        }

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }

        //check if intension already exits

        let datingIntention = await datingIntentionModel.findOne({ userId })

        if (datingIntention) {
            //Update existing intension
            datingIntention.intention = intention;
            datingIntention.visibleOnProfile = visibleOnProfile !== undefined ? visibleOnProfile : datingIntention.visibleOnProfile;
            await datingIntention.save();
        } else {
            //create new Intension
            datingIntention = await datingIntentionModel.create({
                userId,
                intention,
                visibleOnProfile: visibleOnProfile !== undefined ? visibleOnProfile : true
            });
        }

        //update user onboarding step
        if (user.onboardingStep < 3) {
            user.onboardingStep = 3;
            await user.save();
        }

        return res.status(200).send({
            success: true,
            message: 'Dating intention saved successfully',
            data: datingIntention
        });


    } catch (error) {
        console.log("Error setting dating intension", error);
        return res.status(500).send({
            success: false,
            message: 'Error in setting dating intension',
            error: error.message
        });
    }
}


// get Dating Intention
export const getDatingIntentionController = async (req, res) => {
    try {
        const { userId } = req.params;

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        const datingIntention = await datingIntentionModel.findOne({ userId });

        if (!datingIntention) {
            return res.status(404).send({
                success: false,
                message: 'Dating intention not found'
            });
        }

        return res.status(200).send({
            success: true,
            data: datingIntention
        });

    } catch (error) {
        console.error('Error getting dating intention:', error);
        return res.status(500).send({
            success: false,
            message: 'Error in getting dating intention',
            error: error.message
        });
    }
};


//Toggle visibility on profile

export const toggleIntentionVisibilityController = async (req, res) => {
    try {
        const { userId, visibleOnProfile } = req.body;

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        if (visibleOnProfile === undefined) {
            return res.status(400).send({
                success: false,
                message: 'Visibility status is required'
            });
        }

        const datingIntention = await datingIntentionModel.findOne({ userId });

        if (!datingIntention) {
            return res.status(404).send({
                success: false,
                message: "Dating intension not found"
            });
        }

        datingIntention.visibleOnProfile = visibleOnProfile;
        await datingIntention.save();

        return res.status(200).send({
            success: true,
            message: `Intention visibility ${visibleOnProfile ? 'enabled' : 'disabled'} successfully`,
            data: datingIntention
        });

    } catch (error) {
        console.error('Error toggling visibility', error);
        return res.status(500).send({
            success: false,
            message: 'Error in toggling visibility',
            error: error.message
        });
    }
}



// Get All Available Intentions (for dropdown/selection)

export const getAllIntentionsController = async (req, res) => {
    try {
        const intentions = [
            {
                value: 'long-term-partner',
                label: 'Long-term partner',
                description: 'Ready for something serious'
            },
            {
                value: 'long-term-open-to-short',
                label: 'Long-term, open to short',
                description: 'Looking for long-term but open to short-term'
            },
            {
                value: 'short-term-open-to-long',
                label: 'Short-term, open to long',
                description: 'Starting casual but open to more'
            },
            {
                value: 'short-term-fun',
                label: 'Short-term fun',
                description: 'Looking for fun, nothing serious'
            },
            {
                value: 'new-friends',
                label: 'New friends',
                description: 'Just want to meet new people'
            },
            {
                value: 'still-figuring-it-out',
                label: 'Still figuring it out',
                description: 'Not sure yet, let\'s see'
            }
        ];

        return res.status(200).send({
            success: true,
            data: intentions
        });
    } catch (error) {
        console.error('Error getting intentions:', error);
        return res.status(500).send({
            success: false,
            message: 'Error in getting intentions',
            error: error.message
        });
    }
}