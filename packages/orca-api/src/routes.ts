import { Request, Response, Router } from 'express';
import passport from 'passport';
import {
  ChannelController,
  UserController,
  PostController,
  LikeController,
  CommentController,
  NotificationController,
  FollowController,
  MessageController,
  SearchController,
  AuthController,
  SettingsController,
} from './controllers';
import { checkIfAdmin, checkIfSuperAdmin, checkIfUser } from './utils/protectedRoute';
import { withUser } from './utils/withUser';
import { asyncHandler } from './utils/asyncHandler';

const router = Router();

router.get('/', (req: Request, res: Response) => res.send('echo'));

/**
 * Authentication
 */
router.get('/auth-user', asyncHandler(AuthController.authUser));
// router.post('/signup', AuthController.signUp);
// router.post('/login', AuthController.login);
// router.post('/logout', AuthController.logout);
// router.post('/forgot-password', AuthController.forgotPassword);
// router.post('/reset-password', AuthController.resetPassword);
router.post('/email-verify', asyncHandler(AuthController.emailVerify));
router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));
router.get('/github/callback', asyncHandler(AuthController.githubCallback));
router.get('/google', passport.authenticate('google', { scope: 'profile email' }));
router.get('/google/callback', asyncHandler(AuthController.googleCallback));
router.get('/facebook', passport.authenticate('facebook', { scope: ['email'] }));
router.get('/facebook/callback', asyncHandler(AuthController.facebookCallback));

/**
 * Users
 */
router.get('/users/get-users', withUser, asyncHandler(UserController.getUsers));
router.get('/users/online-users', withUser, asyncHandler(UserController.onlineUsers));
router.get('/users/new-members', withUser, asyncHandler(UserController.newMembers));
router.post('/users/upload-photo', checkIfUser, asyncHandler(UserController.uploadPhoto));
router.get('/users/:id', asyncHandler(UserController.user));
router.get('/usersProfile/:username', asyncHandler(UserController.userByUsername));
// router.delete('/users/ban-user', checkIfSuperAdmin, UserController.banUser);

/**
 * Settings
 */
router.get('/settings', asyncHandler(SettingsController.settings));
// router.put('/settings/update-community', checkIfAdmin, SettingsController.updateCommunity);
// router.post('/settings/upload-logo', checkIfAdmin, SettingsController.uploadLogo);
// router.put('/settings/update-user', checkIfUser, SettingsController.updateProfile);
router.get('/settings/users', checkIfSuperAdmin, asyncHandler(SettingsController.users));
router.get('/settings/users-total', checkIfSuperAdmin, asyncHandler(SettingsController.usersTotal));
// router.put('/settings/update-password', checkIfUser, SettingsController.updatePassword);
// router.post('/settings/create-user', checkIfSuperAdmin, SettingsController.createUser);

/**
 * Channels
 */
router.get('/channels', asyncHandler(ChannelController.channels));
router.get('/channels/:name', asyncHandler(ChannelController.channelByName));
// router.post('/channels/create', checkIfAdmin, ChannelController.create);
// router.put('/channels/update', checkIfAdmin, ChannelController.update);
// router.delete('/channels/delete', checkIfAdmin, ChannelController.delete);
// router.post('/channels/reorder', checkIfAdmin, ChannelController.reorder);

/**
 * Posts
 */
router.get('/posts/channel/:channelId', asyncHandler(PostController.postsByChannelId));
router.get('/posts/author/:authorId', asyncHandler(PostController.postsByAuthorId));
router.get('/posts/follow', withUser, asyncHandler(PostController.postsByFollowing));
router.get('/posts/:id', asyncHandler(PostController.postById));
// router.post('/posts/create', checkIfUser, PostController.create);
// router.put('/posts/update', checkIfUser, PostController.update);
// router.delete('/posts/delete', checkIfUser, PostController.delete);
router.post('/posts/pin', checkIfSuperAdmin, asyncHandler(PostController.pin));

/**
 * Likes
 */
// router.post('/likes/create', checkIfUser, LikeController.create);
// router.delete('/likes/delete', checkIfUser, LikeController.delete);

/**
 * Comments
 */
// router.post('/comments/create', checkIfUser, CommentController.create);
// router.delete('/comments/delete', checkIfUser, CommentController.delete);

/**
 * Notifications
 */
router.get('/notifications', checkIfUser, asyncHandler(NotificationController.notificationsByUserId));
router.get('/notifications/author-and-user/:userId', checkIfUser, asyncHandler(NotificationController.notificationByAuthorAndUserId));
// router.post('/notifications/create', checkIfUser, NotificationController.create);
// router.delete('/notifications/delete', checkIfUser, NotificationController.delete);
// router.put('/notifications/seen', checkIfUser, NotificationController.updateNotificationSeen);
// router.put('/notifications/messages-seen', checkIfUser, NotificationController.updateMessagesNotificationSeen);

/**
 * Follow
 */
// router.post('/follow/create', checkIfUser, FollowController.create);
// router.delete('/follow/delete', checkIfUser, FollowController.delete);

/**
 * Messages
 */
router.get('/messages', checkIfUser, asyncHandler(MessageController.messages));
// router.post('/messages/create', checkIfUser, MessageController.create);
router.get('/messages/conversations', checkIfUser, asyncHandler(MessageController.conversations));
// router.put('/messages/update-seen', checkIfUser, MessageController.updateMessageSeen);

/**
 * Search
 */
router.get('/search/all/:searchQuery', withUser, asyncHandler(SearchController.search));
router.get('/search/users/:searchQuery', withUser, asyncHandler(SearchController.searchUsers));

export default router;
