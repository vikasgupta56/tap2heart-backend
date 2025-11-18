// controllers/swipeController.js
import swipeModel from "../models/swipeModel.js";
import matchModel from "../models/matchModel.js";
import userModel from "../models/userModel.js";
import userSettingsModel from "../models/userSettingsModel.js";
import userPreferencesModel from "../models/userPreferencesModel.js";
import userPhotosModel from "../models/userPhotosModel.js";
import userLanguagesModel from "../models/userLanguagesModel.js";

// ============ GET SWIPABLE PROFILES ============
export const getSwipableProfilesController = async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 10 } = req.query;

    // Get user's settings and preferences
    const userSettings = await userSettingsModel.findOne({ userId });
    const currentUser = await userModel.findById(userId);

    if (!currentUser) {
      return res.status(404).send({
        success: false,
        message: 'User not found'
      });
    }

    // Get users already swiped (liked/disliked)
    const swipedUsers = await swipeModel.find({ userId }).select('targetUserId');
    const swipedUserIds = swipedUsers.map(swipe => swipe.targetUserId.toString());

    // Get blocked users
    const blockedUserIds = userSettings?.blockedUsers?.map(b => b.userId.toString()) || [];

    // Build query based on discovery preferences
    const query = {
      _id: { 
        $nin: [
          ...swipedUserIds.map(id => id),
          ...blockedUserIds.map(id => id),
          userId // Exclude self
        ] 
      }
    };

    // Filter by gender preference
    if (userSettings?.discoveryPreferences?.showMe) {
      const showMe = userSettings.discoveryPreferences.showMe;
      if (showMe !== 'everyone') {
        query.gender = showMe === 'men' ? 'male' : 'female';
      }
    }

    // Filter by age range
    if (userSettings?.discoveryPreferences?.ageRange) {
      const { min, max } = userSettings.discoveryPreferences.ageRange;
      query.age = { $gte: min, $lte: max };
    }

    // Get potential matches
    let potentialMatches = await userModel
      .find(query)
      .select('firstName lastName username age gender bio dateOfBirth location')
      .limit(parseInt(limit));

    // If distance filter is enabled, filter by location
    if (userSettings?.discoveryPreferences?.maxDistance && currentUser.location?.coordinates) {
      // This would require geospatial queries - simplified version
      potentialMatches = potentialMatches.filter(user => {
        if (!user.location?.coordinates) return false;
        // Calculate distance (simplified - you'd use proper geo calculations)
        return true; // Placeholder
      });
    }

    // Enrich profiles with additional data
    const enrichedProfiles = await Promise.all(
      potentialMatches.map(async (user) => {
        const [photos, preferences, languages] = await Promise.all([
          userPhotosModel.findOne({ userId: user._id }),
          userPreferencesModel.findOne({ userId: user._id }),
          userLanguagesModel.findOne({ userId: user._id })
        ]);

        // Calculate distance (placeholder)
        let distance = 'Nearby';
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
            city: user.location?.city || 'Unknown',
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
        };
      })
    );

    return res.status(200).send({
      success: true,
      count: enrichedProfiles.length,
      data: enrichedProfiles
    });

  } catch (error) {
    console.error('Error getting swipable profiles:', error);
    return res.status(500).send({
      success: false,
      message: 'Error getting swipable profiles',
      error: error.message
    });
  }
};

