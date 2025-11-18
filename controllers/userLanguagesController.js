import userLanguagesModel from "../models/userLanguagesModel.js";
import userModel from "../models/userModel.js";

export const getAllLanguagesController = async (req, res) => {
    try {
        const languages = [
            {
                code: 'en-us',
                name: 'English (US)',
                nativeName: 'English',
                flag: '🇺🇸',
                flagEmoji: 'US'
            },
            {
                code: 'en-uk',
                name: 'English (UK)',
                nativeName: 'English',
                flag: '🇬🇧',
                flagEmoji: 'GB'
            },
            {
                code: 'hi',
                name: 'Hindi',
                nativeName: 'हिंदी',
                flag: '🇮🇳',
                flagEmoji: 'IN'
            },
            {
                code: 'mr',
                name: 'Marathi',
                nativeName: 'मराठी',
                flag: '🇮🇳',
                flagEmoji: 'IN'
            },
            {
                code: 'te',
                name: 'Telugu',
                nativeName: 'తెలుగు',
                flag: '🇮🇳',
                flagEmoji: 'IN'
            },
            {
                code: 'pa',
                name: 'Punjabi',
                nativeName: 'ਪੰਜਾਬੀ',
                flag: '🇮🇳',
                flagEmoji: 'IN'
            },
            {
                code: 'ta',
                name: 'Tamil',
                nativeName: 'தமிழ்',
                flag: '🇮🇳',
                flagEmoji: 'IN'
            },
            {
                code: 'gu',
                name: 'Gujarati',
                nativeName: 'ગુજરાતી',
                flag: '🇮🇳',
                flagEmoji: 'IN'
            },
            {
                code: 'es',
                name: 'Spanish',
                nativeName: 'Español',
                flag: '🇪🇸',
                flagEmoji: 'ES'
            },
            {
                code: 'fr',
                name: 'French',
                nativeName: 'Français',
                flag: '🇫🇷',
                flagEmoji: 'FR'
            },
            {
                code: 'de',
                name: 'German',
                nativeName: 'Deutsch',
                flag: '🇩🇪',
                flagEmoji: 'DE'
            },
            {
                code: 'pt',
                name: 'Portuguese',
                nativeName: 'Português',
                flag: '🇵🇹',
                flagEmoji: 'PT'
            },
            {
                code: 'it',
                name: 'Italian',
                nativeName: 'Italiano',
                flag: '🇮🇹',
                flagEmoji: 'IT'
            },
            {
                code: 'ja',
                name: 'Japanese',
                nativeName: '日本語',
                flag: '🇯🇵',
                flagEmoji: 'JP'
            },
            {
                code: 'ko',
                name: 'Korean',
                nativeName: '한국어',
                flag: '🇰🇷',
                flagEmoji: 'KR'
            },
            {
                code: 'zh',
                name: 'Chinese',
                nativeName: '中文',
                flag: '🇨🇳',
                flagEmoji: 'CN'
            },
            {
                code: 'ar',
                name: 'Arabic',
                nativeName: 'العربية',
                flag: '🇸🇦',
                flagEmoji: 'SA'
            },
            {
                code: 'bn',
                name: 'Bengali',
                nativeName: 'বাংলা',
                flag: '🇧🇩',
                flagEmoji: 'BD'
            },
            {
                code: 'ru',
                name: 'Russian',
                nativeName: 'Русский',
                flag: '🇷🇺',
                flagEmoji: 'RU'
            }
        ];

        return res.status(200).send({
            success: true,
            data: languages
        });
    } catch (error) {
        console.error("Error in getAllLanguagesController:", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}


// Add /update User Language
export const addUserLanguagesController = async (req, res) => {
    try {
        const { userId, languages } = req.body;

        //validation
        if (!userId) {
            return res.status(400).send({
                success: false,
                message: 'User ID is required'
            });
        }

        if (!languages || !Array.isArray(languages) || languages.length === 0) {
            return res.status(400).send({
                success: false,
                message: 'At least one language must provided'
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

        // Validate language code
        const validLanguageCodes = [
            'en-us', 'en-uk', 'hi', 'mr', 'te', 'pa',
            'ta', 'gu', 'es', 'fr', 'de', 'pt', 'it',
            'ja', 'ko', 'zh', 'ar', 'bn', 'ru'
        ];

        const invalidLanguages = languages.filter(
            lang => !validLanguageCodes.includes(lang.code)
        );

        if (invalidLanguages.length > 0) {
            return res.status(400).send({
                success: false,
                message: 'Invalid language codes provided',
                invalidLanguages
            });
        }

        let userLanguages = await userLanguagesModel.findOne({ userId });

        if (userLanguages) {
            userLanguages.languages = languages.map(lang => ({
                code: lang.code,
                name: lang.name,
                nativeName: lang.nativeName || '',
                isSelected: true,
                proficiency: lang.proficiency || 'conversational',
                addedAt: new Date()
            }));
            await userLanguages.save();
        } else {
            //create new language entry
            userLanguages = await userLanguagesModel.create({
                userId,
                languages: languages.map(lang => ({
                    code: lang.code,
                    name: lang.name,
                    nativeName: lang.nativeName || '',
                    isSelected: true,
                    proficiency: lang.proficiency || 'conversational',
                    addedAt: new Date()
                }))
            });
        }

        return res.status(200).send({
            success: true,
            message: "Languages added/updated successfully",
            data: userLanguages
        });

    } catch (error) {
        console.error('Error adding languages:', error);
        return res.status(500).send({
            success: false,
            message: 'Error adding languages',
            error: error.message
        });
    }
};


// Get User Languages
export const getUserLanguagesController = async (req, res) => {
    try {
        const { userId } = req.params;

        const userLanguages = await userLanguagesModel.findOne({ userId });

        if (!userLanguages) {
            return res.status(404).send({
                success: false,
                message: 'No languages found',
                data: { languages: [] }
            });
        }

        return res.status(200).send({
            success: true,
            data: userLanguages
        });

    } catch (error) {
        console.error('Error getting user languages:', error);
        return res.status(500).send({
            success: false,
            message: 'Error getting user languages',
            error: error.message
        });
    }
};



// Toggle language Selection

export const toggleLanguageController = async (req, res) => {
  try {
    const { userId, languageCode } = req.body;

    if (!userId || !languageCode) {
      return res.status(400).send({
        success: false,
        message: 'User ID and language code are required'
      });
    }

    let userLanguages = await userLanguagesModel.findOne({ userId });

    if (!userLanguages) {
      return res.status(404).send({
        success: false,
        message: 'User languages not found'
      });
    }

    // Find language
    const language = userLanguages.languages.find(
      lang => lang.code === languageCode
    );

    if (!language) {
      return res.status(404).send({
        success: false,
        message: 'Language not found'
      });
    }

    // Toggle selection
    language.isSelected = !language.isSelected;
    await userLanguages.save();

    return res.status(200).send({
      success: true,
      message: `Language ${language.isSelected ? 'selected' : 'deselected'}`,
      data: userLanguages
    });

  } catch (error) {
    console.error('Error toggling language:', error);
    return res.status(500).send({
      success: false,
      message: 'Error toggling language',
      error: error.message
    });
  }
};

// Remove Language

export const removeLanguageController = async (req, res) => {
    try {
        const { userId, languageCode } = req.body;

        if (!userId || !languageCode) {
            return res.status(400).send({
                success: false,
                message: 'User ID and Language code are required'
            })
        }

        let userLanguages = await userLanguagesModel.findOne({ userId });

        if (!userLanguages) {
            return res.status(404).send({
                success: false,
                message: 'User languages not found'
            })
        }

        //remove language
        userLanguages.languages = userLanguages.languages.filter(
            lang => lang.code !== languageCode
        )

        await userLanguages.save();

        return res.status(200).send({
            success: true,
            message: 'language removed successfully',
            data: userLanguages
        })

    } catch (error) {
        console.error('Error removing language:', error);
        return res.status(500).send({
            success: false,
            message: 'Error removing language',
            error: error.message
        })
    }
}


// Update Language Proficiency
export const updateLanguageProficiencyController = async (req, res) => {
    try {
        const { userId, languageCode, proficiency } = req.body;

        if (!userId || !languageCode || !proficiency) {
            return res.status(400).send({
                success: false,
                message: 'User ID, Language code and Proficiency are required'
            })
        }

        const validProficiency = ['basic', 'conversational', 'fluent', 'native'];
        if (!validProficiency.includes(proficiency)) {
            return res.status(400).send({
                success: false,
                message: 'Invalid proficiency level',
                validOptions: validProficiency
            });
        }
        
        let userLanguages = await userLanguagesModel.findOne({ userId });

        if (!userLanguages) {
            return res.status(404).send({
                success: false,
                message: 'User languages not found'
            })
        }

        //find and update proficiency
        const language = userLanguages.languages.find(
            lang => lang.code === languageCode  
        );

        if (!language) {
            return res.status(404).send({
                success: false,
                message: 'Language not found'
            });
        }

        language.proficiency = proficiency;
        await userLanguages.save();

        return res.status(200).send({
            success: true,
            message: 'Language proficiency updated successfully',
            data: userLanguages
        });
    } catch (error) {
        console.error('Error updating language proficiency:', error);
        return res.status(500).send({
            success: false,
            message: 'Error updating language proficiency',
            error: error.message
        })
    }
}