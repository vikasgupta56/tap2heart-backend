
import userModel from "../models/userModel.js";
import userPreferencesModel from "../models/userPreferencesModel.js";



// ==================RELIGION API =====================


//get all religion
export const getAllReligionsController = async (req, res) => {
    try {
        const religions = [
            { value: 'christianity', label: 'Christianity' },
            { value: 'islam', label: 'Islam' },
            { value: 'hinduism', label: 'Hinduism' },
            { value: 'buddhism', label: 'Buddhism' },
            { value: 'jainism', label: 'Jainism' },
            { value: 'sikhism', label: 'Sikhism' },
            { value: 'judaism', label: 'Judaism' },
            { value: 'spiritual', label: 'Spiritual' },
            { value: 'agnostic', label: 'Agnostic' },
            { value: 'atheist', label: 'Atheist' },
            { value: 'other', label: 'Other' },
            { value: 'prefer-not-to-say', label: 'Prefer not to say' }
        ];
        return res.status(200).send({
            success: true,
            data: religions
        })
    } catch (error) {
        console.error("Error getting religion", error);
        return res.status(500).send({
            success: false,
            message: "error getting religion",
            error: error.message
        })
    }
}

//set religion
export const setReligionController = async (req, res) => {
    try {
        const { userId, religion } = req.body;

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: "User ID is required"
            });
        }
        if (!religion) {
            return res.status(400).send({
                success: false,
                message: "Religion is required"
            });
        }

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not Found"
            });
        }

        let userPreferences = await userPreferencesModel.findOne({ userId });
        if (userPreferences) {
            userPreferences.religion = religion
            await userPreferences.save();
        } else {
            userPreferences = await userPreferencesModel.create({
                userId,
                religion
            })
        }

        return res.status(200).send({
            success: true,
            message: "Religion updated successfully",
            data: userPreferences
        })


    } catch (error) {
        console.log(error, "Error setting setreligion")
        return res.status(500).send({
            success: false,
            message: "Error setting religion",
            error: error.message
        })
    }
}


// ============ PERSONALITY TYPE APIs ============

// Get all personality types

export const getAllPersonalityTypesController = async (req, res) => {
    try {
        const personalityTypes = [
            { value: 'INTJ', label: 'INTJ - Architect', description: 'Strategic and analytical' },
            { value: 'INTP', label: 'INTP - Logician', description: 'Innovative and curious' },
            { value: 'ENTJ', label: 'ENTJ - Commander', description: 'Bold and decisive' },
            { value: 'ENTP', label: 'ENTP - Debater', description: 'Smart and curious' },
            { value: 'INFJ', label: 'INFJ - Advocate', description: 'Insightful and inspiring' },
            { value: 'INFP', label: 'INFP - Mediator', description: 'Idealistic and creative' },
            { value: 'ENFJ', label: 'ENFJ - Protagonist', description: 'Charismatic and inspiring' },
            { value: 'ENFP', label: 'ENFP - Campaigner', description: 'Enthusiastic and creative' },
            { value: 'ISTJ', label: 'ISTJ - Logistician', description: 'Practical and fact-minded' },
            { value: 'ISFJ', label: 'ISFJ - Defender', description: 'Dedicated and warm' },
            { value: 'ESTJ', label: 'ESTJ - Executive', description: 'Organized and efficient' },
            { value: 'ESFJ', label: 'ESFJ - Consul', description: 'Caring and social' },
            { value: 'ISTP', label: 'ISTP - Virtuoso', description: 'Bold and practical' },
            { value: 'ISFP', label: 'ISFP - Adventurer', description: 'Flexible and charming' },
            { value: 'ESTP', label: 'ESTP - Entrepreneur', description: 'Energetic and perceptive' },
            { value: 'ESFP', label: 'ESFP - Entertainer', description: 'Spontaneous and enthusiastic' }
        ];

        return res.status(200).send({
            success: true,
            data: personalityTypes
        });


    } catch (error) {
        console.log('Error getting personality types', error);
        return res.status(500).send({
            success: false,
            error: error.message
        })
    }
}


// Set Personality Type

// setPersonalityTypeController  personalityType

export const setPersonalityTypeController = async (req, res) => {
    try {
        const { userId, personalityType } = req.body;

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        if (!personalityType) {
            return res.status(400).send({
                success: false,
                message: 'Personality type is required'
            });
        }

        // Check if user exists
        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }

        // Check if preferences exist
        let userPreferences = await userPreferencesModel.findOne({ userId });

        if (userPreferences) {
            userPreferences.personalityType = personalityType.toUpperCase();
            await userPreferences.save();
        } else {
            userPreferences = await userPreferencesModel.create({
                userId,
                personalityType: personalityType.toUpperCase()
            });
        }

        return res.status(200).send({
            success: true,
            message: 'Personality type updated successfully',
            data: userPreferences
        });

    } catch (error) {
        console.error('Error setting personality type:', error);
        return res.status(500).send({
            success: false,
            message: 'Error setting personality type',
            error: error.message
        });
    }
};



