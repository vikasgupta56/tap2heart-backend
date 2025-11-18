import mongoose from "mongoose";


const matchSchema = new mongoose.Schema({
    user1Id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },

     user2Id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },

    matchedAt: {
        type:Date,
        default:Date.now
    },

    lastMessageAt: {
        type:Date
    },
    isChatActive: {
        type:Boolean,
        default: true
    },
    unmatchedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref:'users'
    },
    unmatchedAt: {
        type:Date
    }

}, {timestamps: true});

//unique match bwtween two users
matchSchema.index({user1Id:1, user2Id:1}, {unique: true});


export default mongoose.model('matches', matchSchema);