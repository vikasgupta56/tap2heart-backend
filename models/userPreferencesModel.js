import mongoose from "mongoose";

const userPreferencesSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: [true, 'User ID is required'],
        unique: true
    },

    //==============RELIGION====================
    religion: {
        type: String,
        enum: [
            'christianity', 'islam', 'hinduism', 'buddhism',
            'jainism', 'sikhism', 'judaism', 'other',
            'spiritual', 'agnostic', 'atheist', 'prefer-not-to-say'
        ],
        trim: true
    },

    //===============PERSONALITY TYPE ======================
    personalityType: {
        type: String,
        enum: [
            'INTJ', 'INTP', 'ENTJ', 'ENTP',
            'INFJ', 'INFP', 'ENFJ', 'ENFP',
            'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ',
            'ISTP', 'ISFP', 'ESTP', 'ESFP'
        ],
        uppercase: true,
        trim: true
    },


    //===============ZODIAC SIGN =====================
    zodiacSign: {
        type: String,
        enum: [
            'aries', 'taurus', 'gemini', 'cancer',
            'leo', 'virgo', 'libra', 'scorpio',
            'sagittarius', 'capricorn', 'aquarius', 'pisces'
        ],
        lowercase: true,
        trim: true
    },

    //=============== FAMILY PLAN =====================

    familyPlans: {
        type: String,
        enum: [
            'want-kids',
            'dont-want-kids',
            'not-sure-yet',
            'have-kids',
            'open-to-kids',
            'prefer-not-to-say'
        ],
        trim: true
    },

    //================ EDUCATION ==========================
    education: {
        type: String,
        enum: [
            'high-school',
            'bachelors',
            'masters',
            'phd',
            'trade-school',
            'other',
            'prefer-not-to-say'
        ],
        trim: true
    },

    //=======================PETS ================================

    pets: [{
        type: String,
        enum: [
            'dog', 'cat', 'fish', 'bird', 'rabbit',
            'hamster', 'reptile', 'exotic-pet', 'other', 'none'
        ],
        trim: true
    }],


    // ============ COVID VACCINE ============

    covidVaccine: {
        type: String,
        enum: [
            'vaccinated',
            'unvaccinated',
            'prefer-not-to-say'
        ],
        trim: true
    },

    // ============ COMMUNICATION STYLE ============
    communicationStyle: {
        type: String,
        enum: [
            'chatty-cathy',
            'listener',
            'joker',
            'deep-thinker',
            'sarcastic-wit',
            'easy-going',
            'straight-shooter',
            'storyteller'
        ],
        trim: true
    },


    // ============ SMOKING HABITS ============
    smokingHabits: {
        type: String,
        enum: [
            'non-smoker',
            'smoker',
            'quitter',
            'occasitional',
            'vape-enthusiast',
            'prefer-not-to-say'
        ],
        trim: true
    },

    // ============ MOVIES PREFERENCES ============
    moviesPreferences: [{
        type: String,
        enum: [
            'action', 'comedy', 'drama', 'sci-fi', 'romance', 'horror',
            'spy', 'documentary', 'musical', 'fantasy', 'anime', 'historical',
            'war', 'adventure', 'mystery', 'crime', 'family', 'western',
            'biographical', 'courtroom', 'sports', 'k-drama', 'silent-films',
            'coming-of-age', 'superhero', 'bollywood', 'foreign-films',
            'time-travel', 'slice-of-life'
        ],
        trim: true
    }],

    // ============ TRAVEL PREFERENCES ============
    travelPreferences: [{
        type: String,
        enum: [
            'adventure-travel', 'city-breaks', 'cultural-exploration', 'solo-travel',
            'backpacking', 'nature-escapes', 'wine-tours', 'cruise-vacations',
            'staycations', 'eco-tourism', 'group-tours', 'wilds-safaris',
            'music-festivals', 'yoga-retreats', 'island-hopping', 'mountain-retreats',
            'relaxing-getaways', 'road-trips', 'beach-vacations', 'luxury-travel',
            'budget-travel', 'food-tours', 'historical-tours', 'photography-trips'
        ],
        trim: true
    }],


    // ============ MUSIC PREFERENCES ============
    musicPreferences: [{
        type: String,
        enum: [
            'pop', 'rock', 'r&b', 'country', 'jazz', 'classical',
            'indie', 'k-pop', 'punk', 'latin', 'edm', 'rap',
            'opera', 'disco', 'folk', 'ambient', 'soul', 'acoustic',
            'choir', 'new-age', 'j-pop', 'bollywood', 'techno', 'salsa',
            'world-fusion', 'metal', 'blues', 'reggae', 'hip-hop'
        ],
        trim: true
    }],



    // ============ WORKOUT ============
    workout: {
        type: String,
        enum: [
            'non-smoker',
            'smoker',
            'quitter',
            'occassional',
            'vape-enthusiast'
        ],
        trim: true
    },

    drinkingOptions: {
        type: String,
        enum: [
            'social-drinker',
            'occational-drinker',
            'non-drinker',
            'wine-enthusiast',
            'craft-beer-lover',
            'cocktail-connoisseurs'
        ],
        trim: true
    },


    // ============ BOOKS PREFERENCES ============
    booksPreferences: [{
        type: String,
        enum: [
            'fiction',
            'non-fiction',
            'comics',
            'sci-fi',
            'romance',
            'horror',
            'mystery-thriller',
            'self-help',
            'poetry',
            'essays',
            'play',
            'travel',
            'classic-literature',
            'true-crime',
            'paranormal',
            'memoir',
            'philosophy',
            'cookbooks',
            'autobiography',
            'graphic-novels',
            'sports',
            'childrens-books',
            'short-stories'
        ],
        trim: true
    }],


    //=============== VISIBILITY SETTING =====================
    visibility: {
        showReligion: {
            type: Boolean,
            default: true
        },
        showPersonalityType: {
            type: Boolean,
            default: true
        },
        showZodiacSign: {
            type: Boolean,
            default: true
        },
        showFamilyPlans: {
            type: Boolean,
            default: true
        },
        showEducation: {
            type: Boolean,
            default: true
        },
        showPets: {
            type: Boolean,
            default: true
        },
        showCovidVaccine: {
            type: Boolean,
            default: true
        },
        showCommunicationStyle: {
            type: Boolean,
            default: true
        },
        showSmokingHabits: {
            type: Boolean,
            default: true
        },
        showMoviesPreferences: {
            type: Boolean,
            default: true
        },
        showTravelPreferences: {
            type: Boolean,
            default: true
        },
        showMusicPreferences: {
            type: Boolean,
            default: true
        },
        showWorkout: {
            type: Boolean,
            default: true
        },
        showDrinkingOptions: {
            type: Boolean,
            default: true
        }

    }


}, { timestamps: true });


export default mongoose.model('userPreferences', userPreferencesSchema);