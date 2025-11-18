import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: [true, 'First name is required'],
        trim: true,
        maxlength: [50, 'First name cannot exceed 50 characters']

    },
    lastName: {
        type: String,
        trim: true,
        maxlength: [50, 'Last name cannot exceed 50 characters']
    },

    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    resetPasswordOTP: {
        type: String,

    },
    resetPasswordOTPExpires: {
        type: Date
    },
    phoneNumber: {
        type: String,
        // required: true
    },
    address: {
        type: {},
        required: true
    },
    username: {
        type: String,
        minlength: [3, 'Username must be at least 3 characters'],
        maxlength: [30, 'Username cannot exceed 30 characters']
    },

    dateOfBirth: {
        type: Date,
        required: [true, 'Date of birth is required']
    },

    age: {
        type: Number,
        min: [35, 'Must be at least 18 years old']
    },

    gender: {
        type: String,
        required: [true, 'Gender is required'],
        enum: ['male', 'female', 'non-binary', 'other', 'prefer-not-to-say']
    },

    bio: {
        type: String,
        maxlength: 500,
        trim: true
    },

    // ============ NEW PROFILE FIELDS ============
    pronouns: {
        type: String,
        enum: ['he/him', 'she/her', 'they/them', 'other', 'prefer-not-to-say'],
        default: 'prefer-not-to-say'

    },

    height: {
        value: {
            type: Number,
            min: 100,
            max: 300
        },

        unit: {
            type: String,
            enum: ['cm', 'ft'],
            default: 'cm'
        },
        displayText: String,
    },
    weight: {
        value: {
            type: Number,
            min: 30,
            max: 300
        },
        unit: {
            type: String,
            enum: ['kg', 'lbs'],
            default: 'kg'
        },
        displayText: String
    },

    jobTitle: {
        type: String,
        trim: true,
        maxlength: [100, 'Job title cannot exceed 100 characters']
    },

    company: {
        type: String,
        trim: true,
        maxlength: [100, 'Company name cannot exceed 100 characters']
    },
    school: {
        type: String,
        trim: true,
        maxlength: [100, 'School name cannot exceed 100 characters']
    },
    livingIn: {
        type: String,
        trim: true,
        maxlength: [100, 'City name cannot exceed 100 characters']
    },

    aboutMe: {
        type: String,
        maxlength: [1000, 'About me cannot exceed 1000 characters'],
        trim: true
    },


    // ============ SOCIAL MEDIA ============
    socialMedia: {
        facebook: {
            type: String,
            trim: true,
            match: [/^https?:\/\/(www\.)?facebook\.com\/.*$/, 'Please provide a valid Facebook URL']
        },
        instagram: {
            type: String,
            trim: true,
            match: [/^https?:\/\/(www\.)?instagram\.com\/.*$/, 'Please provide a valid Instagram URL']
        },
        twitter: {
            type: String,
            trim: true,
            match: [/^https?:\/\/(www\.)?twitter\.com\/.*$/, 'Please provide a valid Twitter URL']
        },
        linkedin: {
            type: String,
            trim: true,
            match: [/^https?:\/\/(www\.)?linkedin\.com\/.*$/, 'Please provide a valid LinkedIn URL']
        },

    },


    // ============ LOCATION ============
    location: {
        city: String,
        state: String,
        country: String,
        coordinates: {
            latitude: Number,
            longitude: Number
        }
    },

    // ============ ONBOARDING STATUS ============

    onboardingCompleted: {
        type: Boolean,
        default: false
    },

    onboardingStep: {
        type: Number,
        default: 0,
        min: 0,
        max: 10
    },

    profileCompleted: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
    }

}, { timestamps: true })

//calculate profile completion percentage

userSchema.methods.calculateProfileCompletion = function () {
    let completed = 0;

    const fields = [
        this.firstName,
        this.lastName,
        this.dateOfBirth,
        this.gender,
        this.pronouns && this.pronouns !== 'prefer-not-to-say',
        this.height?.value,
        this.weight?.value,
        this.jobTitle,
        this.company,
        this.school,
        this.livingIn,
        this.aboutMe,
        this.bio,
        this.socialMedia?.facebook || this.socialMedia?.instagram
    ];

    completed = fields.filter(fields => fields).length;
    this.profileCompleted = Math.round((completed / fields.length) * 100)
    return this.profileCompleted;
}

export default mongoose.model('users', userSchema)