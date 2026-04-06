import express, { Request, Response } from 'express';
import User from '../models/User';
import Job from '../models/Job';
import Application from '../models/Application';
import auth from '../middleware/auth';
import adminAuth from '../middleware/adminAuth';
import logger from '../utils/logger';

const router = express.Router();

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     summary: Get all users
 *     description: Retrieve a list of all users with filtering options (admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: role
 *         schema:
 *           type: string
 *         description: Filter by role (candidate, employer, admin)
 *       - in: query
 *         name: isBlocked
 *         schema:
 *           type: boolean
 *         description: Filter by blocked status
 *     responses:
 *       200:
 *         description: List of all users
 *       403:
 *         description: Unauthorized access
 */
router.get('/users', auth, adminAuth, async (req: Request, res: Response) => {
  try {
    const { role, isBlocked } = req.query;
    const filter: any = {};
    
    if (role) filter.role = role;
    if (isBlocked !== undefined) filter.isBlocked = isBlocked === 'true';

    const users = await User.find(filter).select('-password');
    logger.info(`Admin retrieved ${users.length} users with filter: ${JSON.stringify(filter)}`);
    res.json(users);
  } catch (err) {
    logger.error('Error retrieving users:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * @swagger
 * /api/admin/users/{id}:
 *   put:
 *     summary: Update user
 *     description: Update user details or block/unblock user (admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               isBlocked:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: User updated successfully
 *       404:
 *         description: User not found
 */
router.put('/users/:id', auth, adminAuth, async (req: Request, res: Response) => {
  try {
    const { isBlocked, name, email } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isBlocked, name, email, updatedAt: new Date() },
      { new: true }
    ).select('-password');

    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    logger.info(`Admin updated user ${req.params.id}`);
    res.json(user);
  } catch (err) {
    logger.error('Error updating user:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * @swagger
 * /api/admin/users/{id}:
 *   delete:
 *     summary: Delete user
 *     description: Permanently delete a user and their data (admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User deleted successfully
 *       404:
 *         description: User not found
 */
router.delete('/users/:id', auth, adminAuth, async (req: Request, res: Response) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    // Delete user's jobs
    await Job.deleteMany({ employer: req.params.id });
    
    // Delete user's applications
    await Application.deleteMany({ candidate: req.params.id });

    logger.warn(`Admin deleted user ${req.params.id}`);
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    logger.error('Error deleting user:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * @swagger
 * /api/admin/jobs:
 *   get:
 *     summary: Get all jobs
 *     description: Retrieve all job listings with stats (admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all jobs
 */
router.get('/jobs', auth, adminAuth, async (req: Request, res: Response) => {
  try {
    const jobs = await Job.find().populate('employer', 'name company');
    logger.info(`Admin retrieved ${jobs.length} jobs`);
    res.json(jobs);
  } catch (err) {
    logger.error('Error retrieving jobs:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * @swagger
 * /api/admin/jobs/{id}:
 *   delete:
 *     summary: Delete job
 *     description: Remove a job listing and associated applications (admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Job deleted successfully
 */
router.delete('/jobs/:id', auth, adminAuth, async (req: Request, res: Response) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) {
      res.status(404).json({ message: 'Job not found' });
      return;
    }

    // Delete associated applications
    await Application.deleteMany({ job: req.params.id });

    logger.warn(`Admin deleted job ${req.params.id}`);
    res.json({ message: 'Job deleted successfully' });
  } catch (err) {
    logger.error('Error deleting job:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * @swagger
 * /api/admin/applications:
 *   get:
 *     summary: Get all applications
 *     description: Retrieve all applications across the platform (admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *         description: Filter by status (pending, accepted, rejected)
 *     responses:
 *       200:
 *         description: List of all applications
 */
router.get('/applications', auth, adminAuth, async (req: Request, res: Response) => {
  try {
    const { status } = req.query;
    const filter: any = {};
    if (status) filter.status = status;

    const applications = await Application.find(filter)
      .populate('job', 'title company')
      .populate('candidate', 'name email');

    logger.info(`Admin retrieved ${applications.length} applications`);
    res.json(applications);
  } catch (err) {
    logger.error('Error retrieving applications:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * @swagger
 * /api/admin/statistics:
 *   get:
 *     summary: Get platform statistics
 *     description: Retrieve analytics and statistics for the job portal (admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Platform statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalUsers:
 *                   type: number
 *                 totalCandidates:
 *                   type: number
 *                 totalEmployers:
 *                   type: number
 *                 totalJobs:
 *                   type: number
 *                 totalApplications:
 *                   type: number
 *                 acceptedApplications:
 *                   type: number
 *                 blockedUsers:
 *                   type: number
 */
router.get('/statistics', auth, adminAuth, async (req: Request, res: Response) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalCandidates = await User.countDocuments({ role: 'candidate' });
    const totalEmployers = await User.countDocuments({ role: 'employer' });
    const totalJobs = await Job.countDocuments();
    const totalApplications = await Application.countDocuments();
    const acceptedApplications = await Application.countDocuments({ status: 'accepted' });
    const blockedUsers = await User.countDocuments({ isBlocked: true });

    const stats = {
      totalUsers,
      totalCandidates,
      totalEmployers,
      totalJobs,
      totalApplications,
      acceptedApplications,
      blockedUsers,
      activeUsers: totalUsers - blockedUsers,
      applicationSuccessRate: totalApplications > 0 ? ((acceptedApplications / totalApplications) * 100).toFixed(2) : 0,
    };

    logger.info('Admin retrieved platform statistics');
    res.json(stats);
  } catch (err) {
    logger.error('Error retrieving statistics:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;