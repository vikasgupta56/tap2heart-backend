// POST http://localhost:8080/api/v1/auth/forgot-password
// Body: {
//   "email": "user@example.com"
// }
// ```

// ### 2. **Verify OTP**
// ```
// POST http://localhost:8080/api/v1/auth/verify-otp
// Body: {
//   "email": "user@example.com",
//   "otp": "846123"
// }
// ```

// ### 3. **Resend OTP**
// ```
// POST http://localhost:8080/api/v1/auth/resend-otp
// Body: {
//   "email": "user@example.com"
// }
// ```

// ### 4. **Reset Password**
// ```
// POST http://localhost:8080/api/v1/auth/reset-password
// Body: {
//   "email": "user@example.com",
//   "otp": "846123",
//   "newPassword": "newPassword123"
// }




//===============Dating Intension code ==================



// ## 5. Postman Testing

// ### **POST - Set Dating Intention**
// ```
// URL: http://localhost:8080/api/v1/onboarding/dating-intention
// Method: POST
// Headers: Content-Type: application/json

// Body (raw JSON):
// {
//   "userId": "507f1f77bcf86cd799439011",
//   "intention": "long-term-partner",
//   "visibleOnProfile": true
// }
// ```

// **Available Intentions:**
// - `"long-term-partner"` - Long-term partner
// - `"long-term-open-to-short"` - Long-term, open to short
// - `"short-term-open-to-long"` - Short-term, open to long
// - `"short-term-fun"` - Short-term fun
// - `"new-friends"` - New friends
// - `"still-figuring-it-out"` - Still figuring it out

// ### **GET - Get Dating Intention**
// ```
// URL: http://localhost:8080/api/v1/onboarding/dating-intention/507f1f77bcf86cd799439011
// Method: GET
// ```

// ### **POST - Toggle Visibility**
// ```
// URL: http://localhost:8080/api/v1/onboarding/dating-intention/toggle-visibility
// Method: POST
// Headers: Content-Type: application/json

// Body (raw JSON):
// {
//   "userId": "507f1f77bcf86cd799439011",
//   "visibleOnProfile": false
// }
// ```

// ### **GET - Get All Intentions**
// ```
// URL: http://localhost:8080/api/v1/onboarding/intentions/all
// Method: GET




//================IMAGE UPLOAD CLOUDANARY IMAGE UPLOIAD ================================


// npm install multer cloudinary dotenv

// models/userPhotosModel.js
// import mongoose from "mongoose";

// const userPhotosSchema = new mongoose.Schema({
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'users',
//     required: [true, 'User ID is required'],
//     unique: true
//   },
//   photos: [{
//     url: {
//       type: String,
//       required: true
//     },
//     publicId: {
//       type: String,  // For Cloudinary
//       required: false
//     },
//     isPrimary: {
//       type: Boolean,
//       default: false
//     },
//     order: {
//       type: Number,
//       default: 0
//     },
//     uploadedAt: {
//       type: Date,
//       default: Date.now
//     }
//   }],
//   photoCount: {
//     type: Number,
//     default: 0,
//     max: 6
//   }
// }, { timestamps: true });

// // Ensure only one primary photo
// userPhotosSchema.pre('save', function(next) {
//   const primaryPhotos = this.photos.filter(photo => photo.isPrimary);
//   if (primaryPhotos.length > 1) {
//     // Keep only the first primary photo
//     this.photos.forEach((photo, index) => {
//       if (index > 0 && photo.isPrimary) {
//         photo.isPrimary = false;
//       }
//     });
//   }
//   this.photoCount = this.photos.length;
//   next();
// });

// export default mongoose.model('userPhotos', userPhotosSchema);


// config/cloudinary.js
// import { v2 as cloudinary } from 'cloudinary';
// import dotenv from 'dotenv';

// dotenv.config();

// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET
// });

// export default cloudinary;


// config/multer.js
// import multer from 'multer';
// import path from 'path';

// // Memory storage for Cloudinary
// const storage = multer.memoryStorage();

// // File filter - only images
// const fileFilter = (req, file, cb) => {
//   const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  
//   if (allowedTypes.includes(file.mimetype)) {
//     cb(null, true);
//   } else {
//     cb(new Error('Invalid file type. Only JPEG, JPG, PNG and WEBP are allowed'), false);
//   }
// };

