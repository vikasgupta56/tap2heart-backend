import express from 'express'
import { getUserProfileController, updateAboutMeController, updateBasicInfoController, updateLocationController, updatePhysicalInfoController, updateProfessionalInfoController, updateSocialMediaController, updateUserProfileController } from '../controllers/userProfileController.js';
import { addUserLanguagesController, getAllLanguagesController, getUserLanguagesController, removeLanguageController, toggleLanguageController, updateLanguageProficiencyController } from '../controllers/userLanguagesController.js';
import { getAllBooksPreferencesController, getAllCommunicationStylesController, getAllCovidVaccineOptionsController, getAllDrinkingHabitsController, getAllEducationOptionsController, getAllFamilyPlansController, getAllMoviesPreferencesController, getAllMusicPreferencesController, getAllPersonalityTypesController, getAllPetOptionsController, getAllReligionsController, getAllSmokingHabitsController, getAllTravelPreferencesController, getAllWorkoutOptionsController, getAllZodiacSignsController, getUserPreferencesController, setBooksPreferencesController, setCommunicationStyles, setCovidVaccineController, setDrinkingHabitsController, setEducationController, setFamilyPlansController, setMoviesPreferencesController, setMusicPreferencesController, setPersonalityTypeController, setPetsController, setReligionController, setSmokingHabitsController, setTravelPreferencesController, setWorkoutController, setZodiacSignController, togglePreferenceVisibilityController, updateAllPreferencesController } from '../controllers/userPreferencesController.js';

const router = express.Router();

router.get('/profile/:userId', getUserProfileController);

router.put('/profile/:userId', updateUserProfileController);

router.put('/profile/:userId/basic-info', updateBasicInfoController);

router.put('/profile/:userId/physical-info', updatePhysicalInfoController);
router.put('/profile/:userId/professional-info', updateProfessionalInfoController);
router.put('/profile/:userId/location', updateLocationController);
router.put('/profile/:userId/about-me', updateAboutMeController);
router.put('/profile/:userId/social-media', updateSocialMediaController);


router.get('/languages/all', getAllLanguagesController);
router.post('/profile/languages', addUserLanguagesController);
router.get('/profile/:userId/languages', getUserLanguagesController);
router.post('/profile/languages/toggle', toggleLanguageController);
router.delete('/profile/languages/remove', removeLanguageController);
router.put('/profile/languages/proficiency', updateLanguageProficiencyController);


//religion route
router.get('/religions/all', getAllReligionsController);
router.post('/profile/religion', setReligionController);

//personality-type 
router.get('/personality-types/all', getAllPersonalityTypesController);
router.post('/profile/personality-type', setPersonalityTypeController);


//zodiac-signs Routes
router.get('/zodiac-signs/all', getAllZodiacSignsController);
router.post('/profile/zodiac-sign', setZodiacSignController);


//Family route
router.get('/family-plans/all', getAllFamilyPlansController);
router.post('/profile/family-plans', setFamilyPlansController);

//get all preference
router.get('/profile/:userId/preferences', getUserPreferencesController);
router.put('/profile/preferences', updateAllPreferencesController);

//toggle visibility
router.post('/profile/preferences/toggle-visibility', togglePreferenceVisibilityController);


//education
router.get('/education/all', getAllEducationOptionsController);
router.post('/profile/education', setEducationController);


// Pets Routes
router.get('/pets/all', getAllPetOptionsController);
router.post('/profile/pets', setPetsController);

// COVID Vaccine
router.get('/covid-vaccine/all', getAllCovidVaccineOptionsController);
router.post('/profile/covid-vaccine', setCovidVaccineController);

//communication style route
router.get('/communicationstyle/all', getAllCommunicationStylesController);
router.post('/profile/communicationstyle', setCommunicationStyles);


// Smoking Habits Routes
router.get('/smoking-habits/all', getAllSmokingHabitsController);
router.post('/profile/smoking-habits', setSmokingHabitsController);


//Moview preference routes
router.get('/movies-preferences/all', getAllMoviesPreferencesController);
router.post('/profile/movies-preferences', setMoviesPreferencesController);

//Travel preference routes
router.get('/travel-preferences/all', getAllTravelPreferencesController);
router.post('/profile/travel-preferences', setTravelPreferencesController);

// Workout Routes
router.get('/workout/all', getAllWorkoutOptionsController);
router.post('/profile/workout', setWorkoutController);

// Music Preferences Routes
router.get('/music-preferences/all', getAllMusicPreferencesController);
router.post('/profile/music-preferences', setMusicPreferencesController);

//Drinking habit Routes
router.get('/drinking-habit/all', getAllDrinkingHabitsController);
router.post('/profile/drinking-habit', setDrinkingHabitsController);


// Books Preferences Routes
router.get('/books-preferences/all', getAllBooksPreferencesController);
router.post('/profile/books-preferences', setBooksPreferencesController);



export default router;