// ============ ZODIAC SIGN APIs ============

// Get all zodiac signs
export const getAllZodiacSignsController = async (req, res) => {
    try {
        const zodiacSigns = [
            { value: 'aries', label: 'Aries', symbol: '♈', dates: 'Mar 21 - Apr 19' },
            { value: 'taurus', label: 'Taurus', symbol: '♉', dates: 'Apr 20 - May 20' },
            { value: 'gemini', label: 'Gemini', symbol: '♊', dates: 'May 21 - Jun 20' },
            { value: 'cancer', label: 'Cancer', symbol: '♋', dates: 'Jun 21 - Jul 22' },
            { value: 'leo', label: 'Leo', symbol: '♌', dates: 'Jul 23 - Aug 22' },
            { value: 'virgo', label: 'Virgo', symbol: '♍', dates: 'Aug 23 - Sep 22' },
            { value: 'libra', label: 'Libra', symbol: '♎', dates: 'Sep 23 - Oct 22' },
            { value: 'scorpio', label: 'Scorpio', symbol: '♏', dates: 'Oct 23 - Nov 21' },
            { value: 'sagittarius', label: 'Sagittarius', symbol: '♐', dates: 'Nov 22 - Dec 21' },
            { value: 'capricorn', label: 'Capricorn', symbol: '♑', dates: 'Dec 22 - Jan 19' },
            { value: 'aquarius', label: 'Aquarius', symbol: '♒', dates: 'Jan 20 - Feb 18' },
            { value: 'pisces', label: 'Pisces', symbol: '♓', dates: 'Feb 19 - Mar 20' }
        ];

        return res.status(200).send({
            success: true,
            data: zodiacSigns
        });
    } catch (error) {
        console.error('Error getting zodiac signs:', error);
        return res.status(500).send({
            success: false,
            message: 'Error getting zodiac signs',
            error: error.message
        });
    }
};


//set 
// setZodiacSignController   , zodiacSign


export const setZodiacSignController = async (req, res) => {
    try {
        const { userId, zodiacSign } = req.body

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        if (!zodiacSign) {
            return res.status(400).send({
                success: false,
                message: 'zodiacSign is required'
            });
        }

        let user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }
        let userPreferences = await userPreferencesModel.findOne({ userId });
        if (userPreferences) {
            userPreferences.zodiacSign = zodiacSign.toLowerCase();
            await userPreferences.save()
        } else {
            userPreferences = await userPreferencesModel.create({
                userId,
                zodiacSign: zodiacSign.toLowerCase()
            })
        }

        return res.status(200).send({
            success: true,
            message: "ZodiacSign is updated",
            data: userPreferences
        })
    } catch (error) {
        console.error('Error setting ZodiacSign', error)
        return res.status(500).send({
            success: false,
            message: "Error Setting ZodiacSign",
            error: error.message
        })
    }
}



// ============ FAMILY PLANS APIs ============

// Get all family plans options
export const getAllFamilyPlansController = async (req, res) => {
    try {
        const familyPlans = [
            { value: 'want-kids', label: 'Want Kids', icon: '👶' },
            { value: 'dont-want-kids', label: "Don't Want Kids", icon: '🚫' },
            { value: 'not-sure-yet', label: 'Not Sure Yet', icon: '🤔' },
            { value: 'have-kids', label: 'Have Kids', icon: '👨‍👩‍👧‍👦' },
            { value: 'open-to-kids', label: 'Open to Kids', icon: '💭' },
            { value: 'prefer-not-to-say', label: 'Prefer not to say', icon: '🔒' }
        ];

        return res.status(200).send({
            success: true,
            data: familyPlans
        });
    } catch (error) {
        console.error('Error getting family plans:', error);
        return res.status(500).send({
            success: false,
            message: 'Error getting family plans',
            error: error.message
        });
    }
};


// Set Family Plans

// setFamilyPlansController  familyPlans

export const setFamilyPlansController = async (req, res) => {
    try {
        const { userId, familyPlans } = req.body
        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        if (!familyPlans) {
            return res.status(400).send({
                success: false,
                message: 'Family Plans is required'
            });
        }

        let user = await userModel.findById(userId);
        if (!user) {
            return res.status(400).send({
                success: false,
                message: 'User is required'
            });
        }

        let userPreferences = await userPreferencesModel.findOne({ userId })
        if (userPreferences) {
            userPreferences.familyPlans = familyPlans
            await userPreferences.save()
        } else {
            userPreferences = await userPreferencesModel.create({
                userId,
                familyPlans
            })
        }

        return res.status(200).send({
            success: true,
            message: "Family Plans is updated successfully",
            data: userPreferences
        })
    } catch (error) {
        console.error('Error setting family plans:', error);
        return res.status(500).send({
            success: false,
            message: 'Error setting family plans',
            error: error.message
        });
    }
}


// ============ GET ALL USER PREFERENCES ============

