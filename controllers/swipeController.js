
import userSettingsModel from "../models/userSettingsModel.js"
import userModel from "../models/userModel.js";
import swipeModel from "../models/swipeModel.js";
import matchModel from "../models/matchModel.js";



export const getSwipableProfilesController = async (req, res) => {
    try {
        const { userId } = req.params;
        const { limit = 10 } = req.query;

        //get user setting and preference
        const userSettings = await userSettingsModel.findOne({ userId });
        const currentUser = await userModel.findById(userId);

        if (!currentUser) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }


        //get users already swiped(like/dislike)
        const swipedUsers = await swipeModel.find({ userId }).select('targetUserId');
        const swipedUserIds = swipedUsers.map(swipe => swipe.targetUserId.toString());

        //get blocked users
        const blockedUserIds = userSettings?.blockedUsers?.map(b => b.userId.toString()) || [];

        //build query based discovery preferences
        const query = {
            _id: {
                $nin: [
                    ...swipedUserIds.map(id => id),       // Don't show already swiped profiles
                    ...blockedUserIds.map(id => id),       // Don't show blocked users
                    userId                                    // Don't show yourself
                ]
            }
        };

        //filter by gender preference
        if (userSettings?.discoveryPreferences?.showMe) {
            const showMe = userSettings.discoveryPreferences.showMe;
            if (showMe !== 'everyone') {
                query.gender = showMe === 'men' ? 'male' : 'female'
            }
        }

        //filter by age range
        if (userSettings?.discoveryPreferences?.ageRange) {
            const { min, max } = userSettings.discoveryPreferences.ageRange
            query.age = { $gte: min, $lte: max };
        }

        //get potential matches
        let potentialMatches = await userModel
            .find(query)
            .select('firstName lastName username age gender bio dateOfBirth location')
            .limit(parseInt(limit));

        //if distance filter enabled, filter by location
        if (userSettings?.discoveryPreferences?.maxDistance && currentUser.location?.coordinates) {
            potentialMatches = potentialMatches.filter(user => {
                if (!user.location?.coordinates) return false;

                return true;
            });
        }

        //enrich profile with additional data
        const enrichedProfiles = await Promise.all(
            potentialMatches.map(async (user) => {
                const [photos, preferences, languages] = await Promise.all([
                    userPhotosModel.findOne({ userId: user._id }),
                    userPreferencesModel.findOne({ userId: user._id }),
                    userLanguagesModel.findOne({ userId: user._id })
                ]);

                //calculate distance (placeholder)
                let distance = "Nearby";
                if (currentUser.location?.city && user.location?.city) {
                    if (currentUser.location.city === user.location.city) {
                        distance = `${Math.floor(Math.random() * 10) + 1} km`;
                    } else {
                        distance = `${Math.floor(Math.random() * 50) + 10} km`;
                    }
                }

                return {
                    _id: user._id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    username: user.username,
                    age: user.age,
                    gender: user.gender,
                    bio: user.bio,
                    location: {
                        city: user.location?.city || "Unknown",
                        distance: distance
                    },
                    photos: photos?.photos || [],
                    interests: preferences?.musicPreferences?.slice(0, 3) || [],
                    similarInterests: calculateSimilarInterests(
                        preferences,
                        await userPreferencesModel.findOne({ userId })
                    ),
                    languages: languages?.languages?.slice(0, 2) || [],
                    relationshipGoal: preferences?.familyPlans || null,
                    religion: preferences?.religion || null,
                    education: preferences?.education || null,
                    lifestyle: {
                        workout: preferences?.workout,
                        smoking: preferences?.smokingHabits
                    },
                    personalityType: preferences?.personalityType || null,
                    zodiacSign: preferences?.zodiacSign || null

                }
            })
        );

        return res.status(200).send({
            success: true,
            count: enrichedProfiles.length,
            data: enrichedProfiles
        });

    } catch (error) {
        console.log(error, "Error getting swipable profile");
        return res.status(500).send({
            success: false,
            message: "Error getting swipable profile",
            error: error.message
        })
    }
}


// Helper function to calculate similar interests
function calculateSimilarInterests(userPrefs, currentUserPrefs) {
    if (!userPrefs || !currentUserPrefs) return 0;

    let similarCount = 0;
    const prefsToCompare = [
        'musicPreferences',
        'moviesPreferences',
        'travelPreferences'
    ]

    prefsToCompare.forEach(pref => {
        if (userPrefs[pref] && currentUserPrefs[pref]) {
            const common = userPrefs[pref].filter(item =>
                currentUserPrefs[pref].includes(item)
            );
            similarCount += common.length;
        }
    });

    return similarCount;

}