// // Multer upload configuration
// const upload = multer({
//   storage: storage,
//   limits: {
//     fileSize: 5 * 1024 * 1024 // 5MB limit
//   },
//   fileFilter: fileFilter
// });

// export default upload;




// controllers/userPhotosController.js
// import userPhotosModel from "../models/userPhotosModel.js";
// import userModel from "../models/userModel.js";
// import cloudinary from "../config/cloudinary.js";
// import streamifier from 'streamifier';

// // Upload Photos (Multiple)
// export const uploadPhotosController = async (req, res) => {
//   try {
//     const { userId } = req.body;

//     // Validation
//     if (!userId) {
//       return res.status(400).send({
//         success: false,
//         message: 'User ID is required'
//       });
//     }

//     if (!req.files || req.files.length === 0) {
//       return res.status(400).send({
//         success: false,
//         message: 'No photos uploaded'
//       });
//     }

//     // Check if user exists
//     const user = await userModel.findById(userId);
//     if (!user) {
//       return res.status(404).send({
//         success: false,
//         message: 'User not found'
//       });
//     }

//     // Get existing photos
//     let userPhotos = await userPhotosModel.findOne({ userId });
    
//     if (!userPhotos) {
//       userPhotos = new userPhotosModel({ userId, photos: [] });
//     }

//     // Check total photo count
//     const currentPhotoCount = userPhotos.photos.length;
//     const newPhotoCount = req.files.length;
//     const totalPhotos = currentPhotoCount + newPhotoCount;

//     if (totalPhotos > 6) {
//       return res.status(400).send({
//         success: false,
//         message: `Cannot upload ${newPhotoCount} photos. Maximum 6 photos allowed. You have ${currentPhotoCount} photos already.`
//       });
//     }

//     // Upload photos to Cloudinary
//     const uploadPromises = req.files.map((file, index) => {
//       return new Promise((resolve, reject) => {
//         const uploadStream = cloudinary.uploader.upload_stream(
//           {
//             folder: `tapheart/users/${userId}`,
//             resource_type: 'image',
//             transformation: [
//               { width: 1000, height: 1000, crop: 'limit' },
//               { quality: 'auto' }
//             ]
//           },
//           (error, result) => {
//             if (error) {
//               reject(error);
//             } else {
//               resolve({
//                 url: result.secure_url,
//                 publicId: result.public_id,
//                 isPrimary: currentPhotoCount === 0 && index === 0, // First photo is primary
//                 order: currentPhotoCount + index
//               });
//             }
//           }
//         );
//         streamifier.createReadStream(file.buffer).pipe(uploadStream);
//       });
//     });

//     const uploadedPhotos = await Promise.all(uploadPromises);

//     // Add photos to user photos
//     userPhotos.photos.push(...uploadedPhotos);
//     await userPhotos.save();

//     // Update user onboarding step
//     if (user.onboardingStep < 4) {
//       user.onboardingStep = 4;
//       await user.save();
//     }

//     return res.status(200).send({
//       success: true,
//       message: 'Photos uploaded successfully',
//       data: userPhotos
//     });

//   } catch (error) {
//     console.error('Error uploading photos:', error);
//     return res.status(500).send({
//       success: false,
//       message: 'Error uploading photos',
//       error: error.message
//     });
//   }
// };

// // Get User Photos
// export const getUserPhotosController = async (req, res) => {
//   try {
//     const { userId } = req.params;

//     const userPhotos = await userPhotosModel.findOne({ userId });

//     if (!userPhotos) {
//       return res.status(404).send({
//         success: false,
//         message: 'No photos found',
//         data: { photos: [], photoCount: 0 }
//       });
//     }

//     // Sort photos by order
//     userPhotos.photos.sort((a, b) => a.order - b.order);

//     return res.status(200).send({
//       success: true,
//       data: userPhotos
//     });

//   } catch (error) {
//     console.error('Error getting photos:', error);
//     return res.status(500).send({
//       success: false,
//       message: 'Error getting photos',
//       error: error.message
//     });
//   }
// };

// // Delete Single Photo
// export const deletePhotoController = async (req, res) => {
//   try {
//     const { userId, photoId } = req.body;

//     if (!userId || !photoId) {
//       return res.status(400).send({
//         success: false,
//         message: 'User ID and Photo ID are required'
//       });
//     }

//     const userPhotos = await userPhotosModel.findOne({ userId });