export const getUserPreferencesController = async (req, res) => {
    try {
        const { userId } = req.params;

        const userPreferences = await userPreferencesModel.findOne({ userId });

        if (!userPreferences) {
            return res.status(404).send({
                success: false,
                message: 'User preferences not found',
                data: null
            });
        }

        return res.status(200).send({
            success: true,
            data: userPreferences
        });
    } catch (error) {
        console.error('Error getting user preference:', error);
        return res.status(500).send({
            success: false,
            message: 'Error getting user preference',
            error: error.message
        });
    }
}


//========= update all preference at once ===============

export const updateAllPreferencesController = async (req, res) => {
    try {
        const {
            userId,
            religion,
            zodiacSign,
            personalityType,
            familyPlans,
            education,
            pets,
            covidVaccine,
            communicationStyle,
            smokingHabits,
            moviesPreferences,
            travelPreferences,
            musicPreferences,
            workout,
            drinkingOptions,
            booksPreferences

        } = req.body;
        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        let user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }
        let userPreferences = await userPreferencesModel.findOne({ userId });
        if (userPreferences) {
            if (religion) userPreferences.religion = religion;
            if (personalityType) userPreferences.personalityType = personalityType.toUpperCase();
            if (zodiacSign) userPreferences.zodiacSign = zodiacSign.toLowerCase();
            if (familyPlans) userPreferences.familyPlans = familyPlans;
            if (education) userPreferences.education = education;
            if (pets) userPreferences.pets = pets;
            if (covidVaccine) userPreferences.covidVaccine = covidVaccine;
            if (communicationStyle) userPreferences.communicationStyle = communicationStyle;
            if (smokingHabits) userPreferences.smokingHabits = smokingHabits;
            if (moviesPreferences) userPreferences.moviesPreferences = moviesPreferences;
            if (travelPreferences) userPreferences.travelPreferences = travelPreferences;
            if (musicPreferences) userPreferences.musicPreferences = musicPreferences;
            if (workout) userPreferences.workout = workout;
            if (drinkingOptions) userPreferences.drinkingOptions = drinkingOptions;
            if (booksPreferences) userPreferences.booksPreferences = booksPreferences;


            await userPreferences.save();

        } else {
            userPreferences = await userPreferencesModel.create({
                userId,
                religion,
                personalityType: personalityType?.toUpperCase(),
                zodiacSign: zodiacSign?.toLowerCase(),
                familyPlans,
                education,
                pets,
                covidVaccine,
                communicationStyle,
                smokingHabits,
                moviesPreferences,
                travelPreferences,
                musicPreferences,
                workout,
                drinkingOptions,
                booksPreferences
            })
        }


        return res.status(200).send({
            success: true,
            message: "All preference updated successfully",
            data: userPreferences
        })

    } catch (error) {
        console.error('Error when update all user preference:', error);
        return res.status(500).send({
            success: false,
            message: 'Error when update all user preference',
            error: error.message
        });
    }
}



// ============ TOGGLE VISIBILITY ============

export const togglePreferenceVisibilityController = async (req, res) => {
    try {
        const { userId, field, visible } = req.body;
        if (!userId || !field || visible === undefined) {
            return res.status(400).send({
                success: false,
                message: "userid, field, visible are required"
            });
        }

        const validFields = ['showReligion', 'showPersonalityType', 'showZodiacSign', 'showFamilyPlans', 'showEducation', 'showPets', 'showCovidVaccine', 'showCommunicationStyle', 'showSmokingHabits'];
        if (!validFields.includes(field)) {
            return res.status(400).send({
                success: false,
                message: 'Invalid field. valid fields:' + validFields.join(', ')
            });
        }

        let userPreferences = await userPreferencesModel.findOne({ userId });

        if (!userPreferences) {
            return res.status(404).send({
                success: false,
                message: "userPreferences not found"
            });
        }

        if (userPreferences.visibility) {
            userPreferences.visibility = {};
        }

        userPreferences.visibility[field] = visible;
        await userPreferences.save();

        return res.status(200).send({
            success: true,
            message: `${field} visibility updated successfully`,
            data: userPreferences
        })

    } catch (error) {
        console.error('Error toggling visibility:', error);
        return res.status(500).send({
            success: false,
            message: 'Error toggling visibility',
            error: error.message
        });
    }
}



//get all education
export const getAllEducationOptionsController = async (req, res) => {
    try {
        const educationOptions = [
            { value: 'high-school', lable: 'High School' },
            { value: 'bachelors', label: 'Bachelors' },
            { value: 'masters', label: 'Masters' },
            { value: 'phd', label: 'PhD' },
            { value: 'trade-school', label: 'Trade School' },
            { value: 'other', label: 'Other' },
            { value: 'prefer-not-to-say', label: 'Prefer not to say' }
        ];

        return res.status(200).send({
            success: true,
            data: educationOptions
        });
    } catch (error) {
        console.log(error, "Error getting education");
        return res.status(500).send({
            success: false,
            message: "Error getting education"
        })

    }
}

//set education 
// setEducationController, education

