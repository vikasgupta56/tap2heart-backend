import mongoose from "mongoose";

const userLanguagesSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: [true, 'User ID is required'],
        unique: true
    },
    languages: [{
        code: {
            type: String,
            required: true,
            enum: [
                'en-us', 'en-uk', 'hi', 'mr', 'te', 'pa',
                'ta', 'gu', 'es', 'fr', 'de', 'pt', 'it',
                'ja', 'ko', 'zh', 'ar', 'bn', 'ru'
            ]
        },
        name: {
            type: String,
            required: true
        },
        nativeName: {
            type: String
        },
        isSelected: {
            type: Boolean,
            default: false
        },
        proficiency: {
            type: String,
            enum: ['basic', 'conversational', 'fluent', 'native'],
            default: 'conversational'
        },
        addedAt: {
            type: Date,
            default: Date.now
        }
    }]
}, { timestamps: true });

export default mongoose.model('userLanguages', userLanguagesSchema);