//Relationship 

import relationshipGoalModel from "../models/relationshipGoalModel.js";

export const setRelationshipGoal = async (req, res) => {
    try {

        const { userId, goalType, description } = req.body;

        //validation
        if (!userId || !goalType) {
            return res.status(400).json({
                success: false,
                message: "User ID and goal type are required"
            });
        }

        // Check if goal already exists

        let relationshipGoal = await relationshipGoalModel.findOne({ userId })

        if (relationshipGoal) {
            //update existing goal
            relationshipGoal.goalType = goalType;
            relationshipGoal.description = description;
            await relationshipGoal.save();
        } else {
            //Create new goal
            relationshipGoal = await relationshipGoalModel.create({
                userId,
                goalType,
                description
            });
        }

        return res.status(200).json({
            success: true,
            message: "Relationship goal saved successfully",
            data: relationshipGoal
        });

    } catch (error) {
        console.log('Error setting relationship goal', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
}

// get Relationship Goal
export const getRelationshipGoal = async (req, res) => {
    try {
        const { userId } = req.params;

        const relationshipGoal = await relationshipGoalModel.findOne({ userId })

        if (!relationshipGoal) {
            return res.status(404).json({
                success: false,
                message: "Relationship goal not found"
            });

        }


        return res.status(200).json({
            success: true,
            data: relationshipGoal
        });
    } catch (error) {
        console.error('Error getting relationship goal:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
}