export const setEducationController = async (req, res) => {
    try {
        const { userId, education } = req.body;
        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        if (!education) {
            return res.status(400).send({
                success: false,
                message: 'Education is required'
            });
        }

        let user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }


        let userPreferences = await userPreferencesModel.findOne({ userId });
        if (userPreferences) {
            userPreferences.education = education;
            await userPreferences.save();
        } else {
            userPreferences = await userPreferences.create({
                userId,
                education
            });
        }

        return res.status(200).send({
            success: true,
            message: "Education updated successfully",
            data: userPreferences
        })

    } catch (error) {
        console.log(error, "Error setting education");
        return res.status(500).send({
            success: false,
            message: "Error setting education"
        })
    }
}


// ========= PETS API ===============================
export const getAllPetOptionsController = async (req, res) => {
    try {
        const petOptions = [
            { value: 'dog', label: 'Dog', emoji: '🐕' },
            { value: 'cat', label: 'Cat', emoji: '🐈' },
            { value: 'fish', label: 'Fish', emoji: '🐠' },
            { value: 'bird', label: 'Bird', emoji: '🐦' },
            { value: 'rabbit', label: 'Rabbit', emoji: '🐰' },
            { value: 'hamster', label: 'Hamster', emoji: '🐹' },
            { value: 'reptile', label: 'Reptile', emoji: '🦎' },
            { value: 'exotic-pet', label: 'Exotic Pet', emoji: '🦜' },
            { value: 'other', label: 'Other', emoji: '🐾' },
            { value: 'none', label: 'None', emoji: '❌' }
        ];

        return res.status(200).send({
            success: true,
            data: petOptions
        });
    } catch (error) {
        console.log(error, "Error getting Pets");
        return res.status(500).send({
            success: false,
            message: "Error getting Pets"
        })
    }
}


//set pet multiple selection

export const setPetsController = async (req, res) => {
    try {
        const { userId, pets } = req.body;
        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        if (!pets || !Array.isArray(pets)) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        let user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }


        let userPreferences = await userPreferencesModel.findOne({ userId })
        if (userPreferences) {
            userPreferences.pets = pets
            await userPreferences.save();
        } else {
            userPreferences = await userPreferencesModel.create({
                userId,
                pets
            })
        }

        return res.status(200).send({
            success: true,
            message: "Pets updated successfully",
            data: userPreferences
        })

    } catch (error) {
        console.error('Error setting pets:', error);
        return res.status(500).send({
            success: false,
            message: 'Error setting pets',
            error: error.message
        });

    }
}


// get all covid vaccine options
export const getAllCovidVaccineOptionsController = async (req, res) => {
    try {
        const covidVaccineOptions = [
            { value: 'vaccinated', label: 'Vaccinated', emoji: '💉' },
            { value: 'unvaccinated', label: 'Unvaccinated', emoji: '🚫' },
            { value: 'prefer-not-to-say', label: 'Prefer not to say', emoji: '🔒' }
        ];

        return res.status(200).send({
            success: true,
            data: covidVaccineOptions
        })
    } catch (error) {
        console.error("Error getting Vaccine details", error)
        return res.status(500).send({
            success: false,
            message: "Error getting Vaccine details",
            error: error.message
        })
    }
}

// Set COVID Vaccine
export const setCovidVaccineController = async (req, res) => {
    try {
        const { userId, covidVaccine } = req.body;

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        if (!covidVaccine) {
            return res.status(400).send({
                success: false,
                message: 'COVID vaccine status is required'
            });
        }

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }

        let userPreferences = await userPreferencesModel.findOne({ userId });

        if (userPreferences) {
            userPreferences.covidVaccine = covidVaccine;
            await userPreferences.save();
        } else {
            userPreferences = await userPreferencesModel.create({
                userId,
                covidVaccine
            });
        }

        return res.status(200).send({
            success: true,
            message: 'COVID vaccine status updated successfully',
            data: userPreferences
        });

    } catch (error) {
        console.error('Error setting COVID vaccine:', error);
        return res.status(500).send({
            success: false,
            message: 'Error setting COVID vaccine',
            error: error.message
        });
    }
};


// ============ COMMUNICATION STYLE APIs ============

export const getAllCommunicationStylesController = async (req, res) => {
    try {
        const communicationStyles = [
            { value: 'chatty-cathy', label: 'Chatty Cathy', description: 'Love to talk' },
            { value: 'listener', label: 'Listener', description: 'Great at listening' },
            { value: 'joker', label: 'Joker', description: 'Always making jokes' },
            { value: 'deep-thinker', label: 'Deep Thinker', description: 'Thoughtful conversations' },
            { value: 'sarcastic-wit', label: 'Sarcastic Wit', description: 'Sarcasm is my language' },
            { value: 'easy-going', label: 'Easy Going', description: 'Relaxed and chill' },
            { value: 'straight-shooter', label: 'Straight Shooter', description: 'Direct and honest' },
            { value: 'storyteller', label: 'Storyteller', description: 'Love telling stories' }
        ]

        return res.status(200).send({
            success: true,
            data: communicationStyles
        })
    } catch (error) {
        console.error('Error getting Communication Styles:', error);
        return res.status(500).send({
            success: false,
            message: 'Error getting Communication Styles',
            error: error.message
        });
    }
}


