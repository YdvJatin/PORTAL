"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const User_1 = __importDefault(require("../models/User"));
const Job_1 = __importDefault(require("../models/Job"));
const Application_1 = __importDefault(require("../models/Application"));
const auth_1 = __importDefault(require("../middleware/auth"));
const adminAuth_1 = __importDefault(require("../middleware/adminAuth"));
const logger_1 = __importDefault(require("../utils/logger"));
const router = express_1.default.Router();
router.get('/users', auth_1.default, adminAuth_1.default, async (req, res) => {
    try {
        const { role, isBlocked } = req.query;
        const filter = {};
        if (role)
            filter.role = role;
        if (isBlocked !== undefined)
            filter.isBlocked = isBlocked === 'true';
        const users = await User_1.default.find(filter).select('-password');
        logger_1.default.info(`Admin retrieved ${users.length} users with filter: ${JSON.stringify(filter)}`);
        res.json(users);
    }
    catch (err) {
        logger_1.default.error('Error retrieving users:', err);
        res.status(500).json({ message: 'Server error' });
    }
});
router.put('/users/:id', auth_1.default, adminAuth_1.default, async (req, res) => {
    try {
        const { isBlocked, name, email } = req.body;
        const user = await User_1.default.findByIdAndUpdate(req.params.id, { isBlocked, name, email, updatedAt: new Date() }, { new: true }).select('-password');
        if (!user) {
            res.status(404).json({ message: 'User not found' });
            return;
        }
        logger_1.default.info(`Admin updated user ${req.params.id}`);
        res.json(user);
    }
    catch (err) {
        logger_1.default.error('Error updating user:', err);
        res.status(500).json({ message: 'Server error' });
    }
});
router.delete('/users/:id', auth_1.default, adminAuth_1.default, async (req, res) => {
    try {
        const user = await User_1.default.findByIdAndDelete(req.params.id);
        if (!user) {
            res.status(404).json({ message: 'User not found' });
            return;
        }
        await Job_1.default.deleteMany({ employer: req.params.id });
        await Application_1.default.deleteMany({ candidate: req.params.id });
        logger_1.default.warn(`Admin deleted user ${req.params.id}`);
        res.json({ message: 'User deleted successfully' });
    }
    catch (err) {
        logger_1.default.error('Error deleting user:', err);
        res.status(500).json({ message: 'Server error' });
    }
});
router.get('/jobs', auth_1.default, adminAuth_1.default, async (req, res) => {
    try {
        const jobs = await Job_1.default.find().populate('employer', 'name company');
        logger_1.default.info(`Admin retrieved ${jobs.length} jobs`);
        res.json(jobs);
    }
    catch (err) {
        logger_1.default.error('Error retrieving jobs:', err);
        res.status(500).json({ message: 'Server error' });
    }
});
router.delete('/jobs/:id', auth_1.default, adminAuth_1.default, async (req, res) => {
    try {
        const job = await Job_1.default.findByIdAndDelete(req.params.id);
        if (!job) {
            res.status(404).json({ message: 'Job not found' });
            return;
        }
        await Application_1.default.deleteMany({ job: req.params.id });
        logger_1.default.warn(`Admin deleted job ${req.params.id}`);
        res.json({ message: 'Job deleted successfully' });
    }
    catch (err) {
        logger_1.default.error('Error deleting job:', err);
        res.status(500).json({ message: 'Server error' });
    }
});
router.get('/applications', auth_1.default, adminAuth_1.default, async (req, res) => {
    try {
        const { status } = req.query;
        const filter = {};
        if (status)
            filter.status = status;
        const applications = await Application_1.default.find(filter)
            .populate('job', 'title company')
            .populate('candidate', 'name email');
        logger_1.default.info(`Admin retrieved ${applications.length} applications`);
        res.json(applications);
    }
    catch (err) {
        logger_1.default.error('Error retrieving applications:', err);
        res.status(500).json({ message: 'Server error' });
    }
});
router.get('/statistics', auth_1.default, adminAuth_1.default, async (req, res) => {
    try {
        const totalUsers = await User_1.default.countDocuments();
        const totalCandidates = await User_1.default.countDocuments({ role: 'candidate' });
        const totalEmployers = await User_1.default.countDocuments({ role: 'employer' });
        const totalJobs = await Job_1.default.countDocuments();
        const totalApplications = await Application_1.default.countDocuments();
        const acceptedApplications = await Application_1.default.countDocuments({ status: 'accepted' });
        const blockedUsers = await User_1.default.countDocuments({ isBlocked: true });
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
        logger_1.default.info('Admin retrieved platform statistics');
        res.json(stats);
    }
    catch (err) {
        logger_1.default.error('Error retrieving statistics:', err);
        res.status(500).json({ message: 'Server error' });
    }
});
exports.default = router;
//# sourceMappingURL=admin.js.map