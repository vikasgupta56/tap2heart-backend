import mongoose from "mongoose";

const relationshipGoalSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: [true, "User ID is required"],
        unique: true
    },
    goalType: {
        type: String,
        required: [true, "Relationship goal type is required"],
        enum: ['dating', 'friendship', 'casual', 'serious-relationship'],
        trim: true
    },

    description: {
        type: String,
        maxlength: [200, 'Description cannot exceed 200 characters']
    }
}, {timestamps: true})

export default mongoose.model('relationshipGoals', relationshipGoalSchema);