export const setCommunicationStyles = async (req, res) => {
    try {
        const { userId, communicationStyles } = req.body;
        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        if (!communicationStyles) {
            return res.status(400).send({
                success: false,
                message: 'communicationStylesis required'
            });
        }

        let user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }

        let userPreferences = await userPreferencesModel.findOne({ userId })
        if (userPreferences) {
            userPreferences.communicationStyle = communicationStyles;
            await userPreferences.save()
        } else {
            userPreferences = await userPreferencesModel.create({
                userId,
                communicationStyles
            })
        }

        res.status(200).send({
            success: true,
            message: "communicationStyles updated successfully",
            data: userPreferences
        })

    } catch (error) {
        console.error('Error setting Communication Styles:', error);
        return res.status(500).send({
            success: false,
            message: 'Error setting Communication Styles',
            error: error.message
        });
    }
}



// ============ SMOKING HABITS APIs ============

// Get all smoking habits options
export const getAllSmokingHabitsController = async (req, res) => {
    try {
        const smokingHabits = [
            { value: 'non-smoker', label: 'Non-Smoker', emoji: '🚭' },
            { value: 'smoker', label: 'Smoker', emoji: '🎉' },
            { value: 'Quitter', label: 'quitter', emoji: '🚬' },
            { value: 'Occasitional', label: 'occasitional', emoji: '💪' },
            { value: 'Vape-Enthusiast', label: 'vape-enthusiast', emoji: '💪' },
            { value: 'prefer-not-to-say', label: 'Prefer not to say', emoji: '🔒' }
        ];

        return res.status(200).send({
            success: true,
            data: smokingHabits
        });
    } catch (error) {
        console.error('Error getting smoking habits:', error);
        return res.status(500).send({
            success: false,
            message: 'Error getting smoking habits',
            error: error.message
        });
    }
};




// Set Smoking Habits
export const setSmokingHabitsController = async (req, res) => {
    try {
        const { userId, smokingHabits } = req.body;

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        if (!smokingHabits) {
            return res.status(400).send({
                success: false,
                message: 'Smoking habits is required'
            });
        }

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }

        let userPreferences = await userPreferencesModel.findOne({ userId });

        if (userPreferences) {
            userPreferences.smokingHabits = smokingHabits;
            await userPreferences.save();
        } else {
            userPreferences = await userPreferencesModel.create({
                userId,
                smokingHabits
            });
        }

        return res.status(200).send({
            success: true,
            message: 'Smoking habits updated successfully',
            data: userPreferences
        });

    } catch (error) {
        console.error('Error setting smoking habits:', error);
        return res.status(500).send({
            success: false,
            message: 'Error setting smoking habits',
            error: error.message
        });
    }
};

// Get all movies preferences options


export const getAllMoviesPreferencesController = async (req, res) => {
    try {
        const moviesPreferences = [
            { value: 'action', label: 'Action', emoji: '🎬' },
            { value: 'comedy', label: 'Comedy', emoji: '😂' },
            { value: 'drama', label: 'Drama', emoji: '🎭' },
            { value: 'sci-fi', label: 'Sci-Fi', emoji: '🚀' },
            { value: 'romance', label: 'Romance', emoji: '💕' },
            { value: 'horror', label: 'Horror', emoji: '👻' },
            { value: 'spy', label: 'Spy', emoji: '🕵️' },
            { value: 'documentary', label: 'Documentary', emoji: '📹' },
            { value: 'musical', label: 'Musical', emoji: '🎵' },
            { value: 'fantasy', label: 'Fantasy', emoji: '⭐' },
            { value: 'anime', label: 'Anime', emoji: '🎎' },
            { value: 'historical', label: 'Historical', emoji: '📜' },
            { value: 'war', label: 'War', emoji: '⚔️' },
            { value: 'adventure', label: 'Adventure', emoji: '🗺️' },
            { value: 'mystery', label: 'Mystery', emoji: '🔍' },
            { value: 'crime', label: 'Crime', emoji: '🔫' },
            { value: 'family', label: 'Family', emoji: '👨‍👩‍👧‍👦' },
            { value: 'western', label: 'Western', emoji: '🤠' },
            { value: 'biographical', label: 'Biographical', emoji: '📖' },
            { value: 'courtroom', label: 'Courtroom', emoji: '⚖️' },
            { value: 'sports', label: 'Sports', emoji: '⚽' },
            { value: 'k-drama', label: 'K-Drama', emoji: '🇰🇷' },
            { value: 'silent-films', label: 'Silent Films', emoji: '🎞️' },
            { value: 'coming-of-age', label: 'Coming of Age', emoji: '🌟' },
            { value: 'superhero', label: 'Superhero', emoji: '🦸' },
            { value: 'bollywood', label: 'Bollywood', emoji: '🇮🇳' },
            { value: 'foreign-films', label: 'Foreign Films', emoji: '🌍' },
            { value: 'time-travel', label: 'Time Travel', emoji: '⏰' },
            { value: 'slice-of-life', label: 'Slice of Life', emoji: '📚' }
        ];

        return res.status(200).send({
            success: true,
            data: moviesPreferences
        });
    } catch (error) {
        console.error('Error getting movies preferences:', error);
        return res.status(500).send({
            success: false,
            message: 'Error getting movies preferences',
            error: error.message
        });
    }
};


