import userModel from "../models/userModel.js";
import userSubscriptionModel from "./userSubscriptionModel.js";



export const getUserSubscriptionController = async (req, res) => {
    try {
        const { userId } = req.params;

        let subscription = await userSubscriptionModel.findOne({ userId });

        if (!subscription) {

            subscription = await userSubscriptionModel.create({
                userId,
                plan: "free",
                isPremium: false
            });
        }

        return res.status(200).send({
            success: true,
            data: subscription
        })

    } catch (error) {
        console.log(error, "Error getting subscription")
        return res.status(500).send({
            success: false,
            message: "Error getting subscription",
            error: error.message
        })
    }
}


//============ ACTIVATE PREMIUM =====================

export const activatePremiumController = async (req, res) => {
    try {
        const { userId, paymentMethod, billingCycle } = req.body;

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'UserId is required'
            });
        }

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User Not Found"
            })
        }

        let subscription = await userSubscriptionModel.findOne({ userId });
        if (!subscription) {
            subscription = await userSubscriptionModel.create({ userId })
        }

        const startDate = new Date();
        const endDate = new Date();
        if (billingCycle === 'yearly') {
            endDate.setFullYear(endDate.getFullYear() + 1);
        } else {
            endDate.setMonth(endDate.getMonth() + 1);
        }

        subscription.plan = 'premium';
        subscription.isPremium = true,
            subscription.premiumFeatures = {
                unlimitedSwipes: true,
                priorityVerification: true,
                adFreeExperience: true,
                seeWhoLikes: true,
                readReceipts: true,
                rewindSwipes: true,
                advancedFilters: true,
                boostVisibility: true,
                customerSupport: true
            };

        subscription.price.billingCycle = billingCycle || 'monthly';
        subscription.subscriptionStartDate = startDate;
        subscription.subscriptionEndDate = endDate;
        subscription.paymentMethod = paymentMethod;

        //add transaction
        // TXN ek short form hai jo transaction ID banane ke liye use hota hai.
        subscription.transactionHistory.push({
            transactionId: `TXN${Date.now()}`,
            amount: billingCycle === 'yearly' ? 6000 : 600,
            date: new Date(),
            status: 'completed'
        });

        await subscription.save();

        return res.status(200).send({
            success: true,
            message: "Premium activated successfully",
            data: subscription
        });

    } catch (error) {
        console.log(error, "Error getting subscription")
        return res.status(500).send({
            success: false,
            message: "Error getting subscription",
            error: error.message
        })
    }
}


// ============ CANCEL SUBSCRIPTION ============

export const cancelSubscriptionController = async (req, res) => {
    try {


        const { userId } = req.body;
        
        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        let subscription = await userSubscriptionModel.findOne({ userId });

        if (!subscription) {
            return res.status(404).send({
                success: false,
                message: 'Subscription not found'
            });
        }

        subscription.autoRenew = false;

        await subscription.save();

        return res.status(200).send({
            success: true,
            message: 'Subscription will be cancelled at the end of billing period',
            data: subscription
        });

    } catch (error) {
        console.error('Error cancelling subscription:', error);
        return res.status(500).send({
            success: false,
            message: 'Error cancelling subscription',
            error: error.message
        });
    }
};