//     if (!userPhotos) {
//       return res.status(404).send({
//         success: false,
//         message: 'User photos not found'
//       });
//     }

//     // Find photo
//     const photoIndex = userPhotos.photos.findIndex(
//       photo => photo._id.toString() === photoId
//     );

//     if (photoIndex === -1) {
//       return res.status(404).send({
//         success: false,
//         message: 'Photo not found'
//       });
//     }

//     const photo = userPhotos.photos[photoIndex];

//     // Delete from Cloudinary
//     if (photo.publicId) {
//       await cloudinary.uploader.destroy(photo.publicId);
//     }

//     // Remove photo
//     const wasPrimary = photo.isPrimary;
//     userPhotos.photos.splice(photoIndex, 1);

//     // If deleted photo was primary, make first photo primary
//     if (wasPrimary && userPhotos.photos.length > 0) {
//       userPhotos.photos[0].isPrimary = true;
//     }

//     // Reorder photos
//     userPhotos.photos.forEach((p, index) => {
//       p.order = index;
//     });

//     await userPhotos.save();

//     return res.status(200).send({
//       success: true,
//       message: 'Photo deleted successfully',
//       data: userPhotos
//     });

//   } catch (error) {
//     console.error('Error deleting photo:', error);
//     return res.status(500).send({
//       success: false,
//       message: 'Error deleting photo',
//       error: error.message
//     });
//   }
// };

// // Set Primary Photo
// export const setPrimaryPhotoController = async (req, res) => {
//   try {
//     const { userId, photoId } = req.body;

//     if (!userId || !photoId) {
//       return res.status(400).send({
//         success: false,
//         message: 'User ID and Photo ID are required'
//       });
//     }

//     const userPhotos = await userPhotosModel.findOne({ userId });

//     if (!userPhotos) {
//       return res.status(404).send({
//         success: false,
//         message: 'User photos not found'
//       });
//     }

//     // Find photo
//     const photo = userPhotos.photos.find(
//       p => p._id.toString() === photoId
//     );

//     if (!photo) {
//       return res.status(404).send({
//         success: false,
//         message: 'Photo not found'
//       });
//     }

//     // Set all photos to non-primary
//     userPhotos.photos.forEach(p => {
//       p.isPrimary = false;
//     });

//     // Set selected photo as primary
//     photo.isPrimary = true;

//     await userPhotos.save();

//     return res.status(200).send({
//       success: true,
//       message: 'Primary photo set successfully',
//       data: userPhotos
//     });

//   } catch (error) {
//     console.error('Error setting primary photo:', error);
//     return res.status(500).send({
//       success: false,
//       message: 'Error setting primary photo',
//       error: error.message
//     });
//   }
// };

// // Reorder Photos
// export const reorderPhotosController = async (req, res) => {
//   try {
//     const { userId, photoOrder } = req.body;
//     // photoOrder should be array of photoIds in desired order

//     if (!userId || !photoOrder || !Array.isArray(photoOrder)) {
//       return res.status(400).send({
//         success: false,
//         message: 'User ID and photo order array are required'
//       });
//     }

//     const userPhotos = await userPhotosModel.findOne({ userId });

//     if (!userPhotos) {
//       return res.status(404).send({
//         success: false,
//         message: 'User photos not found'
//       });
//     }

//     // Reorder photos based on photoOrder array
//     photoOrder.forEach((photoId, index) => {
//       const photo = userPhotos.photos.find(
//         p => p._id.toString() === photoId
//       );
//       if (photo) {
//         photo.order = index;
//       }
//     });

//     // Sort by order
//     userPhotos.photos.sort((a, b) => a.order - b.order);

//     await userPhotos.save();

//     return res.status(200).send({
//       success: true,
//       message: 'Photos reordered successfully',
//       data: userPhotos
//     });

//   } catch (error) {
//     console.error('Error reordering photos:', error);
//     return res.status(500).send({
//       success: false,
//       message: 'Error reordering photos',
//       error: error.message
//     });
//   }
// };

// 7. Update Routes
// routes/onboardingRoutes.js
// import express from 'express';
// import upload from '../config/multer.js';
// import {
//   uploadPhotosController,
//   getUserPhotosController,
//   deletePhotoController,
//   setPrimaryPhotoController,
//   reorderPhotosController
// } from '../controllers/userPhotosController.js';

// const router = express.Router();

// // Previous routes...