// ================= SWIPE RIGHT (LIKE) =====================

export const swipeRightController = async (req, res) => {
    try {
        const { userId, targetUserId } = req.body;

        if (!userId || !targetUserId) {
            return res.status(400).send({
                success: false,
                message: "User ID and Target User ID are required"
            });
        }

        //check if already swiped
        const existingSwipe = await swipeModel.findOne({ userId, targetUserId })
        if (existingSwipe) {
            return res.status(400).send({
                success: false,
                message: 'Already swiped on this user'
            });
        }

        //create swipe record
        const swipe = await swipeModel.create({
            userId,
            targetUserId,
            swipeType: 'like'
        });

        //check if target user also liked
        const reciprocalSwipe = await swipeModel.findOne({
            userId: targetUserId,
            targetUserId: userId,
            swipeType: { $in: ['like', 'superlike'] }
        });

        let isMatch = false;
        let matchData = null;

        if (reciprocalSwipe) {
            isMatch = true;

            //update both swipe
            swipe.isMatch = true;
            swipe.matchedAt = new Date();
            await swipe.save();

            reciprocalSwipe.isMatch = true;
            reciprocalSwipe.matchedAt = new Date();
            await reciprocalSwipe.save();

            //create match record
            const [smallerId, largerId] = [userId, targetUserId].sort();
            matchData = await matchModel.create({
                user1Id: smallerId,
                user2Id: largerId,
                matchedAt: new Date()
            });

            //populate match with user details
            matchData = await matchModel.findById(matchData._id)
                .populate('user1Id', 'firstName lastName username')
                .populate('user2Id', 'firstName lastName username');
        }

        return res.status(200).send({
            success: true,
            message: isMatch ? "It's a Match! 🎉" : 'Liked successfully',
            isMatch,
            data: {
                swipe,
                match: matchData
            }
        });

    } catch (error) {
        console.error('Error in swipe right:', error);
        return res.status(500).send({
            success: false,
            message: 'Error processing like',
            error: error.message
        });
    }
}


// ============== SWIPE LEFT (DISLIKE) ========================

export const swipeLeftController = async (req, res) => {
    try {
        const { userId, targetUserId } = req.body;

        if (!userId || !targetUserId) {
            return res.status(400).send({
                success: false,
                message: 'User ID and Target User ID are required'
            });
        }

        // check if already swiped
        const existingSwipe = await swipeModel.findOne({ userId, targetUserId })
        if (existingSwipe) {
            return res.status(400).send({
                success: false,
                message: 'Already swiped on this user'
            });
        }

        //create dislike
        const swipe = await swipeModel.create({
            userId,
            targetUserId,
            swipeType: 'dislike'
        });

        return res.status(200).send({
            success: true,
            message: 'Passed successfully',
            data: swipe
        });


    } catch (error) {
        console.error('Error in swipe left:', error);
        return res.status(500).send({
            success: false,
            message: 'Error processing like',
            error: error.message
        });
    }
}


// =============== super like ==========

export const superLikeController = async (req, res) => {
    try {
        const { userId, targetUserId } = req.body;

        if (!userId || !targetUserId) {
            return res.status(400).send({
                success: false,
                message: "User ID and Target User ID are required"
            });
        }

        const existingSwipe = await swipeModel.findOne({userId, targetUserId})
        if (existingSwipe) {
            return res.status(400).send({
                success: false,
                message:'Already swiped on this user'
            });
        }

        //create super like record
        const swipe = await swipeModel.create({
            userId,
            targetUserId,
            swipeType:'superlike'
        });


        const reciprocalSwipe = await swipeModel.findOne({
            userId:targetUserId,
            targetUserId: userId,
            swipeType: { $in : ['like', 'superlike']}
        });

        let isMatch = false;
        let matchData = null;

        if(reciprocalSwipe) {
            isMatch = true;
            swipe.isMatch = true,
            swipe.matchedAt = new Date();
            await swipe.save();

            
        }
    } catch (error) {
        console.log(error, "error in super like");
        return res.status(500).send({
            success: false,
            message: "Error in superlike",
            error: error.message
        })
    }
}