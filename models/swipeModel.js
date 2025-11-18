
import mongoose from "mongoose"


const swipeSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true,
        index: true
    },

    targetUserId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true,
        index: true
    },
    swipeType: {
        type: String,
        enum: ['like', 'dislike', 'superlike'],
        required: true
    },
    isMatch: {
        type: Boolean,
        default: false
    },
    matchedAt: {
        type: Date
    }
}, { timestamps: true });


swipeSchema.index({ userId: 1, targetUserId: 1 }, { unique: true });
swipeSchema.index({ userId: 1, swipeType: 1 });
swipeSchema.index({ targetUserId: 1, swipeType: 1 });

export default mongoose.model('swipes', swipeSchema);