// // Photo Upload Routes
// router.post('/photos/upload', upload.array('photos', 6), uploadPhotosController);
// router.get('/photos/:userId', getUserPhotosController);
// router.delete('/photos/delete', deletePhotoController);
// router.post('/photos/set-primary', setPrimaryPhotoController);
// router.post('/photos/reorder', reorderPhotosController);

// export default router;


// # Cloudinary Configuration
// CLOUDINARY_CLOUD_NAME=your_cloud_name
// CLOUDINARY_API_KEY=your_api_key
// CLOUDINARY_API_SECRET=your_api_secret
// ```

// ## 9. Postman Testing

// ### **POST - Upload Photos (Multiple)**
// ```
// URL: http://localhost:8080/api/v1/onboarding/photos/upload
// Method: POST
// Headers: 
//   Content-Type: multipart/form-data

// Body (form-data):
//   Key: photos | Type: File | Value: [Select Image 1]
//   Key: photos | Type: File | Value: [Select Image 2]
//   Key: photos | Type: File | Value: [Select Image 3]
//   Key: userId | Type: Text | Value: 507f1f77bcf86cd799439011
// ```

// **Important:** 
// - Postman mein Body → form-data select karo
// - Key name "photos" hona chahiye (same as multer config)
// - Multiple files select karne ke liye same key "photos" use karo

// ### **GET - Get User Photos**
// ```
// URL: http://localhost:8080/api/v1/onboarding/photos/507f1f77bcf86cd799439011
// Method: GET
// ```

// ### **DELETE - Delete Single Photo**
// ```
// URL: http://localhost:8080/api/v1/onboarding/photos/delete
// Method: DELETE
// Headers: Content-Type: application/json

// Body (raw JSON):
// {
//   "userId": "507f1f77bcf86cd799439011",
//   "photoId": "photo_id_here"
// }
// ```

// ### **POST - Set Primary Photo**
// ```
// URL: http://localhost:8080/api/v1/onboarding/photos/set-primary
// Method: POST
// Headers: Content-Type: application/json

// Body (raw JSON):
// {
//   "userId": "507f1f77bcf86cd799439011",
//   "photoId": "photo_id_here"
// }
// ```

// ### **POST - Reorder Photos**
// ```
// URL: http://localhost:8080/api/v1/onboarding/photos/reorder
// Method: POST
// Headers: Content-Type: application/json

// Body (raw JSON):
// {
//   "userId": "507f1f77bcf86cd799439011",
//   "photoOrder": [
//     "photoId1",
//     "photoId2",
//     "photoId3",
//     "photoId4",
//     "photoId5",
//     "photoId6"
//   ]
// }




//========================PROFILE ROUTES UPDATES ============================

// server.js or app.js
// import profileRoutes from './routes/profileRoutes.js';

// // Routes
// app.use('/api/v1', profileRoutes);
// ```

// ## 5. Postman Testing

// ### **GET - Get User Profile**
// ```
// URL: http://localhost:8080/api/v1/profile/507f1f77bcf86cd799439011
// Method: GET
// ```

// ### **PUT - Update Complete Profile**
// ```
// URL: http://localhost:8080/api/v1/profile/507f1f77bcf86cd799439011
// Method: PUT
// Headers: Content-Type: application/json

// Body (raw JSON):
// {
//   "firstName": "Monica",
//   "lastName": "Geller",
//   "dateOfBirth": "1995-12-27",
//   "gender": "female",
//   "pronouns": "she/her",
//   "height": {
//     "value": 165,
//     "unit": "cm",
//     "displayText": "165 cm"
//   },
//   "weight": {
//     "value": 55,
//     "unit": "kg",
//     "displayText": "55 kg"
//   },
//   "jobTitle": "Chef",
//   "company": "Javu Restaurant",
//   "school": "New York University",
//   "livingIn": "New York",
//   "aboutMe": "I love cooking and keeping things organized. Competitive but fair!",
//   "bio": "Chef | Food Lover | Perfectionist",
//   "socialMedia": {
//     "facebook": "https://facebook.com/monicageller",
//     "instagram": "https://instagram.com/monicageller"
//   }
// }
// ```

// ### **PUT - Update Basic Info Only**
// ```
// URL: http://localhost:8080/api/v1/profile/507f1f77bcf86cd799439011/basic-info
// Method: PUT
// Headers: Content-Type: application/json