// Set Movies Preferences (Multiple Selection)
export const setMoviesPreferencesController = async (req, res) => {
    try {
        const { userId, moviesPreferences } = req.body;

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        if (!moviesPreferences || !Array.isArray(moviesPreferences)) {
            return res.status(400).send({
                success: false,
                message: 'Movies preferences array is required'
            });
        }

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }

        let userPreferences = await userPreferencesModel.findOne({ userId });

        if (userPreferences) {
            userPreferences.moviesPreferences = moviesPreferences;
            await userPreferences.save();
        } else {
            userPreferences = await userPreferencesModel.create({
                userId,
                moviesPreferences
            });
        }

        return res.status(200).send({
            success: true,
            message: 'Movies preferences updated successfully',
            data: userPreferences
        });

    } catch (error) {
        console.error('Error setting movies preferences:', error);
        return res.status(500).send({
            success: false,
            message: 'Error setting movies preferences',
            error: error.message
        });
    }
};


// Get all travel preferences options

export const getAllTravelPreferencesController = async (req, res) => {
    try {
        const travelPreferences = [
            { value: 'adventure-travel', label: 'Adventure Travel', emoji: '🏔️' },
            { value: 'city-breaks', label: 'City Breaks', emoji: '🏙️' },
            { value: 'cultural-exploration', label: 'Cultural Exploration', emoji: '🎭' },
            { value: 'solo-travel', label: 'Solo Travel', emoji: '✈️' },
            { value: 'backpacking', label: 'Backpacking', emoji: '🎒' },
            { value: 'nature-escapes', label: 'Nature Escapes', emoji: '🌿' },
            { value: 'wine-tours', label: 'Wine Tours', emoji: '🍷' },
            { value: 'cruise-vacations', label: 'Cruise Vacations', emoji: '🚢' },
            { value: 'staycations', label: 'Staycations', emoji: '🏠' },
            { value: 'eco-tourism', label: 'Eco-Tourism', emoji: '♻️' },
            { value: 'group-tours', label: 'Group Tours', emoji: '👥' },
            { value: 'wilds-safaris', label: 'Wilds Safaris', emoji: '🦁' },
            { value: 'music-festivals', label: 'Music Festivals', emoji: '🎶' },
            { value: 'yoga-retreats', label: 'Yoga Retreats', emoji: '🧘' },
            { value: 'island-hopping', label: 'Island Hopping', emoji: '🏝️' },
            { value: 'mountain-retreats', label: 'Mountain Retreats', emoji: '⛰️' },
            { value: 'relaxing-getaways', label: 'Relaxing Getaways', emoji: '🛀' },
            { value: 'road-trips', label: 'Road Trips', emoji: '🚗' },
            { value: 'beach-vacations', label: 'Beach Vacations', emoji: '🏖️' },
            { value: 'luxury-travel', label: 'Luxury Travel', emoji: '💎' },
            { value: 'budget-travel', label: 'Budget Travel', emoji: '💰' },
            { value: 'food-tours', label: 'Food Tours', emoji: '🍽️' },
            { value: 'historical-tours', label: 'Historical Tours', emoji: '🏛️' },
            { value: 'photography-trips', label: 'Photography Trips', emoji: '📸' }
        ];

        return res.status(200).send({
            success: true,
            data: travelPreferences
        });
    } catch (error) {
        console.error('Error getting travel preferences:', error);
        return res.status(500).send({
            success: false,
            message: 'Error getting travel preferences',
            error: error.message
        });
    }
};



// Set Travel Preferences (Multiple Selection)
export const setTravelPreferencesController = async (req, res) => {
    try {
        const { userId, travelPreferences } = req.body;

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        if (!travelPreferences || !Array.isArray(travelPreferences)) {
            return res.status(400).send({
                success: false,
                message: 'Travel preferences array is required'
            });
        }

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }

        let userPreferences = await userPreferencesModel.findOne({ userId });

        if (userPreferences) {
            userPreferences.travelPreferences = travelPreferences;
            await userPreferences.save();
        } else {
            userPreferences = await userPreferencesModel.create({
                userId,
                travelPreferences
            });
        }

        return res.status(200).send({
            success: true,
            message: 'Travel preferences updated successfully',
            data: userPreferences
        });

    } catch (error) {
        console.error('Error setting travel preferences:', error);
        return res.status(500).send({
            success: false,
            message: 'Error setting travel preferences',
            error: error.message
        });
    }
};


