import multer from 'multer';
import path from 'path';

//Memory storage for cloudinary
const storage = multer.memoryStorage();

//File filter - only image
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];


  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, JPG, PNG and WEBP are allowed'), false);
  }
};


//Multer uplaod configuration

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter:fileFilter
});

export default upload;