// Body (raw JSON):
// {
//   "firstName": "Monica",
//   "lastName": "Geller",
//   "dateOfBirth": "1995-12-27",
//   "gender": "female",
//   "pronouns": "she/her"
// }
// ```

// ### **PUT - Update Physical Info**
// ```
// URL: http://localhost:8080/api/v1/profile/507f1f77bcf86cd799439011/physical-info
// Method: PUT
// Headers: Content-Type: application/json

// Body (raw JSON):
// {
//   "height": {
//     "value": 165,
//     "unit": "cm",
//     "displayText": "165 cm"
//   },
//   "weight": {
//     "value": 55,
//     "unit": "kg",
//     "displayText": "55 kg"
//   }
// }
// ```

// ### **PUT - Update Professional Info**
// ```
// URL: http://localhost:8080/api/v1/profile/507f1f77bcf86cd799439011/professional-info
// Method: PUT
// Headers: Content-Type: application/json

// Body (raw JSON):
// {
//   "jobTitle": "Chef",
//   "company": "Javu Restaurant",
//   "school": "New York University"
// }
// ```

// ### **PUT - Update Location**
// ```
// URL: http://localhost:8080/api/v1/profile/507f1f77bcf86cd799439011/location
// Method: PUT
// Headers: Content-Type: application/json

// Body (raw JSON):
// {
//   "livingIn": "New York"
// }
// ```

// ### **PUT - Update About Me**
// ```
// URL: http://localhost:8080/api/v1/profile/507f1f77bcf86cd799439011/about-me
// Method: PUT
// Headers: Content-Type: application/json

// Body (raw JSON):
// {
//   "aboutMe": "I love cooking and keeping things organized. Competitive but fair!",
//   "bio": "Chef | Food Lover | Perfectionist"
// }
// ```

// ### **PUT - Update Social Media**
// ```
// URL: http://localhost:8080/api/v1/profile/507f1f77bcf86cd799439011/social-media
// Method: PUT
// Headers: Content-Type: application/json

// Body (raw JSON):
// {
//   "facebook": "https://facebook.com/monicageller",
//   "instagram": "https://instagram.com/monicageller",
//   "twitter": "https://twitter.com/monicageller"
// }



//========================USER LANGUAGES ROUTES ============================

// ## 4. Postman Testing

// ### **GET - Get All Available Languages**
// ```
// URL: http://localhost:8080/api/v1/languages/all
// Method: GET
// ```

// ### **POST - Add/Update User Languages**
// ```
// URL: http://localhost:8080/api/v1/profile/languages
// Method: POST
// Headers: Content-Type: application/json

// Body (raw JSON):
// {
//   "userId": "507f1f77bcf86cd799439011",
//   "languages": [
//     {
//       "code": "en-us",
//       "name": "English (US)",
//       "nativeName": "English",
//       "proficiency": "native"
//     },
//     {
//       "code": "hi",
//       "name": "Hindi",
//       "nativeName": "हिंदी",
//       "proficiency": "fluent"
//     },
//     {
//       "code": "mr",
//       "name": "Marathi",
//       "nativeName": "मराठी",
//       "proficiency": "conversational"
//     }
//   ]
// }
// ```

// ### **GET - Get User Languages**
// ```
// URL: http://localhost:8080/api/v1/profile/507f1f77bcf86cd799439011/languages
// Method: GET
// ```

// ### **POST - Toggle Language Selection**
// ```
// URL: http://localhost:8080/api/v1/profile/languages/toggle
// Method: POST
// Headers: Content-Type: application/json

// Body (raw JSON):
// {
//   "userId": "507f1f77bcf86cd799439011",
//   "languageCode": "hi"
// }
// ```

// ### **DELETE - Remove Language**
// ```
// URL: http://localhost:8080/api/v1/profile/languages/remove
// Method: DELETE
// Headers: Content-Type: application/json

// Body (raw JSON):
// {
//   "userId": "507f1f77bcf86cd799439011",
//   "languageCode": "es"
// }
// ```

// ### **PUT - Update Language Proficiency**
// ```
// URL: http://localhost:8080/api/v1/profile/languages/proficiency
// Method: PUT
// Headers: Content-Type: application/json

// Body (raw JSON):
// {
//   "userId": "507f1f77bcf86cd799439011",
//   "languageCode": "hi",
//   "proficiency": "native"
// }