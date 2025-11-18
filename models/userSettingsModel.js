import mongoose from "mongoose";


const userSettingSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, 'User ID is required'],
        unique: true
    },

    // ============== NOTIFICATION SETTING ==================
    notifications: {
        enabled: {
            type: Boolean,
            default: true
        },
        pushNotifications: {
            type: Boolean,
            default: true
        },
        emailNotifications: {
            type: Boolean,
            default: true
        },
        smsNotifications: {
            type: Boolean,
            default: false
        },
        newMatches: {
            type: Boolean,
            default: true
        },
        messages: {
            type: Boolean,
            default: true
        },
        likes: {
            type: Boolean,
            default: true
        }
    },

    // ============ DISCOVERY PREFERENCES ============

    discoveryPreferences: {
        location: {
            city: String,
            latitude: Number,
            longitude: Number,
            enabled: {
                type: Boolean,
                default: true
            }
        },
        goGlobal: {
            type: Boolean,
            default: false
        },
        showMe: {
            type: String,
            enum: ['men', 'women', 'everyone'],
            default: 'women'
        },
        distanceUnit: {
            type: String,
            enum: ['km', 'mi'],
            default: 'km'
        },
        maxDistance: {
            type: Number,
            default: 200,
            min: 1,
            max: 500
        },
        ageRange: {
            min: {
                type: Number,
                default: 18,
                min: 18,
                max: 100
            },
            max: {
                type: Number,
                defaul: 35,
                min: 18,
                max: 100
            }
        }
    },

    // ============ PRIVACY & VISIBILITY ============

    privacy: {
        profileVisibility: {
            type: String,
            enum: ['public', 'private', 'friends-only'],
            default: 'public'
        },
        privacyMode: {
            type: Boolean,
            default: false,
            description: 'Incognito browsing'
        },
        showOnlineStatus: {
            type: Boolean,
            default: true
        },
        showLastActive: {
            type: Boolean,
            default: true
        },
        showDistance: {
            type: Boolean,
            default: true
        },
        showAge: {
            type: Boolean,
            default: true
        },
        allowProfileSharing: {
            type: Boolean,
            default: true
        }
    },


    // ============ ACCOUNT & SECURITY ============

    security: {
        rememberMe: {
            type: Boolean,
            default: true
        },
        smsAuthenticator: {
            type: Boolean,
            default: false
        },
        googleAuthenticator: {
            type: Boolean,
            default: false
        },
        twoFactorEnabled: {
            type: Boolean,
            default: false
        },
        loginAlerts: {
            type: Boolean,
            default: true
        },
    },


    // ============ BLOCKED USERS ============

    blockedUsers: [{
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'users'
        },
        blockedAt: {
            type: Date,
            default: Date.now
        },
        reason: String
    }],

    // ============ ACTIVE STATUS ============

    activeStatus: {
        showActiveStatus: {
            type: Boolean,
            default: true
        },
        lastActive: {
            type: Date,
            default: Date.now
        }
    }


}, { timestamps: true });

export default mongoose.model('userSettings', userSettingSchema);