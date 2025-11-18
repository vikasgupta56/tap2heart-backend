import express from 'express';
import { getRelationshipGoal, setRelationshipGoal } from '../controllers/relationshipGoalController.js';
import { getAllInterests, getUserInterests, saveUserInterests } from '../controllers/userInterestsController.js';
import { getAllIntentionsController, getDatingIntentionController, setDatingIntentionController, toggleIntentionVisibilityController } from '../controllers/datingIntentionController.js';
import { deletePhotoController, getUserPhotosController, reorderPhotosController, setPrimaryPhotoController, uploadPhotosController } from '../controllers/userPhotosController.js';
import upload from '../config/multer.js';

const router = express.Router();



// Relationship Goal Routes
router.post('/relationship-goal', setRelationshipGoal);
router.get('/relationship-goal/:userId', getRelationshipGoal);



// User Interests Routes
router.post('/user-interests', saveUserInterests);
router.get('/user-interests/:userId', getUserInterests);
router.get('/interests/all', getAllInterests);


// Dating Intention Routes
router.post('/dating-intention', setDatingIntentionController);
router.get('/dating-intention/:userId', getDatingIntentionController);
router.post('/dating-intention/toggle-visibility', toggleIntentionVisibilityController);
router.get('/intentions/all', getAllIntentionsController);


// Photo Upload Routes
router.post('/photos/upload', upload.array('photos', 6), uploadPhotosController);
router.get('/photos/:userId', getUserPhotosController);
router.delete('/photos/delete', deletePhotoController);
router.post('/photos/set-primary', setPrimaryPhotoController);
router.post('/photos/reorder', reorderPhotosController);

export default router;