// Helper function to calculate similar interests
function calculateSimilarInterests(userPrefs, currentUserPrefs) {
  if (!userPrefs || !currentUserPrefs) return 0;
  
  let similarCount = 0;
  const prefsToCompare = [
    'musicPreferences',
    'moviesPreferences',
    'travelPreferences'
  ];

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

// ============ SWIPE RIGHT (LIKE) ============
export const swipeRightController = async (req, res) => {
  try {
    const { userId, targetUserId } = req.body;

    if (!userId || !targetUserId) {
      return res.status(400).send({
        success: false,
        message: 'User ID and Target User ID are required'
      });
    }

    // Check if already swiped
    const existingSwipe = await swipeModel.findOne({ userId, targetUserId });
    if (existingSwipe) {
      return res.status(400).send({
        success: false,
        message: 'Already swiped on this user'
      });
    }

    // Create swipe record
    const swipe = await swipeModel.create({
      userId,
      targetUserId,
      swipeType: 'like'
    });

    // Check if target user also liked
    const reciprocalSwipe = await swipeModel.findOne({
      userId: targetUserId,
      targetUserId: userId,
      swipeType: { $in: ['like', 'superlike'] }
    });

    let isMatch = false;
    let matchData = null;

    if (reciprocalSwipe) {
      // It's a match!
      isMatch = true;

      // Update both swipes
      swipe.isMatch = true;
      swipe.matchedAt = new Date();
      await swipe.save();

      reciprocalSwipe.isMatch = true;
      reciprocalSwipe.matchedAt = new Date();
      await reciprocalSwipe.save();

      // Create match record
      const [smallerId, largerId] = [userId, targetUserId].sort();
      matchData = await matchModel.create({
        user1Id: smallerId,
        user2Id: largerId,
        matchedAt: new Date()
      });

      // Populate match with user details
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
};

// ============ SWIPE LEFT (DISLIKE) ============
export const swipeLeftController = async (req, res) => {
  try {
    const { userId, targetUserId } = req.body;

    if (!userId || !targetUserId) {
      return res.status(400).send({
        success: false,
        message: 'User ID and Target User ID are required'
      });
    }

    // Check if already swiped
    const existingSwipe = await swipeModel.findOne({ userId, targetUserId });
    if (existingSwipe) {
      return res.status(400).send({
        success: false,
        message: 'Already swiped on this user'
      });
    }

    // Create dislike record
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
      message: 'Error processing pass',
      error: error.message
    });
  }
};

// ============ SUPER LIKE ============
export const superLikeController = async (req, res) => {
  try {
    const { userId, targetUserId } = req.body;

    if (!userId || !targetUserId) {
      return res.status(400).send({
        success: false,
        message: 'User ID and Target User ID are required'
      });
    }

    // Check if already swiped
    const existingSwipe = await swipeModel.findOne({ userId, targetUserId });
    if (existingSwipe) {
      return res.status(400).send({
        success: false,
        message: 'Already swiped on this user'
      });
    }

    // Create super like record
    const swipe = await swipeModel.create({
      userId,
      targetUserId,
      swipeType: 'superlike'
    });

    // Check if target user also liked
    const reciprocalSwipe = await swipeModel.findOne({
      userId: targetUserId,
      targetUserId: userId,
      swipeType: { $in: ['like', 'superlike'] }
    });

    let isMatch = false;
    let matchData = null;

    if (reciprocalSwipe) {
      isMatch = true;
      swipe.isMatch = true;
      swipe.matchedAt = new Date();
      await swipe.save();

      reciprocalSwipe.isMatch = true;
      reciprocalSwipe.matchedAt = new Date();
      await reciprocalSwipe.save();

      const [smallerId, largerId] = [userId, targetUserId].sort();
      matchData = await matchModel.create({
        user1Id: smallerId,
        user2Id: largerId,
        matchedAt: new Date()
      });
    }

    return res.status(200).send({
      success: true,
      message: isMatch ? "It's a Match! 🎉" : 'Super Liked! ⭐',
      isMatch,
      data: {
        swipe,
        match: matchData
      }
    });

  } catch (error) {
    console.error('Error in super like:', error);
    return res.status(500).send({
      success: false,
      message: 'Error processing super like',
      error: error.message
    });
  }
};

// ============ GET USER MATCHES ============
export const getUserMatchesController = async (req, res) => {
  try {
    const { userId } = req.params;

    const matches = await matchModel.find({
      $or: [
        { user1Id: userId },
        { user2Id: userId }
      ],
      unmatchedBy: { $exists: false }
    })
    .populate('user1Id', 'firstName lastName username age')
    .populate('user2Id', 'firstName lastName username age')
    .sort({ matchedAt: -1 });

    // Enrich with photos
    const enrichedMatches = await Promise.all(
      matches.map(async (match) => {
        const otherUserId = match.user1Id._id.toString() === userId 
          ? match.user2Id._id 
          : match.user1Id._id;
        
        const otherUser = match.user1Id._id.toString() === userId 
          ? match.user2Id 
          : match.user1Id;

        const photos = await userPhotosModel.findOne({ userId: otherUserId });
        const primaryPhoto = photos?.photos.find(p => p.isPrimary) || photos?.photos[0];

        return {
          matchId: match._id,
          matchedAt: match.matchedAt,
          user: {
            _id: otherUser._id,
            firstName: otherUser.firstName,
            lastName: otherUser.lastName,
            username: otherUser.username,
            age: otherUser.age,
            photo: primaryPhoto?.url || null
          }
        };
      })
    );

    return res.status(200).send({
      success: true,
      count: enrichedMatches.length,
      data: enrichedMatches
    });

  } catch (error) {
    console.error('Error getting matches:', error);
    return res.status(500).send({
      success: false,
      message: 'Error getting matches',
      error: error.message
    });
  }
};

// ============ UNMATCH USER ============
export const unmatchUserController = async (req, res) => {
  try {
    const { userId, matchId } = req.body;

    if (!userId || !matchId) {
      return res.status(400).send({
        success: false,
        message: 'User ID and Match ID are required'
      });
    }

    const match = await matchModel.findById(matchId);

    if (!match) {
      return res.status(404).send({
        success: false,
        message: 'Match not found'
      });
    }

    // Verify user is part of this match
    if (match.user1Id.toString() !== userId && match.user2Id.toString() !== userId) {
      return res.status(403).send({
        success: false,
        message: 'Not authorized to unmatch'
      });
    }

    match.unmatchedBy = userId;
    match.unmatchedAt = new Date();
    match.isChatActive = false;
    await match.save();

    return res.status(200).send({
      success: true,
      message: 'Unmatched successfully'
    });

  } catch (error) {
    console.error('Error unmatching:', error);
    return res.status(500).send({
      success: false,
      message: 'Error unmatching user',
      error: error.message
    });
  }
};

// ============ GET SWIPE STATS ============
export const getSwipeStatsController = async (req, res) => {
  try {
    const { userId } = req.params;

    const [likes, dislikes, superlikes, matches] = await Promise.all([
      swipeModel.countDocuments({ userId, swipeType: 'like' }),
      swipeModel.countDocuments({ userId, swipeType: 'dislike' }),
      swipeModel.countDocuments({ userId, swipeType: 'superlike' }),
      matchModel.countDocuments({
        $or: [{ user1Id: userId }, { user2Id: userId }],
        unmatchedBy: { $exists: false }
      })
    ]);

    // Get who liked you
    const whoLikedYou = await swipeModel.countDocuments({
      targetUserId: userId,
      swipeType: { $in: ['like', 'superlike'] },
      isMatch: false
    });

    return res.status(200).send({
      success: true,
      data: {
        totalLikes: likes,
        totalDislikes: dislikes,
        totalSuperlikes: superlikes,
        totalMatches: matches,
        whoLikedYou: whoLikedYou
      }
    });

  } catch (error) {
    console.error('Error getting swipe stats:', error);
    return res.status(500).send({
      success: false,
      message: 'Error getting swipe stats',
      error: error.message
    });
  }
};