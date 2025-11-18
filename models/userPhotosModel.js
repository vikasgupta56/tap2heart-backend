import mongoose from "mongoose";


const userPhotosSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: [true, 'User ID is required'],
        unique: true
    },
    photos: [{
        url: {
            type: String,
            required: true
        },
        publicId: {
            type: String,
            required: false
        },
        isPrimary: {
            type: Boolean,
            default: false
        },
        order: {
            type: Number,
            default: 0
        },
        uploadedAt: {
            type: Date,
            default: Date.now
        }
    }],
    photoCount: {
        type: Number,
        default: 0,
        max: 6
    }
}, { timestamps: true });

//Ensure only one primary photo 

userPhotosSchema.pre('save', function (next) {
    const primaryPhotos = this.photos.filter(photo => photo.isPrimary);

    if (primaryPhotos.length > 1) {
        //keep only first primary photo
        this.photos.forEach((photo, index) => {
            if (index > 0 && photo.isPrimary) {
                photo.isPrimary = false;
            }
        });
    }
    this.photoCount = this.photos.length;
    next();
})

export default mongoose.model('userPhotos', userPhotosSchema);