// Get all music preferences options

export const getAllMusicPreferencesController = async (req, res) => {
    try {
        const musicPreferences = [
            { value: 'pop', label: 'Pop', emoji: '🎵' },
            { value: 'rock', label: 'Rock', emoji: '🎸' },
            { value: 'r&b', label: 'R&B', emoji: '🎶' },
            { value: 'country', label: 'Country', emoji: '🤠' },
            { value: 'jazz', label: 'Jazz', emoji: '🎺' },
            { value: 'classical', label: 'Classical', emoji: '🎻' },
            { value: 'indie', label: 'Indie', emoji: '🎧' },
            { value: 'k-pop', label: 'K-Pop', emoji: '🔥' },
            { value: 'punk', label: 'Punk', emoji: '🤘' },
            { value: 'latin', label: 'Latin', emoji: '🌶️' },
            { value: 'edm', label: 'EDM', emoji: '🎵' },
            { value: 'rap', label: 'Rap', emoji: '🎤' },
            { value: 'opera', label: 'Opera', emoji: '🎭' },
            { value: 'disco', label: 'Disco', emoji: '🪩' },
            { value: 'folk', label: 'Folk', emoji: '🎻' },
            { value: 'ambient', label: 'Ambient', emoji: '📻' },
            { value: 'soul', label: 'Soul', emoji: '🎵' },
            { value: 'acoustic', label: 'Acoustic', emoji: '🎸' },
            { value: 'choir', label: 'Choir', emoji: '🎶' },
            { value: 'new-age', label: 'New Age', emoji: '🌅' },
            { value: 'j-pop', label: 'J-Pop', emoji: '🎌' },
            { value: 'bollywood', label: 'Bollywood', emoji: '🎬' },
            { value: 'techno', label: 'Techno', emoji: '🎧' },
            { value: 'salsa', label: 'Salsa', emoji: '🌶️' },
            { value: 'world-fusion', label: 'World Fusion', emoji: '🌍' },
            { value: 'metal', label: 'Metal', emoji: '🤘' },
            { value: 'blues', label: 'Blues', emoji: '🎷' },
            { value: 'reggae', label: 'Reggae', emoji: '🌴' },
            { value: 'hip-hop', label: 'Hip-Hop', emoji: '🎤' }
        ];

        return res.status(200).send({
            success: true,
            data: musicPreferences
        });
    } catch (error) {
        console.error('Error getting music preferences:', error);
        return res.status(500).send({
            success: false,
            message: 'Error getting music preferences',
            error: error.message
        });
    }
};


// Set Music Preferences (Multiple Selection)

export const setMusicPreferencesController = async (req, res) => {
    try {
        const { userId, musicPreferences } = req.body;

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        if (!musicPreferences || !Array.isArray(musicPreferences)) {
            return res.status(400).send({
                success: false,
                message: 'Music preferences array is required'
            });
        }

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }

        let userPreferences = await userPreferencesModel.findOne({ userId });

        if (userPreferences) {
            userPreferences.musicPreferences = musicPreferences;
            await userPreferences.save();
        } else {
            userPreferences = await userPreferencesModel.create({
                userId,
                musicPreferences
            });
        }

        return res.status(200).send({
            success: true,
            message: 'Music preferences updated successfully',
            data: userPreferences
        });

    } catch (error) {
        console.error('Error setting music preferences:', error);
        return res.status(500).send({
            success: false,
            message: 'Error setting music preferences',
            error: error.message
        });
    }
};

// Get all workout options

export const getAllWorkoutOptionsController = async (req, res) => {
    try {
        const workoutOptions = [
            { value: 'smoker', label: 'Smoker' },
            { value: 'non-smoker', label: 'Non-Smoker' },
            { value: 'quitter', label: 'Quitter' },
            { value: 'occassional', label: 'Occassional' },
            { value: 'vape-enthusiast', label: 'Vape Enthusiast' }
        ];

        return res.status(200).send({
            success: true,
            data: workoutOptions
        });
    } catch (error) {
        console.error('Error getting workout options:', error);
        return res.status(500).send({
            success: false,
            message: 'Error getting workout options',
            error: error.message
        });
    }
};

// Set Workout
export const setWorkoutController = async (req, res) => {
    try {
        const { userId, workout } = req.body;

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        if (!workout) {
            return res.status(400).send({
                success: false,
                message: 'Workout is required'
            });
        }

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }

        let userPreferences = await userPreferencesModel.findOne({ userId });

        if (userPreferences) {
            userPreferences.workout = workout;
            await userPreferences.save();
        } else {
            userPreferences = await userPreferencesModel.create({
                userId,
                workout
            });
        }

        return res.status(200).send({
            success: true,
            message: 'Workout updated successfully',
            data: userPreferences
        });

    } catch (error) {
        console.error('Error setting workout:', error);
        return res.status(500).send({
            success: false,
            message: 'Error setting workout',
            error: error.message
        });
    }
};



// Get all Drinking habit options

