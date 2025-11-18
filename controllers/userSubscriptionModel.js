import mongoose from "mongoose";


const userSubscriptionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: [true, 'User ID is required'],
        unique: true
    },
    plan: {
        type: String,
        enum: ['free', 'premium'],
        default: 'free'
    },

    isPremium: {
        type: Boolean,
        default: false
    },

    premiumFeatures: {
        unlimitedSwipes: {
            type: Boolean,
            default: false
        },
        priorityVerification: {
            type: Boolean,
            default: false
        },
        adFreeExperience: {
            type: Boolean,
            default: false
        },
        seeWhoLikes: {
            type: Boolean,
            default: false
        },
        readReceipts: {
            type: Boolean,
            default: false
        },
        rewindSwipes: {
            type: Boolean,
            default: false
        },
        advancedFilters: {
            type: Boolean,
            default: false
        },
        boostVisibility: {
            type: Boolean,
            default: false
        },
        customerSupport: {
            type: Boolean,
            default: false
        }
    },

    price: {
        amount: {
            type: Number,
            default: 600
        },

        currency: {
            type: String,
            default: 'INR'
        },
        billingCycle: {
            type: String,
            enum: ['monthly', 'yearly'],
            default: 'monthly'
        }

    },

    subscriptionStartDate: {
        type: Date
    },

    subscriptionEndDate: {
        type: Date
    },

    autoRenew: {
        type: Boolean,
        default: true
    },

    paymentMethod: {
        type: String,
        enum: ['card', 'upi', 'netbanking', 'wallet'],
    },

    transactionHistory: [{
        transactionId: String,
        amount: Number,
        date: {
            type: Date,
            default: Date.now
        },
        status: {
            type: String,
            enum: ['pending', 'completed', 'failed', 'refunded'],
            default: 'pending'
        }
    }]



}, {timestamps:true});


export default mongoose.model('userSubscriptions', userSubscriptionSchema);