import mongoose from "mongoose";


const datingIntentionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: [true, 'User ID is required'],
        unique: true
    },
    intention: {
        type: String,
        required: [true, 'Dating intention is required'],
        enum: [
            'long-term-partner',
            'long-term-open-to-short',
            'short-term-open-to-long',
            'short-term-fun',
            'new-friends',
            'still-figuring-it-out'
        ],
        trim: true
    },
    visibleOnProfile: {
        type: Boolean,
        default: true
    }
}, {timestamps: true});


export default mongoose.model('datingIntentions', datingIntentionSchema);