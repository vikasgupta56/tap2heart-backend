// controllers/userPhotosController.js
import userPhotosModel from "../models/userPhotosModel.js";
import userModel from "../models/userModel.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from 'streamifier';

// Upload Photos (Multiple)
export const uploadPhotosController = async (req, res) => {
  try {
    const { userId } = req.body;

    // Validation
    if (!userId) {
      return res.status(400).send({
        success: false,
        message: 'User ID is required'
      });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).send({
        success: false,
        message: 'No photos uploaded'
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

    // Get existing photos
    let userPhotos = await userPhotosModel.findOne({ userId });
    
    if (!userPhotos) {
      userPhotos = new userPhotosModel({ userId, photos: [] });
    }

    // Check total photo count
    const currentPhotoCount = userPhotos.photos.length;
    const newPhotoCount = req.files.length;
    const totalPhotos = currentPhotoCount + newPhotoCount;

    if (totalPhotos > 6) {
      return res.status(400).send({
        success: false,
        message: `Cannot upload ${newPhotoCount} photos. Maximum 6 photos allowed. You have ${currentPhotoCount} photos already.`
      });
    }

    // Upload photos to Cloudinary
    const uploadPromises = req.files.map((file, index) => {
      return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: `tapheart/users/${userId}`,
            resource_type: 'image',
            transformation: [
              { width: 1000, height: 1000, crop: 'limit' },
              { quality: 'auto' }
            ]
          },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve({
                url: result.secure_url,
                publicId: result.public_id,
                isPrimary: currentPhotoCount === 0 && index === 0, // First photo is primary
                order: currentPhotoCount + index
              });
            }
          }
        );
        streamifier.createReadStream(file.buffer).pipe(uploadStream);
      });
    });

    const uploadedPhotos = await Promise.all(uploadPromises);

    // Add photos to user photos
    userPhotos.photos.push(...uploadedPhotos);
    await userPhotos.save();

    // Update user onboarding step
    if (user.onboardingStep < 4) {
      user.onboardingStep = 4;
      await user.save();
    }

    return res.status(200).send({
      success: true,
      message: 'Photos uploaded successfully',
      data: userPhotos
    });

  } catch (error) {
    console.error('Error uploading photos:', error);
    return res.status(500).send({
      success: false,
      message: 'Error uploading photos',
      error: error.message
    });
  }
};

// Get User Photos
export const getUserPhotosController = async (req, res) => {
  try {
    const { userId } = req.params;

    const userPhotos = await userPhotosModel.findOne({ userId });

    if (!userPhotos) {
      return res.status(404).send({
        success: false,
        message: 'No photos found',
        data: { photos: [], photoCount: 0 }
      });
    }

    // Sort photos by order
    userPhotos.photos.sort((a, b) => a.order - b.order);

    return res.status(200).send({
      success: true,
      data: userPhotos
    });

  } catch (error) {
    console.error('Error getting photos:', error);
    return res.status(500).send({
      success: false,
      message: 'Error getting photos',
      error: error.message
    });
  }
};

// Delete Single Photo
export const deletePhotoController = async (req, res) => {
  try {
    const { userId, photoId } = req.body;

    if (!userId || !photoId) {
      return res.status(400).send({
        success: false,
        message: 'User ID and Photo ID are required'
      });
    }

    const userPhotos = await userPhotosModel.findOne({ userId });

    if (!userPhotos) {
      return res.status(404).send({
        success: false,
        message: 'User photos not found'
      });
    }

    // Find photo
    const photoIndex = userPhotos.photos.findIndex(
      photo => photo._id.toString() === photoId
    );

    if (photoIndex === -1) {
      return res.status(404).send({
        success: false,
        message: 'Photo not found'
      });
    }

    const photo = userPhotos.photos[photoIndex];

    // Delete from Cloudinary
    if (photo.publicId) {
      await cloudinary.uploader.destroy(photo.publicId);
    }

    // Remove photo
    const wasPrimary = photo.isPrimary;
    userPhotos.photos.splice(photoIndex, 1);

    // If deleted photo was primary, make first photo primary
    if (wasPrimary && userPhotos.photos.length > 0) {
      userPhotos.photos[0].isPrimary = true;
    }

    // Reorder photos
    userPhotos.photos.forEach((p, index) => {
      p.order = index;
    });

    await userPhotos.save();

    return res.status(200).send({
      success: true,
      message: 'Photo deleted successfully',
      data: userPhotos
    });

  } catch (error) {
    console.error('Error deleting photo:', error);
    return res.status(500).send({
      success: false,
      message: 'Error deleting photo',
      error: error.message
    });
  }
};

// Set Primary Photo
export const setPrimaryPhotoController = async (req, res) => {
  try {
    const { userId, photoId } = req.body;

    if (!userId || !photoId) {
      return res.status(400).send({
        success: false,
        message: 'User ID and Photo ID are required'
      });
    }

    const userPhotos = await userPhotosModel.findOne({ userId });

    if (!userPhotos) {
      return res.status(404).send({
        success: false,
        message: 'User photos not found'
      });
    }

    // Find photo
    const photo = userPhotos.photos.find(
      p => p._id.toString() === photoId
    );

    if (!photo) {
      return res.status(404).send({
        success: false,
        message: 'Photo not found'
      });
    }

    // Set all photos to non-primary
    userPhotos.photos.forEach(p => {
      p.isPrimary = false;
    });

    // Set selected photo as primary
    photo.isPrimary = true;

    await userPhotos.save();

    return res.status(200).send({
      success: true,
      message: 'Primary photo set successfully',
      data: userPhotos
    });

  } catch (error) {
    console.error('Error setting primary photo:', error);
    return res.status(500).send({
      success: false,
      message: 'Error setting primary photo',
      error: error.message
    });
  }
};

// Reorder Photos
export const reorderPhotosController = async (req, res) => {
  try {
    const { userId, photoOrder } = req.body;
    // photoOrder should be array of photoIds in desired order

    if (!userId || !photoOrder || !Array.isArray(photoOrder)) {
      return res.status(400).send({
        success: false,
        message: 'User ID and photo order array are required'
      });
    }

    const userPhotos = await userPhotosModel.findOne({ userId });

    if (!userPhotos) {
      return res.status(404).send({
        success: false,
        message: 'User photos not found'
      });
    }

    // Reorder photos based on photoOrder array
    photoOrder.forEach((photoId, index) => {
      const photo = userPhotos.photos.find(
        p => p._id.toString() === photoId
      );
      if (photo) {
        photo.order = index;
      }
    });

    // Sort by order
    userPhotos.photos.sort((a, b) => a.order - b.order);

    await userPhotos.save();

    return res.status(200).send({
      success: true,
      message: 'Photos reordered successfully',
      data: userPhotos
    });

  } catch (error) {
    console.error('Error reordering photos:', error);
    return res.status(500).send({
      success: false,
      message: 'Error reordering photos',
      error: error.message
    });
  }
};