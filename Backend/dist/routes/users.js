"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const User_1 = __importDefault(require("../models/User"));
const Job_1 = __importDefault(require("../models/Job"));
const auth_1 = __importDefault(require("../middleware/auth"));
const upload_1 = __importDefault(require("../middleware/upload"));
const router = express_1.default.Router();
router.put('/profile', auth_1.default, upload_1.default.fields([{ name: 'resume' }, { name: 'profilePicture' }]), async (req, res) => {
    try {
        const user = await User_1.default.findById(req.user.id);
        if (!user)
            return res.status(404).json({ message: 'User not found' });
        const { bio, skills, experience, company, location } = req.body;
        user.profile.bio = bio || user.profile.bio;
        user.profile.skills = skills ? skills.split(',') : user.profile.skills;
        user.profile.experience = experience || user.profile.experience;
        user.profile.company = company || user.profile.company;
        user.profile.location = location || user.profile.location;
        if (req.files?.resume)
            user.profile.resume = req.files.resume[0].path;
        if (req.files?.profilePicture)
            user.profile.profilePicture = req.files.profilePicture[0].path;
        await user.save();
        res.json(user);
    }
    catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const user = await User_1.default.findById(req.params.id).select('-password');
        if (!user)
            return res.status(404).json({ message: 'User not found' });
        res.json(user);
    }
    catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});
router.get('/recommendations/:userId', async (req, res) => {
    try {
        const user = await User_1.default.findById(req.params.userId);
        if (!user || user.role !== 'candidate')
            return res.status(404).json({ message: 'User not found' });
        const userSkills = user.profile.skills || [];
        const jobs = await Job_1.default.find();
        const recommendations = jobs.filter(job => job.requirements.some((req) => userSkills.includes(req))).slice(0, 5);
        res.json(recommendations);
    }
    catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});
exports.default = router;
//# sourceMappingURL=users.js.map