export const getAllDrinkingHabitsController = async (req, res) => {
    try {
        const drinkingOptions = [
            { value: 'social-drinker', label: 'Social Drinker' },
            { value: 'occational-drinker', label: 'Occational Drinker' },
            { value: 'non-drinker', label: 'Non-Drinker' },
            { value: 'wine-enthusiast', label: 'Wine Enthusiast' },
            { value: 'craft-beer-lover', label: 'Craft Beer Lover' },
            { value: 'cocktail-connoisseurs', label: 'Cocktail Connoisseurs' }

        ];

        return res.status(200).send({
            success: true,
            data: drinkingOptions
        });
    } catch (error) {
        console.error('Error getting workout options:', error);
        return res.status(500).send({
            success: false,
            message: 'Error getting workout options',
            error: error.message
        });
    }
};


export const setDrinkingHabitsController = async (req, res) => {
    try {
        const { userId, drinkingOptions } = req.body;
        if (!userId) {
            return res.status(400).send({
                success: false,
                message: "userId is required"
            })
        }

        if (!drinkingOptions) {
            return res.status(400).send({
                success: false,
                message: "Drinking Options is required"
            })
        }

        let user = await userModel.findById(userId);
        if (!userId) {
            return res.status(404).send({
                success: false,
                message: "user not found"
            })
        }

        let userPreferences = await userPreferencesModel.findOne({ userId });
        if (userPreferences) {
            userPreferences.drinkingOptions = drinkingOptions;
            await userPreferences.save();
        } else {
            userPreferences = await userPreferencesModel.create({
                userId,
                drinkingOptions
            })
        }

        return res.status(200).send({
            success: true,
            message: "Drinking Habit Updated successfully",
            data: userPreferences
        })

    } catch (error) {
        console.error('Error setting drinking options:', error);
        return res.status(500).send({
            success: false,
            message: 'Error settind drinking options',
            error: error.message
        });
    }
}



// Get all books preferences options
export const getAllBooksPreferencesController = async (req, res) => {
    try {
        const booksPreferences = [
            { value: 'fiction', label: 'Fiction', emoji: '📚' },
            { value: 'non-fiction', label: 'Non-Fiction', emoji: '📖' },
            { value: 'comics', label: 'Comics', emoji: '💢' },
            { value: 'sci-fi', label: 'Sci-Fi', emoji: '🚀' },
            { value: 'romance', label: 'Romance', emoji: '💕' },
            { value: 'horror', label: 'Horror', emoji: '👻' },
            { value: 'mystery-thriller', label: 'Mystery Thriller', emoji: '🔍' },
            { value: 'self-help', label: 'Self-Help', emoji: '📕' },
            { value: 'poetry', label: 'Poetry', emoji: '🖊️' },
            { value: 'essays', label: 'Essays', emoji: '📝' },
            { value: 'play', label: 'Play', emoji: '🎭' },
            { value: 'travel', label: 'Travel', emoji: '✈️' },
            { value: 'classic-literature', label: 'Classic Literature', emoji: '📜' },
            { value: 'true-crime', label: 'True Crime', emoji: '🔪' },
            { value: 'paranormal', label: 'Paranormal', emoji: '🔮' },
            { value: 'memoir', label: 'Memoir', emoji: '🖋️' },
            { value: 'philosophy', label: 'Philosophy', emoji: '🧠' },
            { value: 'cookbooks', label: 'Cookbooks', emoji: '👨‍🍳' },
            { value: 'autobiography', label: 'Autobiography', emoji: '📔' },
            { value: 'graphic-novels', label: 'Graphic Novels', emoji: '🎨' },
            { value: 'sports', label: 'Sports', emoji: '🏀' },
            { value: 'childrens-books', label: "Children's Books", emoji: '😊' },
            { value: 'short-stories', label: 'Short Stories', emoji: '📄' }
        ];

        return res.status(200).send({
            success: true,
            data: booksPreferences
        });
    } catch (error) {
        console.error('Error getting books preferences:', error);
        return res.status(500).send({
            success: false,
            message: 'Error getting books preferences',
            error: error.message
        });
    }
};



// Set Books Preferences (Multiple Selection)
export const setBooksPreferencesController = async (req, res) => {
    try {
        const { userId, booksPreferences } = req.body;

        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        if (!booksPreferences || !Array.isArray(booksPreferences)) {
            return res.status(400).send({
                success: false,
                message: 'Books preferences array is required'
            });
        }

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'User not found'
            });
        }

        let userPreferences = await userPreferencesModel.findOne({ userId });

        if (userPreferences) {
            userPreferences.booksPreferences = booksPreferences;
            await userPreferences.save();
        } else {
            userPreferences = await userPreferencesModel.create({
                userId,
                booksPreferences
            });
        }

        return res.status(200).send({
            success: true,
            message: 'Books preferences updated successfully',
            data: userPreferences
        });

    } catch (error) {
        console.error('Error setting books preferences:', error);
        return res.status(500).send({
            success: false,
            message: 'Error setting books preferences',
            error: error.message
        });
    }
};