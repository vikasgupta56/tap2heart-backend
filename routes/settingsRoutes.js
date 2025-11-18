import express from 'express'
import { blockUserController, deactivateAccountController, deleteAccountController, getBlockedUsersController, getUserSettingsController, unblockUserController, updateActiveStatusController, updateDiscoveryPreferencesController, updateNotificationSettingsController, updatePrivacySettingsController } from '../controllers/settingsController.js';
import { activatePremiumController, cancelSubscriptionController, getUserSubscriptionController } from '../controllers/subscriptionController.js';

const router = express.Router();


// ============ SETTINGS ROUTES ============

router.get('/settings/:userId', getUserSettingsController);


//notification setting
router.put('/settings/notifications', updateNotificationSettingsController);


// Discovery Preferences
router.put('/settings/discovery-preferences', updateDiscoveryPreferencesController);

router.put('/settings/privacy', updatePrivacySettingsController);

router.put('/settings/security', updatePrivacySettingsController);

//block user/unblock
router.post('/settings/block-user', blockUserController);
router.post('/settings/unblock-user', unblockUserController);
router.get('/settings/:userId/blocked-users', getBlockedUsersController);

//active status 
router.put('/settings/active-status', updateActiveStatusController);

//account
router.post('/settings/deactivate-account', deactivateAccountController);
router.delete('/settings/delete-account', deleteAccountController);

//subcription
router.get('/subscription/:userId', getUserSubscriptionController);
router.post('/subscription/activate-premium', activatePremiumController);
router.post('/subscription/cancel', cancelSubscriptionController);



export default router;